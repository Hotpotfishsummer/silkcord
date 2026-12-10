(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const sa="187",kr={ROTATE:0,DOLLY:1,PAN:2},Ur={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pg=0,cd=1,Cg=2,Ml=1,rm=2,Io=3,yi=0,Nn=1,qn=2,zr=0,Bo=1,hd=2,ud=3,dd=4,Lg=5,Fr=100,Ig=101,Dg=102,Ng=103,Fg=104,Ug=200,Bg=201,Og=202,kg=203,om=204,am=205,zg=206,Vg=207,Hg=208,Gg=209,Wg=210,Xg=211,qg=212,$g=213,Yg=214,dh=0,fh=1,ph=2,qo=3,mh=4,gh=5,_h=6,xh=7,lm=0,Kg=1,Jg=2,as=0,cm=1,hm=2,um=3,Su=4,dm=5,fm=6,pm=7,Dl="attached",Zg="detached",mm=300,Wr=301,$o=302,hc=303,uc=304,Xr=1e3,Ni=1001,Nl=1002,tn=1003,gm=1004,Do=1005,xn=1006,Sl=1007,Fi=1008,$n=1009,_m=1010,xm=1011,Yo=1012,bu=1013,ki=1014,ri=1015,zi=1016,wu=1017,Tu=1018,qr=1020,ym=35902,vm=35899,Mm=1021,Sm=1022,_i=1023,Ds=1026,Cs=1027,Eu=1028,Au=1029,tr=1030,Ru=1031,Pu=1033,bl=33776,wl=33777,Tl=33778,El=33779,yh=35840,vh=35841,Mh=35842,Sh=35843,bh=36196,wh=37492,Th=37496,Eh=37488,Ah=37489,Fl=37490,Rh=37491,Ph=37808,Ch=37809,Lh=37810,Ih=37811,Dh=37812,Nh=37813,Fh=37814,Uh=37815,Bh=37816,Oh=37817,kh=37818,zh=37819,Vh=37820,Hh=37821,Gh=36492,Wh=36494,Xh=36495,qh=36283,$h=36284,Ul=36285,Yh=36286,Ko=2300,Jo=2301,dc=2302,fd=2303,pd=2400,md=2401,gd=2402,jg=2500,Qg=0,bm=1,Kh=2,t0=3200,Jh=0,e0=1,Ps="",_n="srgb",Zn="srgb-linear",Bl="linear",Se="srgb",fc=7680,n0=519,i0=512,s0=513,r0=514,wm=515,o0=516,a0=517,Tm=518,Em=519,Am=35044,li=35048,_d="300 es",xi=2e3,Zo=2001;function l0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){const i=jo("canvas");return i.style.display="block",i}const xd={};function Ol(...i){const t="THREE."+i.shift();console.log(t,...i)}function Rm(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Rm(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Rm(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vr(...i){const t=i.join(" ");t in xd||(xd[t]=!0,Kt(...i))}function u0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const d0={[dh]:dh,[ph]:_h,[mh]:mh,[qo]:gh,[fh]:fh,[_h]:ph,[xh]:xh,[gh]:qo};class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yd=1234567;const Oo=Math.PI/180,$r=180/Math.PI;function Gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function f0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function p0(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function m0(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function g0(i,t=1){return t-Math.abs(Cu(i,t*2)-t)}function _0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function x0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function y0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function v0(i,t){return i+Math.random()*(t-i)}function M0(i){return i*(.5-Math.random())}function S0(i){i!==void 0&&(yd=i);let t=yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function b0(i){return i*Oo}function w0(i){return i*$r}function T0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function E0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function A0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,t){if(t.constructor===Float32Array)return i;const e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array)return i;const e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Fe={DEG2RAD:Oo,RAD2DEG:$r,generateUUID:Gi,clamp:re,euclideanModulo:Cu,mapLinear:f0,inverseLerp:p0,lerp:ko,damp:m0,pingpong:g0,smoothstep:_0,smootherstep:x0,randInt:y0,randFloat:v0,randFloatSpread:M0,seededRandom:S0,degToRad:b0,radToDeg:w0,isPowerOfTwo:T0,ceilPowerOfTwo:E0,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:A0,normalize:Iu,denormalize:Lu};class Jt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){const y=Math.acos(g),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pc=new D,vd=new Qt;class ae{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],S=s[4],M=s[7],v=s[2],w=s[5],_=s[8];return r[0]=o*x+a*y+l*v,r[3]=o*g+a*S+l*w,r[6]=o*m+a*M+l*_,r[1]=c*x+h*y+u*v,r[4]=c*g+h*S+u*w,r[7]=c*m+h*M+u*_,r[2]=d*x+f*y+p*v,r[5]=d*g+f*S+p*w,r[8]=d*m+f*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mc=new ae,Md=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){const i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:t,whitePoint:n,transfer:Bl,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}const fe=R0();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ar;class P0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=jo("canvas")),ar.width=t.width,ar.height=t.height;const s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let C0=0;class Du{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?P0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let L0=0;const _c=new D;class dn extends Fs{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ni,s=Ni,r=xn,o=Fi,a=_i,l=$n,c=dn.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Gi(),this.name="",this.source=new Du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=mm;dn.DEFAULT_ANISOTROPY=1;class Pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(f+1)/2,v=(m+1)/2,w=(h+d)/4,_=(u+x)/4,b=(p+g)/4;return S>M&&S>v?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=_/n):M>v?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I0 extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Du(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends I0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cm extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class D0 extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ht{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,F0)}lookAt(t,e,n){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),xs.crossVectors(n,Hn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),xs.crossVectors(n,Hn)),xs.normalize(),pa.crossVectors(Hn,xs),s[0]=xs.x,s[4]=pa.x,s[8]=Hn.x,s[1]=xs.y,s[5]=pa.y,s[9]=Hn.y,s[2]=xs.z,s[6]=pa.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],S=n[7],M=n[11],v=n[15],w=s[0],_=s[4],b=s[8],E=s[12],T=s[1],A=s[5],R=s[9],I=s[13],C=s[2],P=s[6],N=s[10],U=s[14],O=s[3],k=s[7],H=s[11],V=s[15];return r[0]=o*w+a*T+l*C+c*O,r[4]=o*_+a*A+l*P+c*k,r[8]=o*b+a*R+l*N+c*H,r[12]=o*E+a*I+l*U+c*V,r[1]=h*w+u*T+d*C+f*O,r[5]=h*_+u*A+d*P+f*k,r[9]=h*b+u*R+d*N+f*H,r[13]=h*E+u*I+d*U+f*V,r[2]=p*w+x*T+g*C+m*O,r[6]=p*_+x*A+g*P+m*k,r[10]=p*b+x*R+g*N+m*H,r[14]=p*E+x*I+g*U+m*V,r[3]=y*w+S*T+M*C+v*O,r[7]=y*_+S*A+M*P+v*k,r[11]=y*b+S*R+M*N+v*H,r[15]=y*E+S*I+M*U+v*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*d,S=a*f-c*u,M=a*d-l*u,v=o*f-c*h,w=o*d-l*h,_=o*u-a*h;return e*(x*y-g*S+m*M)-n*(p*y-g*v+m*w)+s*(p*S-x*v+m*_)-r*(p*M-x*w+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,S=e*l-s*o,M=e*c-r*o,v=n*l-s*a,w=n*c-r*a,_=s*c-r*l,b=h*x-u*p,E=h*g-d*p,T=h*m-f*p,A=u*g-d*x,R=u*m-f*x,I=d*m-f*g,C=y*I-S*R+M*A+v*T-w*E+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=(a*I-l*R+c*A)*P,t[1]=(s*R-n*I-r*A)*P,t[2]=(x*_-g*w+m*v)*P,t[3]=(d*w-u*_-f*v)*P,t[4]=(l*T-o*I-c*E)*P,t[5]=(e*I-s*T+r*E)*P,t[6]=(g*M-p*_-m*S)*P,t[7]=(h*_-d*M+f*S)*P,t[8]=(o*R-a*T+c*b)*P,t[9]=(n*T-e*R-r*b)*P,t[10]=(p*w-x*M+m*y)*P,t[11]=(u*M-h*w-f*y)*P,t[12]=(a*E-o*A-l*b)*P,t[13]=(e*A-n*E+s*b)*P,t[14]=(x*S-p*v-g*y)*P,t[15]=(h*v-u*S+d*y)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,S=l*h,M=l*u,v=n.x,w=n.y,_=n.z;return s[0]=(1-(x+m))*v,s[1]=(f+M)*v,s[2]=(p-S)*v,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+S)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=lr.set(s[0],s[1],s[2]).length();const a=lr.set(s[4],s[5],s[6]).length(),l=lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);const c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=xi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===xi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===xi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const lr=new D,ui=new Ht,N0=new D(0,0,0),F0=new D(1,1,1),xs=new D,pa=new D,Hn=new D,bd=new Ht,wd=new Qt;class cs{constructor(t=0,e=0,n=0,s=cs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wd.setFromEuler(this),this.setFromQuaternion(wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cs.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let U0=0;const Td=new D,cr=new Qt,Ki=new Ht,ma=new D,ho=new D,B0=new D,O0=new Qt,Ed=new D(1,0,0),Ad=new D(0,1,0),Rd=new D(0,0,1),Pd={type:"added"},k0={type:"removed"},hr={type:"childadded",child:null},xc={type:"childremoved",child:null};class Ie extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new cs,n=new Qt,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ae}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Ed,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Rd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ed,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ho,ma,this.up):Ki.lookAt(ma,ho,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ki),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),hr.child=t,this.dispatchEvent(hr),hr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),xc.child=t,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oi extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z0={type:"move"};class yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},ga={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Cu(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vc(o,r,t+1/3),this.g=vc(o,r,t),this.b=vc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=Lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return fe.workingToColorSpace(Tn.copy(this),t),Math.round(re(Tn.r*255,0,255))*65536+Math.round(re(Tn.g*255,0,255))*256+Math.round(re(Tn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Tn.copy(this),e);const n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=_n){fe.workingToColorSpace(Tn.copy(this),t);const e=Tn.r,n=Tn.g,s=Tn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(ga);const n=ko(ys.h,ga.h,e),s=ko(ys.s,ga.s,e),r=ko(ys.l,ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new ne;ne.NAMES=Lm;class V0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const di=new D,Ji=new D,Mc=new D,Zi=new D,ur=new D,dr=new D,Cd=new D,Sc=new D,bc=new D,wc=new D,Tc=new Pe,Ec=new Pe,Ac=new Pe;class Ge{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Ji.subVectors(n,e),Mc.subVectors(t,e);const o=di.dot(di),a=di.dot(Ji),l=di.dot(Mc),c=Ji.dot(Ji),h=Ji.dot(Mc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Tc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Ac,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Ji.subVectors(t,e),di.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),di.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ge.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ge.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ge.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ge.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ge.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ur.subVectors(s,n),dr.subVectors(r,n),Sc.subVectors(t,n);const l=ur.dot(Sc),c=dr.dot(Sc);if(l<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);const h=ur.dot(bc),u=dr.dot(bc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);wc.subVectors(t,r);const f=ur.dot(wc),p=dr.dot(wc);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(dr,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Cd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Cd,a);const m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class an{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),xa.subVectors(this.max,uo),fr.subVectors(t.a,uo),pr.subVectors(t.b,uo),mr.subVectors(t.c,uo),vs.subVectors(pr,fr),Ms.subVectors(mr,pr),zs.subVectors(fr,mr);let e=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-zs.z,zs.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,zs.z,0,-zs.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-zs.y,zs.x,0];return!Rc(e,fr,pr,mr,xa)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,fr,pr,mr,xa))?!1:(ya.crossVectors(vs,Ms),e=[ya.x,ya.y,ya.z],Rc(e,fr,pr,mr,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ji=[new D,new D,new D,new D,new D,new D,new D,new D],fi=new D,_a=new an,fr=new D,pr=new D,mr=new D,vs=new D,Ms=new D,zs=new D,uo=new D,xa=new D,ya=new D,Vs=new D;function Rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);const a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const $e=new D,va=new Jt;let H0=0;class he extends Fs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Am,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}}class Im extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dm extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class yn extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}const G0=new an,fo=new D,Pc=new D;class Wi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):G0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);const e=fo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Pc)),this.expandByPoint(fo.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let W0=0;const ti=new Ht,Cc=new Ie,gr=new D,Gn=new an,po=new an,cn=new D;class ze extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?Dm:Im)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Gn.min,po.min),Gn.expandByPoint(cn),cn.addVectors(Gn.max,po.max),Gn.expandByPoint(cn)):(Gn.expandByPoint(po.min),Gn.expandByPoint(po.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(t,c),cn.add(gr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new D,l[E]=new D;const h=new D,u=new D,d=new D,f=new Jt,p=new Jt,x=new Jt,g=new D,m=new D;function y(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[E].add(g),a[T].add(g),a[A].add(g),l[E].add(m),l[T].add(m),l[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,T=S.length;E<T;++E){const A=S[E],R=A.start,I=A.count;for(let C=R,P=R+I;C<P;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new D,v=new D,w=new D,_=new D;function b(E){w.fromBufferAttribute(s,E),_.copy(w);const T=a[E];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(_,T);const R=v.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,T=n.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new he(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class X0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Am,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ld(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Ln=new D;class Fu{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ol("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ol("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.data.array)}}const Lc=new D,q0=new D,$0=new ae;class Xn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Lc.subVectors(n,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$0.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Y0=0;class Bi extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Bo,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=om,this.blendDst=am,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fc,this.stencilZFail=fc,this.stencilZPass=fc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Qi=new D,Ic=new D,Ma=new D,Sa=new D;class rr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(Ic);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ic).addScaledVector(Ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);const n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(l),v=Math.abs(c),w=Math.abs(h);let _,b,E,T,A,R,I,C,P,N,U,O;if(M>=v&&M>=w?(E=l,R=u,P=p,O=m,l>=0?(_=c,b=h,T=d,A=f,I=x,C=g,N=y,U=S):(_=h,b=c,T=f,A=d,I=g,C=x,N=S,U=y)):v>=w?(E=c,R=d,P=x,O=y,c>=0?(_=h,b=l,T=f,A=u,I=g,C=p,N=S,U=m):(_=l,b=h,T=u,A=f,I=p,C=g,N=m,U=S)):(E=h,R=f,P=g,O=S,h>=0?(_=l,b=c,T=u,A=d,I=p,C=x,N=m,U=y):(_=c,b=l,T=d,A=u,I=x,C=p,N=y,U=m)),E===0)return null;const k=_/E,H=b/E,V=1/E,X=T-k*R,st=A-H*R,W=I-k*P,Z=C-H*P,ct=N-k*O,wt=U-H*O,dt=ct*Z-wt*W,ut=X*wt-st*ct,Lt=W*st-Z*X;if(s){if(dt<0||ut<0||Lt<0)return null}else if((dt<0||ut<0||Lt<0)&&(dt>0||ut>0||Lt>0))return null;const Pt=dt+ut+Lt;if(Pt===0)return null;const zt=V*(dt*R+ut*P+Lt*O);return(Pt>0?zt<0:zt>0)?null:this.at(zt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yn extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=lm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Id=new Ht,Hs=new rr,ba=new Wi,Dd=new D,wa=new D,Ta=new D,Ea=new D,Dc=new D,Aa=new D,Nd=new D,Ra=new D;class Ue extends Ie{constructor(t=new ze,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Dc.fromBufferAttribute(u,t),o?Aa.addScaledVector(Dc,h):Aa.addScaledVector(Dc.sub(e),h))}e.add(Aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(ba.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ba,Dd)===null||Hs.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Id.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Id),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,v=S;M<v;M+=3){const w=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);s=Pa(this,m,t,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=Pa(this,o,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,v=S;M<v;M+=3){const w=M,_=M+1,b=M+2;s=Pa(this,m,t,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=g,S=g+1,M=g+2;s=Pa(this,o,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function K0(i,t,e,n,s,r,o,a){let l;if(t.side===Nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===yi,a),l===null)return null;Ra.copy(a),Ra.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:i}}function Pa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wa),i.getVertexPosition(l,Ta),i.getVertexPosition(c,Ea);const h=K0(i,t,e,n,wa,Ta,Ea,Nd);if(h){const u=new D;Ge.getBarycoord(Nd,wa,Ta,Ea,u),s&&(h.uv=Ge.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=Ge.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=Ge.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};Ge.getNormal(wa,Ta,Ea,d.normal),h.face=d,h.barycoord=u}return h}const mo=new Pe,Fd=new Pe,Ud=new Pe,J0=new Pe,Bd=new Ht,Ca=new D,Nc=new Wi,Od=new Ht,Fc=new rr;class Z0 extends Ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dl,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nc.copy(this.boundingSphere),Nc.applyMatrix4(s),t.ray.intersectsSphere(Nc)!==!1&&(Od.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(Od),!(this.boundingBox!==null&&Fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Fd.fromBufferAttribute(s.attributes.skinIndex,t),Ud.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(mo.copy(e),e.set(0,0,0,0)):(mo.set(e.x,e.y,e.z,1),e.set(0,0,0)),mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Ud.getComponent(r);if(o!==0){const a=Fd.getComponent(r);Bd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(J0.copy(mo).applyMatrix4(Bd),o)}}return e.isVector4&&(e.w=mo.w),e.applyMatrix4(this.bindMatrixInverse)}}class Nm extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Uu extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,h=tn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kd=new Ht,j0=new Ht;class Bu{constructor(t=[],e=[]){this.uuid=Gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:j0;kd.multiplyMatrices(a,e[r]),kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Bu(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Uu(e,t,t,_i,ri);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Kt("Skeleton: No bone found with UUID:",r),o=new Nm),this.bones.push(o),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class kl extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _r=new Ht,zd=new Ht,La=[],Vd=new an,Q0=new Ht,go=new Ue,_o=new Wi;class t_ extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Vd.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Vd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),_o.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),zd.multiplyMatrices(n,_r),go.matrixWorld=zd,go.raycast(t,La);for(let o=0,a=La.length;o<a;o++){const l=La[o];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uu(new Float32Array(s*this.count),s,this.count,Eu,ri));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gs=new Wi,e_=new Jt(.5,.5),Ia=new D;class Qo{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],S=r[13],M=r[14],v=r[15];if(s[0].setComponents(c-o,f-h,m-p,v-y).normalize(),s[1].setComponents(c+o,f+h,m+p,v+y).normalize(),s[2].setComponents(c+a,f+u,m+x,v+S).normalize(),s[3].setComponents(c-a,f-u,m-x,v-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,v-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,v-M).normalize(),e===xi)s[5].setComponents(c+l,f+d,m+g,v+M).normalize();else if(e===Zo)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);const e=e_.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hd=new Ht;class Ou{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qo),n[s].setFromProjectionMatrix(Hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qo),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ou().copy(this)}}class ku extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zl=new D,Vl=new D,Gd=new Ht,xo=new rr,Da=new Wi,Uc=new D,Wd=new D;class Ql extends Ie{constructor(t=new ze,e=new ku){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zl.fromBufferAttribute(e,s-1),Vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zl.distanceTo(Vl);t.setAttribute("lineDistance",new yn(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;Gd.copy(s).invert(),xo.copy(t.ray).applyMatrix4(Gd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),y=h.getX(x+1),S=Na(this,t,xo,l,m,y,x);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=Na(this,t,xo,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=Na(this,t,xo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Na(this,t,xo,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Na(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(zl.fromBufferAttribute(a,s),Vl.fromBufferAttribute(a,r),e.distanceSqToSegment(zl,Vl,Uc,Wd)>n)return;Uc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Uc);if(!(c<t.near||c>t.far))return{distance:c,point:Wd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xd=new D,qd=new D;class n_ extends Ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new yn(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class i_ extends Ql{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Fm extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $d=new Ht,Zh=new rr,Fa=new Wi,Ua=new D;class s_ extends Ie{constructor(t=new ze,e=new Fm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;$d.copy(s).invert(),Zh.copy(t.ray).applyMatrix4($d);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);Ua.fromBufferAttribute(u,g),Yd(Ua,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ua.fromBufferAttribute(u,p),Yd(Ua,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yd(i,t,e,n,s,r,o){const a=Zh.distanceSqToPoint(i);if(a<e){const l=new D;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Um extends dn{constructor(t=[],e=Wr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yr extends dn{constructor(t,e,n=ki,s,r,o,a=tn,l=tn,c,h=Ds,u=1){if(h!==Ds&&h!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Du(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Bm extends Yr{constructor(t,e=ki,n=Wr,s,r,o=tn,a=tn,l,c=Ds){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Om extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ra extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yn(c,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2));function p(x,g,m,y,S,M,v,w,_,b,E){const T=M/_,A=v/b,R=M/2,I=v/2,C=w/2,P=_+1,N=b+1;let U=0,O=0;const k=new D;for(let H=0;H<N;H++){const V=H*A-I;for(let X=0;X<P;X++){const st=X*T-R;k[x]=st*y,k[g]=V*S,k[m]=C,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(X/_),u.push(1-H/b),U+=1}}for(let H=0;H<b;H++)for(let V=0;V<_;V++){const X=d+V+P*H,st=d+V+P*(H+1),W=d+(V+1)+P*(H+1),Z=d+(V+1)+P*H;l.push(X,st,Z),l.push(st,W,Z),O+=6}a.addGroup(f,O,E),f+=O,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class oa extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const y=m*d-o;for(let S=0;S<c;S++){const M=S*u-r;p.push(M,-y,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const S=y+c*m,M=y+c*(m+1),v=y+1+c*(m+1),w=y+1+c*m;f.push(S,M,w),f.push(M,v,w)}this.setIndex(f),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.width,t.height,t.widthSegments,t.heightSegments)}}class zu extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new D,p=new Jt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const y=m+g,S=y,M=y+n+1,v=y+n+2,w=y+1;a.push(S,M,w),a.push(M,v,w)}}this.setIndex(a),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(c,3)),this.setAttribute("uv",new yn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class er extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const y=[],S=m/n,M=o+S*a,v=t*Math.cos(M),w=Math.sqrt(t*t-v*v);let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const E=b/e,T=s+E*r;u.x=-w*Math.cos(T),u.y=v,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+_,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=h[m][y+1],M=h[m][y],v=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&f.push(S,M,w),(m!==n-1||l<Math.PI)&&f.push(M,v,w)}this.setIndex(f),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Kr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Kd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=Kr(i[e]);for(const s in n)t[s]=n[s]}return t}function Kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function km(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const o_={clone:Kr,merge:Dn};var a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nr extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=r_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class c_ extends nr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vi extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mi extends Vi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class h_ extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class u_ extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function No(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function d_(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Jd(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function f_(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class no{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class p_ extends no{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:r=t,a=2*e-n;break;case gd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=t,l=2*n-e;break;case gd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let v=0;v!==a;++v)r[v]=m*o[h+v]+y*o[c+v]+S*o[l+v]+M*o[u+v];return r}}class m_ extends no{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class g_ extends no{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class __ extends no{interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}const d=a*2,f=t-1;for(let p=0;p!==a;++p){const x=o[c+p],g=o[l+p],m=f*d+p*2,y=u[m],S=u[m+1],M=t*d+p*2,v=h[M],w=h[M+1],_=y_(n,e,y,v,s);r[p]=zm(_,x,S,w,g)}return r}}function zm(i,t,e,n,s){const r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function x_(i,t,e,n,s){const r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function y_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){const a=zm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;const l=x_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Si{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),No(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new g_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new m_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new p_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new __(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case dc:e=this.InterpolantFactoryMethodSmooth;break;case fd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;No(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;No(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&c0(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dc,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Jo;class io extends Si{constructor(t,e,n){super(t,e,n)}}io.prototype.ValueTypeName="bool";io.prototype.ValueBufferType=Array;io.prototype.DefaultInterpolation=Ko;io.prototype.InterpolantFactoryMethodLinear=void 0;io.prototype.InterpolantFactoryMethodSmooth=void 0;class Vm extends Si{constructor(t,e,n,s){super(t,e,n,s)}}Vm.prototype.ValueTypeName="color";class ta extends Si{constructor(t,e,n,s){super(t,e,n,s)}}ta.prototype.ValueTypeName="number";class v_ extends no{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Qt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class ea extends Si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new v_(this.times,this.values,this.getValueSize(),t)}}ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;class so extends Si{constructor(t,e,n){super(t,e,n)}}so.prototype.ValueTypeName="string";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=Ko;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;class Hl extends Si{constructor(t,e,n,s){super(t,e,n,s)}}Hl.prototype.ValueTypeName="vector";class M_{constructor(t="",e=-1,n=[],s=jg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(b_(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Si.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=d_(l);l=Jd(l,1,h),c=Jd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ta(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function S_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ta;case"vector":case"vector2":case"vector3":case"vector4":return Hl;case"color":return Vm;case"quaternion":return ea;case"bool":case"boolean":return io;case"string":return so}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function b_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=S_(i.type);if(i.times===void 0){const n=[],s=[];f_(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),No(i.settings)&&(e.settings={inTangents:Es(i.settings.inTangents,Float32Array),outTangents:Es(i.settings.outTangents,Float32Array)}),e}const os={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Qd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qd(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class w_{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const T_=new w_;class ro{constructor(t){this.manager=t!==void 0?t:T_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ro.DEFAULT_MATERIAL_NAME="__DEFAULT";const ts={};class E_ extends Error{constructor(t,e){super(t),this.response=e}}class Hm extends ro{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=os.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ts[t]!==void 0){ts[t].push({onLoad:e,onProgress:n,onError:s});return}ts[t]=[],ts[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ts[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:S,value:M})=>{if(S)m.close();else{x+=M.byteLength;const v=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,_=h.length;w<_;w++){const b=h[w];b.onProgress&&b.onProgress(v)}m.enqueue(M),y()}},S=>{m.error(S)})}}});return new Response(g)}else throw new E_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{os.add(`file:${t}`,c);const h=ts[t];delete ts[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ts[t];if(h===void 0)throw this.manager.itemError(t),c;delete ts[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xr=new WeakMap;class A_ extends ro{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=os.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=jo("img");function l(){h(),e&&e(this);const u=xr.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),os.remove(`image:${t}`);const d=xr.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),os.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class R_ extends ro{constructor(t){super(t)}load(t,e,n,s){const r=new dn,o=new A_(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class tc extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class P_ extends tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Bc=new Ht,tf=new D,ef=new D;class Vu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qo,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ba=new D,Oa=new Qt,bi=new D;class Gm extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,Oa,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Oa,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ba,Oa,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Oa,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new D,nf=new Jt,sf=new Jt;class kn extends Gm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class C_ extends Vu{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=$r*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class L_ extends tc{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new C_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class I_ extends Vu{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class D_ extends tc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new I_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Hu extends Gm{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class N_ extends Vu{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gu extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new N_}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class zo{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Oc=new WeakMap;class F_ extends ro{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=os.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Oc.has(o)===!0?(s&&s(Oc.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return os.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Oc.set(l,c),os.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});os.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const yr=-90,vr=1;class jh extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(yr,vr,t,e);s.layers=this.layers,this.add(s);const r=new kn(yr,vr,t,e);r.layers=this.layers,this.add(r);const o=new kn(yr,vr,t,e);o.layers=this.layers,this.add(o);const a=new kn(yr,vr,t,e);a.layers=this.layers,this.add(a);const l=new kn(yr,vr,t,e);l.layers=this.layers,this.add(l);const c=new kn(yr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class U_ extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Wu="\\[\\]\\.:\\/",B_=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",O_="[^"+Wu.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",Xu),z_=/(WCOD+)?/.source.replace("WCOD",O_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),H_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),G_=new RegExp("^"+k_+z_+V_+H_+"$"),W_=["material","materials","bones","map"];class X_{constructor(t,e,n){const s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class be{constructor(t,e,n){this.path=e,this.parsedPath=n||be.parseTrackName(e),this.node=be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new be.Composite(t,e,n):new be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(t){const e=G_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);W_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}be.Composite=X_;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const rf=new Ht;class qu{constructor(t,e,n=0,s=1/0){this.ray=new rr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,n=[]){return Qh(t,this,n,e),n.sort(of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qh(t[s],this,n,e);return n.sort(of),n}}function of(i,t){return i.distance-t.distance}function Qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],t,e,!0)}}class q_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Kt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class af{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const lf=new D,ka=new D,Mr=new D,Sr=new D,kc=new D,$_=new D,Y_=new D;class hs{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){lf.subVectors(t,this.start),ka.subVectors(this.end,this.start);const n=ka.dot(ka);if(n===0)return 0;let r=ka.dot(lf)/n;return e&&(r=re(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=$_,n=Y_){const s=10000000000000001e-32;let r,o;const a=this.start,l=t.start,c=this.end,h=t.end;Mr.subVectors(c,a),Sr.subVectors(h,l),kc.subVectors(a,l);const u=Mr.dot(Mr),d=Sr.dot(Sr),f=Sr.dot(kc);if(u<=s&&d<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,o=f/d,o=re(o,0,1);else{const p=Mr.dot(kc);if(d<=s)o=0,r=re(-p/u,0,1);else{const x=Mr.dot(Sr),g=u*d-x*x;g!==0?r=re((x*f-p*d)/g,0,1):r=0,o=(x*r+f)/d,o<0?(o=0,r=re(-p/u,0,1)):o>1&&(o=1,r=re((x-p)/u,0,1))}}return e.copy(a).addScaledVector(Mr,r),n.copy(l).addScaledVector(Sr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class K_ extends Fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function cf(i,t,e,n){const s=J_(n);switch(e){case Mm:return i*t;case Eu:return i*t/s.components*s.byteLength;case Au:return i*t/s.components*s.byteLength;case tr:return i*t*2/s.components*s.byteLength;case Ru:return i*t*2/s.components*s.byteLength;case Sm:return i*t*3/s.components*s.byteLength;case _i:return i*t*4/s.components*s.byteLength;case Pu:return i*t*4/s.components*s.byteLength;case bl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:case Sh:return Math.max(i,16)*Math.max(t,8)/4;case yh:case Mh:return Math.max(i,8)*Math.max(t,8)/2;case bh:case wh:case Eh:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Th:case Fl:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J_(i){switch(i){case $n:case _m:return{byteLength:1,components:1};case Yo:case xm:case zi:return{byteLength:2,components:1};case wu:case Tu:return{byteLength:2,components:4};case ki:case bu:case ri:return{byteLength:4,components:1};case ym:case vm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sa}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sa);function Wm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Z_(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q_=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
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
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ox=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,Kx=`uniform sampler2D dfgLUT;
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
}`,Jx=`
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ay=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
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
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform float backgroundBlurriness;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,wv=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:j_,alphahash_pars_fragment:Q_,alphamap_fragment:tx,alphamap_pars_fragment:ex,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:sx,aomap_pars_fragment:rx,batching_pars_vertex:ox,batching_vertex:ax,begin_vertex:lx,beginnormal_vertex:cx,bsdfs:hx,iridescence_fragment:ux,bumpmap_pars_fragment:dx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:_x,color_pars_fragment:xx,color_pars_vertex:yx,color_vertex:vx,common:Mx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:bx,displacementmap_vertex:wx,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ex,colorspace_fragment:Ax,colorspace_pars_fragment:Rx,envmap_fragment:Px,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Lx,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Nx,fog_pars_vertex:Fx,fog_fragment:Ux,fog_pars_fragment:Bx,gradientmap_pars_fragment:Ox,lightmap_pars_fragment:kx,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Hx,lights_toon_fragment:Wx,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:$x,lights_physical_fragment:Yx,lights_physical_pars_fragment:Kx,lights_fragment_begin:Jx,lights_fragment_maps:Zx,lights_fragment_end:jx,lightprobes_pars_fragment:Qx,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:oy,map_particle_pars_fragment:ay,metalnessmap_fragment:ly,metalnessmap_pars_fragment:cy,morphinstance_vertex:hy,morphcolor_vertex:uy,morphnormal_vertex:dy,morphtarget_pars_vertex:fy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:_y,normal_pars_vertex:xy,normal_vertex:yy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:by,iridescence_pars_fragment:wy,opaque_fragment:Ty,packing:Ey,premultiplied_alpha_fragment:Ay,project_vertex:Ry,dithering_fragment:Py,dithering_pars_fragment:Cy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Fy,shadowmask_pars_fragment:Uy,skinbase_vertex:By,skinning_pars_vertex:Oy,skinning_vertex:ky,skinnormal_vertex:zy,specularmap_fragment:Vy,specularmap_pars_fragment:Hy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:$y,uv_pars_vertex:Yy,uv_vertex:Ky,worldpos_vertex:Jy,background_vert:Zy,background_frag:jy,backgroundCube_vert:Qy,backgroundCube_frag:tv,cube_vert:ev,cube_frag:nv,depth_vert:iv,depth_frag:sv,distance_vert:rv,distance_frag:ov,equirect_vert:av,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:dv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:_v,meshnormal_frag:xv,meshphong_vert:yv,meshphong_frag:vv,meshphysical_vert:Mv,meshphysical_frag:Sv,meshtoon_vert:bv,meshtoon_frag:wv,points_vert:Tv,points_frag:Ev,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Pv,sprite_frag:Cv},Ut={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Di={basic:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Dn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Dn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Dn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Dn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Dn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Dn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Dn([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Dn([Ut.lights,Ut.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Di.physical={uniforms:Dn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const za={r:0,b:0,g:0},Lv=new Ht,Xm=new ae;Xm.set(-1,0,0,0,1,0,0,0,1);function Iv(i,t,e,n,s,r){const o=new ne(0);let a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const M=y.backgroundBlurriness>0;S=t.get(S,M)}return S}function p(y){let S=!1;const M=f(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),S=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){const M=f(S);M&&M.isCubeTexture?(c===void 0&&(c=new Ue(new ra(1,1,1),new nr({name:"BackgroundCubeMaterial",uniforms:Kr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=fe.getTransfer(M.colorSpace)!==Se,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ue(new oa(2,2),new nr({name:"BackgroundMaterial",uniforms:Kr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,S){y.getRGB(za,km(i)),e.buffers.color.setClear(za.r,za.g,za.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Dv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(A,R,I,C,P){let N=!1;const U=u(A,C,I,R);r!==U&&(r=U,c(r.object)),N=f(A,C,I,P),N&&p(A,C,I,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(A,R,I,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,R,I,C){const P=C.wireframe===!0;let N=n[R.id];N===void 0&&(N={},n[R.id]=N);const U=A.isInstancedMesh===!0?A.id:0;let O=N[U];O===void 0&&(O={},N[U]=O);let k=O[I.id];k===void 0&&(k={},O[I.id]=k);let H=k[P];return H===void 0&&(H=d(l()),k[P]=H),H}function d(A){const R=[],I=[],C=[];for(let P=0;P<e;P++)R[P]=0,I[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,R,I,C){const P=r.attributes,N=R.attributes;let U=0;const O=I.getAttributes();for(const k in O)if(O[k].location>=0){const V=P[k];let X=N[k];if(X===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function p(A,R,I,C){const P={},N=R.attributes;let U=0;const O=I.getAttributes();for(const k in O)if(O[k].location>=0){let V=N[k];V===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(V=A.instanceColor));const X={};X.attribute=V,V&&V.data&&(X.data=V.data),P[k]=X,U++}r.attributes=P,r.attributesNum=U,r.index=C}function x(){const A=r.newAttributes;for(let R=0,I=A.length;R<I;R++)A[R]=0}function g(A){m(A,0)}function m(A,R){const I=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;I[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),P[A]!==R&&(i.vertexAttribDivisor(A,R),P[A]=R)}function y(){const A=r.newAttributes,R=r.enabledAttributes;for(let I=0,C=R.length;I<C;I++)R[I]!==A[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function S(A,R,I,C,P,N,U){U===!0?i.vertexAttribIPointer(A,R,I,P,N):i.vertexAttribPointer(A,R,I,C,P,N)}function M(A,R,I,C){x();const P=C.attributes,N=I.getAttributes(),U=R.defaultAttributeValues;for(const O in N){const k=N[O];if(k.location>=0){let H=P[O];if(H===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){const V=H.normalized,X=H.itemSize,st=t.get(H);if(st===void 0)continue;const W=st.buffer,Z=st.type,ct=st.bytesPerElement,wt=Z===i.INT||Z===i.UNSIGNED_INT||H.gpuType===bu;if(H.isInterleavedBufferAttribute){const dt=H.data,ut=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Lt=H.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt,dt.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)g(k.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Pt=0;Pt<k.locationSize;Pt++)S(k.location+Pt,X/k.locationSize,Z,V,ut*ct,(Lt+X/k.locationSize*Pt)*ct,wt)}else{if(H.isInstancedBufferAttribute){for(let dt=0;dt<k.locationSize;dt++)m(k.location+dt,H.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let dt=0;dt<k.locationSize;dt++)S(k.location+dt,X/k.locationSize,Z,V,X*ct,X/k.locationSize*dt*ct,wt)}}else if(U!==void 0){const V=U[O];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(k.location,V);break;case 3:i.vertexAttrib3fv(k.location,V);break;case 4:i.vertexAttrib4fv(k.location,V);break;default:i.vertexAttrib1fv(k.location,V)}}}}y()}function v(){E();for(const A in n){const R=n[A];for(const I in R){const C=R[I];for(const P in C){const N=C[P];for(const U in N)h(N[U].object),delete N[U];delete C[P]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const R=n[A.id];for(const I in R){const C=R[I];for(const P in C){const N=C[P];for(const U in N)h(N[U].object),delete N[U];delete C[P]}}delete n[A.id]}function _(A){for(const R in n){const I=n[R];for(const C in I){const P=I[C];if(P[A.id]===void 0)continue;const N=P[A.id];for(const U in N)h(N[U].object),delete N[U];delete P[A.id]}}}function b(A){for(const R in n){const I=n[R],C=A.isInstancedMesh===!0?A.id:0,P=I[C];if(P!==void 0){for(const N in P){const U=P[N];for(const O in U)h(U[O].object),delete U[O];delete P[N]}delete I[C],Object.keys(I).length===0&&delete n[R]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Nv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==_i&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const b=_===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$n&&_!==ri&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:v,samples:w}}function Uv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Xn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,S=y*4;let M=m.clippingState||null;l.value=M,M=h(p,d,S,f);for(let v=0;v!==S;++v)M[v]=e[v];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,M=f;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class $u extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Um(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ra(5,5,5),r=new nr({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:zr});r.uniforms.tEquirect.value=e;const o=new Ue(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=xn),new jh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const hf=256,Bv=3,Ov=20,qm=256,$m=16,kv=3,zv=new D,Vv=new ne;class Gl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jh(1,10,null),this._boxMesh=new Ue(new ra(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=zv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vv));const g=new jh(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hf,Pm(t))}_fromTexture(t,e){t.mapping===Wr||t.mapping===$o?this._setSize(t.image.length===0?hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=uf(t,!1,!1),n=Math.log2(t)-Bv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Wr||t.mapping===$o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hv(),this._integrationMaterial=Gv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$m);for(let o=0;o<=n;o++){const a=Gl.lodToRoughness(o,n);if(o>n-kv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(qm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function uf(i,t,e){return new $u(i,{minFilter:Fi,generateMipmaps:t,type:zi,colorSpace:Zn,depthBuffer:e})}function aa(i,t,e){return new nr({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Nn,blending:zr,depthTest:!1,depthWrite:!1})}function Hv(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qm}u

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
	`)}function Gv(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$m}},`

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
	`)}function Wv(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ov}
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
	`)}function df(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===hc||f===uc)if(t.has(d)){const p=t.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new $u(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===hc||f===uc,x=f===Wr||f===$o;if(p||x){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Gl(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Gl(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===hc?d.mapping=Wr:f===uc&&(d.mapping=$o),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function qv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?Dm:Im,M=new S(Math.ceil(y/3)*6,1),v=M.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,E=0;b<y;b+=3){const T=_[b+0],A=_[b+1],R=_[b+2];v[E++]=T,v[E++]=A,v[E++]=A,v[E++]=R,v[E++]=R,v[E++]=T}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){const E=_+0,T=_+1,A=_+2;v[b++]=E,v[b++]=T,v[b++]=T,v[b++]=A,v[b++]=A,v[b++]=E}}M.version=m;const w=r.get(p);w&&t.remove(w),r.set(p,M)}function d(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Yv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jv(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let E=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,v=1;M>t.maxTextureSize&&(v=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*v*4*u),_=new Cm(w,M,v,u);_.type=ri,_.needsUpdate=!0;const b=S*4;for(let T=0;T<u;T++){const A=g[T],R=m[T],I=y[T],C=M*v*4*T;for(let P=0;P<A.count;P++){const N=P*b;f===!0&&(s.fromBufferAttribute(A,P),w[C+N+0]=s.x,w[C+N+1]=s.y,w[C+N+2]=s.z,w[C+N+3]=0),p===!0&&(s.fromBufferAttribute(R,P),w[C+N+4]=s.x,w[C+N+5]=s.y,w[C+N+6]=s.z,w[C+N+7]=0),x===!0&&(s.fromBufferAttribute(I,P),w[C+N+8]=s.x,w[C+N+9]=s.y,w[C+N+10]=s.z,w[C+N+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Jt(M,v)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zv(i,t,e,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const jv={[cm]:"LINEAR_TONE_MAPPING",[hm]:"REINHARD_TONE_MAPPING",[um]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[fm]:"AGX_TONE_MAPPING",[pm]:"NEUTRAL_TONE_MAPPING",[dm]:"CUSTOM_TONE_MAPPING"};function Qv(i,t,e,n,s,r){const o=new Ui(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new ze;h.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yn([0,2,0,0,2,0],2));const u=new c_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,u),f=new Hu(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,y=null,S=[],M=!1;this.setSize=function(v,w){o.setSize(v,w),a!==null&&a.setSize(v,w),l!==null&&l.setSize(v,w);for(let _=0;_<S.length;_++){const b=S[_];b.setSize&&b.setSize(v,w)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;const w=o.width,_=o.height;S.length>0&&a===null&&(a=new Ui(w,_,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(w,_,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&S.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Yr(w,_),r===!0&&(c.format=Cs,c.type=qr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<S.length;E++){const T=S[E];T.setSize&&T.setSize(w,_),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(v,w){if(g||v.toneMapping===as&&S.length===0)return!1;if(y=w,w!==null){const _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=as,!0},this.hasRenderPass=function(){return M},this.end=function(v,w){v.toneMapping=m,g=!0;let _=o,b=a;for(let E=0;E<S.length;E++){const T=S[E];T.enabled!==!1&&(T.render(v,b,_,w),T.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,u.defines={},fe.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");const E=jv[x];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(y),v.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Ym=new dn,Km=new Yr(1,1),Jm=new Bm(1),Zm=new Cm,jm=new D0,Qm=new Um,pf=[],mf=[],gf=new Float32Array(16),_f=new Float32Array(9),xf=new Float32Array(4);function oo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function eM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function nM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function iM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function sM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),on(e,n)}}function rM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),on(e,n)}}function oM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),on(e,n)}}function aM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function cM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function hM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function uM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function fM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function pM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=Em,i.needsUpdate=!0),i}function mM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(Km):r=Ym,e.setTexture2D(t||r,s)}function gM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jm,s)}function _M(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(Jm):r=Qm,e.setTextureCube(t||r,s)}function xM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zm,s)}function yM(i){switch(i){case 5126:return tM;case 35664:return eM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return xM}}function vM(i,t){i.uniform1fv(this.addr,t)}function MM(i,t){const e=oo(t,this.size,2);i.uniform2fv(this.addr,e)}function SM(i,t){const e=oo(t,this.size,3);i.uniform3fv(this.addr,e)}function bM(i,t){const e=oo(t,this.size,4);i.uniform4fv(this.addr,e)}function wM(i,t){const e=oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function TM(i,t){const e=oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function EM(i,t){const e=oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function AM(i,t){i.uniform1iv(this.addr,t)}function RM(i,t){i.uniform2iv(this.addr,t)}function PM(i,t){i.uniform3iv(this.addr,t)}function CM(i,t){i.uniform4iv(this.addr,t)}function LM(i,t){i.uniform1uiv(this.addr,t)}function IM(i,t){i.uniform2uiv(this.addr,t)}function DM(i,t){i.uniform3uiv(this.addr,t)}function NM(i,t){i.uniform4uiv(this.addr,t)}function FM(i,t,e){const n=this.cache,s=t.length,r=ec(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(Km):o=Ym;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function UM(i,t,e){const n=this.cache,s=t.length,r=ec(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jm,r[o])}function BM(i,t,e){const n=this.cache,s=t.length,r=ec(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(Jm):o=Qm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function OM(i,t,e){const n=this.cache,s=t.length,r=ec(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zm,r[o])}function kM(i){switch(i){case 5126:return vM;case 35664:return MM;case 35665:return SM;case 35666:return bM;case 35674:return wM;case 35675:return TM;case 35676:return EM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return PM;case 35669:case 35673:return CM;case 5125:return LM;case 36294:return IM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return OM}}class zM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yM(e.type)}}class VM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kM(e.type)}}class HM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const zc=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function GM(i,t,e){const n=i.name,s=n.length;for(zc.lastIndex=0;;){const r=zc.exec(n),o=zc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(e,c===void 0?new zM(a,i,t):new VM(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new HM(a),yf(e,u)),e=u}}}class Al{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);GM(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const WM=37297;let XM=0;function qM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Mf=new ae;function $M(i){fe._getMatrix(Mf,fe.workingColorSpace,i);const t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Bl:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+qM(i.getShaderSource(t),a)}else return r}function YM(i,t){const e=$M(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const KM={[cm]:"Linear",[hm]:"Reinhard",[um]:"Cineon",[Su]:"ACESFilmic",[fm]:"AgX",[pm]:"Neutral",[dm]:"Custom"};function JM(i,t){const e=KM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Va=new D;function ZM(){fe.getLuminanceCoefficients(Va);const i=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function QM(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tS(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function bf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const eS=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(eS,nS)}function nS(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tu(e)}const iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(iS,sS)}function sS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const rS={[Ml]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function oS(i){return rS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const aS={[$o]:"ENVMAP_MODE_REFRACTION"};function lS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":aS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cS={[lm]:"ENVMAP_BLENDING_MULTIPLY",[Kg]:"ENVMAP_BLENDING_MIX",[Jg]:"ENVMAP_BLENDING_ADD"};function hS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cS[i.combine]||"ENVMAP_BLENDING_NONE"}function uS(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=oS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lS(e),u=hS(e),d=jM(e),f=QM(r),p=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(x=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?ce.tonemapping_pars_fragment:"",e.toneMapping!==as?JM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,YM("linearToOutputTexel",e.outputColorSpace),ZM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=tu(o),o=bf(o,e),o=wf(o,e),a=tu(a),a=bf(a,e),a=wf(a,e),o=Tf(o),a=Tf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+x+o,S=m+g+a,M=vf(s,s.VERTEX_SHADER,y),v=vf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,v),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){const A=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(v)||"",C=A.trim(),P=R.trim(),N=I.trim();let U=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,v);else{const k=Sf(s,M,"vertex"),H=Sf(s,v,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+k+`
`+H)}else C!==""?Kt("WebGLProgram: Program Info Log:",C):(P===""||N==="")&&(O=!1);O&&(T.diagnostics={runnable:U,programLog:C,vertexShader:{log:P,prefix:x},fragmentShader:{log:N,prefix:g}})}s.deleteShader(M),s.deleteShader(v),_=new Al(s,p),b=tS(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,WM)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=XM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=v,this}let dS=0;class fS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new pS(t),e.set(t,n)),n}}class pS{constructor(t){this.id=dS++,this.code=t,this.usedTimes=0}}function mS(i){return i===tr||i===Fl||i===Ul}function gS(i,t,e,n,s,r){const o=new Nu,a=new fS,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,E,T,A,R){const I=T.fog,C=A.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||P,N),O=d[_.type];let k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=H!==void 0?H.length:0;let X=0;C.morphAttributes.position!==void 0&&(X=1),C.morphAttributes.normal!==void 0&&(X=2),C.morphAttributes.color!==void 0&&(X=3);let st,W,Z,ct;if(O){const Ct=Di[O];st=Ct.vertexShader,W=Ct.fragmentShader}else{st=_.vertexShader,W=_.fragmentShader;const Ct=a.getVertexShaderStage(_),pe=a.getFragmentShaderStage(_);a.update(_,Ct,pe),Z=Ct.id,ct=pe.id}const wt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),ut=A.isInstancedMesh===!0,Lt=A.isBatchedMesh===!0,Pt=!!_.map,zt=!!_.matcap,jt=!!U,Bt=jt&&U.isPMREMTexture===!0,te=!!_.aoMap,rt=!!_.lightMap,ot=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,xt=!!_.displacementMap,vt=!!_.emissiveMap,$=!!_.metalnessMap,mt=!!_.roughnessMap,_t=_.anisotropy>0,z=_.clearcoat>0,Nt=_.diffuseRoughness>0,Et=_.dispersion>0,Vt=_.retroreflectivity>0,ft=_.iridescence>0,Zt=_.sheen>0,Tt=_.transmission>0,It=_t&&!!_.anisotropyMap,B=z&&!!_.clearcoatMap,L=z&&!!_.clearcoatNormalMap,Y=z&&!!_.clearcoatRoughnessMap,ht=Nt&&!!_.diffuseRoughnessMap,at=ft&&!!_.iridescenceMap,St=ft&&!!_.iridescenceThicknessMap,bt=Zt&&!!_.sheenColorMap,tt=Zt&&!!_.sheenRoughnessMap,et=!!_.specularMap,Mt=!!_.specularColorMap,G=!!_.specularIntensityMap,lt=Tt&&!!_.transmissionMap,nt=Tt&&!!_.thicknessMap,Rt=!!_.gradientMap,yt=!!_.alphaMap,gt=_.alphaTest>0,qt=!!_.alphaHash,ie=!!_.extensions;let At=as;_.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(At=i.toneMapping);const Yt=Bt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,se={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:W,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Lt,batchingColor:Lt&&A._colorsTexture!==null,instancing:ut,instancingColor:ut&&A.instanceColor!==null,instancingMorph:ut&&A.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:zt,envMap:jt,envMapMode:jt&&U.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?Yt.length-1:null,envMapSize:Bt?Yt[0].width:null,aoMap:te,lightMap:rt,bumpMap:ot,normalMap:pt,displacementMap:xt,emissiveMap:vt,normalMapObjectSpace:pt&&_.normalMapType===e0,normalMapTangentSpace:pt&&_.normalMapType===Jh,packedNormalMap:pt&&_.normalMapType===Jh&&mS(_.normalMap.format),metalnessMap:$,roughnessMap:mt,anisotropy:_t,anisotropyMap:It,clearcoat:z,clearcoatMap:B,clearcoatNormalMap:L,clearcoatRoughnessMap:Y,diffuseRoughness:Nt,diffuseRoughnessMap:ht,dispersion:Et,retroreflection:Vt,iridescence:ft,iridescenceMap:at,iridescenceThicknessMap:St,sheen:Zt,sheenColorMap:bt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:Mt,specularIntensityMap:G,transmission:Tt,transmissionMap:lt,thicknessMap:nt,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===Bo&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:gt,alphaHash:qt,combine:_.combine,mapUv:Pt&&f(_.map.channel),aoMapUv:te&&f(_.aoMap.channel),lightMapUv:rt&&f(_.lightMap.channel),bumpMapUv:ot&&f(_.bumpMap.channel),normalMapUv:pt&&f(_.normalMap.channel),displacementMapUv:xt&&f(_.displacementMap.channel),emissiveMapUv:vt&&f(_.emissiveMap.channel),metalnessMapUv:$&&f(_.metalnessMap.channel),roughnessMapUv:mt&&f(_.roughnessMap.channel),anisotropyMapUv:It&&f(_.anisotropyMap.channel),clearcoatMapUv:B&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:L&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(_.sheenRoughnessMap.channel),specularMapUv:et&&f(_.specularMap.channel),specularColorMapUv:Mt&&f(_.specularColorMap.channel),specularIntensityMapUv:G&&f(_.specularIntensityMap.channel),transmissionMapUv:lt&&f(_.transmissionMap.channel),thicknessMapUv:nt&&f(_.thicknessMap.channel),alphaMapUv:yt&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(pt||_t),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Pt||yt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qn,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){const b=d[_.type];let E;if(b){const T=Di[b];E=o_.clone(T.uniforms)}else E=_.uniforms;return E}function S(_,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new uS(i,b,_,s),c.push(E),h.set(b,E)),E}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:v,programs:c,dispose:w}}function _S(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);const S=a(d,f,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,x,g,m){const y=a(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||xS),n.length>1&&n.sort(f||Af),s.length>1&&s.sort(f||Af)}function u(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function yS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ne};break;case"SpotLight":e={position:new D,direction:new D,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function MS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let SS=0;function bS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wS(i){const t=new vS,e=MS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Ht,o=new Ht;function a(c){let h=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,S=0,M=0,v=0,w=0,_=0,b=0,E=0,T=0;c.sort(bS);for(let R=0,I=c.length;R<I;R++){const C=c[R],P=C.color,N=C.intensity,U=C.distance;let O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===tr?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],N);T++}else if(C.isSunLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,V=e.get(C);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=O;const X=H.getViewportCount();for(let st=0;st<X;st++)n.sunShadowMatrix[x+st]=H.getMatrix(st),n.sunShadowCascade[x+st]=H._cascadeData[st];x+=X,p++}n.sun[f]=k,f++}else if(C.isDirectionalLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,V=e.get(C);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=C.shadow.matrix,v++}n.directional[g]=k,g++}else if(C.isSpotLight){const k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(N),k.distance=U,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[y]=k;const H=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,H.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[y]=H.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=O,_++}y++}else if(C.isRectAreaLight){const k=t.get(C);k.color.copy(P).multiplyScalar(N),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=k,S++}else if(C.isPointLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const H=C.shadow,V=e.get(C);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=k,m++}else if(C.isHemisphereLight){const k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(N),k.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[M]=k,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==v||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=v,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=T,n.version=SS++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){const M=c[y];if(M.isSunLight){const v=n.sun[u];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Pf(i){const t=new wS(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function TS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Pf(i),t.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ES=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AS=`uniform sampler2D shadow_pass;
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
}`,RS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],PS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Cf=new Ht,yo=new D,Vc=new D;function CS(i,t,e){let n=new Qo;const s=new Jt,r=new Jt,o=new Pe,a=new h_,l=new u_,c={},h=e.maxTextureSize,u={[yi]:Nn,[Nn]:yi,[qn]:qn},d=new nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:ES,fragmentShader:AS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ze;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ue(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let m=this.type;this.render=function(w,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===rm&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ml);const E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(zr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=m!==this.type;I&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=w.length;C<P;C++){const N=w[C],U=N.shadow;if(U===void 0){Kt("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const O=U.getFrameExtents();s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y));const k=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Io){if(N.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ui(s.x,s.y,{format:tr,type:zi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new Yr(s.x,s.y,ri),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Ds,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn}else N.isPointLight?(U.map=new $u(s.x),U.map.depthTexture=new Bm(s.x,ki)):(U.map=new Ui(s.x,s.y),U.map.depthTexture=new Yr(s.x,s.y,ki)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Ds,this.type===Ml?(U.map.depthTexture.compareFunction=k?Tm:wm,U.map.depthTexture.minFilter=xn,U.map.depthTexture.magFilter=xn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,b);const V=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let X=0;X<H;X++){const st=U.getCamera(X);if(N.isPointLight){const W=U.camera,Z=U.matrix,ct=N.distance||W.far;ct!==W.far&&(W.far=ct,W.updateProjectionMatrix()),yo.setFromMatrixPosition(N.matrixWorld),W.position.copy(yo),Vc.copy(W.position),Vc.add(RS[X]),W.up.copy(PS[X]),W.lookAt(Vc),W.updateMatrixWorld(),Z.makeTranslation(-yo.x,-yo.y,-yo.z),Cf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Cf,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,X),i.clear();else{X===0&&(i.setRenderTarget(U.map),i.clear());const W=U.getViewport(X);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(o)}n=U.getFrustum(X),M(_,b,st,N,V,this.type)}U.isPointLightShadow!==!0&&this.type===Io&&y(U,b),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,T,A)};function y(w,_){const b=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ui(s.x,s.y,{format:tr,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function S(w,_,b,E){let T=null;const A=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)T=A;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const R=T.uuid,I=_.uuid;let C=c[R];C===void 0&&(C={},c[R]=C);let P=C[I];P===void 0&&(P=T.clone(),C[I]=P,_.addEventListener("dispose",v)),T=P}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Io?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const R=i.properties.get(T);R.light=b}return T}function M(w,_,b,E,T,A){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Io)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const C=t.update(w),P=w.material;if(Array.isArray(P)){const N=C.groups;for(let U=0,O=N.length;U<O;U++){const k=N[U],H=P[k.materialIndex];if(H&&H.visible){const V=S(w,H,E,A);w.onBeforeShadow(i,w,_,b,C,V,k),i.renderBufferDirect(b,null,C,V,w,k),w.onAfterShadow(i,w,_,b,C,V,k)}}}else if(P.visible){const N=S(w,P,E,A);w.onBeforeShadow(i,w,_,b,C,N,null),i.renderBufferDirect(b,null,C,N,w,null),w.onAfterShadow(i,w,_,b,C,N,null)}}const I=w.children;for(let C=0,P=I.length;C<P;C++)M(I[C],_,b,E,T,A)}function v(w){w.target.removeEventListener("dispose",v);for(const b in c){const E=c[b],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function LS(i,t){function e(){let G=!1;const lt=new Pe;let nt=null;const Rt=new Pe(0,0,0,0);return{setMask:function(yt){nt!==yt&&!G&&(i.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){G=yt},setClear:function(yt,gt,qt,ie,At){At===!0&&(yt*=ie,gt*=ie,qt*=ie),lt.set(yt,gt,qt,ie),Rt.equals(lt)===!1&&(i.clearColor(yt,gt,qt,ie),Rt.copy(lt))},reset:function(){G=!1,nt=null,Rt.set(-1,0,0,0)}}}function n(){let G=!1,lt=!1,nt=null,Rt=null,yt=null;return{setReversed:function(gt){if(lt!==gt){const qt=t.get("EXT_clip_control");gt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),lt=gt;const ie=yt;yt=null,this.setClear(ie)}},getReversed:function(){return lt},setTest:function(gt){gt?dt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!G&&(i.depthMask(gt),nt=gt)},setFunc:function(gt){if(lt&&(gt=d0[gt]),Rt!==gt){switch(gt){case dh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case ph:i.depthFunc(i.LESS);break;case qo:i.depthFunc(i.LEQUAL);break;case mh:i.depthFunc(i.EQUAL);break;case gh:i.depthFunc(i.GEQUAL);break;case _h:i.depthFunc(i.GREATER);break;case xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=gt}},setLocked:function(gt){G=gt},setClear:function(gt){yt!==gt&&(yt=gt,lt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){G=!1,nt=null,Rt=null,yt=null,lt=!1}}}function s(){let G=!1,lt=null,nt=null,Rt=null,yt=null,gt=null,qt=null,ie=null,At=null;return{setTest:function(Yt){G||(Yt?dt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Yt){lt!==Yt&&!G&&(i.stencilMask(Yt),lt=Yt)},setFunc:function(Yt,se,Ct){(nt!==Yt||Rt!==se||yt!==Ct)&&(i.stencilFunc(Yt,se,Ct),nt=Yt,Rt=se,yt=Ct)},setOp:function(Yt,se,Ct){(gt!==Yt||qt!==se||ie!==Ct)&&(i.stencilOp(Yt,se,Ct),gt=Yt,qt=se,ie=Ct)},setLocked:function(Yt){G=Yt},setClear:function(Yt){At!==Yt&&(i.clearStencil(Yt),At=Yt)},reset:function(){G=!1,lt=null,nt=null,Rt=null,yt=null,gt=null,qt=null,ie=null,At=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,S=null,M=null,v=null,w=null,_=null,b=new ne(0,0,0),E=0,T=!1,A=null,R=null,I=null,C=null,P=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,O=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=O>=2);let H=null,V={};const X=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),W=new Pe().fromArray(X),Z=new Pe().fromArray(st);function ct(G,lt,nt,Rt){const yt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(G,gt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<nt;qt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(lt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return gt}const wt={};wt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(qo),ot(!1),pt(cd),dt(i.CULL_FACE),te(zr);function dt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ut(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Lt(G,lt){return d[G]!==lt?(i.bindFramebuffer(G,lt),d[G]=lt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Pt(G,lt){let nt=p,Rt=!1;if(G){nt=f.get(lt),nt===void 0&&(nt=[],f.set(lt,nt));const yt=G.textures;if(nt.length!==yt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,qt=yt.length;gt<qt;gt++)nt[gt]=i.COLOR_ATTACHMENT0+gt;nt.length=yt.length,Rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(nt)}function zt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}const jt={[Fr]:i.FUNC_ADD,[Ig]:i.FUNC_SUBTRACT,[Dg]:i.FUNC_REVERSE_SUBTRACT};jt[Ng]=i.MIN,jt[Fg]=i.MAX;const Bt={[Ug]:i.ZERO,[Bg]:i.ONE,[Og]:i.SRC_COLOR,[om]:i.SRC_ALPHA,[Wg]:i.SRC_ALPHA_SATURATE,[Hg]:i.DST_COLOR,[zg]:i.DST_ALPHA,[kg]:i.ONE_MINUS_SRC_COLOR,[am]:i.ONE_MINUS_SRC_ALPHA,[Gg]:i.ONE_MINUS_DST_COLOR,[Vg]:i.ONE_MINUS_DST_ALPHA,[Xg]:i.CONSTANT_COLOR,[qg]:i.ONE_MINUS_CONSTANT_COLOR,[$g]:i.CONSTANT_ALPHA,[Yg]:i.ONE_MINUS_CONSTANT_ALPHA};function te(G,lt,nt,Rt,yt,gt,qt,ie,At,Yt){if(G===zr){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),G!==Lg){if(G!==m||Yt!==T){if((y!==Fr||v!==Fr)&&(i.blendEquation(i.FUNC_ADD),y=Fr,v=Fr),Yt)switch(G){case Bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hd:i.blendFunc(i.ONE,i.ONE);break;case ud:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",G);break}else switch(G){case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ud:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",G);break}S=null,M=null,w=null,_=null,b.set(0,0,0),E=0,m=G,T=Yt}return}yt=yt||lt,gt=gt||nt,qt=qt||Rt,(lt!==y||yt!==v)&&(i.blendEquationSeparate(jt[lt],jt[yt]),y=lt,v=yt),(nt!==S||Rt!==M||gt!==w||qt!==_)&&(i.blendFuncSeparate(Bt[nt],Bt[Rt],Bt[gt],Bt[qt]),S=nt,M=Rt,w=gt,_=qt),(ie.equals(b)===!1||At!==E)&&(i.blendColor(ie.r,ie.g,ie.b,At),b.copy(ie),E=At),m=G,T=!1}function rt(G,lt){G.side===qn?ut(i.CULL_FACE):dt(i.CULL_FACE);let nt=G.side===Nn;lt&&(nt=!nt),ot(nt),G.blending===Bo&&G.transparent===!1?te(zr):te(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const Rt=G.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),vt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function pt(G){G!==Pg?(dt(i.CULL_FACE),G!==R&&(G===cd?i.cullFace(i.BACK):G===Cg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),R=G}function xt(G){G!==I&&(U&&i.lineWidth(G),I=G)}function vt(G,lt,nt){G?(dt(i.POLYGON_OFFSET_FILL),(C!==lt||P!==nt)&&(C=lt,P=nt,o.getReversed()&&(lt=-lt,nt=-nt),i.polygonOffset(lt,nt))):ut(i.POLYGON_OFFSET_FILL)}function $(G){G?dt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function mt(G){G===void 0&&(G=i.TEXTURE0+N-1),H!==G&&(i.activeTexture(G),H=G)}function _t(G,lt,nt){nt===void 0&&(H===null?nt=i.TEXTURE0+N-1:nt=H);let Rt=V[nt];Rt===void 0&&(Rt={type:void 0,texture:void 0},V[nt]=Rt),(Rt.type!==G||Rt.texture!==lt)&&(H!==nt&&(i.activeTexture(nt),H=nt),i.bindTexture(G,lt||wt[G]),Rt.type=G,Rt.texture=lt)}function z(){const G=V[H];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function ft(){try{i.texSubImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function It(){try{i.texStorage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function B(){try{i.texStorage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function L(){try{i.texImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function Y(){try{i.texImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function ht(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function at(G,lt){u[G]!==lt&&(i.pixelStorei(G,lt),u[G]=lt)}function St(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function bt(G){Z.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Z.copy(G))}function tt(G,lt){let nt=c.get(lt);nt===void 0&&(nt=new WeakMap,c.set(lt,nt));let Rt=nt.get(G);Rt===void 0&&(Rt=i.getUniformBlockIndex(lt,G.name),i.uniformBlockBinding(lt,Rt,Rt),nt.set(G,Rt))}function et(G,lt,nt){const yt=c.get(lt).get(G);l[yt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,V={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,S=null,M=null,v=null,w=null,_=null,b=new ne(0,0,0),E=0,T=!1,A=null,R=null,I=null,C=null,P=null,W.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:ut,bindFramebuffer:Lt,drawBuffers:Pt,useProgram:zt,setBlending:te,setMaterial:rt,setFlipSided:ot,setCullFace:pt,setLineWidth:xt,setPolygonOffset:vt,setScissorTest:$,activeTexture:mt,bindTexture:_t,unbindTexture:z,compressedTexImage2D:Nt,compressedTexImage3D:Et,texImage2D:L,texImage3D:Y,pixelStorei:at,getParameter:ht,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:It,texStorage3D:B,texSubImage2D:Vt,texSubImage3D:ft,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Tt,scissor:St,viewport:bt,reset:Mt}}function IS(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,L){return g?new OffscreenCanvas(B,L):jo("canvas")}function y(B,L,Y){let ht=1;const at=It(B);if((at.width>Y||at.height>Y)&&(ht=Y/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const St=Math.floor(ht*at.width),bt=Math.floor(ht*at.height);d===void 0&&(d=m(St,bt));const tt=L?m(St,bt):d;return tt.width=St,tt.height=bt,tt.getContext("2d").drawImage(B,0,0,St,bt),Kt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+St+"x"+bt+")."),tt}else return"data"in B&&Kt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),B;return B}function S(B){return B.generateMipmaps}function M(B){i.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(B,L,Y,ht,at,St=!1){if(B!==null){if(i[B]!==void 0)return i[B];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let bt;ht&&(bt=t.get("EXT_texture_norm16"),bt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=L;if(L===i.RED&&(Y===i.FLOAT&&(tt=i.R32F),Y===i.HALF_FLOAT&&(tt=i.R16F),Y===i.UNSIGNED_BYTE&&(tt=i.R8),Y===i.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),Y===i.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),L===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.R8UI),Y===i.UNSIGNED_SHORT&&(tt=i.R16UI),Y===i.UNSIGNED_INT&&(tt=i.R32UI),Y===i.BYTE&&(tt=i.R8I),Y===i.SHORT&&(tt=i.R16I),Y===i.INT&&(tt=i.R32I)),L===i.RG&&(Y===i.FLOAT&&(tt=i.RG32F),Y===i.HALF_FLOAT&&(tt=i.RG16F),Y===i.UNSIGNED_BYTE&&(tt=i.RG8),Y===i.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),Y===i.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Y===i.UNSIGNED_INT&&(tt=i.RG32UI),Y===i.BYTE&&(tt=i.RG8I),Y===i.SHORT&&(tt=i.RG16I),Y===i.INT&&(tt=i.RG32I)),L===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Y===i.UNSIGNED_INT&&(tt=i.RGB32UI),Y===i.BYTE&&(tt=i.RGB8I),Y===i.SHORT&&(tt=i.RGB16I),Y===i.INT&&(tt=i.RGB32I)),L===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Y===i.BYTE&&(tt=i.RGBA8I),Y===i.SHORT&&(tt=i.RGBA16I),Y===i.INT&&(tt=i.RGBA32I)),L===i.RGB&&(Y===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),Y===i.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),L===i.RGBA){const et=St?Bl:fe.getTransfer(at);Y===i.FLOAT&&(tt=i.RGBA32F),Y===i.HALF_FLOAT&&(tt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(tt=et===Se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),Y===i.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(B,L){let Y;return B?L===null||L===ki||L===qr?Y=i.DEPTH24_STENCIL8:L===ri?Y=i.DEPTH32F_STENCIL8:L===Yo&&(Y=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ki||L===qr?Y=i.DEPTH_COMPONENT24:L===ri?Y=i.DEPTH_COMPONENT32F:L===Yo&&(Y=i.DEPTH_COMPONENT16),Y}function b(B,L){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==tn&&B.minFilter!==xn?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function E(B){const L=new WeakRef(B);n.get(B).__ref=L,p.add(L),x.register(B,L,L)}function T(B){const L=n.get(B).__ref;L!==void 0&&(p.delete(L),x.unregister(L))}function A(B){I(B.target)}function R(B){C(B.target)}function I(B){B.removeEventListener("dispose",A),T(B),N(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function C(B){B.removeEventListener("dispose",R),T(B),O(B)}function P(){for(const B of p){const L=B.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):I(L))}p.clear(),u.clear()}function N(B){const L=n.get(B);if(L.__webglInit===void 0)return;const Y=B.source,ht=f.get(Y);if(ht){const at=ht[L.__cacheKey];at.usedTimes--,at.usedTimes===0&&U(B),Object.keys(ht).length===0&&f.delete(Y)}n.remove(B)}function U(B){const L=n.get(B);i.deleteTexture(L.__webglTexture);const Y=B.source,ht=f.get(Y);delete ht[L.__cacheKey],o.memory.textures--}function O(B){const L=n.get(B);L.__depthDisposeCallback&&L.__depthDisposeCallback();const Y=B.depthTexture;if(Y&&Y.renderTarget===B&&I(Y),B.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(L.__webglFramebuffer[at]))for(let St=0;St<L.__webglFramebuffer[at].length;St++)i.deleteFramebuffer(L.__webglFramebuffer[at][St]);else i.deleteFramebuffer(L.__webglFramebuffer[at]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[at])}else{if(Array.isArray(L.__webglFramebuffer))for(let at=0;at<L.__webglFramebuffer.length;at++)i.deleteFramebuffer(L.__webglFramebuffer[at]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let at=0;at<L.__webglColorRenderbuffer.length;at++)L.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[at]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const ht=B.textures;for(let at=0,St=ht.length;at<St;at++){const bt=n.get(ht[at]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ht[at])}n.remove(B)}let k=0;function H(){k=0}function V(){return k}function X(B){k=B}function st(){const B=k;return B>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,B}function W(B){const L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.mipmapsAutoUpdate),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function Z(B,L){const Y=n.get(B);if(B.isVideoTexture&&Zt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){const ht=B.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(Y,B,L);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+L)}function ct(B,L){const Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){rt(Y,B,L);return}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+L)}function wt(B,L){const Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){rt(Y,B,L);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+L)}function dt(B,L){const Y=n.get(B);if(B.version>0&&Y.__version!==B.version){ot(Y,B,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+L)}const ut={[Xr]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},Lt={[tn]:i.NEAREST,[gm]:i.NEAREST_MIPMAP_NEAREST,[Do]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Sl]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Pt={[i0]:i.NEVER,[Em]:i.ALWAYS,[s0]:i.LESS,[wm]:i.LEQUAL,[r0]:i.EQUAL,[Tm]:i.GEQUAL,[o0]:i.GREATER,[a0]:i.NOTEQUAL};function zt(B,L){if(L.type===ri&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===xn||L.magFilter===Sl||L.magFilter===Do||L.magFilter===Fi||L.minFilter===xn||L.minFilter===Sl||L.minFilter===Do||L.minFilter===Fi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,ut[L.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,ut[L.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,ut[L.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Lt[L.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Lt[L.minFilter]),L.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Pt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===tn||L.minFilter!==Do&&L.minFilter!==Fi||L.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function jt(B,L){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",A),E(L));const ht=L.source;let at=f.get(ht);at===void 0&&(at={},f.set(ht,at));const St=W(L);if(St!==B.__cacheKey){at[St]===void 0&&(at[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),at[St].usedTimes++;const bt=at[B.__cacheKey];bt!==void 0&&(at[B.__cacheKey].usedTimes--,bt.usedTimes===0&&U(L)),B.__cacheKey=St,B.__webglTexture=at[St].texture}return Y}function Bt(B,L,Y){return Math.floor(Math.floor(B/Y)/L)}function te(B,L,Y,ht){const St=B.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,Y,ht,L.data);else{St.sort((G,lt)=>G.start-lt.start);let bt=0;for(let G=1;G<St.length;G++){const lt=St[bt],nt=St[G],Rt=lt.start+lt.count,yt=Bt(nt.start,L.width,4),gt=Bt(lt.start,L.width,4);nt.start<=Rt+1&&yt===gt&&Bt(nt.start+nt.count-1,L.width,4)===yt?lt.count=Math.max(lt.count,nt.start+nt.count-lt.start):(++bt,St[bt]=nt)}St.length=bt+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let G=0,lt=St.length;G<lt;G++){const nt=St[G],Rt=Math.floor(nt.start/4),yt=Math.ceil(nt.count/4),gt=Rt%L.width,qt=Math.floor(Rt/L.width),ie=yt,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,gt,qt,ie,At,Y,ht,L.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function rt(B,L,Y){let ht=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ht=i.TEXTURE_3D);const at=jt(B,L),St=L.source;e.bindTexture(ht,B.__webglTexture,i.TEXTURE0+Y);const bt=n.get(St);if(St.version!==bt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){const At=fe.getPrimaries(fe.workingColorSpace),Yt=L.colorSpace===Ps?null:fe.getPrimaries(L.colorSpace),se=L.colorSpace===Ps||At===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let et=y(L.image,!1,s.maxTextureSize);et=Tt(L,et);const Mt=r.convert(L.format,L.colorSpace),G=r.convert(L.type);let lt=w(L.internalFormat,Mt,G,L.normalized,L.colorSpace,L.isVideoTexture);zt(ht,L);let nt;const Rt=L.mipmaps,yt=L.isVideoTexture!==!0,gt=bt.__version===void 0||at===!0,qt=St.dataReady,ie=b(L,et);if(L.isDepthTexture)lt=_(L.format===Cs,L.type),gt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,lt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,lt,et.width,et.height,0,Mt,G,null));else if(L.isDataTexture)if(Rt.length>0){yt&&gt&&e.texStorage2D(i.TEXTURE_2D,ie,lt,Rt[0].width,Rt[0].height);for(let At=0,Yt=Rt.length;At<Yt;At++)nt=Rt[At],yt?qt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,nt.width,nt.height,Mt,G,nt.data):e.texImage2D(i.TEXTURE_2D,At,lt,nt.width,nt.height,0,Mt,G,nt.data);L.generateMipmaps=!1}else yt?(gt&&e.texStorage2D(i.TEXTURE_2D,ie,lt,et.width,et.height),qt&&te(L,et,Mt,G)):e.texImage2D(i.TEXTURE_2D,0,lt,et.width,et.height,0,Mt,G,et.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){yt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,lt,Rt[0].width,Rt[0].height,et.depth);for(let At=0,Yt=Rt.length;At<Yt;At++)if(nt=Rt[At],L.format!==_i)if(Mt!==null)if(yt){if(qt)if(L.layerUpdates.size>0){const se=cf(nt.width,nt.height,L.format,L.type);for(const Ct of L.layerUpdates){const pe=nt.data.subarray(Ct*se/nt.data.BYTES_PER_ELEMENT,(Ct+1)*se/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Ct,nt.width,nt.height,1,Mt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,nt.width,nt.height,et.depth,Mt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,lt,nt.width,nt.height,et.depth,0,nt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,nt.width,nt.height,et.depth,Mt,G,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,lt,nt.width,nt.height,et.depth,0,Mt,G,nt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{yt&&gt&&e.texStorage2D(i.TEXTURE_2D,ie,lt,Rt[0].width,Rt[0].height);for(let At=0,Yt=Rt.length;At<Yt;At++)nt=Rt[At],L.format!==_i?Mt!==null?yt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,nt.width,nt.height,Mt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,At,lt,nt.width,nt.height,0,nt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?qt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,nt.width,nt.height,Mt,G,nt.data):e.texImage2D(i.TEXTURE_2D,At,lt,nt.width,nt.height,0,Mt,G,nt.data)}else if(L.isDataArrayTexture)if(yt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,lt,et.width,et.height,et.depth),qt)if(L.layerUpdates.size>0){const At=cf(et.width,et.height,L.format,L.type);for(const Yt of L.layerUpdates){const se=et.data.subarray(Yt*At/et.data.BYTES_PER_ELEMENT,(Yt+1)*At/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,et.width,et.height,1,Mt,G,se)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Mt,G,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,et.width,et.height,et.depth,0,Mt,G,et.data);else if(L.isData3DTexture)yt?(gt&&e.texStorage3D(i.TEXTURE_3D,ie,lt,et.width,et.height,et.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Mt,G,et.data)):e.texImage3D(i.TEXTURE_3D,0,lt,et.width,et.height,et.depth,0,Mt,G,et.data);else if(L.isFramebufferTexture){if(gt)if(yt)e.texStorage2D(i.TEXTURE_2D,ie,lt,et.width,et.height);else{let At=et.width,Yt=et.height;for(let se=0;se<ie;se++)e.texImage2D(i.TEXTURE_2D,se,lt,At,Yt,0,Mt,G,null),At>>=1,Yt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){const At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),et.parentNode!==At){At.appendChild(et),u.add(L),At.onpaint=Yt=>{const se=Yt.changedElements;for(const Ct of u)se.includes(Ct.image)&&(Ct.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{const se=i.RGBA,Ct=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Ct,pe,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(yt&&gt){const At=It(Rt[0]);e.texStorage2D(i.TEXTURE_2D,ie,lt,At.width,At.height)}for(let At=0,Yt=Rt.length;At<Yt;At++)nt=Rt[At],yt?qt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Mt,G,nt):e.texImage2D(i.TEXTURE_2D,At,lt,Mt,G,nt);L.generateMipmaps=!1}else if(yt){if(gt){const At=It(et);e.texStorage2D(i.TEXTURE_2D,ie,lt,At.width,At.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,G,et)}else e.texImage2D(i.TEXTURE_2D,0,lt,Mt,G,et);S(L)&&L.mipmapsAutoUpdate===!0&&M(ht),bt.__version=St.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function ot(B,L,Y){if(L.image.length!==6)return;const ht=jt(B,L),at=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Y);const St=n.get(at);if(at.version!==St.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);const bt=fe.getPrimaries(fe.workingColorSpace),tt=L.colorSpace===Ps?null:fe.getPrimaries(L.colorSpace),et=L.colorSpace===Ps||bt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const Mt=L.isCompressedTexture||L.image[0].isCompressedTexture,G=L.image[0]&&L.image[0].isDataTexture,lt=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!G?lt[Ct]=y(L.image[Ct],!0,s.maxCubemapSize):lt[Ct]=G?L.image[Ct].image:L.image[Ct],lt[Ct]=Tt(L,lt[Ct]);const nt=lt[0],Rt=r.convert(L.format,L.colorSpace),yt=r.convert(L.type);let gt=w(L.internalFormat,Rt,yt,L.normalized,L.colorSpace);const qt=L.isVideoTexture!==!0,ie=St.__version===void 0||ht===!0,At=at.dataReady;let Yt=b(L,nt);zt(i.TEXTURE_CUBE_MAP,L);let se;if(L.isDepthTexture){if(gt=_(L.format===Cs,L.type),ie)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,gt,nt.width,nt.height,0,Rt,yt,null)}else if(Mt){qt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){se=lt[Ct].mipmaps;for(let pe=0;pe<se.length;pe++){const Ce=se[pe];L.format!==_i?Rt!==null?qt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,Ce.width,Ce.height,Rt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,gt,Ce.width,Ce.height,0,Ce.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,Ce.width,Ce.height,Rt,yt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,gt,Ce.width,Ce.height,0,Rt,yt,Ce.data)}}}else{if(se=L.mipmaps,qt&&ie){se.length>0&&Yt++;const Ct=It(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(G){qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,lt[Ct].width,lt[Ct].height,Rt,yt,lt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,gt,lt[Ct].width,lt[Ct].height,0,Rt,yt,lt[Ct].data);for(let pe=0;pe<se.length;pe++){const Pn=se[pe].image[Ct].image;qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,Pn.width,Pn.height,Rt,yt,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,gt,Pn.width,Pn.height,0,Rt,yt,Pn.data)}}else{qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Rt,yt,lt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,gt,Rt,yt,lt[Ct]);for(let pe=0;pe<se.length;pe++){const Ce=se[pe];qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,Rt,yt,Ce.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,gt,Rt,yt,Ce.image[Ct])}}}S(L)&&L.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),St.__version=at.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function pt(B,L,Y,ht,at,St){const bt=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),et=w(Y.internalFormat,bt,tt,Y.normalized,Y.colorSpace),Mt=n.get(L),G=n.get(Y);if(G.__renderTarget=L,!Mt.__hasExternalTextures){const lt=Math.max(1,L.width>>St),nt=Math.max(1,L.height>>St);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,St,et,lt,nt,L.depth,0,bt,tt,null):e.texImage2D(at,St,et,lt,nt,0,bt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),ft(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,G.__webglTexture,0,Vt(L)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,G.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(B,L,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,B),L.depthBuffer){const ht=L.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,St=_(L.stencilBuffer,at),bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(L),St,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(L),St,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,St,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,B)}else{const ht=L.textures;for(let at=0;at<ht.length;at++){const St=ht[at],bt=r.convert(St.format,St.colorSpace),tt=r.convert(St.type),et=w(St.internalFormat,bt,tt,St.normalized,St.colorSpace);ft(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(L),et,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(L),et,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,et,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(B,L,Y){const ht=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const at=n.get(L.depthTexture);at.__renderTarget=L;const St=ht?L.depthTexture.image[0]:L.depthTexture.image;(!at.__webglTexture||St.width!==L.width||St.height!==L.height)&&(St.width=L.width,St.height=L.height,L.depthTexture.needsUpdate=!0),ht?dt(L.depthTexture,0):Z(L.depthTexture,0);const bt=at.__webglTexture,tt=Vt(L),et=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Mt=L.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ds)ft(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,et,bt,0);else if(L.depthTexture.format===Cs)ft(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,et,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(B){const L=n.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){const ht=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ht){const at=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),L.__depthDisposeCallback=at}L.__boundDepthTexture=ht}if(B.depthTexture&&!L.__autoAllocateDepthBuffer)if(Y)for(let ht=0;ht<6;ht++)vt(L.__webglFramebuffer[ht],B,ht);else B.texture.mipmaps.length>0?vt(L.__webglFramebuffer[0],B,0):vt(L.__webglFramebuffer,B,0);else if(Y){L.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ht]),L.__webglDepthbuffer[ht]===void 0)L.__webglDepthbuffer[ht]=i.createRenderbuffer(),xt(L.__webglDepthbuffer[ht],B,!1);else{const at=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=L.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,St)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),xt(L.__webglDepthbuffer,B,!1);else{const at=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(B,L,Y){const ht=n.get(B);L!==void 0&&pt(ht.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&$(B)}function _t(B){const L=B.texture,Y=n.get(B),ht=n.get(L);B.addEventListener("dispose",R),E(B);const at=B.textures,St=B.isWebGLCubeRenderTarget===!0,bt=at.length>1;if(bt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=L.version,o.memory.textures++),St){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(L.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let et=0;et<L.mipmaps.length;et++)Y.__webglFramebuffer[tt][et]=i.createFramebuffer()}else Y.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(L.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<L.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(bt)for(let tt=0,et=at.length;tt<et;tt++){const Mt=n.get(at[tt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ft(B)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<at.length;tt++){const et=at[tt];Y.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);const Mt=r.convert(et.format,et.colorSpace),G=r.convert(et.type),lt=w(et.internalFormat,Mt,G,et.normalized,et.colorSpace,B.isXRRenderTarget===!0),nt=Vt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,lt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(Y.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),zt(i.TEXTURE_CUBE_MAP,L);for(let tt=0;tt<6;tt++)if(L.mipmaps.length>0)for(let et=0;et<L.mipmaps.length;et++)pt(Y.__webglFramebuffer[tt][et],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else pt(Y.__webglFramebuffer[tt],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(L)?M(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let tt=0,et=at.length;tt<et;tt++){const Mt=at[tt],G=n.get(Mt);let lt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(lt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,G.__webglTexture),zt(lt,Mt),pt(Y.__webglFramebuffer,B,Mt,i.COLOR_ATTACHMENT0+tt,lt,0),S(Mt)&&M(lt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(tt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ht.__webglTexture),zt(tt,L),L.mipmaps.length>0)for(let et=0;et<L.mipmaps.length;et++)pt(Y.__webglFramebuffer[et],B,L,i.COLOR_ATTACHMENT0,tt,et);else pt(Y.__webglFramebuffer,B,L,i.COLOR_ATTACHMENT0,tt,0);S(L)?M(tt):L.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&$(B)}function z(B){const L=B.textures;for(let Y=0,ht=L.length;Y<ht;Y++){const at=L[Y];if(S(at)&&at.mipmapsAutoUpdate===!0){const St=v(B),bt=n.get(at).__webglTexture;e.bindTexture(St,bt),M(St),e.unbindTexture()}}}const Nt=[];function Et(B){if(B.samples>0){if(ft(B)===!1){const L=B.textures,Y=B.width,ht=B.height;let at=i.COLOR_BUFFER_BIT;const St=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(B),tt=L.length>1;if(tt)for(let Mt=0;Mt<L.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<L.length;Mt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);const G=n.get(L[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,at,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+Mt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Nt.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Mt=0;Mt<L.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);const G=n.get(L[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){const L=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Vt(B){return Math.min(s.maxSamples,B.samples)}function ft(B){const L=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Zt(B){const L=o.render.frame;h.get(B)!==L&&(h.set(B,L),B.update())}function Tt(B,L){const Y=B.colorSpace,ht=B.format,at=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==Zn&&Y!==Ps&&(fe.getTransfer(Y)===Se?(ht!==_i||at!==$n)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Y)),L}function It(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=H,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=ct,this.setTexture3D=wt,this.setTextureCube=dt,this.rebindTextures=mt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ft,this.dispose=P}function DS(i,t){function e(n,s=Ps){let r;const o=fe.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===wu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ym)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_m)return i.BYTE;if(n===xm)return i.SHORT;if(n===Yo)return i.UNSIGNED_SHORT;if(n===bu)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Mm)return i.ALPHA;if(n===Sm)return i.RGB;if(n===_i)return i.RGBA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Eu)return i.RED;if(n===Au)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===Ru)return i.RG_INTEGER;if(n===Pu)return i.RGBA_INTEGER;if(n===bl||n===wl||n===Tl||n===El)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===vh||n===Mh||n===Sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Fl||n===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bh||n===wh)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eh)return r.COMPRESSED_R11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fl)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ph||n===Ch||n===Lh||n===Ih||n===Dh||n===Nh||n===Fh||n===Uh||n===Bh||n===Oh||n===kh||n===zh||n===Vh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ph)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Wh||n===Xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===$h||n===Ul||n===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const NS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FS=`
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

}`;class US{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Om(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new nr({vertexShader:NS,fragmentShader:FS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BS extends Fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new US,m={},y=e.getContextAttributes();let S=null,M=null;const v=[],w=[],_=new Jt;let b=null,E=null;const T=new kn;T.viewport=new Pe;const A=new kn;A.viewport=new Pe;const R=[T,A],I=new U_;let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=v[W];return Z===void 0&&(Z=new yc,v[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=v[W];return Z===void 0&&(Z=new yc,v[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=v[W];return Z===void 0&&(Z=new yc,v[W]=Z),Z.getHandSpace()};function N(W){const Z=w.indexOf(W.inputSource);if(Z===-1)return;const ct=v[Z];ct!==void 0&&(ct.update(W.inputSource,W.frame,c||o),ct.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let W=0;W<v.length;W++){const Z=w[W];Z!==null&&(w[W]=null,v[W].disconnect(Z))}C=null,P=null,g.reset();for(const W in m)delete m[W];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){const W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,wt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Cs:Ds,wt=y.stencil?qr:ki);const ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ui(d.textureWidth,d.textureHeight,{format:_i,type:$n,depthTexture:new Yr(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ui(f.framebufferWidth,f.framebufferHeight,{format:_i,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(W){for(let Z=0;Z<W.removed.length;Z++){const ct=W.removed[Z],wt=w.indexOf(ct);wt>=0&&(w[wt]=null,v[wt].disconnect(ct))}for(let Z=0;Z<W.added.length;Z++){const ct=W.added[Z];let wt=w.indexOf(ct);if(wt===-1){for(let ut=0;ut<v.length;ut++)if(ut>=w.length){w.push(ct),wt=ut;break}else if(w[ut]===null){w[ut]=ct,wt=ut;break}if(wt===-1)break}const dt=v[wt];dt&&dt.connect(ct)}}function k(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,ct=W.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),I.near=A.near=T.near=Z,I.far=A.far=T.far=ct,(C!==I.near||P!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,P=I.far),I.layers.mask=W.layers.mask|6,T.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;const wt=W.parent,dt=I.cameras;k(I,wt);for(let ut=0;ut<dt.length;ut++)k(dt[ut],wt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),H(W,I,wt)};function H(W,Z,ct){ct===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=$r*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let V=null;function X(W,Z){if(h=Z.getViewerPose(c||o),p=Z,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let wt=!1;ct.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let Pt=0;Pt<ct.length;Pt++){const zt=ct[Pt];let jt=null;if(f!==null)jt=f.getViewport(zt);else{const te=u.getViewSubImage(d,zt);jt=te.viewport,Pt===0&&(t.setRenderTargetTextures(M,te.colorTexture,te.depthStencilTexture),t.setRenderTarget(M))}let Bt=R[Pt];Bt===void 0&&(Bt=new kn,Bt.layers.enable(Pt),Bt.viewport=new Pe,R[Pt]=Bt),Bt.matrix.fromArray(zt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(zt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(jt.x,jt.y,jt.width,jt.height),Pt===0&&(I.matrix.copy(Bt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(Bt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Pt=u.getDepthInformation(ct[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<ct.length;Pt++){const zt=ct[Pt].camera;if(zt){let jt=m[zt];jt||(jt=new Om,m[zt]=jt);const Bt=u.getCameraImage(zt);jt.sourceTexture=Bt}}}}for(let ct=0;ct<v.length;ct++){const wt=w[ct],dt=v[ct];wt!==null&&dt!==void 0&&dt.update(wt,Z,c||o)}V&&V(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}const st=new Wm;st.setAnimationLoop(X),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}}const OS=new Ht,tg=new ae;tg.set(-1,0,0,0,1,0,0,0,1);function kS(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,km(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(OS.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zS(i,t,e,n){let s={},r={};function o(y,S){const M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));const v=S.program;n.updateUBOMapping(y,v);const w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){const S=i.createBuffer(),M=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){const S=s[y.id],M=y.uniforms,v=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,_=M.length;w<_;w++){const b=M[w];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)h(b[E],w,E,v);else h(b,w,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,v){if(d(y,S,M,v)===!0){const w=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){const T=_[E],A=x(T,!0);u(T,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,v){const w=y.value,_=S+"_"+M;if(Array.isArray(w)){v[_]===void 0&&(v[_]=[]);const b=v[_];let E=!1;for(let T=0;T<w.length;T++)f(w[T],b,T)===!0&&(E=!0);return E}return f(w,v,_)}function f(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{const v=S[M];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(v.equals(y)===!1)return v.copy(y),!0}}return!1}function p(y){const S=y.uniforms;let M=0;const v=16;for(let _=0,b=S.length;_<b;_++){const E=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,A=E.length;T<A;T++){const R=E[T],I=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(S[_])||Array.isArray(R.value);let P=M;for(let U=0,O=I.length;U<O;U++){const k=I[U],H=x(k,C),V=M%v,X=V%H.boundary,st=V+X;M+=X,st!==0&&v-st<H.storage&&(M+=v-st),U===0&&(P=M),M+=H.storage}const N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((M-P)/Float32Array.BYTES_PER_ELEMENT),R.__offset=P}}const w=M%v;return w>0&&(M+=v-w),y.__size=M,y.__cache={},this}function x(y,S){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){const S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}const VS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function HS(){return wi===null&&(wi=new Uu(VS,16,16,tr,zi),wi.name="DFG_LUT",wi.minFilter=xn,wi.magFilter=xn,wi.wrapS=Ni,wi.wrapT=Ni,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class GS{constructor(t={}){const{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=f,g=new Set([Pu,Ru,Au]),m=new Set([$n,ki,Yo,qr,wu,Tu]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let v=null,w=null;const _=[],b=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let A=!1,R=null,I=null,C=null,P=null;this._outputColorSpace=_n;let N=0,U=0,O=null,k=-1,H=null;const V=new Pe,X=new Pe;let st=null;const W=new ne(0);let Z=0,ct=e.width,wt=e.height,dt=1,ut=null,Lt=null;const Pt=new Pe(0,0,ct,wt),zt=new Pe(0,0,ct,wt);let jt=!1;const Bt=new Qo,te=new Ou;let rt=!1,ot=!1;const pt=new Ht,xt=new D,vt=new Pe,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function _t(){return O===null?dt:1}let z=n;function Nt(F,q){return e.getContext(F,q)}let Et,Vt,ft,Zt,Tt,It,B,L,Y,ht,at,St,bt,tt,et,Mt,G,lt,nt,Rt,yt,gt,qt;try{const F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sa}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){const q="webgl2";if(z=Nt(q,F),z===null)throw Nt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(F){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ee("WebGLRenderer: "+F.message),F}function ie(){Et=new qv(z),Et.init(),yt=new DS(z,Et),Vt=new Fv(z,Et,t,yt),ft=new LS(z,Et),Vt.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),I=z.createFramebuffer(),C=z.createFramebuffer(),P=z.createFramebuffer(),Zt=new Kv(z),Tt=new _S,It=new IS(z,Et,ft,Tt,Vt,yt,Zt),B=new Xv(T),L=new Z_(z),gt=new Dv(z,L),Y=new $v(z,L,Zt,gt),ht=new Zv(z,Y,L,gt,Zt),lt=new Jv(z,Vt,It),et=new Uv(Tt),at=new gS(T,B,Et,Vt,gt,et),St=new kS(T,Tt),bt=new yS,tt=new TS(Et),G=new Iv(T,B,ft,ht,p,l),Mt=new CS(T,ht,Vt),qt=new zS(z,Zt,Vt,ft),nt=new Nv(z,Et,Zt),Rt=new Yv(z,Et,Zt),Zt.programs=at.programs,T.capabilities=Vt,T.extensions=Et,T.properties=Tt,T.renderLists=bt,T.shadowMap=Mt,T.state=ft,T.info=Zt}x!==$n&&(E=new Qv(x,e.width,e.height,a,s,r));const At=new BS(T,z);this.xr=At,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const F=Et.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=Et.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(F){F!==void 0&&(dt=F,this.setSize(ct,wt,!1))},this.getSize=function(F){return F.set(ct,wt)},this.setSize=function(F,q,it=!0){if(At.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=F,wt=q,e.width=Math.floor(F*dt),e.height=Math.floor(q*dt),it===!0&&(e.style.width=F+"px",e.style.height=q+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,F,q)},this.getDrawingBufferSize=function(F){return F.set(ct*dt,wt*dt).floor()},this.setDrawingBufferSize=function(F,q,it){ct=F,wt=q,dt=it,e.width=Math.floor(F*it),e.height=Math.floor(q*it),this.setViewport(0,0,F,q)},this.setEffects=function(F){if(x===$n){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let q=0;q<F.length;q++)if(F[q].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(V)},this.getViewport=function(F){return F.copy(Pt)},this.setViewport=function(F,q,it,J){F.isVector4?Pt.set(F.x,F.y,F.z,F.w):Pt.set(F,q,it,J),ft.viewport(V.copy(Pt).multiplyScalar(_t()).round())},this.getScissor=function(F){return F.copy(zt)},this.setScissor=function(F,q,it,J){F.isVector4?zt.set(F.x,F.y,F.z,F.w):zt.set(F,q,it,J),ft.scissor(X.copy(zt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(F){ft.setScissorTest(jt=F)},this.setOpaqueSort=function(F){ut=F},this.setTransparentSort=function(F){Lt=F},this.getClearColor=function(F){return F.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(F=!0,q=!0,it=!0){let J=0;if(F){let Q=!1;if(O!==null){const Ft=O.texture.format;Q=g.has(Ft)}if(Q){const Ft=O.texture.type,Gt=m.has(Ft),Dt=G.getClearColor(),Ot=G.getClearAlpha(),$t=Dt.r,oe=Dt.g,me=Dt.b;Gt?(y[0]=$t,y[1]=oe,y[2]=me,y[3]=Ot,z.clearBufferuiv(z.COLOR,0,y)):(S[0]=$t,S[1]=oe,S[2]=me,S[3]=Ot,z.clearBufferiv(z.COLOR,0,S))}else J|=z.COLOR_BUFFER_BIT}q&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),R=F},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),G.dispose(),bt.dispose(),tt.dispose(),It.dispose(),Tt.dispose(),B.dispose(),ht.dispose(),Y.dispose(),gt.dispose(),qt.dispose(),at.dispose(),At.dispose(),At.removeEventListener("sessionstart",ha),At.removeEventListener("sessionend",ua),$i.stop()};function Yt(F){F.preventDefault(),Ol("WebGLRenderer: Context Lost."),A=!0}function se(){Ol("WebGLRenderer: Context Restored."),A=!1;const F=Zt.autoReset,q=Mt.enabled,it=Mt.autoUpdate,J=Mt.needsUpdate,Q=Mt.type;ie(),Zt.autoReset=F,Mt.enabled=q,Mt.autoUpdate=it,Mt.needsUpdate=J,Mt.type=Q}function Ct(F){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function pe(F){const q=F.target;q.removeEventListener("dispose",pe),Ce(q)}function Ce(F){Pn(F),Tt.remove(F)}function Pn(F){const q=Tt.get(F).programs;q!==void 0&&(q.forEach(function(it){at.releaseProgram(it)}),F.isShaderMaterial&&at.releaseShaderCache(F))}this.renderBufferDirect=function(F,q,it,J,Q,Ft){q===null&&(q=$);const Gt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Dt=j(F,q,it,J,Q);ft.setMaterial(J,Gt);let Ot=it.index,$t=1;if(J.wireframe===!0){if(Ot=Y.getWireframeAttribute(it),Ot===void 0)return;$t=2}const oe=it.drawRange,me=it.attributes.position;let Wt=oe.start*$t,ge=(oe.start+oe.count)*$t;Ft!==null&&(Wt=Math.max(Wt,Ft.start*$t),ge=Math.min(ge,(Ft.start+Ft.count)*$t)),Ot!==null?(Wt=Math.max(Wt,0),ge=Math.min(ge,Ot.count)):me!=null&&(Wt=Math.max(Wt,0),ge=Math.min(ge,me.count));const qe=ge-Wt;if(qe<0||qe===1/0)return;gt.setup(Q,J,Dt,it,Ot);let Ee,Te=nt;if(Ot!==null&&(Ee=L.get(Ot),Te=Rt,Te.setIndex(Ee)),Q.isMesh)J.wireframe===!0?(ft.setLineWidth(J.wireframeLinewidth*_t()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(Q.isLine){let Sn=J.linewidth;Sn===void 0&&(Sn=1),ft.setLineWidth(Sn*_t()),Q.isLineSegments?Te.setMode(z.LINES):Q.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else Q.isPoints?Te.setMode(z.POINTS):Q.isSprite&&Te.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Te.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Sn=Q._multiDrawStarts,Xt=Q._multiDrawCounts,Cn=Q._multiDrawCount,ye=Ot?L.get(Ot).bytesPerElement:1,Os=Tt.get(J).currentProgram.getUniforms();for(let bn=0;bn<Cn;bn++)Os.setValue(z,"_gl_DrawID",bn),Te.render(Sn[bn]/ye,Xt[bn])}else if(Q.isInstancedMesh)Te.renderInstances(Wt,qe,Q.count);else if(it.isInstancedBufferGeometry){const Sn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Xt=Math.min(it.instanceCount,Sn);Te.renderInstances(Wt,qe,Xt)}else Te.render(Wt,qe)};function Xi(F,q,it,J){R!==null&&F.isNodeMaterial&&R.setObject(J,F),rt===!0&&et.setState(F,it,!1),F.transparent===!0&&F.side===qn&&F.forceSinglePass===!1?(F.side=Nn,F.needsUpdate=!0,gs(F,q,J),F.side=yi,F.needsUpdate=!0,gs(F,q,J),F.side=qn):gs(F,q,J)}this.compile=function(F,q,it=null){it===null&&(it=F),R!==null&&R.renderStart(F,q,it),w=tt.get(it),w.init(q),b.push(w),it.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),F!==it&&F.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),ot=this.localClippingEnabled,rt=et.init(this.clippingPlanes,ot),rt===!0&&et.setGlobalState(this.clippingPlanes,q),R!==null&&Mt.render(w.state.shadowsArray,it,q);const J=new Set;return F.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ft=Q.material;if(Ft)if(Array.isArray(Ft))for(let Gt=0;Gt<Ft.length;Gt++){const Dt=Ft[Gt];Xi(Dt,it,q,Q),J.add(Dt)}else Xi(Ft,it,q,Q),J.add(Ft)}),w=b.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(F,q,it=null){const J=this.compile(F,q,it);return new Promise(Q=>{function Ft(){if(J.forEach(function(Gt){const Ot=Tt.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&J.delete(Gt)}),J.size===0){Q(F);return}setTimeout(Ft,10)}Et.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let qi=null;function cc(F){qi&&qi(F)}function ha(){$i.stop()}function ua(){$i.start()}const $i=new Wm;$i.setAnimationLoop(cc),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(F){qi=F,At.setAnimationLoop(F),F===null?$i.stop():$i.start()},At.addEventListener("sessionstart",ha),At.addEventListener("sessionend",ua),this.render=function(F,q){if(q!==void 0&&q.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(F,q);const it=At.enabled===!0&&At.isPresenting===!0,J=E!==null&&(O===null||it)&&E.begin(T,O);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(q),q=At.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,q,O),w=tt.get(F,b.length),w.init(q),w.state.textureUnits=It.getTextureUnits(),b.push(w),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?te.setFromArrayCamera(q):Bt.setFromProjectionMatrix(pt,xi,q.reversedDepth),ot=this.localClippingEnabled,rt=et.init(this.clippingPlanes,ot),v=bt.get(F,_.length),v.init(),_.push(v),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){const Gt=T.xr.getDepthSensingMesh();Gt!==null&&ms(Gt,q,-1/0,T.sortObjects)}ms(F,q,0,T.sortObjects),v.finish(),R!==null&&R.updateLights(w.state.lightsArray),T.sortObjects===!0&&v.sort(ut,Lt),mt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,mt&&G.addToRenderList(v,F),this.info.autoReset===!0&&this.info.reset(),rt===!0&&et.beginShadows();const Q=w.state.shadowsArray;if(Mt.render(Q,F,q),rt===!0&&et.endShadows(),(J&&E.hasRenderPass())===!1){const Gt=v.opaque,Dt=v.transmissive;if(w.setupLights(),q.isArrayCamera){const Ot=q.cameras;if(Dt.length>0)for(let $t=0,oe=Ot.length;$t<oe;$t++){const me=Ot[$t];lo(Gt,Dt,F,me)}mt&&G.render(F);for(let $t=0,oe=Ot.length;$t<oe;$t++){const me=Ot[$t];ao(v,F,me,me.viewport)}}else Dt.length>0&&lo(Gt,Dt,F,q),mt&&G.render(F),ao(v,F,q)}O!==null&&U===0&&(It.updateMultisampleRenderTarget(O),It.updateRenderTargetMipmap(O)),J&&E.end(T),F.isScene===!0&&F.onAfterRender(T,F,q),gt.resetDefaultState(),k=-1,H=null,b.pop(),b.length>0?(w=b[b.length-1],It.setTextureUnits(w.state.textureUnits),rt===!0&&et.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,R!==null&&R.renderEnd()};function ms(F,q,it,J){if(F.visible===!1)return;if(F.layers.test(q.layers)){if(F.isGroup)it=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(q);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){const Gt=q.isArrayCamera?te:Bt;if(!F.frustumCulled||F.intersectsFrustum(Gt)){J&&vt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(pt);const Dt=ht.update(F),Ot=F.material;Ot.visible&&v.push(F,Dt,Ot,it,vt.z,null,q)}}else if(F.isMesh||F.isLine||F.isPoints){const Gt=q.isArrayCamera?te:Bt;if(!F.frustumCulled||F.intersectsFrustum(Gt)){const Dt=ht.update(F),Ot=F.material;if(J&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),vt.copy(F.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),vt.copy(Dt.boundingSphere.center)),vt.applyMatrix4(F.matrixWorld).applyMatrix4(pt)),Array.isArray(Ot)){const $t=Dt.groups;for(let oe=0,me=$t.length;oe<me;oe++){const Wt=$t[oe],ge=Ot[Wt.materialIndex];ge&&ge.visible&&v.push(F,Dt,ge,it,vt.z,Wt,q)}}else Ot.visible&&v.push(F,Dt,Ot,it,vt.z,null,q)}}}const Ft=F.children;for(let Gt=0,Dt=Ft.length;Gt<Dt;Gt++)ms(Ft[Gt],q,it,J)}function ao(F,q,it,J){const{opaque:Q,transmissive:Ft,transparent:Gt}=F;w.setupLightsView(it),rt===!0&&et.setGlobalState(T.clippingPlanes,it),J&&ft.viewport(V.copy(J)),Q.length>0&&Us(Q,q,it),Ft.length>0&&Us(Ft,q,it),Gt.length>0&&Us(Gt,q,it),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function lo(F,q,it,J){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){const Wt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new Ui(1,1,{generateMipmaps:!0,type:Wt?zi:$n,minFilter:Fi,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Ft=w.state.transmissionRenderTarget[J.id],Gt=J.viewport||V;Ft.setSize(Gt.z*T.transmissionResolutionScale,Gt.w*T.transmissionResolutionScale);const Dt=T.getRenderTarget(),Ot=T.getActiveCubeFace(),$t=T.getActiveMipmapLevel();T.setRenderTarget(Ft),T.getClearColor(W),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),mt&&G.render(it);const oe=T.toneMapping;T.toneMapping=as;const me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),rt===!0&&et.setGlobalState(T.clippingPlanes,J),Us(F,it,J),It.updateMultisampleRenderTarget(Ft),It.updateRenderTargetMipmap(Ft),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ge=0,qe=q.length;ge<qe;ge++){const Ee=q[ge],{object:Te,geometry:Sn,material:Xt,group:Cn}=Ee;if(Xt.side===qn&&Te.layers.test(J.layers)){const ye=Xt.side;Xt.side=Nn,Xt.needsUpdate=!0,co(Te,it,J,Sn,Xt,Cn),Xt.side=ye,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(It.updateMultisampleRenderTarget(Ft),It.updateRenderTargetMipmap(Ft))}T.setRenderTarget(Dt,Ot,$t),T.setClearColor(W,Z),me!==void 0&&(J.viewport=me),T.toneMapping=oe}function Us(F,q,it){const J=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Ft=F.length;Q<Ft;Q++){const Gt=F[Q],{object:Dt,geometry:Ot,group:$t}=Gt;let oe=Gt.material;oe.allowOverride===!0&&J!==null&&(oe=J),Dt.layers.test(it.layers)&&co(Dt,q,it,Ot,oe,$t)}}function co(F,q,it,J,Q,Ft){R!==null&&Q.isNodeMaterial&&R.setObject(F,Q),F.onBeforeRender(T,q,it,J,Q,Ft),F.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Q.onBeforeRender(T,q,it,J,F,Ft),Q.transparent===!0&&Q.side===qn&&Q.forceSinglePass===!1?(Q.side=Nn,Q.needsUpdate=!0,T.renderBufferDirect(it,q,J,Q,F,Ft),Q.side=yi,Q.needsUpdate=!0,T.renderBufferDirect(it,q,J,Q,F,Ft),Q.side=qn):T.renderBufferDirect(it,q,J,Q,F,Ft),F.onAfterRender(T,q,it,J,Q,Ft)}function Bs(F){let q=0;for(const it of F)it.texture!==null&&q++;return q}function gs(F,q,it){q.isScene!==!0&&(q=$);const J=Tt.get(F),Q=w.state.lights,Ft=w.state.shadowsArray,Gt=Q.state.version,Dt=at.getParameters(F,Q.state,Ft,q,it,w.state.lightProbeGridArray),Ot=at.getProgramCacheKey(Dt);let $t=J.programs;J.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;const oe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;J.envMap=B.get(F.envMap||J.environment,oe),J.envMapRotation=J.environment!==null&&F.envMap===null?q.environmentRotation:F.envMapRotation,$t===void 0&&(F.addEventListener("dispose",pe),$t=new Map,J.programs=$t,J.programVariants=new Map);let me=$t.get(Ot);if(me!==void 0){if(J.currentProgram===me&&J.lightsStateVersion===Gt)return kt(F,Dt),me}else Dt.uniforms=at.getUniforms(F),R!==null&&F.isNodeMaterial&&R.build(F,it,Dt),F.onBeforeCompile(Dt,T),me=at.acquireProgram(Dt,Ot),$t.set(Ot,me),J.uniforms=Dt.uniforms;const Wt=J.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Wt.clippingPlanes=et.uniform),kt(F,Dt),J.needsLights=Xe(F),J.lightsStateVersion=Gt,J.needsLights&&(Wt.ambientLightColor.value=Q.state.ambient,Wt.lightProbe.value=Q.state.probe,Wt.sunLights.value=Q.state.sun,Wt.sunLightShadows.value=Q.state.sunShadow,Wt.directionalLights.value=Q.state.directional,Wt.directionalLightShadows.value=Q.state.directionalShadow,Wt.spotLights.value=Q.state.spot,Wt.spotLightShadows.value=Q.state.spotShadow,Wt.rectAreaLights.value=Q.state.rectArea,Wt.ltc_1.value=Q.state.rectAreaLTC1,Wt.ltc_2.value=Q.state.rectAreaLTC2,Wt.pointLights.value=Q.state.point,Wt.pointLightShadows.value=Q.state.pointShadow,Wt.hemisphereLights.value=Q.state.hemi,Wt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Wt.sunShadowCascade.value=Q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Q.state.spotLightMatrix,Wt.spotLightMap.value=Q.state.spotLightMap,Wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Bs(w.state.lightProbeGridArray),J.currentProgram=me,J.uniformsList=null,me}function da(F,q,it,J,Q){const Ft=Tt.get(F),Gt=Ft.currentProgram.id+","+J+","+Q;let Dt=Ft.programVariants.get(Gt);return Dt===void 0?(Dt=gs(F,q,it),Ft.programVariants.set(Gt,Dt)):(Ft.currentProgram=Dt,Ft.uniformsList=null,Ft.outputColorSpace=J,Ft.toneMapping=Q),Dt}function or(F){if(F.uniformsList===null){const q=F.currentProgram.getUniforms();F.uniformsList=Al.seqWithValue(q.seq,F.uniforms)}return F.uniformsList}function kt(F,q){const it=Tt.get(F);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function j(F,q,it,J,Q){q.isScene!==!0&&(q=$),It.resetTextureUnits();const Ft=q.fog,Gt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,Dt=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:fe.workingColorSpace,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=B.get(J.envMap||Gt,Ot),oe=J.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!it.morphAttributes.position,ge=!!it.morphAttributes.normal,qe=!!it.morphAttributes.color;let Ee=as;J.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ee=T.toneMapping);const Te=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Sn=Te!==void 0?Te.length:0,Xt=Tt.get(J),Cn=w.state.lights;if(rt===!0&&(ot===!0||F!==H)){const Ne=F===H&&J.id===k;et.setState(J,F,Ne)}let ye=!1,Os=!1;J.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Cn.state.version||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==$t||J.fog===!0&&Xt.fog!==Ft||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==et.numPlanes||Xt.numIntersection!==et.numIntersection)||Xt.vertexAlphas!==oe||Xt.vertexTangents!==me||Xt.morphTargets!==Wt||Xt.morphNormals!==ge||Xt.morphColors!==qe||Xt.morphTargetsCount!==Sn||Xt.numLightProbeGrids!==Bs(w.state.lightProbeGridArray)?ye=!0:(Xt.outputColorSpace!==Dt||Xt.toneMapping!==Ee)&&(Os=!0):(ye=!0,Xt.__version=J.version);let bn=Xt.currentProgram;(ye===!0||Os===!0)&&(bn=Os===!0?da(J,q,Q,Dt,Ee):gs(J,q,Q),R&&J.isNodeMaterial&&R.onUpdateProgram(J,bn,Xt));let fa=!1,_s=!1,ks=!1;const xe=bn.getUniforms(),fn=Xt.uniforms;if(ft.useProgram(bn.program)&&(fa=!0,_s=!0,ks=!0),J.id!==k&&(k=J.id,_s=!0),fa||H!==F){ft.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",F.projectionMatrix),xe.setValue(z,"viewMatrix",F.matrixWorldInverse);const ln=xe.map.cameraPosition;ln!==void 0&&ln.setValue(z,xt.setFromMatrixPosition(F.matrixWorld)),Vt.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xe.setValue(z,"isOrthographic",F.isOrthographicCamera===!0),H!==F&&(H=F,_s=!0,ks=!0)}if(Xt.needsLights&&(Cn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",Cn.state.sunShadowMap,It),Cn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",Cn.state.directionalShadowMap,It),Cn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",Cn.state.spotShadowMap,It),Cn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",Cn.state.pointShadowMap,It)),Q.isSkinnedMesh){xe.setOptional(z,Q,"bindMatrix"),xe.setOptional(z,Q,"bindMatrixInverse");const Ne=Q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(z,"boneTexture",Ne.boneTexture,It))}Q.isBatchedMesh&&(xe.setOptional(z,Q,"batchingTexture"),xe.setValue(z,"batchingTexture",Q._matricesTexture,It),xe.setOptional(z,Q,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",Q._indirectTexture,It),xe.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",Q._colorsTexture,It));const hi=it.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&lt.update(Q,it,bn),(_s||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,xe.setValue(z,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(fn.envMapIntensity.value=q.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=HS()),_s){if(xe.setValue(z,"toneMappingExposure",T.toneMappingExposure),Xt.needsLights&&Me(fn,ks),Ft&&J.fog===!0&&St.refreshFogUniforms(fn,Ft),St.refreshMaterialUniforms(fn,J,dt,wt,w.state.transmissionRenderTarget[F.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){const Ne=M;let ln=0;for(const Yi of w.state.lightProbeGridArray)Yi.texture!==null&&(Ne.textures[ln]=Yi.texture,Ne.min[ln]=Yi.boundingBox.min,Ne.max[ln]=Yi.boundingBox.max,Ne.resolution[ln]=Yi.resolution,ln++);for(const Yi in Ne)Ne[Yi].length=ln;fn.probesSH.value=Ne.textures,fn.probesMin.value=Ne.min,fn.probesMax.value=Ne.max,fn.probesResolution.value=Ne.resolution}Al.upload(z,or(Xt),fn,It)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Al.upload(z,or(Xt),fn,It),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xe.setValue(z,"center",Q.center),xe.setValue(z,"modelViewMatrix",Q.modelViewMatrix),xe.setValue(z,"normalMatrix",Q.normalMatrix),xe.setValue(z,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Ne=J.uniformsGroups;for(let ln=0,Yi=Ne.length;ln<Yi;ln++){const ld=Ne[ln];qt.update(ld,bn),qt.bind(ld,bn)}}return bn}function Me(F,q){F.ambientLightColor.needsUpdate=q,F.lightProbe.needsUpdate=q,F.sunLights.needsUpdate=q,F.sunLightShadows.needsUpdate=q,F.directionalLights.needsUpdate=q,F.directionalLightShadows.needsUpdate=q,F.pointLights.needsUpdate=q,F.pointLightShadows.needsUpdate=q,F.spotLights.needsUpdate=q,F.spotLightShadows.needsUpdate=q,F.rectAreaLights.needsUpdate=q,F.hemisphereLights.needsUpdate=q}function Xe(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(F,q,it){const J=Tt.get(F);J.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Tt.get(F.texture).__webglTexture=q,Tt.get(F.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:it,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,q){const it=Tt.get(F);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(F,q=0,it=0){O=F,N=q,U=it;let J=null,Q=!1,Ft=!1;if(F){const Dt=Tt.get(F);if(Dt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,Dt.__webglFramebuffer),V.copy(F.viewport),X.copy(F.scissor),st=F.scissorTest,ft.viewport(V),ft.scissor(X),ft.setScissorTest(st),k=-1;return}else if(Dt.__webglFramebuffer===void 0)It.setupRenderTarget(F);else if(Dt.__hasExternalTextures)It.rebindTextures(F,Tt.get(F.texture).__webglTexture,Tt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const oe=F.depthTexture;if(Dt.__boundDepthTexture!==oe){if(oe!==null&&Tt.has(oe)&&(F.width!==oe.image.width||F.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(F)}}const Ot=F.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ft=!0);const $t=Tt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($t[q])?J=$t[q][it]:J=$t[q],Q=!0):F.samples>0&&It.useMultisampledRTT(F)===!1?J=Tt.get(F).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[it]:J=$t,V.copy(F.viewport),X.copy(F.scissor),st=F.scissorTest}else V.copy(Pt).multiplyScalar(dt).floor(),X.copy(zt).multiplyScalar(dt).floor(),st=jt;if(it!==0&&(J=I),ft.bindFramebuffer(z.FRAMEBUFFER,J)&&ft.drawBuffers(F,J),ft.viewport(V),ft.scissor(X),ft.setScissorTest(st),Q){const Dt=Tt.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,it)}else if(Ft){const Dt=q;for(let Ot=0;Ot<F.textures.length;Ot++){const $t=Tt.get(F.textures[Ot]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ot,$t.__webglTexture,it,Dt)}}else if(F!==null&&it!==0){const Dt=Tt.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,it)}k=-1};function Mn(F){const q=Tt.get(F);return(q.__readFormat!==F.format||q.__readType!==F.type)&&(q.__readFormat=F.format,q.__readType=F.type,q.__formatReadable=Vt.textureFormatReadable(F.format),q.__typeReadable=Vt.textureTypeReadable(F.type)),q}this.readRenderTargetPixels=function(F,q,it,J,Q,Ft,Gt,Dt=0){if(!(F&&F.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Tt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){ft.bindFramebuffer(z.FRAMEBUFFER,Ot);try{const $t=F.textures[Dt],oe=$t.format,me=$t.type;F.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt);const Wt=Mn($t);if(Wt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=F.width-J&&it>=0&&it<=F.height-Q&&z.readPixels(q,it,J,Q,yt.convert(oe),yt.convert(me),Ft)}finally{const $t=O!==null?Tt.get(O).__webglFramebuffer:null;ft.bindFramebuffer(z.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(F,q,it,J,Q,Ft,Gt,Dt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Tt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(q>=0&&q<=F.width-J&&it>=0&&it<=F.height-Q){ft.bindFramebuffer(z.FRAMEBUFFER,Ot);const $t=F.textures[Dt],oe=$t.format,me=$t.type;F.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt);const Wt=Mn($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.bufferData(z.PIXEL_PACK_BUFFER,Ft.byteLength,z.STREAM_READ),z.readPixels(q,it,J,Q,yt.convert(oe),yt.convert(me),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const qe=O!==null?Tt.get(O).__webglFramebuffer:null;ft.bindFramebuffer(z.FRAMEBUFFER,qe);const Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await u0(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ge),z.deleteSync(Ee),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,q=null,it=0){const J=Math.pow(2,-it),Q=Math.floor(F.image.width*J),Ft=Math.floor(F.image.height*J),Gt=q!==null?q.x:0,Dt=q!==null?q.y:0;It.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,it,0,0,Gt,Dt,Q,Ft),ft.unbindTexture()},this.copyTextureToTexture=function(F,q,it=null,J=null,Q=0,Ft=0){let Gt,Dt,Ot,$t,oe,me,Wt,ge,qe;const Ee=F.isCompressedTexture?F.mipmaps[Ft]:F.image;if(it!==null)Gt=it.max.x-it.min.x,Dt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,$t=it.min.x,oe=it.min.y,me=it.isBox3?it.min.z:0;else{const xe=Math.pow(2,-Q);Gt=Math.floor(Ee.width*xe),Dt=Math.floor(Ee.height*xe),F.isDataArrayTexture?Ot=Ee.depth:F.isData3DTexture?Ot=Math.floor(Ee.depth*xe):Ot=1,$t=0,oe=0,me=0}J!==null?(Wt=J.x,ge=J.y,qe=J.z):(Wt=0,ge=0,qe=0);const Te=yt.convert(q.format),Sn=yt.convert(q.type);let Xt;q.isData3DTexture?(It.setTexture3D(q,0),Xt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(It.setTexture2DArray(q,0),Xt=z.TEXTURE_2D_ARRAY):(It.setTexture2D(q,0),Xt=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const Cn=ft.getParameter(z.UNPACK_ROW_LENGTH),ye=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),Os=ft.getParameter(z.UNPACK_SKIP_PIXELS),bn=ft.getParameter(z.UNPACK_SKIP_ROWS),fa=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,$t),ft.pixelStorei(z.UNPACK_SKIP_ROWS,oe),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,me);const _s=F.isDataArrayTexture||F.isData3DTexture,ks=q.isDataArrayTexture||q.isData3DTexture;if(F.isDepthTexture){const xe=Tt.get(F),fn=Tt.get(q),hi=Tt.get(xe.__renderTarget),Ne=Tt.get(fn.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,hi.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ln=0;ln<Ot;ln++)_s&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,Q,me+ln),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(q).__webglTexture,Ft,qe+ln)),z.blitFramebuffer($t,oe,$t+Gt,oe+Dt,Wt,ge,Wt+Gt,ge+Dt,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||F.isRenderTargetTexture||Tt.has(F)){const xe=Tt.get(F),fn=Tt.get(q);ft.bindFramebuffer(z.READ_FRAMEBUFFER,C),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,P);for(let hi=0;hi<Ot;hi++)_s?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,Q,me+hi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,Q),ks?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,Ft,qe+hi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,Ft),Q!==0?z.blitFramebuffer($t,oe,$t+Gt,oe+Dt,Wt,ge,Wt+Gt,ge+Dt,z.COLOR_BUFFER_BIT,z.NEAREST):ks?z.copyTexSubImage3D(Xt,Ft,Wt,ge,qe+hi,$t,oe,Gt,Dt):z.copyTexSubImage2D(Xt,Ft,Wt,ge,$t,oe,Gt,Dt);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ks?F.isDataTexture||F.isData3DTexture?z.texSubImage3D(Xt,Ft,Wt,ge,qe,Gt,Dt,Ot,Te,Sn,Ee.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,Ft,Wt,ge,qe,Gt,Dt,Ot,Te,Ee.data):z.texSubImage3D(Xt,Ft,Wt,ge,qe,Gt,Dt,Ot,Te,Sn,Ee):F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ft,Wt,ge,Gt,Dt,Te,Sn,Ee.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ft,Wt,ge,Ee.width,Ee.height,Te,Ee.data):z.texSubImage2D(z.TEXTURE_2D,Ft,Wt,ge,Gt,Dt,Te,Sn,Ee);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Cn),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,Os),ft.pixelStorei(z.UNPACK_SKIP_ROWS,bn),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,fa),Ft===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&z.generateMipmap(Xt),ft.unbindTexture()},this.initRenderTarget=function(F){Tt.get(F).__webglFramebuffer===void 0&&It.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?It.setTextureCube(F,0):F.isData3DTexture?It.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?It.setTexture2DArray(F,0):It.setTexture2D(F,0),ft.unbindTexture()},this.resetState=function(){N=0,U=0,O=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Lf={type:"change"},Yu={type:"start"},eg={type:"end"},Ha=new rr,If=new Xn,WS=Math.cos(70*Fe.DEG2RAD),Je=new D,Bn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hc=1e-6;class XS extends K_{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kr.ROTATE,MIDDLE:kr.DOLLY,RIGHT:kr.PAN},this.touches={ONE:Ur.ROTATE,TWO:Ur.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Qt,this._lastTargetPosition=new D,this._quat=new Qt().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new af,this._sphericalDelta=new af,this._scale=1,this._panOffset=new D,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new D,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$S.bind(this),this._onPointerDown=qS.bind(this),this._onPointerUp=YS.bind(this),this._onContextMenu=eb.bind(this),this._onMouseWheel=ZS.bind(this),this._onKeyDown=jS.bind(this),this._onTouchStart=QS.bind(this),this._onTouchMove=tb.bind(this),this._onMouseDown=KS.bind(this),this._onMouseMove=JS.bind(this),this._interceptControlDown=nb.bind(this),this._interceptControlUp=ib.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lf),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),s<-Math.PI?s+=Bn:s>Math.PI&&(s-=Bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<WS?this.object.lookAt(this.target):(If.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane(If,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Hc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hc||this._lastTargetPosition.distanceToSquared(this.target)>Hc?(this.dispatchEvent(Lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function qS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $S(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function YS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(eg),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function KS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case kr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case kr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case kr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Yu)}function JS(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ZS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(Yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(eg))}function jS(i){this.enabled!==!1&&this._handleKeyDown(i)}function QS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ur.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case Ur.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case Ur.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case Ur.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Yu)}function tb(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function eb(i){this.enabled!==!1&&i.preventDefault()}function nb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ib(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Df(i,t){if(t===Qg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Kh||t===bm){let e=i.getIndex();if(e===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===Kh)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function sb(i){const t=new Map,e=new Map,n=i.clone();return ng(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ng(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)ng(i.children[n],t.children[n],e)}class rb extends ro{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hb(e)}),this.register(function(e){return new ub(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new Mb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new mb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new cb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new fb(e)}),this.register(function(e){return new vb(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new Nf(e,ue.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Nf(e,ue.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new wb(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=zo.extractUrlBase(t);o=zo.resolveURL(c,this.path)}else o=zo.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Hm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===ig){try{o[ue.KHR_BINARY_GLTF]=new Tb(t)}catch(u){s&&s(u);return}r=JSON.parse(o[ue.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ob(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ue.KHR_MATERIALS_UNLIT:o[u]=new lb;break;case ue.KHR_DRACO_MESH_COMPRESSION:o[u]=new Eb(r,this.dracoLoader);break;case ue.KHR_TEXTURE_TRANSFORM:o[u]=new Ab;break;case ue.KHR_MESH_QUANTIZATION:o[u]=new Rb;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function ob(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Be(i,t,e){const n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ab{constructor(t){this.parser=t,this.name=ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Zn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new D_(h),c.distance=u;break;case"spot":c=new L_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class lb{constructor(){this.name=ue.KHR_MATERIALS_UNLIT}getMaterialType(){return Yn}extendParams(t,e,n){const s=[];t.color=new ne(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Zn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,_n))}return Promise.all(s)}}class cb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class hb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(r,r)}return Promise.all(s)}}class ub{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class db{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class fb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class pb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SHEEN}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(e.sheenColor=new ne(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,_n)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class mb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class gb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_VOLUME}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new ne().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}}class _b{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IOR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class xb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new ne().setRGB(r[0],r[1],r[2],Zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,_n)),Promise.all(s)}}class yb{constructor(t){this.parser=t,this.name=ue.EXT_MATERIALS_BUMP}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}}class vb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Be(this.parser,t,this.name)!==null?Mi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Mb{constructor(t){this.parser=t,this.name=ue.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class Sb{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class bb{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Nf{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class wb{constructor(t){this.name=ue.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const x=new Ht,g=new D,m=new Qt,y=new D(1,1,1),S=new t_(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,x.compose(g,m,y));let M=null;for(const v in l)if(v==="_COLOR_0"){const w=l[v];S.instanceColor=new kl(w.array,w.itemSize,w.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(M===null){const _=S.geometry;M=new ze,M.name=_.name;for(const b in _.attributes)M.setAttribute(b,_.attributes[b]);for(const b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(const b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),S.geometry=M}const w=l[v];M.setAttribute(v,new kl(w.array,w.itemSize,w.normalized))}Ie.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ig="glTF",vo=12,Ff={JSON:1313821514,BIN:5130562};class Tb{constructor(t){this.name=ue.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-vo,r=new DataView(t,vo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Ff.JSON){const c=new Uint8Array(t,vo+o,a);this.content=n.decode(c)}else if(l===Ff.BIN){const c=vo+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Eb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ue.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=eu[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=eu[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Gr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const p in f.attributes){const x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,Zn,d)})})}}class Ab{constructor(){this.name=ue.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class Rb{constructor(){this.name=ue.KHR_MESH_QUANTIZATION}}class sg extends no{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,g=-2*f+3*d,m=f-d,y=1-g,S=m-d+u;for(let M=0;M!==a;M++){const v=o[x+M+a],w=o[x+M+l]*h,_=o[p+M+a],b=o[p+M]*h;r[M]=y*v+S*w+g*_+m*b}return r}}const Pb=new Qt;class Cb extends sg{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return Pb.fromArray(r).normalize().toArray(r),r}}const ii={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uf={9728:tn,9729:xn,9984:gm,9985:Sl,9986:Do,9987:Fi},Bf={33071:Ni,33648:Nl,10497:Xr},Gc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lb={CUBICSPLINE:void 0,LINEAR:Jo,STEP:Ko},Wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ib(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function Ws(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Li(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Db(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Nb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fb(i){let t;const e=i.extensions&&i.extensions[ue.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xc(e.attributes):t=i.indices+":"+Xc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Xc(i.targets[n]);return t}function Xc(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function nu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ub(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Bb=new Ht;class Ob{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new ob,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new R_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new F_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ws(r,a,s),Li(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ue.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(zo.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=Gc[s.type],a=Gr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new he(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Gc[s.type],c=Gr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,g;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let S=e.cache.get(y);S||(x=new c(a,m*f,s.count*f/h),S=new X0(x,f/h),e.cache.add(y,S)),g=new Fu(S,l,d%f/h,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),g=new he(x,l,p);if(s.sparse!==void 0){const m=Gc.SCALAR,y=Gr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,v=new y(o[1],S,s.sparse.count*m),w=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new he(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=v.length;_<b;_++){const E=v[_];if(g.setX(E,w[_*l]),l>=2&&g.setY(E,w[_*l+1]),l>=3&&g.setZ(E,w[_*l+2]),l>=4&&g.setW(E,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Uf[d.magFilter]||xn,h.minFilter=Uf[d.minFilter]||Fi,h.wrapS=Bf[d.wrapS]||Xr,h.wrapT=Bf[d.wrapT]||Xr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==xn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=s.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;e.isImageBitmapLoader===!0&&(x=function(g){const m=new dn(g);m.needsUpdate=!0,f(m)}),e.load(zo.resolveURL(d,r.path),x,void 0,p)})})}const u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Li(d,o),d.userData.mimeType=o.mimeType||Ub(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ue.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ue.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Fm,Bi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ku,Bi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Vi}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ue.KHR_MATERIALS_UNLIT]){const u=s[ue.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Zn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,_n)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=qn);const h=r.alphaMode||Wc.OPAQUE;if(h===Wc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Jt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Yn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yn){const u=r.emissiveFactor;a.emissive=new ne().setRGB(u[0],u[1],u[2],Zn)}return r.emissiveTexture!==void 0&&o!==Yn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,_n)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Li(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ws(s,u,r),u})}createUniqueName(t){const e=be.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Of(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Fb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ue.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Of(new ze,c,e),c.mode===ii.TRIANGLE_STRIP?d=d.then(f=>Df(f,bm)):c.mode===ii.TRIANGLE_FAN&&(d=d.then(f=>Df(f,Kh))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Ib(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const x=h[f],g=o[f];let m;const y=c[f];if(g.mode===ii.TRIANGLES||g.mode===ii.TRIANGLE_STRIP||g.mode===ii.TRIANGLE_FAN||g.mode===void 0){const S=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&M?new Z0(x,y):new Ue(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ii.LINES)m=new n_(x,y);else if(g.mode===ii.LINE_STRIP)m=new Ql(x,y);else if(g.mode===ii.LINE_LOOP)m=new i_(x,y);else if(g.mode===ii.POINTS)m=new s_(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Nb(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Li(m,r),g.extensions&&Ws(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Ws(s,u[0],r),u[0];const d=new oi;r.extensions&&Ws(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new kn(Fe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Hu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Li(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Ht;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Bu(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let S=0,M=d.length;S<M;S++){const v=d[S],w=f[S],_=p[S],b=x[S],E=g[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const T=n._createAnimationTracks(v,w,_,b,E);if(T)for(let A=0;A<T.length;A++)m.push(T[A])}const y=new M_(r,void 0,m);return Li(y,s),y})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Bb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Nm:c.length>1?h=new oi:c.length===1?h=c[0]:h=new Ie,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Li(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){const u=new Ht;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new oi;n.name&&(r.name=s.createUniqueName(n.name)),Li(r,n),n.extensions&&Ws(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(sb(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Bi||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(bs[r.path]){case bs.weights:h=ta;break;case bs.rotation:h=ea;break;case bs.translation:case bs.scale:h=Hl;break;default:n.itemSize===1?h=ta:h=Hl;break}const u=s.interpolation!==void 0?Lb[s.interpolation]:Jo,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const x=new h(l[f]+"."+bs[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=nu(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof ea?Cb:sg;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kb(i,t,e){const n=t.attributes,s=new an;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){const h=nu(Gr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const x=nu(Gr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Wi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Of(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=eu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return fe.workingColorSpace!==Zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),Li(i,t),kb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Db(i,t.targets,e):i})}const rg=0,zb=1,Vb=2,kf=2,qc=1.25,zf=1,Jn=32,Ye=Jn/4,og=65535,Rl=Math.pow(2,-24),Ku=Symbol("SKIP_GENERATION"),ag={strategy:rg,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ku]:!1};function ke(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function iu(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Vf(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function $c(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function We(i,t){return t[i+15]===og}function hn(i,t){return t[i+6]}function Rn(i,t){return t[i+14]}function en(i){return i+Ye}function nn(i,t){const e=t[i+6];return i+e*Ye}function Ju(i,t){return t[i+7]}function Yc(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,f=1/0,p=-1/0,x=-1/0,g=-1/0;const m=i.offset||0;for(let y=(t-m)*6,S=(t+e-m)*6;y<S;y+=6){const M=i[y+0],v=i[y+1],w=M-v,_=M+v;w<r&&(r=w),_>l&&(l=_),M<u&&(u=M),M>p&&(p=M);const b=i[y+2],E=i[y+3],T=b-E,A=b+E;T<o&&(o=T),A>c&&(c=A),b<d&&(d=b),b>x&&(x=b);const R=i[y+4],I=i[y+5],C=R-I,P=R+I;C<a&&(a=C),P>h&&(h=P),R<f&&(f=R),R>g&&(g=R)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,s[0]=u,s[1]=d,s[2]=f,s[3]=p,s[4]=x,s[5]=g}const Ii=8,Zu=8,Kc=new Int32Array(Ii),Ti=new Float32Array(Ii*6),br=new Float32Array(Ii*6),pi=new Float32Array(6),Ga=new Float32Array(6),ws=new Int32Array(Zu),Hf=new Float32Array(Zu*6);function Hb(i,t,e,n){for(let s=0;s<3;s++){const r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function Gf(i,t){const e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function Gb(i,t,e,n,s,r){let o=-1,a=0;if(r===rg)o=iu(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===zb)o=iu(i),o!==-1&&(a=Wb(e,n,s,o));else if(r===Vb){const l=$c(i);let c=qc*s;const h=e.offset||0,u=(n-h)*6,d=(n+s-h)*6;for(let f=0;f<3;f++){const p=t[f],m=(t[f+3]-p)/Ii;if(s<Zu){for(let y=0;y<s;y++){const S=u+y*6,M=e[S+2*f];let v=y;for(;v>0&&e[ws[v-1]+2*f]>M;)ws[v]=ws[v-1],v--;ws[v]=S}for(let y=0;y<3;y++)pi[y]=1/0,pi[y+3]=-1/0,Ga[y]=1/0,Ga[y+3]=-1/0;for(let y=s-1;y>=0;y--)Vf(ws[y],e,Ga),Hf.set(Ga,y*6);for(let y=0;y<s-1;y++){Vf(ws[y],e,pi);const S=e[ws[y+1]+2*f];if(e[ws[y]+2*f]===S)continue;const M=y+1,v=s-M,w=$c(pi)/l,_=Gf(Hf,M*6)/l,b=zf+qc*(w*M+_*v);b<c&&(o=f,c=b,a=S)}}else{for(let M=0;M<Ii;M++){Kc[M]=0;for(let v=0;v<3;v++)Ti[M*6+v]=1/0,Ti[M*6+v+3]=-1/0}for(let M=u;M<d;M+=6){let _=~~((e[M+2*f]-p)/m);_>=Ii&&(_=Ii-1),Kc[_]++,Hb(M,e,Ti,_*6)}const y=(Ii-1)*6;for(let M=0;M<6;M++)br[y+M]=Ti[y+M];for(let M=Ii-2;M>=0;M--){const v=M*6,w=v+6;for(let _=0;_<3;_++)br[v+_]=Math.min(Ti[v+_],br[w+_]),br[v+_+3]=Math.max(Ti[v+_+3],br[w+_+3])}let S=0;for(let M=0;M<Ii-1;M++){const v=M*6,w=Kc[M];if(w!==0)for(let A=0;A<3;A++)S===0?(pi[A]=Ti[v+A],pi[A+3]=Ti[v+A+3]):(pi[A]=Math.min(pi[A],Ti[v+A]),pi[A+3]=Math.max(pi[A+3],Ti[v+A+3]));S+=w;let _=0,b=0;S!==0&&(_=$c(pi)/l);const E=s-S;E!==0&&(b=Gf(br,v+6)/l);const T=zf+qc*(_*S+b*E);T<c&&(o=f,c=T,a=p+m+M*m)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Wb(i,t,e,n){let s=0;const r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function Xb(i,t,e,n,s,r){let o=n,a=n+s-1;const l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+c]<l;)o++;for(;o<=a&&e[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<t;u++){let d=i[o*t+u];i[o*t+u]=i[a*t+u],i[a*t+u]=d}for(let u=0;u<6;u++){const d=o-h,f=a-h,p=e[d*6+u];e[d*6+u]=e[f*6+u],e[f*6+u]=p}o++,a--}else return o}}const qb=Math.pow(2,32),wr=new Float32Array(6),Wa=new Float32Array(6);function $b(i,t,e,n,s,r){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=s,f=i.primitiveBuffer,p=i.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,g=new x(Jn*Math.max(1,2*Math.ceil(n)-1)),m=new Float32Array(g),y=new Uint32Array(g),S=new Uint16Array(g);let M=0,v=!1;return Yc(t,e,n,wr,Wa),b(e,n,0),g.slice(0,M*Jn);function w(E){u&&u((E-r.offset)/r.count)}function _(E,T,A){const R=E*2;y[E+6]=T,S[R+14]=A,S[R+15]=og,w(T+A)}function b(E,T,A){const R=M++,I=R*Ye;m.set(wr,I),!v&&A>=o&&(v=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const C=T>c;if(T<=l&&!C||A>=o){_(I,E,T);return}const P=Gb(wr,Wa,t,E,T,h);let N=P.axis===-1?-1:Xb(f,p,t,E,T,P);if(P.axis===-1||N===E||N===E+T){if(!C){_(I,E,T);return}P.axis=Math.max(0,iu(wr)),N=E+Math.max(1,Math.floor(T/2))}y[I+7]=P.axis;const U=N-E;Yc(t,E,U,wr,Wa),b(E,U,A+1);const O=M-R;if(O>qb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[I+6]=O;const k=T-U;Yc(t,N,k,wr,Wa),b(N,k,A+1)}}function Yb(i,t){const e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>$b(i,o,a.offset,a.count,t,r))}class ju{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Kb{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const we=new Kb;let Ls,Br;const Tr=[],Xa=new ju(()=>new an);function Jb(i,t,e,n,s,r){Ls=Xa.getPrimitive(),Br=Xa.getPrimitive(),Tr.push(Ls,Br),we.setBuffer(i._roots[t]);const o=su(0,i.geometry,e,n,s,r);we.clearBuffer(),Xa.releasePrimitive(Ls),Xa.releasePrimitive(Br),Tr.pop(),Tr.pop();const a=Tr.length;return a>0&&(Br=Tr[a-1],Ls=Tr[a-2]),o}function su(i,t,e,n,s=null,r=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=we;let h=i*2;if(We(h,l)){const d=hn(i,c),f=Rn(h,l);return ke(i,a,Ls),n(d,f,!1,o,r+i/Ye,Ls)}else{let T=function(R){const{uint16Array:I,uint32Array:C}=we;let P=R*2;for(;!We(P,I);)R=en(R),P=R*2;return hn(R,C)},A=function(R){const{uint16Array:I,uint32Array:C}=we;let P=R*2;for(;!We(P,I);)R=nn(R,C),P=R*2;return hn(R,C)+Rn(P,I)};const d=en(i),f=nn(i,c);let p=d,x=f,g,m,y,S;if(s&&(y=Ls,S=Br,ke(p,a,y),ke(x,a,S),g=s(y),m=s(S),m<g)){p=f,x=d;const R=g;g=m,m=R,y=S}y||(y=Ls,ke(p,a,y));const M=We(p*2,l),v=e(y,M,g,o+1,r+p/Ye);let w;if(v===kf){const R=T(p),C=A(p)-R;w=n(R,C,!0,o+1,r+p/Ye,y)}else w=v&&su(p,t,e,n,s,r,o+1);if(w)return!0;S=Br,ke(x,a,S);const _=We(x*2,l),b=e(S,_,m,o+1,r+x/Ye);let E;if(b===kf){const R=T(x),C=A(x)-R;E=n(R,C,!0,o+1,r+x/Ye,S)}else E=b&&su(x,t,e,n,s,r,o+1);return!!E}}const Vo=new we.constructor,Wl=new we.constructor,As=new ju(()=>new an),Er=new an,Ar=new an,Jc=new an,Zc=new an;let jc=!1;function Zb(i,t,e,n){if(jc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");jc=!0;const s=i._roots,r=t._roots;let o,a=0,l=0;const c=new Ht().copy(e).invert();for(let h=0,u=s.length;h<u;h++){Vo.setBuffer(s[h]),l=0;const d=As.getPrimitive();ke(0,Vo.float32Array,d),d.applyMatrix4(c);for(let f=0,p=r.length;f<p&&(Wl.setBuffer(r[f]),o=mi(0,0,e,c,n,a,l,0,0,d),Wl.clearBuffer(),l+=r[f].byteLength/Jn,!o);f++);if(As.releasePrimitive(d),Vo.clearBuffer(),a+=s[h].byteLength/Jn,o)break}return jc=!1,o}function mi(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=Wl,d=Vo):(u=Vo,d=Wl);const f=u.float32Array,p=u.uint32Array,x=u.uint16Array,g=d.float32Array,m=d.uint32Array,y=d.uint16Array,S=i*2,M=t*2,v=We(S,x),w=We(M,y);let _=!1;if(w&&v)h?_=s(hn(t,m),Rn(t*2,y),hn(i,p),Rn(i*2,x),l,o+t/Ye,a,r+i/Ye):_=s(hn(i,p),Rn(i*2,x),hn(t,m),Rn(t*2,y),a,r+i/Ye,l,o+t/Ye);else if(w){const b=As.getPrimitive();ke(t,g,b),b.applyMatrix4(e);const E=en(i),T=nn(i,p);ke(E,f,Er),ke(T,f,Ar);const A=b.intersectsBox(Er),R=b.intersectsBox(Ar);_=A&&mi(t,E,n,e,s,o,r,l,a+1,b,!h)||R&&mi(t,T,n,e,s,o,r,l,a+1,b,!h),As.releasePrimitive(b)}else{const b=en(t),E=nn(t,m);ke(b,g,Jc),ke(E,g,Zc);const T=c.intersectsBox(Jc),A=c.intersectsBox(Zc);if(T&&A)_=mi(i,b,e,n,s,r,o,a,l+1,c,h)||mi(i,E,e,n,s,r,o,a,l+1,c,h);else if(T)if(v)_=mi(i,b,e,n,s,r,o,a,l+1,c,h);else{const R=As.getPrimitive();R.copy(Jc).applyMatrix4(e);const I=en(i),C=nn(i,p);ke(I,f,Er),ke(C,f,Ar);const P=R.intersectsBox(Er),N=R.intersectsBox(Ar);_=P&&mi(b,I,n,e,s,o,r,l,a+1,R,!h)||N&&mi(b,C,n,e,s,o,r,l,a+1,R,!h),As.releasePrimitive(R)}else if(A)if(v)_=mi(i,E,e,n,s,r,o,a,l+1,c,h);else{const R=As.getPrimitive();R.copy(Zc).applyMatrix4(e);const I=en(i),C=nn(i,p);ke(I,f,Er),ke(C,f,Ar);const P=R.intersectsBox(Er),N=R.intersectsBox(Ar);_=P&&mi(E,I,n,e,s,o,r,l,a+1,R,!h)||N&&mi(E,C,n,e,s,o,r,l,a+1,R,!h),As.releasePrimitive(R)}}return _}const Qc=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!We(o,e);)r=en(r),o=r*2;return hn(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!We(o,e);)r=nn(r,t),o=r*2;return hn(r,t)+Rn(o,e)};const s=(r,o,a)=>{const l=o*2,c=We(l,e);if(!r(a,c,o)&&!c){const u=en(o),d=nn(o,t);s(r,u,a+1),s(r,d,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,h=t[l+6],u=e[c+14];return r(o,a,new Float32Array(i,l*4,6),h,u)}else{const c=Ju(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}},jb="0.10.0",Wf=new an,Rr=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=jb);class Qb{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...ag,...t},Yb(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,d=t+e;u<d;u++){this.writePrimitiveBounds(u,Rr,0);const[f,p,x,g,m,y]=Rr;f<r&&(r=f),g>l&&(l=g),p<o&&(o=p),m>c&&(c=m),x<a&&(a=x),y>h&&(h=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(t,e,n){const s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Rr,0);const[a,l,c,h,u,d]=Rr,f=(a+h)/2,p=(l+u)/2,x=(c+d)/2,g=(h-a)/2,m=(u-l)/2,y=(d-c)/2,S=(r-s)*6;n[S+0]=f,n[S+1]=g+(Math.abs(f)+g)*Rl,n[S+2]=p,n[S+3]=m+(Math.abs(p)+m)*Rl,n[S+4]=x,n[S+5]=y+(Math.abs(x)+y)*Rl}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){const n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{const n=this._roots;for(let s=0;s<n.length;s++){const r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/Jn;for(let c=0;c<l;c++){const h=Ye*c,u=2*h;We(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){Qc.setBVH(this,e),Qc.traverse(t),Qc.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/Jn;for(let c=l-1;c>=0;c--){const h=c*Ye,u=h*2;if(We(u,o)){const f=hn(h,r),p=Rn(u,o);this.writePrimitiveRangeBounds(f,p,Rr,0),a.set(Rr,h)}else{const f=en(h),p=nn(h,r);for(let x=0;x<3;x++){const g=a[f+x],m=a[f+x+3],y=a[p+x],S=a[p+x+3];a[h+x]=g<y?g:y,a[h+x+3]=m>S?m:S}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ke(0,new Float32Array(n),Wf),t.union(Wf)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const u=s;s=(d,f,p,x,g)=>u(d,f,p,x,g)?!0:a(d,f,this,r,p,x,o)}else s||(r?s=(u,d,f,p)=>a(u,d,this,r,f,p,o):s=(u,d,f)=>f);let l=!1,c=0;const h=this._roots;for(let u=0,d=h.length;u<d;u++){const f=h[u];if(l=Jb(this,u,n,s,e,c),l)break;c+=f.byteLength/Jn}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return Zb(this,t,e,s)}}function tw(){return typeof SharedArrayBuffer<"u"}function Qu(i){return i.index?i.index.count:i.attributes.position.count}function ic(i){return Qu(i)/3}function ew(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function nw(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=ew(e,n);i.setIndex(new he(s,1));for(let r=0;r<e;r++)s[r]=r}}function iw(i,t,e){const n=Qu(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function sw(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Xf(i,t,e){const n=iw(i,t,e),s=sw(i,e);if(!s.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,l=Qu(i)/e,c=[];for(const d of s){const{offset:f,count:p}=d,x=f,g=isFinite(p)?p:l-f,m=f+g;x<a&&m>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,m),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let h=0,u=null;for(const d of c){const f=d.pos;h!==0&&f!==u&&r.push({offset:u,count:f-u}),h+=d.isStart?1:-1,u=f}return r}function rw(i,t){const e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<i.length;c++){const{offset:h,count:u}=i[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}class ow extends Qb{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!tw())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...ag,...e},e[Ku]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const s=Xf(e,t.range,n),r=rw(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else nw(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new an))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Xf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class us{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}us.prototype.setFromBox=(function(){const i=new D;return function(e,n){const s=n.min,r=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);const u=e.dot(i);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();const aw=(function(){const i=new D,t=new D,e=new D;return function(s,r,o){const a=s.start,l=i,c=r.start,h=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const u=e.dot(h),d=h.dot(l),f=h.dot(h),p=e.dot(l),g=l.dot(l)*f-d*d;let m,y;g!==0?m=(u*d-p*f)/g:m=0,y=(u+m*d)/f,o.x=m,o.y=y}})(),td=(function(){const i=new Jt,t=new D,e=new D;return function(s,r,o,a){aw(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;const d=t,f=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),d.distanceToSquared(u)<=f.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(f);return}}}})(),lw=(function(){const i=new D,t=new D,e=new Xn,n=new hs;return function(r,o){const{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;const x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){const m=x.projectPoint(l,t);if(o.containsPoint(m))return!0}return!1}})(),cw=["x","y","z"],rs=1e-15,qf=rs*rs;function ei(i){return Math.abs(i)<rs}class vi extends Ge{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new us),this.points=[this.a,this.b,this.c],this.plane=new Xn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new hs,this.needsUpdate=!0}intersectsSphere(t){return lw(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);const c=r[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,s);const u=r[2],d=o[2];u.subVectors(e,n),d.setFromPoints(u,s);const f=r[3],p=o[3];f.subVectors(n,t),p.setFromPoints(f,s);const x=c.length(),g=u.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<rs?g<rs||m<rs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<rs?m<rs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):m<rs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}vi.prototype.closestPointToSegment=(function(){const i=new D,t=new D,e=new hs;return function(s,r=null,o=null){this.needsUpdate&&this.update();const{start:a,end:l}=s,c=this.points;let h,u=1/0;const d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let p=0;p<3;p++){const x=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[x]),td(e,s,i,t),h=i.distanceToSquared(t),h<u&&(u=h,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(u)}})();vi.prototype.intersectsTriangle=(function(){const i=new vi,t=new us,e=new us,n=new D,s=new D,r=new D,o=new D,a=new hs,l=new hs,c=new D,h=new Jt,u=new Jt;function d(S,M,v,w){const _=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?_.copy(S.plane.normal):_.copy(M.plane.normal);const b=S.satBounds,E=S.satAxes;for(let R=1;R<4;R++){const I=b[R],C=E[R];if(t.setFromPoints(C,M.points),I.isSeparated(t)||(o.copy(_).cross(C),t.setFromPoints(o,S.points),e.setFromPoints(o,M.points),t.isSeparated(e)))return!1}const T=M.satBounds,A=M.satAxes;for(let R=1;R<4;R++){const I=T[R],C=A[R];if(t.setFromPoints(C,S.points),I.isSeparated(t)||(o.crossVectors(_,C),t.setFromPoints(o,S.points),e.setFromPoints(o,M.points),t.isSeparated(e)))return!1}return v&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function f(S,M,v,w,_,b,E,T,A,R,I){let C=E/(E-T);R.x=w+(_-w)*C,I.start.subVectors(M,S).multiplyScalar(C).add(S),C=E/(E-A),R.y=w+(b-w)*C,I.end.subVectors(v,S).multiplyScalar(C).add(S)}function p(S,M,v,w,_,b,E,T,A,R,I){if(_>0)f(S.c,S.a,S.b,w,M,v,A,E,T,R,I);else if(b>0)f(S.b,S.a,S.c,v,M,w,T,E,A,R,I);else if(T*A>0||E!=0)f(S.a,S.b,S.c,M,v,w,E,T,A,R,I);else if(T!=0)f(S.b,S.a,S.c,v,M,w,T,E,A,R,I);else if(A!=0)f(S.c,S.a,S.b,w,M,v,A,E,T,R,I);else return!0;return!1}function x(S,M,v,w){const _=M.degenerateSegment,b=S.plane.distanceToPoint(_.start),E=S.plane.distanceToPoint(_.end);return ei(b)?ei(E)?d(S,M,v,w):(v&&(v.start.copy(_.start),v.end.copy(_.start)),S.containsPoint(_.start)):ei(E)?(v&&(v.start.copy(_.end),v.end.copy(_.end)),S.containsPoint(_.end)):S.plane.intersectLine(_,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),S.containsPoint(n)):!1}function g(S,M,v){const w=M.a;return ei(S.plane.distanceToPoint(w))&&S.containsPoint(w)?(v&&(v.start.copy(w),v.end.copy(w)),!0):!1}function m(S,M,v){const w=S.degenerateSegment,_=M.a;return w.closestPointToPoint(_,!0,n),_.distanceToSquared(n)<qf?(v&&(v.start.copy(_),v.end.copy(_)),!0):!1}function y(S,M,v,w){if(S.isDegenerateIntoSegment)if(M.isDegenerateIntoSegment){const _=S.degenerateSegment,b=M.degenerateSegment,E=s,T=r;_.delta(E),b.delta(T);const A=n.subVectors(b.start,_.start),R=E.x*T.y-E.y*T.x;if(ei(R))return!1;const I=(A.x*T.y-A.y*T.x)/R,C=-(E.x*A.y-E.y*A.x)/R;if(I<0||I>1||C<0||C>1)return!1;const P=_.start.z+E.z*I,N=b.start.z+T.z*C;return ei(P-N)?(v&&(v.start.copy(_.start).addScaledVector(E,I),v.end.copy(_.start).addScaledVector(E,I)),!0):!1}else return M.isDegenerateIntoPoint?m(S,M,v):x(M,S,v,w);else{if(S.isDegenerateIntoPoint)return M.isDegenerateIntoPoint?M.a.distanceToSquared(S.a)<qf?(v&&(v.start.copy(S.a),v.end.copy(S.a)),!0):!1:M.isDegenerateIntoSegment?m(M,S,v):g(M,S,v);if(M.isDegenerateIntoPoint)return g(S,M,v);if(M.isDegenerateIntoSegment)return x(S,M,v,w)}}return function(M,v=null,w=!1){this.needsUpdate&&this.update(),M.isExtendedTriangle?M.needsUpdate&&M.update():(i.copy(M),i.update(),M=i);const _=y(this,M,v,w);if(_!==void 0)return _;const b=this.plane,E=M.plane;let T=E.distanceToPoint(this.a),A=E.distanceToPoint(this.b),R=E.distanceToPoint(this.c);ei(T)&&(T=0),ei(A)&&(A=0),ei(R)&&(R=0);const I=T*A,C=T*R;if(I>0&&C>0)return!1;let P=b.distanceToPoint(M.a),N=b.distanceToPoint(M.b),U=b.distanceToPoint(M.c);ei(P)&&(P=0),ei(N)&&(N=0),ei(U)&&(U=0);const O=P*N,k=P*U;if(O>0&&k>0)return!1;s.copy(b.normal),r.copy(E.normal);const H=s.cross(r);let V=0,X=Math.abs(H.x);const st=Math.abs(H.y);st>X&&(X=st,V=1),Math.abs(H.z)>X&&(V=2);const Z=cw[V],ct=this.a[Z],wt=this.b[Z],dt=this.c[Z],ut=M.a[Z],Lt=M.b[Z],Pt=M.c[Z];if(p(this,ct,wt,dt,I,C,T,A,R,h,a))return d(this,M,v,w);if(p(M,ut,Lt,Pt,O,k,P,N,U,u,l))return d(this,M,v,w);if(h.y<h.x){const zt=h.y;h.y=h.x,h.x=zt,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){const zt=u.y;u.y=u.x,u.x=zt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(v&&(u.x>h.x?v.start.copy(l.start):v.start.copy(a.start),u.y<h.y?v.end.copy(l.end):v.end.copy(a.end)),!0)}})();vi.prototype.distanceToPoint=(function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();vi.prototype.distanceToTriangle=(function(){const i=new D,t=new D,e=["a","b","c"],n=new hs,s=new hs;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d;const f=e[u],p=o[f];this.closestPointToPoint(p,i),d=p.distanceToSquared(i),d<h&&(h=d,a&&a.copy(i),l&&l.copy(p));const x=this[f];o.closestPointToPoint(x,i),d=x.distanceToSquared(i),d<h&&(h=d,a&&a.copy(x),l&&l.copy(i))}for(let u=0;u<3;u++){const d=e[u],f=e[(u+1)%3];n.set(this[d],this[f]);for(let p=0;p<3;p++){const x=e[p],g=e[(p+1)%3];s.set(o[x],o[g]),td(n,s,i,t);const m=i.distanceToSquared(t);m<h&&(h=m,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();class Un{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ht,this.invMatrix=new Ht,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new us),this.alignedSatBounds=new Array(3).fill().map(()=>new us),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Un.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){const d=1*c|2*h|4*u,f=s[d];f.x=c?n.x:e.x,f.y=h?n.y:e.y,f.z=u?n.z:e.z,f.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){const h=o[c],u=r[c],d=1<<c,f=s[d];h.subVectors(a,f),u.setFromPoints(h,s)}const l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Un.prototype.intersectsBox=(function(){const i=new us;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){const c=o[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();Un.prototype.intersectsTriangle=(function(){const i=new vi,t=new Array(3),e=new us,n=new us,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);const a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let d=0;d<3;d++){const f=a[d],p=l[d];if(e.setFromPoints(p,t),f.isSeparated(e))return!1}const c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){const f=c[d],p=h[d];if(e.setFromPoints(p,u),f.isSeparated(e))return!1}for(let d=0;d<3;d++){const f=l[d];for(let p=0;p<4;p++){const x=h[p];if(s.crossVectors(f,x),e.setFromPoints(s,t),n.setFromPoints(s,u),e.isSeparated(n))return!1}}return!0}})();Un.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Un.prototype.distanceToPoint=(function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Un.prototype.distanceToBox=(function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new hs),e=new Array(12).fill().map(()=>new hs),n=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;const h=a*a,u=o.min,d=o.max,f=this.points;let p=1/0;for(let g=0;g<8;g++){const m=f[g];s.copy(m).clamp(u,d);const y=m.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(m),c&&c.copy(s),y<h))return Math.sqrt(y)}let x=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){const S=(g+1)%3,M=(g+2)%3,v=m<<S|y<<M,w=1<<g|m<<S|y<<M,_=f[v],b=f[w];t[x].set(_,b);const T=i[g],A=i[S],R=i[M],I=e[x],C=I.start,P=I.end;C[T]=u[T],C[A]=m?u[A]:d[A],C[R]=y?u[R]:d[R],P[T]=d[T],P[A]=m?u[A]:d[A],P[R]=y?u[R]:d[R],x++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){s.x=g?d.x:u.x,s.y=m?d.y:u.y,s.z=y?d.z:u.z,this.closestPointToPoint(s,n);const S=s.distanceToSquared(n);if(S<p&&(p=S,l&&l.copy(n),c&&c.copy(s),S<h))return Math.sqrt(S)}for(let g=0;g<12;g++){const m=t[g];for(let y=0;y<12;y++){const S=e[y];td(m,S,n,s);const M=n.distanceToSquared(s);if(M<p&&(p=M,l&&l.copy(n),c&&c.copy(s),M<h))return Math.sqrt(M)}}return Math.sqrt(p)}})();class hw extends ju{constructor(){super(()=>new vi)}}const ai=new hw,Mo=new D,th=new D;function uw(i,t,e={},n=0,s=1/0){const r=n*n,o=s*s;let a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(Mo.copy(t).clamp(h.min,h.max),Mo.distanceToSquared(t)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,Mo);const d=t.distanceToSquared(Mo);return d<a&&(th.copy(Mo),a=d,l=u),d<r}}),a===1/0)return null;const c=Math.sqrt(a);return e.point?e.point.copy(th):e.point=th.clone(),e.distance=c,e.faceIndex=l,e}const qa=parseInt(sa)>=169,dw=parseInt(sa)<=161,Xs=new D,qs=new D,$s=new D,$a=new Jt,Ya=new Jt,Ka=new Jt,$f=new D,Yf=new D,Kf=new D,So=new D;function fw(i,t,e,n,s,r,o,a){let l;if(r===Nn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==qn,s),l===null)return null;const c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Jf(i,t,e,n,s,r,o,a,l,c,h){Xs.fromBufferAttribute(t,r),qs.fromBufferAttribute(t,o),$s.fromBufferAttribute(t,a);const u=fw(i,Xs,qs,$s,So,l,c,h);if(u){if(n){$a.fromBufferAttribute(n,r),Ya.fromBufferAttribute(n,o),Ka.fromBufferAttribute(n,a),u.uv=new Jt;const f=Ge.getInterpolation(So,Xs,qs,$s,$a,Ya,Ka,u.uv);qa||(u.uv=f)}if(s){$a.fromBufferAttribute(s,r),Ya.fromBufferAttribute(s,o),Ka.fromBufferAttribute(s,a),u.uv1=new Jt;const f=Ge.getInterpolation(So,Xs,qs,$s,$a,Ya,Ka,u.uv1);qa||(u.uv1=f),dw&&(u.uv2=u.uv1)}if(e){$f.fromBufferAttribute(e,r),Yf.fromBufferAttribute(e,o),Kf.fromBufferAttribute(e,a),u.normal=new D;const f=Ge.getInterpolation(So,Xs,qs,$s,$f,Yf,Kf,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),qa||(u.normal=f)}const d={a:r,b:o,c:a,normal:new D,materialIndex:0};if(Ge.getNormal(Xs,qs,$s,d.normal),u.face=d,u.faceIndex=r,qa){const f=new D;Ge.getBarycoord(So,Xs,qs,$s,f),u.barycoord=f}}return u}function Zf(i){return i&&i.isMaterial?i.side:i}function sc(i,t,e,n,s,r,o){const a=n*3;let l=a+0,c=a+1,h=a+2;const{index:u,groups:d}=i;i.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));const{position:f,normal:p,uv:x,uv1:g}=i.attributes;if(Array.isArray(t)){const m=n*3;for(let y=0,S=d.length;y<S;y++){const{start:M,count:v,materialIndex:w}=d[y];if(m>=M&&m<M+v){const _=Zf(t[w]),b=Jf(e,f,p,x,g,l,c,h,_,r,o);if(b)if(b.faceIndex=n,b.face.materialIndex=w,s)s.push(b);else return b}}}else{const m=Zf(t),y=Jf(e,f,p,x,g,l,c,h,m,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function un(i,t,e,n){const s=i.a,r=i.b,o=i.c;let a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function pw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++)sc(l,t,e,h,r,o,a)}function mw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,h=null;for(let u=n,d=n+s;u<d;u++){let f;f=sc(a,t,e,u,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function gw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,u=t+i;h<u;h++){let d;if(d=h,un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function _w(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const h=i._roots;for(let d=0,f=h.length;d<f;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,f,p=!1){const x=d*2;if(We(x,a)){const g=hn(d,o),m=Rn(x,a);let y=1/0,S=1/0,M=1/0,v=-1/0,w=-1/0,_=-1/0;for(let b=3*g,E=3*(g+m);b<E;b++){let T=n[b];const A=s.getX(T),R=s.getY(T),I=s.getZ(T);A<y&&(y=A),A>v&&(v=A),R<S&&(S=R),R>w&&(w=R),I<M&&(M=I),I>_&&(_=I)}return l[d+0]!==y||l[d+1]!==S||l[d+2]!==M||l[d+3]!==v||l[d+4]!==w||l[d+5]!==_?(l[d+0]=y,l[d+1]=S,l[d+2]=M,l[d+3]=v,l[d+4]=w,l[d+5]=_,!0):!1}else{const g=en(d),m=nn(d,o);let y=p,S=!1,M=!1;if(t){if(!y){const T=g/Ye+f/Jn,A=m/Ye+f/Jn;S=t.has(T),M=t.has(A),y=!S&&!M}}else S=!0,M=!0;const v=y||S,w=y||M;let _=!1;v&&(_=u(g,f,y));let b=!1;w&&(b=u(m,f,y));const E=_||b;if(E)for(let T=0;T<3;T++){const A=g+T,R=m+T,I=l[A],C=l[A+3],P=l[R],N=l[R+3];l[d+T]=I<P?I:P,l[d+T+3]=C>N?C:N}return E}}}function ci(i,t,e,n,s){let r,o,a,l,c,h;const u=1/e.direction.x,d=1/e.direction.y,f=1/e.direction.z,p=e.origin.x,x=e.origin.y,g=e.origin.z;let m=t[i],y=t[i+3],S=t[i+1],M=t[i+3+1],v=t[i+2],w=t[i+3+2];return u>=0?(r=(m-p)*u,o=(y-p)*u):(r=(y-p)*u,o=(m-p)*u),d>=0?(a=(S-x)*d,l=(M-x)*d):(a=(M-x)*d,l=(S-x)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(v-g)*f,h=(w-g)*f):(c=(w-g)*f,h=(v-g)*f),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=n)}function xw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++){let d=c?c[h]:h;sc(l,t,e,d,r,o,a)}}function yw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,h=null;for(let u=n,d=n+s;u<d;u++){let f;f=sc(a,t,e,l?l[u]:u,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function vw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,u=t+i;h<u;h++){let d;if(d=e.resolveTriangleIndex(h),un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function Mw(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),ci(0,we.float32Array,n,r,o)&&ru(0,i,e,n,s,r,o),we.clearBuffer()}function ru(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,h=i*2;if(We(h,l)){const d=hn(i,c),f=Rn(h,l);pw(t,e,n,d,f,s,r,o)}else{const d=en(i);ci(d,a,n,r,o)&&ru(d,t,e,n,s,r,o);const f=nn(i,c);ci(f,a,n,r,o)&&ru(f,t,e,n,s,r,o)}}const Sw=["x","y","z"];function bw(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return ci(0,we.float32Array,n,s,r)&&(o=ou(0,i,e,n,s,r)),we.clearBuffer(),o}function ou(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(We(c,a)){const u=hn(i,l),d=Rn(c,a);return mw(t,e,n,u,d,s,r)}else{const u=Ju(i,l),d=Sw[u],p=n.direction[d]>=0;let x,g;p?(x=en(i),g=nn(i,l)):(x=nn(i,l),g=en(i));const y=ci(x,o,n,s,r)?ou(x,t,e,n,s,r):null;if(y){const v=y.point[d];if(p?v<=o[g+u]:v>=o[g+u+3])return y}const M=ci(g,o,n,s,r)?ou(g,t,e,n,s,r):null;return y&&M?y.distance<=M.distance?y:M:y||M||null}}const Ja=new an,Pr=new vi,Cr=new vi,bo=new Ht,jf=new Un,Za=new Un;function ww(i,t,e,n){we.setBuffer(i._roots[t]);const s=au(0,i,e,n);return we.clearBuffer(),s}function au(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),jf.set(e.boundingBox.min,e.boundingBox.max,n),s=jf),We(l,o)){const h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,p=e.attributes.position,x=hn(i,a),g=Rn(l,o);if(bo.copy(n).invert(),e.boundsTree)return ke(i,r,Za),Za.matrix.copy(bo),Za.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Za.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=x*3,M=(g+x)*3;S<M;S+=3)if(un(Cr,S,u,d),Cr.needsUpdate=!0,y.intersectsTriangle(Cr))return!0;return!1}});{const m=ic(e);for(let y=x*3,S=(g+x)*3;y<S;y+=3){un(Pr,y,u,d),Pr.a.applyMatrix4(bo),Pr.b.applyMatrix4(bo),Pr.c.applyMatrix4(bo),Pr.needsUpdate=!0;for(let M=0,v=m*3;M<v;M+=3)if(un(Cr,M,f,p),Cr.needsUpdate=!0,Pr.intersectsTriangle(Cr))return!0}}}else{const h=en(i),u=nn(i,a);return ke(h,r,Ja),!!(s.intersectsBox(Ja)&&au(h,t,e,n,s)||(ke(u,r,Ja),s.intersectsBox(Ja)&&au(u,t,e,n,s)))}}const ja=new Ht,eh=new Un,wo=new Un,Tw=new D,Ew=new D,Aw=new D,Rw=new D;function Pw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),eh.set(t.boundingBox.min,t.boundingBox.max,e),eh.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=ai.getPrimitive(),f=ai.getPrimitive();let p=Tw,x=Ew,g=null,m=null;s&&(g=Aw,m=Rw);let y=1/0,S=null,M=null;return ja.copy(e).invert(),wo.matrix.copy(ja),i.shapecast({boundsTraverseOrder:v=>eh.distanceToBox(v),intersectsBounds:(v,w,_)=>_<y&&_<o?(w&&(wo.min.copy(v.min),wo.max.copy(v.max),wo.needsUpdate=!0),!0):!1,intersectsRange:(v,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>wo.distanceToBox(b),intersectsBounds:(b,E,T)=>T<y&&T<o,intersectsRange:(b,E)=>{for(let T=b,A=b+E;T<A;T++){un(f,3*T,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let R=v,I=v+w;R<I;R++){un(d,3*R,c,l),d.needsUpdate=!0;const C=d.distanceToTriangle(f,p,g);if(C<y&&(x.copy(p),m&&m.copy(g),y=C,S=R,M=T),C<r)return!0}}}});{const _=ic(t);for(let b=0,E=_;b<E;b++){un(f,3*b,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let T=v,A=v+w;T<A;T++){un(d,3*T,c,l),d.needsUpdate=!0;const R=d.distanceToTriangle(f,p,g);if(R<y&&(x.copy(p),m&&m.copy(g),y=R,S=T,M=b),R<r)return!0}}}}}),ai.releasePrimitive(d),ai.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(ja),x.applyMatrix4(ja),s.distance=x.sub(s.point).length(),s.faceIndex=M),n)}function Cw(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const h=i._roots;for(let d=0,f=h.length;d<f;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,f,p=!1){const x=d*2;if(We(x,a)){const g=hn(d,o),m=Rn(x,a);let y=1/0,S=1/0,M=1/0,v=-1/0,w=-1/0,_=-1/0;for(let b=g,E=g+m;b<E;b++){const T=3*i.resolveTriangleIndex(b);for(let A=0;A<3;A++){let R=T+A;R=n?n[R]:R;const I=s.getX(R),C=s.getY(R),P=s.getZ(R);I<y&&(y=I),I>v&&(v=I),C<S&&(S=C),C>w&&(w=C),P<M&&(M=P),P>_&&(_=P)}}return l[d+0]!==y||l[d+1]!==S||l[d+2]!==M||l[d+3]!==v||l[d+4]!==w||l[d+5]!==_?(l[d+0]=y,l[d+1]=S,l[d+2]=M,l[d+3]=v,l[d+4]=w,l[d+5]=_,!0):!1}else{const g=en(d),m=nn(d,o);let y=p,S=!1,M=!1;if(t){if(!y){const T=g/Ye+f/Jn,A=m/Ye+f/Jn;S=t.has(T),M=t.has(A),y=!S&&!M}}else S=!0,M=!0;const v=y||S,w=y||M;let _=!1;v&&(_=u(g,f,y));let b=!1;w&&(b=u(m,f,y));const E=_||b;if(E)for(let T=0;T<3;T++){const A=g+T,R=m+T,I=l[A],C=l[A+3],P=l[R],N=l[R+3];l[d+T]=I<P?I:P,l[d+T+3]=C>N?C:N}return E}}}function Lw(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),ci(0,we.float32Array,n,r,o)&&lu(0,i,e,n,s,r,o),we.clearBuffer()}function lu(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,h=i*2;if(We(h,l)){const d=hn(i,c),f=Rn(h,l);xw(t,e,n,d,f,s,r,o)}else{const d=en(i);ci(d,a,n,r,o)&&lu(d,t,e,n,s,r,o);const f=nn(i,c);ci(f,a,n,r,o)&&lu(f,t,e,n,s,r,o)}}const Iw=["x","y","z"];function Dw(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return ci(0,we.float32Array,n,s,r)&&(o=cu(0,i,e,n,s,r)),we.clearBuffer(),o}function cu(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(We(c,a)){const u=hn(i,l),d=Rn(c,a);return yw(t,e,n,u,d,s,r)}else{const u=Ju(i,l),d=Iw[u],p=n.direction[d]>=0;let x,g;p?(x=en(i),g=nn(i,l)):(x=nn(i,l),g=en(i));const y=ci(x,o,n,s,r)?cu(x,t,e,n,s,r):null;if(y){const v=y.point[d];if(p?v<=o[g+u]:v>=o[g+u+3])return y}const M=ci(g,o,n,s,r)?cu(g,t,e,n,s,r):null;return y&&M?y.distance<=M.distance?y:M:y||M||null}}const Qa=new an,Lr=new vi,Ir=new vi,To=new Ht,Qf=new Un,tl=new Un;function Nw(i,t,e,n){we.setBuffer(i._roots[t]);const s=hu(0,i,e,n);return we.clearBuffer(),s}function hu(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Qf.set(e.boundingBox.min,e.boundingBox.max,n),s=Qf),We(l,o)){const h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,p=e.attributes.position,x=hn(i,a),g=Rn(l,o);if(To.copy(n).invert(),e.boundsTree)return ke(i,r,tl),tl.matrix.copy(To),tl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>tl.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=x,M=g+x;S<M;S++)if(un(Ir,3*t.resolveTriangleIndex(S),u,d),Ir.needsUpdate=!0,y.intersectsTriangle(Ir))return!0;return!1}});{const m=ic(e);for(let y=x,S=g+x;y<S;y++){const M=t.resolveTriangleIndex(y);un(Lr,3*M,u,d),Lr.a.applyMatrix4(To),Lr.b.applyMatrix4(To),Lr.c.applyMatrix4(To),Lr.needsUpdate=!0;for(let v=0,w=m*3;v<w;v+=3)if(un(Ir,v,f,p),Ir.needsUpdate=!0,Lr.intersectsTriangle(Ir))return!0}}}else{const h=en(i),u=nn(i,a);return ke(h,r,Qa),!!(s.intersectsBox(Qa)&&hu(h,t,e,n,s)||(ke(u,r,Qa),s.intersectsBox(Qa)&&hu(u,t,e,n,s)))}}const el=new Ht,nh=new Un,Eo=new Un,Fw=new D,Uw=new D,Bw=new D,Ow=new D;function kw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),nh.set(t.boundingBox.min,t.boundingBox.max,e),nh.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=ai.getPrimitive(),f=ai.getPrimitive();let p=Fw,x=Uw,g=null,m=null;s&&(g=Bw,m=Ow);let y=1/0,S=null,M=null;return el.copy(e).invert(),Eo.matrix.copy(el),i.shapecast({boundsTraverseOrder:v=>nh.distanceToBox(v),intersectsBounds:(v,w,_)=>_<y&&_<o?(w&&(Eo.min.copy(v.min),Eo.max.copy(v.max),Eo.needsUpdate=!0),!0):!1,intersectsRange:(v,w)=>{if(t.boundsTree){const _=t.boundsTree;return _.shapecast({boundsTraverseOrder:b=>Eo.distanceToBox(b),intersectsBounds:(b,E,T)=>T<y&&T<o,intersectsRange:(b,E)=>{for(let T=b,A=b+E;T<A;T++){const R=_.resolveTriangleIndex(T);un(f,3*R,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let I=v,C=v+w;I<C;I++){const P=i.resolveTriangleIndex(I);un(d,3*P,c,l),d.needsUpdate=!0;const N=d.distanceToTriangle(f,p,g);if(N<y&&(x.copy(p),m&&m.copy(g),y=N,S=I,M=T),N<r)return!0}}}})}else{const _=ic(t);for(let b=0,E=_;b<E;b++){un(f,3*b,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let T=v,A=v+w;T<A;T++){const R=i.resolveTriangleIndex(T);un(d,3*R,c,l),d.needsUpdate=!0;const I=d.distanceToTriangle(f,p,g);if(I<y&&(x.copy(p),m&&m.copy(g),y=I,S=T,M=b),I<r)return!0}}}}}),ai.releasePrimitive(d),ai.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(el),x.applyMatrix4(el),s.distance=x.sub(s.point).length(),s.faceIndex=M),n)}function tp(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}const nl=new Un,il=new rr,ep=new D,np=new Ht,ip=new D,ih=["getX","getY","getZ"];class Jr extends ow{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));const a=new Jr(e,{...n,[Ku]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const c=e.getIndex();if(c===null){const h=new he(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){const u=c[h],d=new Uint32Array(u),f=new Uint16Array(u);for(let p=0,x=u.byteLength/Jn;p<x;p++){const g=Ye*p,m=2*g;We(m,f)||(d[g+6]=d[g+6]/Ye-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3;let h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let f=0;f<3;f++){const p=o[ih[f]](h),x=o[ih[f]](u),g=o[ih[f]](d);let m=p;x<m&&(m=x),g<m&&(m=g);let y=p;x>y&&(y=x),g>y&&(y=g),e[n+f]=m,e[n+f+3]=y}return e}computePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,h=o.offset||0;let u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);const d=["getX","getY","getZ"],f=n.offset;for(let p=t,x=t+e;p<x;p++){const m=(r?r[p]:p)*3,y=(p-f)*6;let S=m+0,M=m+1,v=m+2;a&&(S=a[S],M=a[M],v=a[v]),l||(S=S*u+h,M=M*u+h,v=v*u+h);for(let w=0;w<3;w++){let _,b,E;l?(_=o[d[w]](S),b=o[d[w]](M),E=o[d[w]](v)):(_=c[S+w],b=c[M+w],E=c[v+w]);let T=_;b<T&&(T=b),E<T&&(T=E);let A=_;b>A&&(A=b),E>A&&(A=E);const R=(A-T)/2,I=w*2;n[y+I+0]=T+R,n[y+I+1]=R+(Math.abs(T)+R)*Rl}}return n}raycastObject3D(t,e,n=[]){const{material:s}=t;if(s===void 0)return;np.copy(t.matrixWorld).invert(),il.copy(e.ray).applyMatrix4(np),ip.setFromMatrixScale(t.matrixWorld),ep.copy(il.direction).multiply(ip);const r=ep.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(il,s,o,a);l=tp(l,t,e),l&&n.push(l)}else{const l=this.raycast(il,s,o,a);for(let c=0,h=l.length;c<h;c++){const u=tp(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?Cw:_w)(this,t)}raycast(t,e=yi,n=0,s=1/0){const r=this._roots,o=[],a=this.indirect?Lw:Mw;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=yi,n=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?Dw:bw;for(let l=0,c=r.length;l<c;l++){const h=a(this,l,e,t,n,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?Nw:ww;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=ai.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?vw:gw});return ai.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const o=ai.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=ai.getPrimitive(),h=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof Jr))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const d=(f,p,x,g,m,y,S,M)=>{for(let v=x,w=x+g;v<w;v++){const _=t.resolveTriangleIndex(v);un(c,_*3,h,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let b=f,E=f+p;b<E;b++){const T=this.resolveTriangleIndex(b);if(un(o,T*3,a,l),o.needsUpdate=!0,r(o,c,T,_,m,y,S,M))return!0}}return!1};if(s){const f=s;s=function(p,x,g,m,y,S,M,v){return f(p,x,g,m,y,S,M,v)?!0:d(p,x,g,m,y,S,M,v)}}else s=d}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return nl.set(t.min,t.max,e),nl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>nl.intersectsBox(n),intersectsTriangle:n=>nl.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?kw:Pw)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return uw(this,t,e,n,s)}}const sp=new D,rp=new D,op=new D,sl=new D,rl=new D,ol=new D,al=new D,ap=new D,zw={point:new D,distance:0,faceIndex:0};class Vw{renderMesh;mesh;vertCount;restPos;restNorm;skinIndices;skinWeights;indices;worldPos;prevWorldPos;worldNorm;vertexSoftness;vertexMaxIndent;geometry;bvh;bindToWorld=new Ht;dirty=!0;constructor(t,e){this.mesh=t;const n=t.geometry,s=n.getAttribute("position"),r=n.getAttribute("normal"),o=n.getIndex(),a=n.getAttribute("skinIndex"),l=n.getAttribute("skinWeight");if(this.vertCount=s.count,this.restPos=Float32Array.from(s.array),this.restNorm=Float32Array.from(r.array),this.skinIndices=a.array,this.skinWeights=l.array,o)this.indices=Uint32Array.from(o.array);else{this.indices=new Uint32Array(this.vertCount);for(let c=0;c<this.vertCount;c++)this.indices[c]=c}if(this.worldPos=new Float32Array(this.vertCount*3),this.prevWorldPos=new Float32Array(this.vertCount*3),this.worldNorm=new Float32Array(this.vertCount*3),this.vertexSoftness=new Float32Array(this.vertCount).fill(1),this.vertexMaxIndent=new Float32Array(this.vertCount).fill(.004),e){const c=t.skeleton.bones;for(let h=0;h<this.vertCount;h++){const u=h*4;let d=0,f=0,p=0;for(let x=0;x<4;x++){const g=this.skinWeights[u+x];if(g===0)continue;const m=c[this.skinIndices[u+x]],y=m?e.get(m.name):void 0;d+=g*(y?.softness??1),f+=g*(y?.maxIndent??.0035),p+=g}p>1e-6&&(this.vertexSoftness[h]=d/p,this.vertexMaxIndent[h]=f/p)}}this.renderMesh={positions:new Float32Array(this.vertCount*3),normals:new Float32Array(this.vertCount*3),indices:this.indices},this.geometry=new ze,this.geometry.setAttribute("position",new he(this.worldPos,3)),this.geometry.setIndex(new he(this.indices,1)),this.syncSkin(!0),this.prevWorldPos.set(this.worldPos),this.bvh=new Jr(this.geometry,{indirect:!1})}markDirty(){this.dirty=!0}refreshRenderMesh(){this.renderMesh.positions.set(this.worldPos),this.renderMesh.normals.set(this.worldNorm)}beginStep(){this.dirty&&(this.syncSkin(!1),this.bvh.refit(),this.dirty=!1)}endStep(){this.prevWorldPos.set(this.worldPos)}query(t,e,n,s,r,o){ap.set(t,e,n);const a=this.bvh.closestPointToPoint(ap,zw,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.indices[l],h=this.indices[l+1],u=this.indices[l+2],d=c*3,f=h*3,p=u*3;sp.set(this.worldPos[d],this.worldPos[d+1],this.worldPos[d+2]),rp.set(this.worldPos[f],this.worldPos[f+1],this.worldPos[f+2]),op.set(this.worldPos[p],this.worldPos[p+1],this.worldPos[p+2]),Ge.getBarycoord(a.point,sp,rp,op,al);const x=al.x,g=al.y,m=al.z;sl.set(this.worldNorm[d],this.worldNorm[d+1],this.worldNorm[d+2]),rl.set(this.worldNorm[f],this.worldNorm[f+1],this.worldNorm[f+2]),ol.set(this.worldNorm[p],this.worldNorm[p+1],this.worldNorm[p+2]);let y=sl.x*x+rl.x*g+ol.x*m,S=sl.y*x+rl.y*g+ol.y*m,M=sl.z*x+rl.z*g+ol.z*m;const v=Math.hypot(y,S,M)||1;y/=v,S/=v,M/=v;const w=t-a.point.x,_=e-a.point.y,b=n-a.point.z,E=w*y+_*S+b*M-s;if(E>=r)return!1;o.distance=E,o.nx=y,o.ny=S,o.nz=M;const T=this.prevWorldPos[d]*x+this.prevWorldPos[f]*g+this.prevWorldPos[p]*m,A=this.prevWorldPos[d+1]*x+this.prevWorldPos[f+1]*g+this.prevWorldPos[p+1]*m,R=this.prevWorldPos[d+2]*x+this.prevWorldPos[f+2]*g+this.prevWorldPos[p+2]*m;return o.vx=a.point.x-T,o.vy=a.point.y-A,o.vz=a.point.z-R,o.softness=this.vertexSoftness[c]*x+this.vertexSoftness[h]*g+this.vertexSoftness[u]*m,o.maxIndent=this.vertexMaxIndent[c]*x+this.vertexMaxIndent[h]*g+this.vertexMaxIndent[u]*m,!0}syncSkin(t){this.mesh.updateWorldMatrix(!0,!1),this.mesh.skeleton.update();const e=this.mesh.skeleton.boneMatrices;if(!e)return;const n=this.mesh.bindMatrix.elements;this.bindToWorld.multiplyMatrices(this.mesh.matrixWorld,this.mesh.bindMatrixInverse);const s=this.bindToWorld.elements,r=this.mesh.bindMode===Dl,o=this.vertCount;for(let a=0;a<o;a++){const l=a*3,c=a*4,h=this.restPos[l],u=this.restPos[l+1],d=this.restPos[l+2],f=n[0]*h+n[4]*u+n[8]*d+n[12],p=n[1]*h+n[5]*u+n[9]*d+n[13],x=n[2]*h+n[6]*u+n[10]*d+n[14],g=this.restNorm[l],m=this.restNorm[l+1],y=this.restNorm[l+2],S=n[0]*g+n[4]*m+n[8]*y,M=n[1]*g+n[5]*m+n[9]*y,v=n[2]*g+n[6]*m+n[10]*y;let w=0,_=0,b=0,E=0,T=0,A=0;for(let I=0;I<4;I++){const C=this.skinWeights[c+I];if(C===0)continue;const P=this.skinIndices[c+I]*16;w+=C*(e[P]*f+e[P+4]*p+e[P+8]*x+e[P+12]),_+=C*(e[P+1]*f+e[P+5]*p+e[P+9]*x+e[P+13]),b+=C*(e[P+2]*f+e[P+6]*p+e[P+10]*x+e[P+14]),E+=C*(e[P]*S+e[P+4]*M+e[P+8]*v),T+=C*(e[P+1]*S+e[P+5]*M+e[P+9]*v),A+=C*(e[P+2]*S+e[P+6]*M+e[P+10]*v)}if(r)this.worldPos[l]=w,this.worldPos[l+1]=_,this.worldPos[l+2]=b;else{this.worldPos[l]=s[0]*w+s[4]*_+s[8]*b+s[12],this.worldPos[l+1]=s[1]*w+s[5]*_+s[9]*b+s[13],this.worldPos[l+2]=s[2]*w+s[6]*_+s[10]*b+s[14];const I=s[0]*E+s[4]*T+s[8]*A,C=s[1]*E+s[5]*T+s[9]*A,P=s[2]*E+s[6]*T+s[10]*A;E=I,T=C,A=P}const R=Math.hypot(E,T,A)||1;this.worldNorm[l]=E/R,this.worldNorm[l+1]=T/R,this.worldNorm[l+2]=A/R}t&&this.refreshRenderMesh()}}const Hw=[{name:"torso",startBone:"J_Bip_C_Hips",endBone:"J_Bip_C_UpperChest",radiusA:.115,radiusB:.11},{name:"upperArmL",startBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmL",startBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand",radiusA:.033,radiusB:.023},{name:"upperArmR",startBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmR",startBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand",radiusA:.033,radiusB:.023},{name:"thighL",startBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinL",startBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot",radiusA:.048,radiusB:.032},{name:"thighR",startBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinR",startBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot",radiusA:.048,radiusB:.032}],Zr={shoulderL:{min:-.55,max:2.65},shoulderL_fwd:{min:-1.05,max:2.9},elbowL:{min:0,max:2.62},shoulderR:{min:-.55,max:2.65},shoulderR_fwd:{min:-1.05,max:2.9},elbowR:{min:0,max:2.62},hipL:{min:-2.1,max:.5},kneeL:{min:0,max:2.5},hipR:{min:-2.1,max:.5},kneeR:{min:0,max:2.5},hipL_abd:{min:-.52,max:.79},hipR_abd:{min:-.52,max:.79},shoulderL_rot:{min:-1.55,max:1.55},shoulderR_rot:{min:-1.55,max:1.55},elbowL_rot:{min:-1.5,max:1.5},elbowR_rot:{min:-1.5,max:1.5},hipL_rot:{min:-.9,max:.7},hipR_rot:{min:-.9,max:.7},spine:{min:-.35,max:1.1}};function Gw(i){const t=Pl.find(e=>e.key===i&&e.twist);return t?{boneName:t.boneName,axis:t.axis,sign:t.sign}:null}const Ww={min:-1.6,max:1.6};function ll(i,t){const e=Zr[i]??Ww;return Math.max(e.min,Math.min(e.max,t))}const Pl=[{key:"shoulderL",boneName:"J_Bip_L_UpperArm",axis:"z",sign:-1,restOffset:1.25},{key:"shoulderL_fwd",boneName:"J_Bip_L_UpperArm",axis:"y",sign:-1,restOffset:0},{key:"elbowL",boneName:"J_Bip_L_LowerArm",axis:"y",sign:-1,restOffset:0},{key:"shoulderR",boneName:"J_Bip_R_UpperArm",axis:"z",sign:1,restOffset:-1.25},{key:"shoulderR_fwd",boneName:"J_Bip_R_UpperArm",axis:"y",sign:1,restOffset:0},{key:"elbowR",boneName:"J_Bip_R_LowerArm",axis:"y",sign:1,restOffset:0},{key:"hipL",boneName:"J_Bip_L_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipL_abd",boneName:"J_Bip_L_UpperLeg",axis:"z",sign:-1,restOffset:0},{key:"kneeL",boneName:"J_Bip_L_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR",boneName:"J_Bip_R_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR_abd",boneName:"J_Bip_R_UpperLeg",axis:"z",sign:1,restOffset:0},{key:"kneeR",boneName:"J_Bip_R_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowL_rot",boneName:"J_Bip_L_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowR_rot",boneName:"J_Bip_R_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"hipL_rot",boneName:"J_Bip_L_UpperLeg",axis:"y",sign:1,restOffset:0,twist:!0},{key:"hipR_rot",boneName:"J_Bip_R_UpperLeg",axis:"y",sign:-1,restOffset:0,twist:!0},{key:"spine",boneName:"J_Bip_C_Spine",axis:"x",sign:-1,restOffset:0}],Ao=new D,cl=new D,Ei=new D,Ro=new D,lp=new D,hl=new D,cp=new Ht,Xw=new Map([["J_Bip_C_Hips",{softness:1.5,maxIndent:.005}],["J_Bip_C_Spine",{softness:1.6,maxIndent:.005}],["J_Bip_C_Chest",{softness:1.4,maxIndent:.0045}],["J_Bip_C_UpperChest",{softness:1.1,maxIndent:.0035}],["J_Bip_L_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_R_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_L_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_R_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_L_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_R_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_L_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_R_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_L_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_R_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_L_Hand",{softness:.25,maxIndent:.0012}],["J_Bip_R_Hand",{softness:.25,maxIndent:.0012}]]);function hp(i){return(Array.isArray(i.material)?i.material[0]:i.material)?.name??""}class ed{root;skinMesh;parts=[];mesh;collider;bones=new Map;restQuats=new Map;partRefs=[];pose={};poseDirty=!0;skinVersion=0;constructor(t,e){this.root=t,this.skinMesh=e,t.traverse(r=>{if(r.isBone){const o=r;this.bones.set(o.name,o),this.restQuats.set(o.name,o.quaternion.clone())}});const n=new Vi({color:15262428,roughness:.58,metalness:.02}),s=new Vi({color:12762294,roughness:.65,metalness:.02});t.traverse(r=>{if(!r.isSkinnedMesh)return;const o=r,a=hp(o);o===e||a.includes("HAIR")?o.visible=!1:a.includes("Face_00_SKIN")?(o.material=n,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1):a.includes("EyeHighlight")?o.visible=!1:(o.material=s,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),this.collider=new Vw(e,Xw),this.mesh=this.collider.renderMesh;for(const r of Hw){const o=this.bones.get(r.startBone),a=this.bones.get(r.endBone);if(!o||!a)throw new Error(`Missing bone for part "${r.name}": ${r.startBone} -> ${r.endBone}`);const l={name:r.name,matrix:new Ht,length:.22,radiusA:r.radiusA,radiusB:r.radiusB};this.parts.push(l),this.partRefs.push({part:l,start:o,end:a})}this.update()}static async load(t="/silkcord/public/models/fem_vroid.vrm"){const s=(await new rb().loadAsync(t)).scene;s.rotation.y=Math.PI,s.updateMatrixWorld(!0);let r=null;if(s.traverse(o=>{if(o.isSkinnedMesh){const a=o;hp(a).includes("Body_00_SKIN")&&(r=a)}}),!r)throw new Error(`Could not find Body_00_SKIN SkinnedMesh in ${t}`);return new ed(s,r)}setPose(t){for(const e of Object.keys(t)){const n=ll(e,t[e]);this.pose[e]!==n&&(this.pose[e]=n,this.poseDirty=!0)}}get poseVersion(){return this.skinVersion}update(){this.applyPoseToParts(),this.collider.beginStep(),this.collider.refreshRenderMesh()}updatePartsOnly(){this.applyPoseToParts()}applyPoseToParts(){if(this.poseDirty){const t=new Map,e=new Map,n={x:new D(1,0,0),y:new D(0,1,0),z:new D(0,0,1)};for(const s of Pl){const r=(this.pose[s.key]??0)*s.sign+s.restOffset;if(s.twist){const o=e.get(s.boneName)??new Qt;o.multiply(new Qt().setFromAxisAngle(n[s.axis],r)),e.set(s.boneName,o)}else t.has(s.boneName)||t.set(s.boneName,{x:0,y:0,z:0}),t.get(s.boneName)[s.axis]+=r}for(const s of new Set([...t.keys(),...e.keys()])){const r=this.bones.get(s),o=this.restQuats.get(s);if(!r||!o)continue;const a=t.get(s)??{x:0,y:0,z:0},l=new Qt().setFromEuler(new cs(a.x,a.y,a.z,"ZYX"));r.quaternion.copy(o).multiply(l);const c=e.get(s);c&&r.quaternion.multiply(c)}this.root.updateMatrixWorld(!0),this.collider.markDirty(),this.poseDirty=!1,this.skinVersion++}for(const{part:t,start:e,end:n}of this.partRefs){Ao.setFromMatrixPosition(e.matrixWorld),cl.setFromMatrixPosition(n.matrixWorld),Ei.subVectors(cl,Ao);const s=Ei.length();t.length=s,s>1e-6?Ei.divideScalar(s):Ei.set(0,1,0),hl.setFromMatrixColumn(e.matrixWorld,2).normalize(),Math.abs(hl.dot(Ei))>.95&&hl.set(1,0,0),Ro.crossVectors(Ei,hl).normalize(),lp.crossVectors(Ro,Ei).normalize(),cp.makeBasis(Ro,Ei,lp),t.matrix.copy(cp).setPosition(Ao)}}part(t){const e=this.parts.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}getBoneWorldPosition(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return e.setFromMatrixPosition(n.matrixWorld)}getBoneWorldQuaternion(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return n.getWorldQuaternion(e)}solveJointTarget(t,e,n,s){const r=this.bones.get(t),o=this.bones.get(e),a=this.restQuats.get(t);if(!r||!o||!a||!r.parent)return;const l=Pl.filter(E=>E.boneName===t&&!E.twist);if(l.length===0)return;const c=Ao.setFromMatrixPosition(r.matrixWorld),h=cl.setFromMatrixPosition(o.matrixWorld),u=Ei.subVectors(n,c),d=Ro.subVectors(h,c);if(u.lengthSq()<1e-8||d.lengthSq()<1e-8)return;const f=new Qt;r.getWorldQuaternion(f);const p=d.clone().applyQuaternion(f.invert()).normalize(),x=new Qt;r.parent.getWorldQuaternion(x);const g=x.multiply(a),m=u.clone().applyQuaternion(g.invert()).normalize(),y=E=>{let T=(E+Math.PI)%(2*Math.PI);return T<0&&(T+=2*Math.PI),T-Math.PI};if(l.length===1){const E=l[0],T=E.axis==="x"?new D(1,0,0):E.axis==="y"?new D(0,1,0):new D(0,0,1),A=p.clone().addScaledVector(T,-p.dot(T)),R=m.clone().addScaledVector(T,-m.dot(T));if(A.lengthSq()<1e-6||R.lengthSq()<1e-6)return;A.normalize(),R.normalize();const I=T.dot(new D().crossVectors(A,R)),C=A.dot(R),P=Math.atan2(I,C),N=y((P-E.restOffset)/E.sign);s[E.key]=ll(E.key,N);return}const S=E=>E==="x"?new D(1,0,0):E==="y"?new D(0,1,0):new D(0,0,1),M=[...l].sort((E,T)=>E.axis.localeCompare(T.axis)),v=new Map;for(const E of M)v.set(E.key,(s[E.key]??0)*E.sign+E.restOffset);const w=()=>{const E=p.clone();for(const T of M)E.applyAxisAngle(S(T.axis),v.get(T.key));return E},_=E=>{const T=S(E.axis);for(const A of M)A.axis>E.axis&&T.applyAxisAngle(S(A.axis),v.get(A.key));return T},b=[...M].reverse();for(let E=0;E<4;E++)for(const T of b){const A=w(),R=_(T),I=A.clone().addScaledVector(R,-A.dot(R)),C=m.clone().addScaledVector(R,-m.dot(R));if(I.lengthSq()<1e-6||C.lengthSq()<1e-6)continue;I.normalize(),C.normalize();const P=Math.atan2(R.dot(new D().crossVectors(I,C)),I.dot(C)),N=v.get(T.key),U=ll(T.key,y((N+P-T.restOffset)/T.sign));v.set(T.key,U*T.sign+T.restOffset),s[T.key]=U}}solveKeyPoint(t,e,n,s,r){const o=this.bones.get(e),a=this.bones.get(n),l=this.restQuats.get(e);if(!o||!a||!l||!o.parent)return;const c=Pl.filter(T=>T.boneName===e&&!T.twist),h=c.find(T=>T.key===t);if(!h)return;const u=Ao.setFromMatrixPosition(o.matrixWorld),d=cl.setFromMatrixPosition(a.matrixWorld),f=Ei.subVectors(s,u),p=Ro.subVectors(d,u);if(f.lengthSq()<1e-8||p.lengthSq()<1e-8)return;const x=new Qt;o.getWorldQuaternion(x);const g=p.clone().applyQuaternion(x.invert()).normalize(),m=new Qt;o.parent.getWorldQuaternion(m);const y=m.multiply(l),S=f.clone().applyQuaternion(y.invert()).normalize(),M=T=>{let A=(T+Math.PI)%(2*Math.PI);return A<0&&(A+=2*Math.PI),A-Math.PI},v=T=>T==="x"?new D(1,0,0):T==="y"?new D(0,1,0):new D(0,0,1),w=[...c].sort((T,A)=>T.axis.localeCompare(A.axis)),_=new Map;for(const T of w)_.set(T.key,(r[T.key]??0)*T.sign+T.restOffset);const b=()=>{const T=g.clone();for(const A of w)T.applyAxisAngle(v(A.axis),_.get(A.key));return T},E=v(h.axis);for(const T of w)T.axis>h.axis&&E.applyAxisAngle(v(T.axis),_.get(T.key));for(let T=0;T<4;T++){const A=b(),R=A.clone().addScaledVector(E,-A.dot(E)),I=S.clone().addScaledVector(E,-S.dot(E));if(R.lengthSq()<1e-6||I.lengthSq()<1e-6)break;R.normalize(),I.normalize();const C=Math.atan2(E.dot(new D().crossVectors(R,I)),R.dot(I)),P=_.get(t),N=ll(t,M((P+C-h.restOffset)/h.sign));_.set(t,N*h.sign+h.restOffset),r[t]=N}}}const lg={bust:1.05,waist:1,hips:1.05,thigh:1,softnessScale:1};function le(i,t,e){return i<t?t:i>e?e:i}function Le(i,t,e){const n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)}function de(i,t,e){const n=(i-t)/e;return Math.exp(-.5*n*n)}function Ve(i,t){let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function qw(i,t,e,n){const o=.805+i*.65,a=Math.sin(t),l=Math.cos(t),c=Ve(t,0),h=Ve(t,Math.PI),u=Ve(t,Math.PI*.5),d=Ve(t,-Math.PI*.5),f=de(i,.19,.13),p=de(i,.45,.125),x=de(i,.72,.14),g=de(i,.89,.07),m=Le(.86,1,i),y=Le(0,.12,i),S=Le(0,.085,i);let M=.116+.062*e.hips*f-.025*(2-e.waist)*p+.026*x+.044*g;M=M*(1-.65*m)*(.19+.81*y);let v=.09+.026*e.hips*f-.016*(2-e.waist)*p+.02*x;v=v*(1-.48*m)*(.44+.56*S);const w=.013*de(i,.38,.15)-.011*de(i,.76,.15)-.008*de(i,.15,.12),_=.9+.07*p+.08*(1-y),b=Math.sign(a)*Math.pow(Math.abs(a),_),E=Math.sign(l)*Math.pow(Math.abs(l),_);let T=M*b,A=v*E+w;const R=Ve(t,.44),I=Ve(t,-.44),C=de(i,.665,.068)*(1+.25*Le(.73,.61,i)),P=Math.exp(-.5*(R/.31)**2)+Math.exp(-.5*(I/.31)**2),N=P*C,U=.048*e.bust*N;A+=U*Math.max(0,l),T+=U*.2*a;const O=de(i,.575,.022)*P;A-=.006*e.bust*O;const k=Ve(t,Math.PI-.46),H=Ve(t,-Math.PI+.46),V=de(i,.175,.095),st=(Math.exp(-.5*(k/.36)**2)+Math.exp(-.5*(H/.36)**2))*V,W=.052*e.hips*st;A-=W*Math.max(0,-l),T+=W*.16*a;const Z=de(i,.15,.11)*Math.exp(-.5*(h/.11)**2);A+=.017*e.hips*Z;const ct=de(i,.105,.042)*Math.exp(-.5*(c/.34)**2);A+=.014*(.7+.3*e.hips)*ct;const wt=1-Le(.01,.095,i),dt=Ve(t,.3),ut=Ve(t,-.3),Lt=wt*(Math.exp(-.5*(dt/.28)**2)+Math.exp(-.5*(ut/.28)**2)),Pt=wt*(Math.exp(-.5*(c/.12)**2)+.7*Math.exp(-.5*(h/.14)**2)),zt=-.008*Lt+.006*Pt,jt=Ve(t,.68),Bt=Ve(t,-.68),te=de(i,.095,.032)*(Math.exp(-.5*(jt/.22)**2)+Math.exp(-.5*(Bt/.22)**2));A-=.006*te;const rt=de(i,.29,.105)*Math.exp(-.5*(c/.52)**2);A+=.014*e.waist*rt;const ot=de(i,.35,.018)*Math.exp(-.5*(c/.08)**2);A-=.004*ot;const pt=Le(.2,.3,i)*(1-Le(.84,.96,i))*Math.exp(-.5*(h/.14)**2);A+=.012*pt;const xt=de(i,.67,.09)*Math.exp(-.5*(c/.13)**2);A-=.009*xt;const vt=Ve(t,.55),$=Ve(t,-.55),mt=de(i,.895,.022)*(Math.exp(-.5*(vt/.38)**2)+Math.exp(-.5*($/.38)**2));A+=.005*mt;const _t=de(i,.35,.13)*(Math.exp(-.5*(u/.42)**2)+Math.exp(-.5*(d/.42)**2));n.set(T,o+zt,A);const z=Le(.015,.06,i)*(1-Le(.91,.98,i)),Nt=le(1-.82*pt-.72*xt-.75*mt-.68*m,.12,1);let Et=.007+.025*N*e.bust+.025*st*e.hips+.014*rt*e.waist+.012*_t*e.waist+.01*ct+.009*Lt;Et=le(Et*Nt*e.softnessScale,.002,.038);let Vt=(.22+.74*N+.72*st+.5*rt+.42*_t+.34*ct+.32*Lt)*Nt*z;return Vt=le(Vt,0,1),{thickness:Et,softness:Vt}}function $w(i,t,e){const r=1.445+i*.29000000000000004,o=Math.sin(t),a=Math.cos(t),l=Ve(t,0),c=Le(.24,.42,i),h=Le(.76,1,i),u=Math.sqrt(Math.max(.01,1-h*h)),d=.052-.004*de(i,.14,.1),f=.054-.004*de(i,.14,.1),p=(.076+.006*de(i,.66,.14)-.016*de(i,.34,.08))*u,x=(.094+.008*de(i,.62,.16))*u,g=d*(1-c)+p*c,m=f*(1-c)+x*c,y=.016*de(i,.39,.055)*Math.exp(-.5*(l/.45)**2),S=.013*de(i,.57,.048)*Math.exp(-.5*(l/.18)**2),M=.005*de(i,.67,.03)*Math.exp(-.5*(l/.55)**2),v=-.004*de(i,.62,.025)*(Math.exp(-.5*(Ve(t,.3)/.16)**2)+Math.exp(-.5*(Ve(t,-.3)/.16)**2)),w=.01*c-.004*(1-c),_=g*o,b=m*a+w+y+S+M+v;return e.set(_,r,b),{thickness:.003,softness:.04*(1-h)*Le(.02,.15,i)}}function up(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=Ve(e,0),l=Ve(e,Math.PI),c=Ve(e,-i*Math.PI*.5),h=i*(.094*(.65+.35*n.hips)),u=.48,d=.91;if(t<=d){const S=.875-t/d*.79,M=h-i*.012*(t/d),v=-.006*(1-t/d)-.008*de(t,.68,.12),w=le(t/u,0,1),_=le((t-u)/(d-u),0,1),b=t>u;let E;if(!b)E=(.084*(1-w)+.052*w)*n.thigh;else{const W=.013*de(_,.34,.22);E=(.052*(1-_)+.033*_)*(.7+.3*n.thigh)+W}const T=b?0:de(w,.44,.28)*Math.exp(-.5*(a/.72)**2),A=b?0:de(w,.32,.26)*Math.exp(-.5*(l/.72)**2),R=b?0:de(w,.18,.22)*Math.exp(-.5*(c/.65)**2),I=b?de(_,.33,.2)*Math.exp(-.5*(l/.68)**2):0,C=de(t,u,.038)*Math.exp(-.5*(a/.45)**2),P=E*.95+.006*R,N=E*1.04+.008*T+.01*A+.012*I+.005*C,U=M+P*r,O=v+N*o;s.set(U,S,O);const k=Le(.02,.1,t),H=b?Math.exp(-.5*(a/.4)**2):0,V=1-Le(.84,.91,t);let X,st;return b?(X=le((.005+.01*I)*(1-.65*H)*n.softnessScale,.002,.016),st=le((.16+.42*I)*(1-.72*H)*V,0,.65)):(X=le((.012+.012*A+.011*R+.008*T)*(1-.45*w)*n.softnessScale,.003,.028),st=le((.4+.42*A+.36*R+.28*T)*(1-.42*w)*k,0,1)),{thickness:X,softness:st,isShin:b,localT:b?_:w}}const f=(t-d)/(1-d),p=h-i*.012,x=.085*(1-f*.94),g=.065*Le(.15,.95,f),m=.034*(1-.25*f),y=(.036+.048*Math.sin(f*Math.PI*.85))*(1-.22*Le(.75,1,f));return s.set(p+m*r,x,-.004+g+y*o),{thickness:.002,softness:0,isShin:!0,localT:1}}function dp(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=Ve(e,Math.PI),l=i*.168,c=1.355,h=-.012,u=.46,d=.86,p=t*.56,x=.21,g=l+i*p*x,m=c-p*Math.sqrt(1-x*x),y=h+.012*Le(u,1,t),S=t>u,M=le(t/u,0,1),v=le((t-u)/(d-u),0,1);let w,_;if(t<=u){const C=.011*de(M,.14,.16),P=(.044*(1-M)+.034*M)*(.82+.18*n.thigh)+C;w=P*.96,_=P*1.04}else if(t<=d){const C=.004*de(v,.25,.2),P=(.034*(1-v)+.023*v)*(.85+.15*n.thigh)+C;w=P*.92,_=P*1.08}else{const C=(t-d)/(1-d),P=Math.sqrt(Math.max(.05,1-Math.pow(Le(.55,1,C),2)));w=.015*P,_=(.033+.008*de(C,.35,.22))*P}const b=w*r,E=_*o;s.set(g+b,m,y+E);const T=S?0:Math.exp(-.5*(a/.85)**2),A=Le(.04,.14,t)*(1-Le(.76,.86,t));let R=.003,I=0;return S?t<=d&&(R=le(.005*(1-.5*v)*n.softnessScale,.002,.009),I=le(.18*(1-.65*v)*A,0,.35)):(R=le((.008+.006*T)*n.softnessScale,.003,.016),I=le((.28+.26*T)*A,0,.65)),{thickness:R,softness:I,isForearm:S,localT:S?Math.min(1,v):M}}function Yw(i,t){const e=new Float32Array(i.length);for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=i[r]-i[s],l=i[r+1]-i[s+1],c=i[r+2]-i[s+2],h=i[o]-i[s],u=i[o+1]-i[s+1],d=i[o+2]-i[s+2],f=l*d-c*u,p=c*h-a*d,x=a*u-l*h;e[s]+=f,e[s+1]+=p,e[s+2]+=x,e[r]+=f,e[r+1]+=p,e[r+2]+=x,e[o]+=f,e[o+1]+=p,e[o+2]+=x}for(let n=0;n<e.length;n+=3){const s=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=s,e[n+1]/=s,e[n+2]/=s}return e}function Kw(i,t){const e=i.length/3,n=new Set,s=Array.from({length:e},()=>[]),r=(d,f)=>{const p=d<f?d:f,x=d<f?f:d,g=p*e+x;n.has(g)||(n.add(g),s[p].push(x),s[x].push(p))};for(let d=0;d<t.length;d+=3){const f=t[d],p=t[d+1],x=t[d+2];r(f,p),r(p,x),r(x,f)}const o=new Uint32Array(n.size*2),a=new Float32Array(n.size);let l=0;for(const d of n){const f=Math.floor(d/e),p=d-f*e;o[l*2]=f,o[l*2+1]=p;const x=i[p*3]-i[f*3],g=i[p*3+1]-i[f*3+1],m=i[p*3+2]-i[f*3+2];a[l]=Math.hypot(x,g,m),l++}const c=new Uint32Array(e+1);let h=0;for(let d=0;d<e;d++)c[d]=h,h+=s[d].length;c[e]=h;const u=new Uint32Array(h);for(let d=0;d<e;d++){const f=c[d],p=s[d];for(let x=0;x<p.length;x++)u[f+x]=p[x]}return{edges:o,edgeRestLengths:a,neighborOffsets:c,neighbors:u}}function fp(i=lg){const t=[],e=[],n=[],s=[],r=[],o=[],a=new D,l=(g,m,y,S)=>{const M=t.length/3;for(let C=0;C<=g;C++){const P=C/g;for(let N=0;N<m;N++){const U=N/m*Math.PI*2,O=S(P,U,a);t.push(a.x,a.y,a.z),e.push(O.thickness),n.push(O.softness),s.push(O.region),r.push(O.axialT)}}for(let C=0;C<g;C++){const P=M+C*m,N=M+(C+1)*m;for(let U=0;U<m;U++){const O=(U+1)%m,k=P+U,H=P+O,V=N+O,X=N+U;y?o.push(k,V,H,k,X,V):o.push(k,H,V,k,V,X)}}let v=0,w=0,_=0;for(let C=0;C<m;C++){const P=(M+C)*3;v+=t[P],w+=t[P+1],_+=t[P+2]}const b=t.length/3;t.push(v/m,w/m,_/m),e.push(.004),n.push(0),s.push(s[M]),r.push(0);for(let C=0;C<m;C++){const P=(C+1)%m;y?o.push(b,M+C,M+P):o.push(b,M+P,M+C)}let E=0,T=0,A=0;const R=M+g*m;for(let C=0;C<m;C++){const P=(R+C)*3;E+=t[P],T+=t[P+1],A+=t[P+2]}const I=t.length/3;t.push(E/m,T/m,A/m),e.push(.002),n.push(0),s.push(s[R]),r.push(1);for(let C=0;C<m;C++){const P=(C+1)%m;y?o.push(I,R+P,R+C):o.push(I,R+C,R+P)}};l(84,92,!1,(g,m,y)=>{const{thickness:S,softness:M}=qw(g,m,i,y);return{thickness:S,softness:M,region:0,axialT:g}}),l(30,36,!1,(g,m,y)=>{const{thickness:S,softness:M}=$w(g,m,y);return{thickness:S,softness:M,region:1,axialT:g}}),l(54,40,!0,(g,m,y)=>{const S=up(1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isShin?3:2,axialT:S.localT}}),l(54,40,!0,(g,m,y)=>{const S=up(-1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isShin?5:4,axialT:S.localT}}),l(44,32,!0,(g,m,y)=>{const S=dp(1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isForearm?7:6,axialT:S.localT}}),l(44,32,!0,(g,m,y)=>{const S=dp(-1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isForearm?9:8,axialT:S.localT}});const c=new Float32Array(t),h=new Uint32Array(o),u=Yw(c,h),{edges:d,edgeRestLengths:f,neighborOffsets:p,neighbors:x}=Kw(c,h);return{restPositions:c,restNormals:u,indices:h,thickness:new Float32Array(e),softness:new Float32Array(n),region:new Uint8Array(s),axialT:new Float32Array(r),edges:d,edgeRestLengths:f,neighborOffsets:p,neighbors:x}}const Oe=new D,pn=new D,Po=new Qt,Ai=new Qt,Ze=new D(1,0,0),Ri=new D(0,0,1);class Jw{parts=[];mesh;data;params;posedPositions;posedNormals;pose={};poseDirty=!0;versionCounter=0;constructor(t={}){this.params={...lg,...t},this.data=fp(this.params);const e=this.data.restPositions.length;this.posedPositions=new Float32Array(e),this.posedNormals=new Float32Array(e),this.mesh={positions:new Float32Array(e),normals:new Float32Array(e),indices:this.data.indices};const n=[["torso",.56,.135*this.params.hips,.125*this.params.bust],["upperArmL",.26,.044,.034],["forearmL",.24,.034,.023],["upperArmR",.26,.044,.034],["forearmR",.24,.034,.023],["thighL",.42,.084*this.params.thigh,.052*this.params.thigh],["shinL",.37,.052,.033],["thighR",.42,.084*this.params.thigh,.052*this.params.thigh],["shinR",.37,.052,.033]];for(const[s,r,o,a]of n)this.parts.push({name:s,matrix:new Ht,length:r,radiusA:o,radiusB:a});this.update()}get surfaceVersion(){return this.versionCounter}rebuild(t){this.params={...this.params,...t};const e=fp(this.params);this.data.restPositions.set(e.restPositions),this.data.restNormals.set(e.restNormals),this.data.thickness.set(e.thickness),this.data.softness.set(e.softness),this.data.edgeRestLengths.set(e.edgeRestLengths),this.parts[0].radiusA=.135*this.params.hips,this.parts[0].radiusB=.125*this.params.bust,this.parts[5].radiusA=.084*this.params.thigh,this.parts[5].radiusB=.052*this.params.thigh,this.parts[7].radiusA=.084*this.params.thigh,this.parts[7].radiusB=.052*this.params.thigh,this.poseDirty=!0,this.update()}setPose(t){for(const e of Object.keys(t))this.pose[e]!==t[e]&&(this.pose[e]=t[e],this.poseDirty=!0)}updatePartsOnly(){this.computePartMatrices()}update(){if(!this.poseDirty)return;this.poseDirty=!1,this.versionCounter++;const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),h=le(this.pose.elbowL??0,0,2.4),u=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),p=.094*(.65+.35*this.params.hips),x=.92,g=.875,m=.455,y=.168,S=1.355,M=-.012,v=.258,w=.21,_=v*w,b=S-v*Math.sqrt(1-w*w),E=new Qt().setFromAxisAngle(Ze,t),T=new Qt().setFromAxisAngle(Ze,e).multiply(new Qt().setFromAxisAngle(Ri,s)),A=new Qt().setFromAxisAngle(Ze,n).multiply(new Qt().setFromAxisAngle(Ri,-r)),R=new Qt().setFromAxisAngle(Ze,o),I=new Qt().setFromAxisAngle(Ze,a),C=new Qt().setFromAxisAngle(Ri,l).multiply(new Qt().setFromAxisAngle(Ze,-c)),P=new Qt().setFromAxisAngle(Ri,-u).multiply(new Qt().setFromAxisAngle(Ze,-d)),N=new Qt().setFromAxisAngle(Ze,-h),U=new Qt().setFromAxisAngle(Ze,-f),O=this.data.restPositions,k=this.data.restNormals,H=this.data.region,V=O.length/3,X=(st,W,Z,ct,wt,dt)=>{st.x-=Z,st.y-=ct,st.z-=wt,st.applyQuaternion(dt),st.x+=Z,st.y+=ct,st.z+=wt,W.applyQuaternion(dt)};for(let st=0;st<V;st++){const W=st*3;Oe.set(O[W],O[W+1],O[W+2]),pn.set(k[W],k[W+1],k[W+2]);const Z=H[st];if(Z===0){if(Math.abs(t)>1e-5&&Oe.y>x){const ct=Le(x,1.32,Oe.y);Ai.copy(Po).slerp(E,ct),X(Oe,pn,0,x,0,Ai)}}else if(Z===1)Math.abs(t)>1e-5&&X(Oe,pn,0,x,0,E);else if(Z===2||Z===3){if(Z===3&&Math.abs(o)>1e-5&&X(Oe,pn,p-.006,m,-.004,R),Math.abs(e)>1e-5||Math.abs(s)>1e-5){const ct=Z===3?1:Le(g,g-.1,Oe.y);Ai.copy(Po).slerp(T,ct),X(Oe,pn,p,g,-.006,Ai)}}else if(Z===4||Z===5){if(Z===5&&Math.abs(a)>1e-5&&X(Oe,pn,-p+.006,m,-.004,I),Math.abs(n)>1e-5||Math.abs(r)>1e-5){const ct=Z===5?1:Le(g,g-.1,Oe.y);Ai.copy(Po).slerp(A,ct),X(Oe,pn,-p,g,-.006,Ai)}}else if(Z===6||Z===7){if(Z===7&&Math.abs(h)>1e-5&&X(Oe,pn,y+_,b,M,N),Math.abs(l)>1e-5||Math.abs(c)>1e-5){const ct=Z===7?1:Le(S,S-.06,Oe.y);Ai.copy(Po).slerp(C,ct),X(Oe,pn,y,S,M,Ai)}Math.abs(t)>1e-5&&X(Oe,pn,0,x,0,E)}else if(Z===8||Z===9){if(Z===9&&Math.abs(f)>1e-5&&X(Oe,pn,-y-_,b,M,U),Math.abs(u)>1e-5||Math.abs(d)>1e-5){const ct=Z===9?1:Le(S,S-.06,Oe.y);Ai.copy(Po).slerp(P,ct),X(Oe,pn,-y,S,M,Ai)}Math.abs(t)>1e-5&&X(Oe,pn,0,x,0,E)}pn.normalize(),this.posedPositions[W]=Oe.x,this.posedPositions[W+1]=Oe.y,this.posedPositions[W+2]=Oe.z,this.posedNormals[W]=pn.x,this.posedNormals[W+1]=pn.y,this.posedNormals[W+2]=pn.z}this.mesh.positions.set(this.posedPositions),this.mesh.normals.set(this.posedNormals),this.computePartMatrices()}computePartMatrices(){const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),h=le(this.pose.elbowL??0,0,2.4),u=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),p=.094*(.65+.35*this.params.hips),x=.92,g=.168,m=1.355,y=-.012,S=new Qt().setFromAxisAngle(Ze,Math.PI),M=new D(1,1,1),v=new Qt().setFromAxisAngle(Ze,t);this.parts[0].matrix.compose(new D(0,.86,0),v,M);const w=new Qt().setFromAxisAngle(Ri,.21).multiply(S),_=new Qt().setFromAxisAngle(Ri,l).multiply(new Qt().setFromAxisAngle(Ze,-c)),b=v.clone().multiply(_).multiply(w),E=new D(g,m-x,y).applyQuaternion(v);E.y+=x,this.parts[1].matrix.compose(E,b,M);const T=new D(0,.26,0).applyQuaternion(b).add(E),A=b.clone().multiply(new Qt().setFromAxisAngle(Ze,h));this.parts[2].matrix.compose(T,A,M);const R=new Qt().setFromAxisAngle(Ri,-.21).multiply(S),I=new Qt().setFromAxisAngle(Ri,-u).multiply(new Qt().setFromAxisAngle(Ze,-d)),C=v.clone().multiply(I).multiply(R),P=new D(-g,m-x,y).applyQuaternion(v);P.y+=x,this.parts[3].matrix.compose(P,C,M);const N=new D(0,.26,0).applyQuaternion(C).add(P),U=C.clone().multiply(new Qt().setFromAxisAngle(Ze,f));this.parts[4].matrix.compose(N,U,M);const O=new Qt().setFromAxisAngle(Ze,e).multiply(new Qt().setFromAxisAngle(Ri,s)).multiply(S),k=new D(p,.875,-.006);this.parts[5].matrix.compose(k,O,M);const H=new D(0,.42,0).applyQuaternion(O).add(k),V=O.clone().multiply(new Qt().setFromAxisAngle(Ze,-o));this.parts[6].matrix.compose(H,V,M);const X=new Qt().setFromAxisAngle(Ze,n).multiply(new Qt().setFromAxisAngle(Ri,-r)).multiply(S),st=new D(-p,.875,-.006);this.parts[7].matrix.compose(st,X,M);const W=new D(0,.42,0).applyQuaternion(X).add(st),Z=X.clone().multiply(new Qt().setFromAxisAngle(Ze,-a));this.parts[8].matrix.compose(W,Z,M)}}function Wn(i,t,e){return i<t?t:i>e?e:i}function Zw(i,t,e){const n=Wn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function jw(i){const t=i.geometry,e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getIndex(),r=t.getAttribute("skinIndex"),o=t.getAttribute("skinWeight"),a=e.count,l=e.array,c=n.array,h=r.array,u=o.array,d=s?s.array:Array.from({length:a},(ot,pt)=>pt),f=new Map,p=new Uint32Array(a),x=[],g=[],m=[],y=[];for(let ot=0;ot<a;ot++){const pt=ot*3,xt=l[pt],vt=l[pt+1],$=l[pt+2],mt=`${Math.round(xt*1e5)}_${Math.round(vt*1e5)}_${Math.round($*1e5)}`;let _t=f.get(mt);if(_t===void 0){_t=x.length/3,f.set(mt,_t),x.push(xt,vt,$),g.push(c[pt],c[pt+1],c[pt+2]);const z=ot*4;m.push(h[z],h[z+1],h[z+2],h[z+3]),y.push(u[z],u[z+1],u[z+2],u[z+3])}else{const z=_t*3;g[z]+=c[pt],g[z+1]+=c[pt+1],g[z+2]+=c[pt+2]}p[ot]=_t}const S=x.length/3;for(let ot=0;ot<S;ot++){const pt=ot*3,xt=Math.hypot(g[pt],g[pt+1],g[pt+2])||1;g[pt]/=xt,g[pt+1]/=xt,g[pt+2]/=xt}const M=Math.floor(d.length/3),v=[...x],w=[...g],_=[...m],b=[...y],E=new Map,T=[],A=.55,R=(ot,pt,xt,vt)=>{const $=[],mt=(Et,Vt)=>{if(Vt<=1e-6)return;const ft=$.find(Zt=>Zt.bone===Et);ft?ft.w+=Vt:$.push({bone:Et,w:Vt})};for(let Et=0;Et<4;Et++)mt(_[ot*4+Et],b[ot*4+Et]*.5),mt(_[pt*4+Et],b[pt*4+Et]*.5);$.sort((Et,Vt)=>Vt.w-Et.w);const _t=$.slice(0,4);let z=0;for(const Et of _t)z+=Et.w;const Nt=z>1e-6?1/z:1;for(let Et=0;Et<4;Et++)xt.push(_t[Et]?.bone??0),vt.push(_t[Et]?_t[Et].w*Nt:0)},I=(ot,pt)=>{const xt=ot<pt?ot:pt,vt=ot<pt?pt:ot,$=`${xt}_${vt}`,mt=E.get($);if(mt!==void 0)return mt;const _t=xt*3,z=vt*3,Nt=v[_t],Et=v[_t+1],Vt=v[_t+2],ft=v[z],Zt=v[z+1],Tt=v[z+2],It=w[_t],B=w[_t+1],L=w[_t+2],Y=w[z],ht=w[z+1],at=w[z+2],St=.5*(Nt+ft),bt=.5*(Et+Zt),tt=.5*(Vt+Tt),et=(St-Nt)*It+(bt-Et)*B+(tt-Vt)*L,Mt=(St-ft)*Y+(bt-Zt)*ht+(tt-Tt)*at,G=St-et*It,lt=bt-et*B,nt=tt-et*L,Rt=St-Mt*Y,yt=bt-Mt*ht,gt=tt-Mt*at,qt=.5*(G+Rt),ie=.5*(lt+yt),At=.5*(nt+gt),Yt=St+A*(qt-St),se=bt+A*(ie-bt),Ct=tt+A*(At-tt);let pe=It+Y,Ce=B+ht,Pn=L+at;const Xi=Math.hypot(pe,Ce,Pn)||1;pe/=Xi,Ce/=Xi,Pn/=Xi;const qi=v.length/3;return v.push(Yt,se,Ct),w.push(pe,Ce,Pn),R(xt,vt,_,b),E.set($,qi),qi};for(let ot=0;ot<M;ot++){const pt=p[d[ot*3]],xt=p[d[ot*3+1]],vt=p[d[ot*3+2]];if(pt===xt||xt===vt||vt===pt)continue;const $=I(pt,xt),mt=I(xt,vt),_t=I(vt,pt);T.push(pt,$,_t),T.push($,xt,mt),T.push(_t,mt,vt),T.push($,mt,_t)}const C=v.length/3,P=new Float32Array(v),N=new Float32Array(w),U=new Uint32Array(T),O=new Uint16Array(_),k=new Float32Array(b),H=new Set,V=Array.from({length:C},()=>[]),X=(ot,pt)=>{const xt=ot<pt?ot:pt,vt=ot<pt?pt:ot,$=xt*C+vt;H.has($)||(H.add($),V[xt].push(vt),V[vt].push(xt))};for(let ot=0;ot<U.length;ot+=3)X(U[ot],U[ot+1]),X(U[ot+1],U[ot+2]),X(U[ot+2],U[ot]);const st=new Uint32Array(H.size*2),W=new Float32Array(H.size);let Z=0;for(const ot of H){const pt=Math.floor(ot/C),xt=ot-pt*C;st[Z*2]=pt,st[Z*2+1]=xt,W[Z]=Math.hypot(P[xt*3]-P[pt*3],P[xt*3+1]-P[pt*3+1],P[xt*3+2]-P[pt*3+2]),Z++}const ct=new Uint32Array(C+1);let wt=0;for(let ot=0;ot<C;ot++)ct[ot]=wt,wt+=V[ot].length;ct[C]=wt;const dt=new Uint32Array(wt);for(let ot=0;ot<C;ot++){const pt=ct[ot],xt=V[ot];for(let vt=0;vt<xt.length;vt++)dt[pt+vt]=xt[vt]}const ut=new Float32Array(C),Lt=new Float32Array(C),Pt=new Uint8Array(C),zt=new Float32Array(C),jt=i.skeleton.bones;for(let ot=0;ot<C;ot++){const pt=ot*3,xt=ot*4,vt=P[pt],$=P[pt+1],mt=N[pt],_t=N[pt+2];let z=-1,Nt="";for(let Tt=0;Tt<4;Tt++){const It=k[xt+Tt];It>z&&(z=It,Nt=jt[O[xt+Tt]]?.name??"")}const Et=_t>.35&&Math.abs(vt)<.032&&$>.92&&$<1.45,Vt=_t<-.55&&Math.abs(vt)<.022&&$>1.1&&$<1.38;let ft=.004,Zt=0;if(Nt.includes("Bust")){const Tt=Wn(-_t,0,1);ft=.016+.018*Tt,Zt=.72+.28*Tt}else if(Nt.includes("Neck")||Nt.includes("Head")||Nt.includes("Hand")||Nt.includes("Foot")||Nt.includes("Toes")||Nt.includes("Shoulder"))ft=.002,Zt=0;else if(Nt.includes("UpperChest")||Nt.includes("Chest")){const Tt=Wn(-_t,0,1)*Zw(.02,.09,Math.abs(vt));ft=.007+.024*Tt,Zt=.25+.72*Tt}else if(Nt.includes("Spine")){const Tt=Wn(-_t,0,1),It=Math.abs(mt);ft=.008+.015*Tt+.012*It,Zt=.35+.5*Tt+.35*It}else if(Nt.includes("Hips")){const Tt=Wn(_t,0,1),It=Wn(-_t,0,1);ft=.009+.024*Tt+.014*It,Zt=.38+.58*Tt+.36*It}else if(Nt.includes("UpperLeg")){const Tt=Wn(_t,0,1),It=Wn(-Math.sign(vt)*mt,0,1);ft=.009+.015*Tt+.012*It,Zt=.38+.45*Tt+.36*It}else if(Nt.includes("LowerLeg")){const Tt=Wn(_t,0,1),It=Wn(-_t,0,1);ft=.004+.011*Tt*(1-.65*It),Zt=.14+.45*Tt*(1-.7*It)}else if(Nt.includes("UpperArm")){const Tt=Wn(_t,0,1);ft=.006+.009*Tt,Zt=.24+.34*Tt}else Nt.includes("LowerArm")&&(ft=.004,Zt=.14);Et?(ft=Math.min(ft,.003),Zt*=.15):Vt&&(ft=Math.min(ft,.0045),Zt*=.25),ut[ot]=Wn(ft,.002,.036),Lt[ot]=Wn(Zt,0,1),Pt[ot]=0}const Bt={restPositions:P,restNormals:N,indices:U,thickness:ut,softness:Lt,region:Pt,axialT:zt,edges:st,edgeRestLengths:W,neighborOffsets:ct,neighbors:dt},te=new Ht;return{data:Bt,skinToWorld:(ot,pt)=>{i.updateWorldMatrix(!0,!1),i.skeleton.update();const xt=i.skeleton.boneMatrices;if(!xt)return;const vt=i.bindMatrix.elements;te.multiplyMatrices(i.matrixWorld,i.bindMatrixInverse);const $=te.elements,mt=i.bindMode===Dl;for(let _t=0;_t<C;_t++){const z=_t*3,Nt=_t*4,Et=P[z],Vt=P[z+1],ft=P[z+2],Zt=vt[0]*Et+vt[4]*Vt+vt[8]*ft+vt[12],Tt=vt[1]*Et+vt[5]*Vt+vt[9]*ft+vt[13],It=vt[2]*Et+vt[6]*Vt+vt[10]*ft+vt[14],B=N[z],L=N[z+1],Y=N[z+2],ht=vt[0]*B+vt[4]*L+vt[8]*Y,at=vt[1]*B+vt[5]*L+vt[9]*Y,St=vt[2]*B+vt[6]*L+vt[10]*Y;let bt=0,tt=0,et=0,Mt=0,G=0,lt=0;for(let Rt=0;Rt<4;Rt++){const yt=k[Nt+Rt];if(yt===0)continue;const gt=O[Nt+Rt]*16;bt+=yt*(xt[gt]*Zt+xt[gt+4]*Tt+xt[gt+8]*It+xt[gt+12]),tt+=yt*(xt[gt+1]*Zt+xt[gt+5]*Tt+xt[gt+9]*It+xt[gt+13]),et+=yt*(xt[gt+2]*Zt+xt[gt+6]*Tt+xt[gt+10]*It+xt[gt+14]),Mt+=yt*(xt[gt]*ht+xt[gt+4]*at+xt[gt+8]*St),G+=yt*(xt[gt+1]*ht+xt[gt+5]*at+xt[gt+9]*St),lt+=yt*(xt[gt+2]*ht+xt[gt+6]*at+xt[gt+10]*St)}if(mt)ot[z]=bt,ot[z+1]=tt,ot[z+2]=et;else{ot[z]=$[0]*bt+$[4]*tt+$[8]*et+$[12],ot[z+1]=$[1]*bt+$[5]*tt+$[9]*et+$[13],ot[z+2]=$[2]*bt+$[6]*tt+$[10]*et+$[14];const Rt=$[0]*Mt+$[4]*G+$[8]*lt,yt=$[1]*Mt+$[5]*G+$[9]*lt,gt=$[2]*Mt+$[6]*G+$[10]*lt;Mt=Rt,G=yt,lt=gt}const nt=Math.hypot(Mt,G,lt)||1;pt[z]=Mt/nt,pt[z+1]=G/nt,pt[z+2]=lt/nt}},baseVertCount:S,baseTriCount:M}}function De(i,t){return i.radiusA+(i.radiusB-i.radiusA)*t}function nd(i,t){return i<t?`${i}|${t}`:`${t}|${i}`}const Qw=new Set(["head|torso","torso|upperArmL","torso|upperArmR","torso|thighL","torso|thighR","forearmL|upperArmL","forearmR|upperArmR","shinL|thighL","shinR|thighR"].map(i=>{const[t,e]=i.split("|");return nd(t,e)})),t1=new Set(["forearmL|forearmR","thighL|thighR","shinL|shinR","forearmL|thighL","forearmL|thighR","forearmR|thighL","forearmR|thighR","forearmL|shinL","forearmL|shinR","forearmR|shinL","forearmR|shinR","shinL|thighR","shinR|thighL","forearmL|upperArmR","forearmR|upperArmL"].map(i=>{const[t,e]=i.split("|");return nd(t,e)}));function cg(i,t){const e=nd(i,t);return Qw.has(e)?"ignore":t1.has(e)?"touch":"collide"}const e1=new D,n1=new D,i1=new D;function na(i,t,e){t.setFromMatrixPosition(i.matrix),e.set(0,i.length,0).applyMatrix4(i.matrix)}function hg(i,t,e,n,s,r,o){const a=e1.subVectors(t,i),l=n1.subVectors(n,e),c=i1.subVectors(i,e),h=a.dot(a),u=l.dot(l),d=l.dot(c),f=1e-9;let p,x;if(h<=f&&u<=f)p=0,x=0;else if(h<=f)p=0,x=Fe.clamp(d/u,0,1);else{const g=a.dot(c);if(u<=f)x=0,p=Fe.clamp(-g/h,0,1);else{const m=a.dot(l),y=h*u-m*m;p=y>f?Fe.clamp((m*d-g*u)/y,0,1):0,x=(m*p+d)/u,x<0?(x=0,p=Fe.clamp(-g/h,0,1)):x>1&&(x=1,p=Fe.clamp((m-g)/h,0,1))}}return s.copy(i).addScaledVector(a,p),r.copy(e).addScaledVector(l,x),o[0]=p,o[1]=x,s.distanceToSquared(r)}function ug(i,t={}){const e=t.radiusScale??.92,n=t.touchAllowance??.02,s=t.collideAllowance??.006,r=[],o=new D,a=new D,l=new D,c=new D,h=new D,u=new D,d=[0,0];for(let f=0;f<i.length;f++)for(let p=f+1;p<i.length;p++){const x=i[f],g=i[p],m=cg(x.name,g.name);if(m==="ignore")continue;na(x,o,a),na(g,l,c);const y=Math.sqrt(hg(o,a,l,c,h,u,d)),S=De(x,d[0])*e,M=De(g,d[1])*e,v=S+M-y,w=m==="touch"?n:s;v>w&&r.push({a:x.name,b:g.name,mode:m,depth:v-w,rawDepth:v,pointA:h.clone(),pointB:u.clone()})}return r.sort((f,p)=>p.depth-f.depth),r}class s1{mesh;body;geometry=new ze;affected;accumNorm;constructor(t,e){this.body=t;const n=t.positions.length/3;this.affected=new Uint8Array(n),this.accumNorm=new Float32Array(t.positions.length),this.geometry.setAttribute("position",new he(t.positions,3).setUsage(li)),this.geometry.setAttribute("normal",new he(t.normals,3).setUsage(li)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}applyIndentation(t){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const x of t){const g=x.contactDepths(),m=x.positions(),y=x.radius*3.4;for(let S=0;S<g.length;S++){if(g[S]<=1e-5)continue;const M=m[S*3],v=m[S*3+1],w=m[S*3+2];M<e&&(e=M),v<n&&(n=v),w<s&&(s=w),M>r&&(r=M),v>o&&(o=v),w>a&&(a=w),y>l&&(l=y),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const h=this.body.positions,u=this.body.normals,d=h.length/3;this.affected.fill(0);let f=!1;for(let x=0;x<d;x++){const g=x*3,m=h[g],y=h[g+1],S=h[g+2];if(m<e||m>r||y<n||y>o||S<s||S>a)continue;let M=0,v=0;for(const _ of t){const b=_.contactDepths(),E=_.positions(),T=_.radius*1.75,A=_.radius*3.4,R=T*T,I=A*A;for(let C=0;C<b.length;C++){const P=b[C];if(P<=1e-5)continue;const N=C*3,U=m-E[N],O=y-E[N+1],k=S-E[N+2],H=U*U+O*O+k*k;if(!(H>=I))if(H<R){const V=1-H/R,X=P*V*V;X>M&&(M=X)}else{const V=(Math.sqrt(H)-T)/(A-T),X=Math.sin(V*Math.PI),st=P*.22*X*X;st>v&&(v=st)}}}const w=M>0?-M+v*.35:v;Math.abs(w)>1e-6&&(h[g]=m+u[g]*w,h[g+1]=y+u[g+1]*w,h[g+2]=S+u[g+2]*w,this.affected[x]=1,f=!0)}if(!f)return;const p=this.body.indices;this.accumNorm.fill(0);for(let x=0;x<p.length;x+=3){const g=p[x],m=p[x+1],y=p[x+2];if(!this.affected[g]&&!this.affected[m]&&!this.affected[y])continue;const S=g*3,M=m*3,v=y*3,w=h[M]-h[S],_=h[M+1]-h[S+1],b=h[M+2]-h[S+2],E=h[v]-h[S],T=h[v+1]-h[S+1],A=h[v+2]-h[S+2],R=_*A-b*T,I=b*E-w*A,C=w*T-_*E;this.affected[g]&&(this.accumNorm[S]+=R,this.accumNorm[S+1]+=I,this.accumNorm[S+2]+=C),this.affected[m]&&(this.accumNorm[M]+=R,this.accumNorm[M+1]+=I,this.accumNorm[M+2]+=C),this.affected[y]&&(this.accumNorm[v]+=R,this.accumNorm[v+1]+=I,this.accumNorm[v+2]+=C)}for(let x=0;x<d;x++){if(!this.affected[x])continue;const g=x*3,m=this.accumNorm[g],y=this.accumNorm[g+1],S=this.accumNorm[g+2],M=Math.hypot(m,y,S);M>1e-8&&(u[g]=m/M,u[g+1]=y/M,u[g+2]=S/M)}}update(){this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0}}class r1{mesh;cloth;geometry=new ze;constructor(t,e){this.cloth=t,this.geometry.setAttribute("position",new he(t.pos,3).setUsage(li)),this.geometry.setAttribute("normal",new he(t.norm,3).setUsage(li)),this.geometry.setAttribute("uv",new he(t.uvs,2)),this.geometry.setAttribute("aStrain",new he(t.strain,1).setUsage(li)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}update(){this.cloth.recomputeNormals(),this.cloth.computeStrain(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aStrain.needsUpdate=!0}dispose(){this.geometry.dispose()}}function o1(){const i=new GS({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});return i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.setSize(window.innerWidth,window.innerHeight),i.shadowMap.enabled=!0,i.shadowMap.type=rm,i.toneMapping=Su,i}async function a1(i){const t=i.getContext(),e=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;let n="WebGL";const s=t.getExtension("WEBGL_debug_renderer_info");if(s){const l=t.getParameter(s.UNMASKED_RENDERER_WEBGL);typeof l=="string"&&l.length>0&&(n=l)}let r=!1,o="unavailable";const a=navigator;if(a.gpu)try{let l=null;for(const c of[{powerPreference:"high-performance"},void 0,{powerPreference:"low-power"}])if(l=await a.gpu.requestAdapter(c),l)break;if(l){r=!0;const c=l.info;o=c?.description||c?.device||c?.vendor||"WebGPU High-Performance Adapter"}}catch{r=!1}return{webglRenderer:n,webgl2:e,webgpuAvailable:r,webgpuAdapter:o}}const l1=7200,c1=2e3;class h1{recording=!1;startedAtMs=0;meta={};samples=[];events=[];truncated=!1;start(t){this.recording=!0,this.startedAtMs=performance.now(),this.meta={...t,startedAt:new Date().toISOString()},this.samples=[],this.events=[],this.truncated=!1,this.event("record-start")}now(){return Math.round((performance.now()-this.startedAtMs)/10)/100}sample(t){if(this.recording){if(this.samples.length>=l1){this.truncated=!0;return}this.samples.push({t:this.now(),...t})}}event(t,e){if(this.recording){if(this.events.length>=c1){this.truncated=!0;return}this.events.push({t:this.now(),kind:t,...e?{data:e}:{}})}}mark(){this.event("mark")}stopAndDownload(){this.event("record-stop"),this.recording=!1;const t=this.samples.map(c=>c.fps).filter(c=>typeof c=="number").sort((c,h)=>c-h),e={durationSec:this.now(),sampleCount:this.samples.length,eventCount:this.events.length,truncated:this.truncated};t.length>0&&(e.fpsMin=t[0],e.fpsP5=t[Math.floor(t.length*.05)],e.fpsMedian=t[Math.floor(t.length/2)]);const n={format:"silkcord-diag/1",meta:this.meta,summary:e,events:this.events,samples:this.samples},r=`silkcord-diag-${new Date().toISOString().replace(/[-:]/g,"").replace("T","-").slice(0,15)}.json`,o=new Blob([JSON.stringify(n,null,1)],{type:"application/json"}),a=URL.createObjectURL(o),l=document.createElement("a");return l.href=a,l.download=r,l.click(),setTimeout(()=>URL.revokeObjectURL(a),5e3),r}}const Co=8;class dg{mesh;particleCount;radius;geometry=new ze;positions;normals;colors;tangent=new D;normal=new D;binormal=new D;previousTangent=new D;rotation=new Qt;constructor(t,e,n){this.particleCount=t,this.radius=e;const s=Co+1;this.positions=new Float32Array(t*s*3),this.normals=new Float32Array(t*s*3),this.colors=new Float32Array(t*s*3).fill(1);const r=new Float32Array(t*s*2),o=[];for(let a=0;a<t;a++)for(let l=0;l<s;l++)r[(a*s+l)*2]=l/Co,r[(a*s+l)*2+1]=a;for(let a=0;a+1<t;a++)for(let l=0;l<Co;l++){const c=a*s+l,h=c+1,u=c+s,d=u+1;o.push(c,h,u,h,d,u)}this.geometry.setAttribute("position",new he(this.positions,3).setUsage(li)),this.geometry.setAttribute("normal",new he(this.normals,3).setUsage(li)),this.geometry.setAttribute("color",new he(this.colors,3).setUsage(li)),this.geometry.setAttribute("uv",new he(r,2)),this.geometry.setIndex(o),this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}update(t,e,n=.08){const s=Co+1,r=this.particleCount;for(let o=0;o<r;o++){const a=Math.max(o-1,0)*3,l=Math.min(o+1,r-1)*3;if(this.tangent.set(t[l]-t[a],t[l+1]-t[a+1],t[l+2]-t[a+2]),this.tangent.lengthSq()<1e-10){const x=o>0?(o-1)*3:o*3,g=o+1<r?(o+1)*3:o*3;this.tangent.set(t[g]-t[x],t[g+1]-t[x+1],t[g+2]-t[x+2])}this.tangent.lengthSq()<1e-10?this.tangent.copy(o>0?this.previousTangent:this.tangent.set(0,1,0)):this.tangent.normalize(),o===0?(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)).normalize()):(this.rotation.setFromUnitVectors(this.previousTangent,this.tangent),this.normal.applyQuaternion(this.rotation),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)),this.normal.lengthSq()<1e-10&&(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent))),this.normal.normalize()),this.previousTangent.copy(this.tangent),this.binormal.crossVectors(this.tangent,this.normal);const c=t[o*3],h=t[o*3+1],u=t[o*3+2];let d=1,f=1,p=1;if(e){const x=o>0?e[o-1]:e[0]??0,g=o<e.length?e[o]:e[e.length-1]??0,m=Math.min(1,Math.max(0,.5*(x+g)/n));if(m<.5){const y=m*2;d=.2*(1-y)+.3*y,f=.5*(1-y)+.95*y,p=1*(1-y)+.25*y}else{const y=(m-.5)*2;d=.3*(1-y)+1*y,f=.95*(1-y)+.2*y,p=.25*(1-y)+.1*y}}for(let x=0;x<s;x++){const g=x/Co*Math.PI*2,m=Math.cos(g),y=Math.sin(g),S=m*this.normal.x+y*this.binormal.x,M=m*this.normal.y+y*this.binormal.y,v=m*this.normal.z+y*this.binormal.z,w=(o*s+x)*3;this.normals[w]=S,this.normals[w+1]=M,this.normals[w+2]=v,this.positions[w]=c+S*this.radius,this.positions[w+1]=h+M*this.radius,this.positions[w+2]=u+v*this.radius,this.colors[w]=d,this.colors[w+1]=f,this.colors[w+2]=p}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose()}}const u1={clay:0,softness:1,crease:2};class fg{mesh;sim;data;geometry=new ze;tissueAttr;vertCount;modeUniform={value:0};constructor(t,e){this.sim=t,this.data=e,this.vertCount=t.renderMesh.positions.length/3,this.tissueAttr=new Float32Array(this.vertCount*4),this.geometry.setAttribute("position",new he(t.renderMesh.positions,3).setUsage(li)),this.geometry.setAttribute("normal",new he(t.renderMesh.normals,3).setUsage(li)),this.geometry.setAttribute("aTissue",new he(this.tissueAttr,4).setUsage(li)),this.geometry.setIndex(new he(t.renderMesh.indices,1));const n=new Vi({color:16777215,roughness:.52,metalness:.02}),s=this.modeUniform;n.onBeforeCompile=r=>{r.uniforms.uTissueMode=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
}`)},n.customProgramCacheKey=()=>"silkcord-soft-tissue-gpu-v1",this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.packAttributes()}setMode(t){this.modeUniform.value=u1[t]}update(){this.packAttributes(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aTissue.needsUpdate=!0}packAttributes(){const t=this.tissueAttr,e=this.sim.compression,n=this.sim.bulge,s=this.sim.creep,r=this.data.softness,o=this.vertCount;for(let a=0;a<o;a++){const l=a*4;t[l]=e[a],t[l+1]=n[a],t[l+2]=s[a],t[l+3]=r[a]}}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}function d1(i){const t=Fe.clamp(i,5,200);return{stretchCompliance:32e-6*Math.pow(20/t,.55),bendCompliance:.03,friction:.55,thickness:7e-4+t*11e-6,restScale:.99-t*18e-5}}const sh=.01,Ts={thickness:.0025,stretchCompliance:1e-5,bendCompliance:.02,friction:.65,substeps:8,iterations:3,damping:.9,gravity:-9.81};class f1{vertexCount;thickness;pos;prevPos;vel;invMass;norm;indices;uvs;strain;strainCount;calmVel;clearance;anchorRelease;foldWeight;hasFoldWeights;foldRelease;facetWeight;triFacet=new Int32Array(0);foldPair;foldParts=[];foldActivation;rsHit={distance:0,nx:0,ny:1,nz:0};collider;options;edgeA;edgeB;edgeRest;lambdaStretch;triRestMax;bendA;bendB;bendRest;lambdaBend;anchorPart;anchorLocal;anchorParts=[];bindCompliance;bindDeadzone;calmLocal;calmBlend;calmSpeed;bindEnabled;calmReady=!1;prevPartMatrices=new Float32Array(0);kinematicCarry;carryDelta=new Ht;carryInv=new Ht;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n){this.collider=t;const s=n.preset==="stockings"?d1(n.denier??80):null;this.thickness=n.thickness??s?.thickness??Ts.thickness,this.options={thickness:this.thickness,stretchCompliance:n.stretchCompliance??s?.stretchCompliance??Ts.stretchCompliance,bendCompliance:n.bendCompliance??s?.bendCompliance??Ts.bendCompliance,friction:n.friction??s?.friction??Ts.friction,substeps:n.substeps??Ts.substeps,iterations:n.iterations??Ts.iterations,damping:n.damping??Ts.damping,gravity:n.gravity??Ts.gravity};const r=[];if(n.preset==="stockings")for(const M of["L","R"]){const v=e.find(A=>A.name===`thigh${M}`),w=e.find(A=>A.name===`shin${M}`);if(!v||!w)throw new Error("Stockings require thigh/shin BodyParts");const _=28,b=16,E=[0,.045,.09,.135,.18,.226,.281,.368,.5,.632,.719,.774,.82,.865,.91,.955,1],T=A=>{const R=Math.min(Math.max(A,0),1)*b,I=Math.min(Math.floor(R),b-1),C=R-I;return E[I]*(1-C)+E[I+1]*C};r.push({cols:_,rows:b,point:(A,R,I)=>{const C=T(A/b),P=C<.5?v:w,N=C<.5?.16+C/.5*.8:.02+(C-.5)/.5*.9,U=R/_*Math.PI*2,O=De(P,N);I.set(O*Math.cos(U),N*P.length,O*Math.sin(U)).applyMatrix4(P.matrix)},restScale:()=>s.restScale,partAt:A=>T(A/b)<.5?v:w,conform:!0,allowanceAt:A=>.0012*Math.exp(-(((A-7.5)/1.3)**2)),foldWeightAt:A=>Math.exp(-(((A-9)/2.2)**2)),foldReleaseAt:A=>Math.exp(-(((A-8.5)/1.2)**2)),facetWeightAt:A=>A<8.5?0:Math.exp(-(((A-12)/3.5)**2)),foldParts:[v,w]})}else{const M=e.find(T=>T.name==="torso");if(!M)throw new Error("Cloth requires torso BodyPart");const v=n.preset==="corset_band",w=v?36:40,_=v?9:11,b=v?.12:-.58,E=v?.62:.08;r.push({cols:w,rows:_,point:(T,A,R)=>{const I=T/_,C=b+(E-b)*I,P=De(M,Fe.clamp(C,0,1)),N=v?P*1.26:P*(1.35+(1-I)*.45),U=v?P*.94:P*(1+(1-I)*.45);R.set(N*Math.cos(A/w*Math.PI*2),C*M.length,U*Math.sin(A/w*Math.PI*2)).applyMatrix4(M.matrix)},restScale:T=>!v&&T>=_-1?.94:.985,partAt:()=>M})}const o=r.reduce((M,v)=>M+v.cols*(v.rows+1),0);this.vertexCount=o,this.anchorPart=new Int32Array(o).fill(-1),this.anchorLocal=new Float32Array(o*3),this.calmLocal=new Float32Array(o*3),this.calmBlend=n.calmBlend??.06,this.calmSpeed=n.calmSpeed??.02,this.bindCompliance=n.bindCompliance??5e-6,this.bindDeadzone=n.bindDeadzone??.004;const a=n.bindAnchors??n.preset==="stockings";this.bindEnabled=a,this.kinematicCarry=n.kinematicCarry??!0,this.pos=new Float32Array(o*3),this.prevPos=new Float32Array(o*3),this.vel=new Float32Array(o*3),this.invMass=new Float32Array(o).fill(1/.005),this.norm=new Float32Array(o*3),this.uvs=new Float32Array(o*2),this.strain=new Float32Array(o),this.strainCount=new Int32Array(o),this.calmVel=new Float32Array(o*3),this.clearance=new Float32Array(o),this.anchorRelease=new Uint8Array(o),this.foldWeight=new Float32Array(o),this.foldRelease=new Float32Array(o),this.facetWeight=new Float32Array(o),this.hasFoldWeights=r.some(M=>M.foldWeightAt!==void 0),this.foldPair=new Int8Array(o).fill(-1);for(const M of r)M.foldParts&&this.foldParts.push(M.foldParts);this.foldActivation=new Float32Array(this.foldParts.length),this.cActive=new Uint8Array(o),this.cPx=new Float32Array(o),this.cPy=new Float32Array(o),this.cPz=new Float32Array(o),this.cNx=new Float32Array(o),this.cNy=new Float32Array(o),this.cNz=new Float32Array(o),this.cVx=new Float32Array(o),this.cVy=new Float32Array(o),this.cVz=new Float32Array(o),this.collider.beginStep();const l=new D,c=this.thickness+.002,h=.0025;{let M=0;const v=new Ht,w=new D,_=new D,b=new D,E=new D;for(const T of r)for(let A=0;A<=T.rows;A++)for(let R=0;R<T.cols;R++){T.point(A,R,l);let I=0,C=!1,P=0,N=0,U=T.conform?h:0;if(this.collider.query(l.x,l.y,l.z,this.thickness,.06,this.hit))if(P=this.hit.nx,N=this.hit.nz,T.conform){const k=T.partAt(A),H=k.name.startsWith("shin")&&(A>=10?this.hit.nz<.2:this.hit.nz<-.2);w.copy(l).applyMatrix4(v.copy(k.matrix).invert()),_.set(0,w.y,0).applyMatrix4(k.matrix),b.subVectors(l,_);const V=b.length();let X=!1;if(H&&V>1e-6){b.divideScalar(V);const W=dt=>(E.copy(_).addScaledVector(b,dt),this.collider.query(E.x,E.y,E.z,0,.08,this.hit)?this.hit.distance:1);let Z=0,ct=V;const wt=V*2.3+.01;if(W(V)<0)for(Z=V,ct=Math.min(V*1.4+.01,wt);ct<wt&&W(ct)<0;)Z=ct,ct=Math.min(ct*1.4+.01,wt);if(W(ct)>=0&&W(Z)<0){for(let ut=0;ut<12;ut++){const Lt=(Z+ct)/2;W(Lt)<0?Z=Lt:ct=Lt}const dt=(Z+ct)/2;E.copy(_).addScaledVector(b,dt),this.collider.query(E.x,E.y,E.z,0,.08,this.hit)&&dt<=V+.055&&this.hit.nx*b.x+this.hit.ny*b.y+this.hit.nz*b.z>.35&&(X=!0,P=this.hit.nx,N=this.hit.nz,l.copy(E))}}if(!X){T.point(A,R,l),this.collider.query(l.x,l.y,l.z,this.thickness,.06,this.hit),P=this.hit.nx,N=this.hit.nz;const W=-(this.hit.distance+this.thickness);l.x+=this.hit.nx*W,l.y+=this.hit.ny*W,l.z+=this.hit.nz*W}if(T.allowanceAt){const W=Math.min(Math.max((this.hit.nz-.1)/.6,0),1);U+=T.allowanceAt(A)*W}const st=this.thickness+5e-4+U;l.x+=this.hit.nx*st,l.y+=this.hit.ny*st,l.z+=this.hit.nz*st,C=!0}else{const k=c-(this.hit.distance+this.thickness);k>0&&(l.x+=this.hit.nx*k,l.y+=this.hit.ny*k,l.z+=this.hit.nz*k)}if(C&&n.renderSurface&&n.renderSurface.query(l.x,l.y,l.z,.03,this.rsHit)&&this.rsHit.nx*this.hit.nx+this.rsHit.ny*this.hit.ny+this.rsHit.nz*this.hit.nz>.3&&this.rsHit.distance<.0012){const V=Math.min(.0012-this.rsHit.distance,.004);l.x+=this.rsHit.nx*V,l.y+=this.rsHit.ny*V,l.z+=this.rsHit.nz*V,I=V+5e-4}const O=M++;this.clearance[O]=U+I,this.foldWeight[O]=T.foldWeightAt?T.foldWeightAt(A)*Math.pow(Math.abs(P),2.5):0,this.foldPair[O]=T.foldParts?this.foldParts.indexOf(T.foldParts):-1,this.foldRelease[O]=T.foldReleaseAt?T.foldReleaseAt(A)*Math.min(Math.max((-N-.55)/.45,0),1):0,this.facetWeight[O]=T.facetWeightAt?Math.max(T.facetWeightAt(A)*Math.min(Math.max((-N-.1)/.6,0),1),Math.exp(-(((A-8.5)/1.5)**2))*Math.min(Math.max((N-.3)/.6,0),1)):0,this.pos[O*3]=l.x,this.pos[O*3+1]=l.y,this.pos[O*3+2]=l.z,this.prevPos[O*3]=l.x,this.prevPos[O*3+1]=l.y,this.prevPos[O*3+2]=l.z,this.uvs[O*2]=R/T.cols,this.uvs[O*2+1]=A/T.rows;{const k=T.partAt(A);let H=this.anchorParts.indexOf(k);H<0&&(H=this.anchorParts.length,this.anchorParts.push(k)),this.anchorPart[O]=H,w.copy(l).applyMatrix4(v.copy(k.matrix).invert()),this.anchorLocal[O*3]=w.x,this.anchorLocal[O*3+1]=w.y,this.anchorLocal[O*3+2]=w.z}}}const u=[],d=[],f=[],p=[],x=[],g=[],m=[],y=(M,v,w,_)=>{d.push(M),f.push(v),p.push(w),x.push(_)};{let M=0;r.forEach((v,w)=>{const{cols:_,rows:b}=v;for(let E=0;E<=b;E++)for(let T=0;T<_;T++){const A=(T+1)%_,R=M+E*_+T,I=M+E*_+A;y(R,I,E,w);const C=(T+2)%_;if(g.push(R),m.push(M+E*_+C),E<b){const P=M+(E+1)*_+T,N=M+(E+1)*_+A;u.push(R,I,N,R,N,P),y(R,P,E,w),y(R,N,E,w),y(I,P,E,w),E+2<=b&&(g.push(R),m.push(M+(E+2)*_+T))}}M+=_*(b+1)})}this.indices=new Uint32Array(u);{const M=[];for(let v=0;v<u.length;v+=3)(this.facetWeight[u[v]]+this.facetWeight[u[v+1]]+this.facetWeight[u[v+2]])/3>.25&&M.push(v/3);this.triFacet=new Int32Array(M)}this.triRestMax=new Float32Array(u.length/3);for(let M=0;M<u.length;M+=3){let v=0;for(let w=0;w<3;w++){const _=u[M+w]*3,b=u[M+(w+1)%3]*3,E=Math.hypot(this.pos[b]-this.pos[_],this.pos[b+1]-this.pos[_+1],this.pos[b+2]-this.pos[_+2]);E>v&&(v=E)}this.triRestMax[M/3]=v}this.edgeA=new Int32Array(d),this.edgeB=new Int32Array(f),this.edgeRest=new Float32Array(d.length),this.lambdaStretch=new Float32Array(d.length);for(let M=0;M<d.length;M++){const v=d[M]*3,w=f[M]*3,_=Math.hypot(this.pos[w]-this.pos[v],this.pos[w+1]-this.pos[v+1],this.pos[w+2]-this.pos[v+2]);this.edgeRest[M]=_*r[x[M]].restScale(p[M])}this.bendA=new Int32Array(g),this.bendB=new Int32Array(m),this.bendRest=new Float32Array(g.length),this.lambdaBend=new Float32Array(g.length);for(let M=0;M<g.length;M++){const v=g[M]*3,w=m[M]*3;this.bendRest[M]=Math.hypot(this.pos[w]-this.pos[v],this.pos[w+1]-this.pos[v+1],this.pos[w+2]-this.pos[v+2])}this.prevPartMatrices=new Float32Array(this.anchorParts.length*16),this.anchorParts.forEach((M,v)=>{this.prevPartMatrices.set(M.matrix.elements,v*16)});const S=n.calmSteps??60;if(S>0){for(let _=0;_<S;_++)this.step(1/60);const M=new Ht,v=new D,w=new D;for(let _=0;_<o;_++){const b=this.anchorPart[_];if(b<0)continue;const E=this.anchorParts[b];w.set(this.pos[_*3],this.pos[_*3+1],this.pos[_*3+2]),v.copy(w).applyMatrix4(M.copy(E.matrix).invert()),this.calmLocal[_*3]=v.x,this.calmLocal[_*3+1]=v.y,this.calmLocal[_*3+2]=v.z,this.anchorLocal[_*3]=v.x,this.anchorLocal[_*3+1]=v.y,this.anchorLocal[_*3+2]=v.z}this.prevPos.set(this.pos),this.vel.fill(0)}else this.calmLocal.set(this.anchorLocal);this.calmReady=!0,this.recomputeNormals()}step(t=1/60){const{substeps:e,iterations:n,gravity:s,stretchCompliance:r,bendCompliance:o,friction:a,damping:l,thickness:c}=this.options;if(this.collider.beginStep(),this.kinematicCarry&&this.prevPartMatrices.length===this.anchorParts.length*16)for(let g=0;g<this.anchorParts.length;g++){const m=this.anchorParts[g].matrix,y=this.carryInv.fromArray(this.prevPartMatrices,g*16);this.carryDelta.copy(m).multiply(y.invert());const S=this.carryDelta.elements;if(Math.abs(S[0]-1)+Math.abs(S[5]-1)+Math.abs(S[10]-1)+Math.abs(S[1])+Math.abs(S[2])+Math.abs(S[4])+Math.abs(S[6])+Math.abs(S[8])+Math.abs(S[9])+Math.abs(S[12])+Math.abs(S[13])+Math.abs(S[14])>1e-7)for(let v=0;v<this.vertexCount;v++){if(this.anchorPart[v]!==g)continue;const w=v*3;for(const _ of[this.pos,this.prevPos]){const b=_[w],E=_[w+1],T=_[w+2];_[w]=S[0]*b+S[4]*E+S[8]*T+S[12],_[w+1]=S[1]*b+S[5]*E+S[9]*T+S[13],_[w+2]=S[2]*b+S[6]*E+S[10]*T+S[14]}for(const _ of[this.vel,this.calmVel]){const b=_[w],E=_[w+1],T=_[w+2];_[w]=S[0]*b+S[4]*E+S[8]*T,_[w+1]=S[1]*b+S[5]*E+S[9]*T,_[w+2]=S[2]*b+S[6]*E+S[10]*T}}this.prevPartMatrices.set(m.elements,g*16)}for(let g=0;g<this.foldParts.length;g++){const[m,y]=this.foldParts[g],S=m.matrix.elements,M=y.matrix.elements,v=S[4]*M[4]+S[5]*M[5]+S[6]*M[6],w=Math.acos(Math.min(Math.max(v,-1),1));this.foldActivation[g]=Math.min(Math.max((w-.6)/1,0),1)}const h=this.vertexCount,u=t/e,d=u*u,f=r/d,p=o/d,x=Math.pow(l,1/e);for(let g=0;g<e;g++){for(let v=0;v<h;v++){if(this.invMass[v]===0)continue;const w=v*3;this.prevPos[w]=this.pos[w],this.prevPos[w+1]=this.pos[w+1],this.prevPos[w+2]=this.pos[w+2],this.vel[w+1]+=s*u,this.pos[w]+=this.vel[w]*u,this.pos[w+1]+=this.vel[w+1]*u,this.pos[w+2]+=this.vel[w+2]*u}this.lambdaStretch.fill(0),this.lambdaBend.fill(0);const m=this.edgeA.length,y=this.bendA.length;for(let v=0;v<n;v++){const w=(g+v&1)===0;for(let _=0;_<m;_++){const b=w?_:m-1-_;this.solveDist(this.edgeA[b],this.edgeB[b],this.edgeRest[b],f,this.lambdaStretch,b)}for(let _=0;_<y;_++){const b=w?_:y-1-_;this.solveDist(this.bendA[b],this.bendB[b],this.bendRest[b],p,this.lambdaBend,b)}}if(this.bindEnabled){this.anchorRelease.fill(0);for(let v=0;v<this.edgeA.length;v++){const w=this.edgeA[v],_=this.edgeB[v],b=w*3,E=_*3;Math.hypot(this.pos[E]-this.pos[b],this.pos[E+1]-this.pos[b+1],this.pos[E+2]-this.pos[b+2])>this.edgeRest[v]*1.8&&(this.anchorRelease[w]=1,this.anchorRelease[_]=1)}}if(this.bindEnabled){const v=this.bindCompliance/d;for(let w=0;w<h;w++){if(this.anchorRelease[w]||this.foldRelease[w]>.02&&this.foldPair[w]>=0&&this.foldRelease[w]*this.foldActivation[this.foldPair[w]]>.1)continue;const _=this.anchorPart[w];if(_<0)continue;const b=this.invMass[w];if(b===0)continue;const E=w*3,T=this.anchorParts[_].matrix.elements;let A=this.anchorLocal[E];const R=this.anchorLocal[E+1];let I=this.anchorLocal[E+2];if(this.foldWeight[w]>.02&&this.foldPair[w]>=0){const V=sh*this.foldWeight[w]*this.foldActivation[this.foldPair[w]],X=Math.hypot(A,I);if(V>0&&X>1e-6){const st=(X+V)/X;A*=st,I*=st}}const C=T[0]*A+T[4]*R+T[8]*I+T[12],P=T[1]*A+T[5]*R+T[9]*I+T[13],N=T[2]*A+T[6]*R+T[10]*I+T[14],U=this.pos[E]-C,O=this.pos[E+1]-P,k=this.pos[E+2]-N,H=Math.hypot(U,O,k);if(H>this.bindDeadzone){const V=b/(b+v)*((H-this.bindDeadzone)/H);this.pos[E]-=U*V,this.pos[E+1]-=O*V,this.pos[E+2]-=k*V}}}const S=g===0||g===Math.floor(e/2);for(let v=0;v<h;v++){if(this.invMass[v]===0)continue;const _=v*3,b=this.pos[_],E=this.pos[_+1],T=this.pos[_+2];let A,R,I,C,P,N,U;if(S||this.foldRelease[v]>.03&&this.foldPair[v]>=0&&this.foldActivation[this.foldPair[v]]>.3)if(this.collider.query(b,E,T,c+this.clearance[v],.008,this.hit))this.cActive[v]=1,this.cPx[v]=b-this.hit.nx*this.hit.distance,this.cPy[v]=E-this.hit.ny*this.hit.distance,this.cPz[v]=T-this.hit.nz*this.hit.distance,this.cNx[v]=this.hit.nx,this.cNy[v]=this.hit.ny,this.cNz[v]=this.hit.nz,this.cVx[v]=this.hit.vx,this.cVy[v]=this.hit.vy,this.cVz[v]=this.hit.vz,A=this.hit.distance,R=this.hit.nx,I=this.hit.ny,C=this.hit.nz,P=this.hit.vx,N=this.hit.vy,U=this.hit.vz;else{this.cActive[v]=0;continue}else{if(!this.cActive[v])continue;R=this.cNx[v],I=this.cNy[v],C=this.cNz[v],A=(b-this.cPx[v])*R+(E-this.cPy[v])*I+(T-this.cPz[v])*C,P=this.cVx[v],N=this.cVy[v],U=this.cVz[v],A<-.0025&&this.collider.query(b,E,T,c+this.clearance[v],.008,this.hit)&&(this.cPx[v]=b-this.hit.nx*this.hit.distance,this.cPy[v]=E-this.hit.ny*this.hit.distance,this.cPz[v]=T-this.hit.nz*this.hit.distance,this.cNx[v]=this.hit.nx,this.cNy[v]=this.hit.ny,this.cNz[v]=this.hit.nz,this.cVx[v]=this.hit.vx,this.cVy[v]=this.hit.vy,this.cVz[v]=this.hit.vz,A=this.hit.distance,R=this.hit.nx,I=this.hit.ny,C=this.hit.nz,P=this.hit.vx,N=this.hit.vy,U=this.hit.vz)}if(A>=.001)continue;const k=A<0?-A:0,H=b+R*k,V=E+I*k,X=T+C*k,st=H-this.prevPos[_]-P/e,W=V-this.prevPos[_+1]-N/e,Z=X-this.prevPos[_+2]-U/e,ct=st*R+W*I+Z*C,wt=st-ct*R,dt=W-ct*I,ut=Z-ct*C,Lt=Math.hypot(wt,dt,ut),Pt=a*(k+4e-4);if(Lt>1e-9&&Pt>0){const Bt=Lt<=Pt?1:Pt/Lt;this.pos[_]=H-wt*Bt,this.pos[_+1]=V-dt*Bt,this.pos[_+2]=X-ut*Bt}else this.pos[_]=H,this.pos[_+1]=V,this.pos[_+2]=X;const zt=(this.pos[_]-this.prevPos[_])*R+(this.pos[_+1]-this.prevPos[_+1])*I+(this.pos[_+2]-this.prevPos[_+2])*C,jt=(P*R+N*I+U*C)/e;if(k>.002&&zt<jt){const Bt=zt-jt;this.prevPos[_]+=R*Bt,this.prevPos[_+1]+=I*Bt,this.prevPos[_+2]+=C*Bt}}for(let v=0;v<m;v++){const w=this.edgeA[v],_=this.edgeB[v],b=this.edgeRest[v],E=w*3,T=_*3,A=this.pos[T]-this.pos[E],R=this.pos[T+1]-this.pos[E+1],I=this.pos[T+2]-this.pos[E+2],C=Math.hypot(A,R,I);if(C<b*1.25||C<.03)continue;const P=c+(this.clearance[w]+this.clearance[_])/2;for(const N of[.25,.5,.75]){const U=this.pos[E]+A*N,O=this.pos[E+1]+R*N,k=this.pos[E+2]+I*N;if(!this.collider.query(U,O,k,P,.05,this.hit)||this.hit.distance>=-.003)continue;const H=-this.hit.distance/((1-N)*(1-N)+N*N);if(this.invMass[w]>0){const V=H*(1-N);this.pos[E]+=this.hit.nx*V,this.pos[E+1]+=this.hit.ny*V,this.pos[E+2]+=this.hit.nz*V,this.prevPos[E]+=this.hit.nx*V,this.prevPos[E+1]+=this.hit.ny*V,this.prevPos[E+2]+=this.hit.nz*V}if(this.invMass[_]>0){const V=H*N;this.pos[T]+=this.hit.nx*V,this.pos[T+1]+=this.hit.ny*V,this.pos[T+2]+=this.hit.nz*V,this.prevPos[T]+=this.hit.nx*V,this.prevPos[T+1]+=this.hit.ny*V,this.prevPos[T+2]+=this.hit.nz*V}}}{const v=this.indices,w=v.length/3;for(let _=0;_<w;_++){const b=v[_*3],E=v[_*3+1],T=v[_*3+2],A=b*3,R=E*3,I=T*3;let C=0;const P=this.pos[R]-this.pos[A],N=this.pos[R+1]-this.pos[A+1],U=this.pos[R+2]-this.pos[A+2];C=Math.hypot(P,N,U);const O=this.pos[I]-this.pos[R],k=this.pos[I+1]-this.pos[R+1],H=this.pos[I+2]-this.pos[R+2],V=Math.hypot(O,k,H);V>C&&(C=V);const X=this.pos[A]-this.pos[I],st=this.pos[A+1]-this.pos[I+1],W=this.pos[A+2]-this.pos[I+2],Z=Math.hypot(X,st,W);if(Z>C&&(C=Z),C<this.triRestMax[_]*1.25||C<.03)continue;const ct=(this.pos[A]+this.pos[R]+this.pos[I])/3,wt=(this.pos[A+1]+this.pos[R+1]+this.pos[I+1])/3,dt=(this.pos[A+2]+this.pos[R+2]+this.pos[I+2])/3,ut=c+(this.clearance[b]+this.clearance[E]+this.clearance[T])/3;if(!this.collider.query(ct,wt,dt,ut,.05,this.hit)||this.hit.distance>=-.003)continue;const Lt=-this.hit.distance;for(const Pt of[b,E,T]){if(this.invMass[Pt]===0)continue;const zt=Pt*3;this.pos[zt]+=this.hit.nx*Lt,this.pos[zt+1]+=this.hit.ny*Lt,this.pos[zt+2]+=this.hit.nz*Lt,this.prevPos[zt]+=this.hit.nx*Lt,this.prevPos[zt+1]+=this.hit.ny*Lt,this.prevPos[zt+2]+=this.hit.nz*Lt}}}if(this.hasFoldWeights){const v=sh;for(let w=0;w<h;w++){const _=this.foldWeight[w];if(_<.02||this.invMass[w]===0)continue;const b=this.foldPair[w]>=0?this.foldActivation[this.foldPair[w]]:0,E=v*_*b;if(E<5e-4)continue;const T=w*3,A=c+this.clearance[w]+E;if(!this.collider.query(this.pos[T],this.pos[T+1],this.pos[T+2],A,.02,this.hit)||this.hit.distance>=0)continue;const R=-this.hit.distance;this.pos[T]+=this.hit.nx*R,this.pos[T+1]+=this.hit.ny*R,this.pos[T+2]+=this.hit.nz*R,this.prevPos[T]+=this.hit.nx*R,this.prevPos[T+1]+=this.hit.ny*R,this.prevPos[T+2]+=this.hit.nz*R}}if(this.hasFoldWeights)for(let v=0;v<h;v++){if(this.foldRelease[v]<=.03||this.invMass[v]===0||this.foldPair[v]<0||this.foldActivation[this.foldPair[v]]<=.3)continue;const w=v*3;if(!this.collider.query(this.pos[w],this.pos[w+1],this.pos[w+2],c+this.clearance[v],.008,this.hit)||this.hit.distance>=0)continue;const _=-this.hit.distance;this.pos[w]+=this.hit.nx*_,this.pos[w+1]+=this.hit.ny*_,this.pos[w+2]+=this.hit.nz*_,this.prevPos[w]+=this.hit.nx*_,this.prevPos[w+1]+=this.hit.ny*_,this.prevPos[w+2]+=this.hit.nz*_}const M=1/u;for(let v=0;v<h;v++){if(this.invMass[v]===0)continue;const w=v*3;this.vel[w]=(this.pos[w]-this.prevPos[w])*M*x,this.vel[w+1]=(this.pos[w+1]-this.prevPos[w+1])*M*x,this.vel[w+2]=(this.pos[w+2]-this.prevPos[w+2])*M*x}}if(this.triFacet.length>0)for(let g=0;g<this.triFacet.length;g++){const m=this.triFacet[g]*3,y=this.indices[m],S=this.indices[m+1],M=this.indices[m+2],v=this.foldPair[y]>=0?this.foldActivation[this.foldPair[y]]:0;if(v>.5)continue;const w=(this.pos[y*3]+this.pos[S*3]+this.pos[M*3])/3,_=(this.pos[y*3+1]+this.pos[S*3+1]+this.pos[M*3+1])/3,b=(this.pos[y*3+2]+this.pos[S*3+2]+this.pos[M*3+2])/3;if(!this.collider.query(w,_,b,5e-4,.02,this.hit)||this.hit.distance>=-2e-4)continue;const T=-this.hit.distance*(1-v);for(const A of[y,S,M]){if(this.invMass[A]===0)continue;const R=A*3;this.pos[R]+=this.hit.nx*T,this.pos[R+1]+=this.hit.ny*T,this.pos[R+2]+=this.hit.nz*T,this.prevPos[R]+=this.hit.nx*T,this.prevPos[R+1]+=this.hit.ny*T,this.prevPos[R+2]+=this.hit.nz*T}}if(this.calmReady&&this.calmBlend>0){const g=this.calmSpeed*10;for(let m=0;m<h;m++){const y=this.anchorPart[m];if(y<0)continue;const S=m*3;this.calmVel[S]+=(this.vel[S]-this.calmVel[S])*.12,this.calmVel[S+1]+=(this.vel[S+1]-this.calmVel[S+1])*.12,this.calmVel[S+2]+=(this.vel[S+2]-this.calmVel[S+2])*.12;const v=1-Math.hypot(this.calmVel[S],this.calmVel[S+1],this.calmVel[S+2])/g;if(v<=0)continue;const w=this.foldPair[m]>=0?this.foldRelease[m]*this.foldActivation[this.foldPair[m]]:0,_=this.calmBlend*(v>1?1:v)*(w>.03?0:1-Math.min(w,1));if(_<=0)continue;const b=this.anchorParts[y].matrix.elements;let E=this.calmLocal[S];const T=this.calmLocal[S+1];let A=this.calmLocal[S+2];if(this.foldWeight[m]>.02&&this.foldPair[m]>=0){const P=sh*this.foldWeight[m]*this.foldActivation[this.foldPair[m]],N=Math.hypot(E,A);if(P>0&&N>1e-6){const U=(N+P)/N;E*=U,A*=U}}const R=b[0]*E+b[4]*T+b[8]*A+b[12],I=b[1]*E+b[5]*T+b[9]*A+b[13],C=b[2]*E+b[6]*T+b[10]*A+b[14];this.pos[S]+=(R-this.pos[S])*_,this.pos[S+1]+=(I-this.pos[S+1])*_,this.pos[S+2]+=(C-this.pos[S+2])*_,this.prevPos[S]+=(R-this.prevPos[S])*_,this.prevPos[S+1]+=(I-this.prevPos[S+1])*_,this.prevPos[S+2]+=(C-this.prevPos[S+2])*_}}this.collider.endStep()}calmDistance(){const t=this.vertexCount;let e=0,n=0;for(let s=0;s<t;s++){const r=this.anchorPart[s];if(r<0)continue;const o=s*3,a=this.anchorParts[r].matrix.elements,l=this.calmLocal[o],c=this.calmLocal[o+1],h=this.calmLocal[o+2],u=a[0]*l+a[4]*c+a[8]*h+a[12],d=a[1]*l+a[5]*c+a[9]*h+a[13],f=a[2]*l+a[6]*c+a[10]*h+a[14];e+=Math.hypot(this.pos[o]-u,this.pos[o+1]-d,this.pos[o+2]-f),n++}return n>0?e/n:0}computeStrain(){const t=this.vertexCount;this.strain.fill(0),this.strainCount.fill(0);const e=this.edgeA.length;for(let n=0;n<e;n++){const s=this.edgeA[n],r=this.edgeB[n],o=this.pos[s*3],a=this.pos[s*3+1],l=this.pos[s*3+2],h=Math.hypot(this.pos[r*3]-o,this.pos[r*3+1]-a,this.pos[r*3+2]-l)/this.edgeRest[n]-1;this.strain[s]+=h,this.strain[r]+=h,this.strainCount[s]++,this.strainCount[r]++}for(let n=0;n<t;n++)this.strainCount[n]>0&&(this.strain[n]/=this.strainCount[n])}recomputeNormals(){this.norm.fill(0);const t=this.indices,e=this.pos;for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=e[r]-e[s],l=e[r+1]-e[s+1],c=e[r+2]-e[s+2],h=e[o]-e[s],u=e[o+1]-e[s+1],d=e[o+2]-e[s+2],f=l*d-c*u,p=c*h-a*d,x=a*u-l*h;this.norm[s]+=f,this.norm[s+1]+=p,this.norm[s+2]+=x,this.norm[r]+=f,this.norm[r+1]+=p,this.norm[r+2]+=x,this.norm[o]+=f,this.norm[o+1]+=p,this.norm[o+2]+=x}for(let n=0;n<this.vertexCount;n++){const s=n*3,r=Math.hypot(this.norm[s],this.norm[s+1],this.norm[s+2])||1;this.norm[s]/=r,this.norm[s+1]/=r,this.norm[s+2]/=r}}solveDist(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const h=t*3,u=e*3,d=this.pos[u]-this.pos[h],f=this.pos[u+1]-this.pos[h+1],p=this.pos[u+2]-this.pos[h+2],x=Math.hypot(d,f,p);if(x<1e-9)return;const m=(-(x-n)-s*r[o])/(c+s);r[o]+=m;const y=m/x;a>0&&(this.pos[h]-=d*y*a,this.pos[h+1]-=f*y*a,this.pos[h+2]-=p*y*a),l>0&&(this.pos[u]+=d*y*l,this.pos[u+1]+=f*y*l,this.pos[u+2]+=p*y*l)}}const pp=new D,p1={point:new D,distance:0,faceIndex:0},mp=new D,gp=new D,_p=new D,Pi=new D;class m1{bvh;positions;normals;indices;constructor(t,e,n){this.positions=new Float32Array(t),this.normals=new Float32Array(e),this.indices=new Uint32Array(n);const s=new ze;s.setAttribute("position",new he(this.positions,3)),s.setIndex(new he(this.indices,1)),this.bvh=new Jr(s)}query(t,e,n,s,r){pp.set(t,e,n);const o=this.bvh.closestPointToPoint(pp,p1,0,s);if(!o)return!1;const a=o.faceIndex*3,l=this.indices[a]*3,c=this.indices[a+1]*3,h=this.indices[a+2]*3;mp.set(this.positions[l],this.positions[l+1],this.positions[l+2]),gp.set(this.positions[c],this.positions[c+1],this.positions[c+2]),_p.set(this.positions[h],this.positions[h+1],this.positions[h+2]),Ge.getBarycoord(o.point,mp,gp,_p,Pi);let u=this.normals[l]*Pi.x+this.normals[c]*Pi.y+this.normals[h]*Pi.z,d=this.normals[l+1]*Pi.x+this.normals[c+1]*Pi.y+this.normals[h+1]*Pi.z,f=this.normals[l+2]*Pi.x+this.normals[c+2]*Pi.y+this.normals[h+2]*Pi.z;const p=Math.hypot(u,d,f)||1;return u/=p,d/=p,f/=p,r.distance=(t-o.point.x)*u+(e-o.point.y)*d+(n-o.point.z)*f,r.nx=u,r.ny=d,r.nz=f,!0}}function g1(i,t,e=2){const n=t.pos,s=t.invMass,r=t.vertexCount;if(!(r===0||i.length===0))for(let o=0;o<e;o++)for(const a of i){const l=a.positions(),c=a.invMasses(),h=a.particleCount,u=a.radius+t.thickness,d=u*u;let f=1/0,p=1/0,x=1/0,g=-1/0,m=-1/0,y=-1/0;for(let S=0;S<h;S++){const M=l[S*3],v=l[S*3+1],w=l[S*3+2];M<f&&(f=M),v<p&&(p=v),w<x&&(x=w),M>g&&(g=M),v>m&&(m=v),w>y&&(y=w)}f-=u,p-=u,x-=u,g+=u,m+=u,y+=u;for(let S=0;S<r;S++){const M=s[S];if(M===0)continue;const v=S*3,w=n[v],_=n[v+1],b=n[v+2];if(!(w<f||w>g||_<p||_>m||b<x||b>y))for(let E=0;E<h;E++){const T=c[E],A=M+T;if(A===0)continue;const R=E*3,I=l[R]-w,C=l[R+1]-_,P=l[R+2]-b,N=I*I+C*C+P*P;if(N>=d||N<1e-12)continue;const U=Math.sqrt(N),O=(u-U)/(U*A);n[v]-=I*O*M,n[v+1]-=C*O*M,n[v+2]-=P*O*M,T>0&&(l[R]+=I*O*T,l[R+1]+=C*O*T,l[R+2]+=P*O*T)}}}}const _1={stiffness:1,damping:.22,gravityScale:.45,bulgeStrength:.75,creepRate:1,creepRecoverySec:4.5,substeps:3},ul=new D,dl=new D,fl=new D,pl=new D,ml=new D,gl=new D,On=new D,xp=new D,x1={point:new D,distance:0,faceIndex:0};class pg{renderMesh;config;compression;bulge;creep;data;vertCount;restPos;restNorm;pos;prevPos;prevStepPos;vel;norm;extForce;tmpBulge;activeVerts;bvhGeom;bvh;constructor(t,e,n,s={}){this.data=t,this.config={..._1,...s},this.vertCount=t.restPositions.length/3,this.restPos=new Float32Array(e),this.restNorm=new Float32Array(n),this.pos=new Float32Array(e),this.prevPos=new Float32Array(e),this.prevStepPos=new Float32Array(e),this.vel=new Float32Array(this.vertCount*3),this.norm=new Float32Array(n),this.extForce=new Float32Array(this.vertCount*3),this.compression=new Float32Array(this.vertCount),this.bulge=new Float32Array(this.vertCount),this.creep=new Float32Array(this.vertCount),this.tmpBulge=new Float32Array(this.vertCount);const r=[];for(let o=0;o<this.vertCount;o++)t.softness[o]>.01&&r.push(o);this.activeVerts=new Uint32Array(r),this.renderMesh={positions:this.pos,normals:this.norm,indices:t.indices},this.bvhGeom=new ze,this.bvhGeom.setAttribute("position",new he(this.pos,3)),this.bvhGeom.setIndex(new he(t.indices,1)),this.bvh=new Jr(this.bvhGeom,{indirect:!1})}setRestSurface(t,e){this.restPos.set(t),this.restNorm.set(e)}reset(){this.pos.set(this.restPos),this.prevPos.set(this.restPos),this.prevStepPos.set(this.restPos),this.norm.set(this.restNorm),this.vel.fill(0),this.extForce.fill(0),this.compression.fill(0),this.bulge.fill(0),this.creep.fill(0),this.bvh.refit()}applyImpulse(t,e,n){const s=this.data.softness,r=this.data.thickness;for(let o=0;o<this.activeVerts.length;o++){const a=this.activeVerts[o],l=s[a]*Math.min(1.5,r[a]/.018),c=a*3;this.vel[c]+=t*l,this.vel[c+1]+=e*l,this.vel[c+2]+=n*l}}applyDrag(t,e,n,s,r,o,a=.075,l=420){const c=a*a,h=s-t,u=r-e,d=o-n,f=this.data.softness;for(let p=0;p<this.activeVerts.length;p++){const x=this.activeVerts[p],g=x*3,m=this.pos[g]-t,y=this.pos[g+1]-e,S=this.pos[g+2]-n,M=m*m+y*y+S*S;if(M>=c)continue;const v=Math.sqrt(M)/a,w=(1-v)*(1-v)*(1-v)*(1+3*v),_=l*w*(.25+.75*f[x]);this.extForce[g]+=h*_,this.extForce[g+1]+=u*_,this.extForce[g+2]+=d*_}}applyPoke(t,e,n,s,r,o,a=.045,l=14){const c=a*a,h=this.data.softness;for(let u=0;u<this.activeVerts.length;u++){const d=this.activeVerts[u],f=d*3,p=this.pos[f]-t,x=this.pos[f+1]-e,g=this.pos[f+2]-n,m=p*p+x*x+g*g;if(m>=c)continue;const y=Math.sqrt(m)/a,S=(1-y)*(1-y),M=l*S*(.3+.7*h[d]);this.extForce[f]-=s*M,this.extForce[f+1]-=r*M,this.extForce[f+2]-=o*M}}applyRopeContacts(t){if(t.length===0)return;let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const u of t){const d=u.contactDepths(),f=u.positions(),p=u.radius*2.4;for(let x=0;x<d.length;x++){if(d[x]<=1e-5)continue;const g=f[x*3],m=f[x*3+1],y=f[x*3+2];g<e&&(e=g),m<n&&(n=m),y<s&&(s=y),g>r&&(r=g),m>o&&(o=m),y>a&&(a=y),p>l&&(l=p),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const h=this.data.softness;for(let u=0;u<this.activeVerts.length;u++){const d=this.activeVerts[u],f=d*3,p=this.restPos[f],x=this.restPos[f+1],g=this.restPos[f+2];if(p<e||p>r||x<n||x>o||g<s||g>a)continue;let m=0;for(const y of t){const S=y.contactDepths(),M=y.positions(),v=y.radius*2.1,w=v*v;for(let _=0;_<S.length;_++){const b=S[_];if(b<=1e-5)continue;const E=_*3,T=p-M[E],A=x-M[E+1],R=g-M[E+2],I=T*T+A*A+R*R;if(I>=w)continue;const C=1-I/w,P=b*C*C;P>m&&(m=P)}}if(m>1e-5){const y=m*2400*(.35+.65*h[d]);this.extForce[f]-=this.restNorm[f]*y,this.extForce[f+1]-=this.restNorm[f+1]*y,this.extForce[f+2]-=this.restNorm[f+2]*y}}}step(t){if(t<=0)return;this.prevStepPos.set(this.pos);const e=Math.max(1,this.config.substeps),n=t/e,s=n*n,r=this.data.softness,o=this.data.thickness,a=this.data.edges,l=this.data.edgeRestLengths,c=this.data.neighborOffsets,h=this.data.neighbors,u=Math.exp(-this.config.damping*9.5*n),d=-9.81*.14*this.config.gravityScale,f=Math.max(.1,this.config.stiffness);for(let m=0;m<this.vertCount;m++)if(r[m]<=.01){const y=m*3;this.pos[y]=this.restPos[y],this.pos[y+1]=this.restPos[y+1],this.pos[y+2]=this.restPos[y+2],this.vel[y]=0,this.vel[y+1]=0,this.vel[y+2]=0}for(let m=0;m<e;m++){for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],E=b*3;this.prevPos[E]=this.pos[E],this.prevPos[E+1]=this.pos[E+1],this.prevPos[E+2]=this.pos[E+2];const T=r[b]*r[b]*Math.min(1.5,o[b]/.02),A=(this.vel[E]+this.extForce[E]*n)*u,R=(this.vel[E+1]+(d*T+this.extForce[E+1])*n)*u,I=(this.vel[E+2]+this.extForce[E+2]*n)*u;this.pos[E]+=A*n,this.pos[E+1]+=R*n,this.pos[E+2]+=I*n}this.tmpBulge.fill(0);const y=this.config.bulgeStrength;if(y>0)for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],E=b*3,T=(this.pos[E]-this.restPos[E])*this.restNorm[E]+(this.pos[E+1]-this.restPos[E+1])*this.restNorm[E+1]+(this.pos[E+2]-this.restPos[E+2])*this.restNorm[E+2],A=Math.max(0,-T-this.creep[b]);if(A<=1e-4)continue;const R=c[b],I=c[b+1],C=I-R;if(C>0){const P=A*y*.55/C;for(let N=R;N<I;N++){const U=h[N];r[U]>.05&&(this.tmpBulge[U]+=P*r[U])}}}for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],E=b*3,T=this.restNorm[E],A=this.restNorm[E+1],R=this.restNorm[E+2],C=Math.min(this.tmpBulge[b],o[b]*.35)-this.creep[b],P=this.restPos[E]+T*C,N=this.restPos[E+1]+A*C,U=this.restPos[E+2]+R*C,O=this.pos[E]-P,k=this.pos[E+1]-N,H=this.pos[E+2]-U,V=O*T+k*A+H*R,X=O-V*T,st=k-V*A,W=H-V*R,Z=r[b]*(.45+.55*Math.min(1.4,o[b]/.02)),ct=.0016*Z*Z/f,wt=.001*Z*Z/f,dt=1/(1+ct/s),ut=1/(1+wt/s);this.pos[E]-=V*T*dt+X*ut,this.pos[E+1]-=V*A*dt+st*ut,this.pos[E+2]-=V*R*dt+W*ut}const M=45e-5/f/s,v=l.length;for(let _=0;_<v;_++){const b=a[_*2],E=a[_*2+1],T=r[b],A=r[E],R=T+A;if(R<=1e-4)continue;const I=b*3,C=E*3,P=this.pos[C]-this.pos[I],N=this.pos[C+1]-this.pos[I+1],U=this.pos[C+2]-this.pos[I+2],O=Math.hypot(P,N,U);if(O<1e-7)continue;const k=(O-l[_])/(O*(R+M)),H=T*k,V=A*k;this.pos[I]+=P*H,this.pos[I+1]+=N*H,this.pos[I+2]+=U*H,this.pos[C]-=P*V,this.pos[C+1]-=N*V,this.pos[C+2]-=U*V}for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],E=b*3,T=this.restNorm[E],A=this.restNorm[E+1],R=this.restNorm[E+2],I=this.pos[E]-this.restPos[E],C=this.pos[E+1]-this.restPos[E+1],P=this.pos[E+2]-this.restPos[E+2],N=I*T+C*A+P*R,U=o[b]*.85;if(N<-U){const O=-U-N;this.pos[E]+=T*O,this.pos[E+1]+=A*O,this.pos[E+2]+=R*O}}const w=1/n;for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],E=b*3,T=this.pos[E]-this.restPos[E],A=this.pos[E+1]-this.restPos[E+1],R=this.pos[E+2]-this.restPos[E+2],I=Math.hypot(T,A,R),C=Math.max(.012,o[b]*2.2);if(I>C){const P=C/I;this.pos[E]=this.restPos[E]+T*P,this.pos[E+1]=this.restPos[E+1]+A*P,this.pos[E+2]=this.restPos[E+2]+R*P}this.vel[E]=(this.pos[E]-this.prevPos[E])*w,this.vel[E+1]=(this.pos[E+1]-this.prevPos[E+1])*w,this.vel[E+2]=(this.pos[E+2]-this.prevPos[E+2])*w}}this.extForce.fill(0);const p=this.config.creepRate,x=1-Math.exp(-t*2.2*p),g=Math.exp(-t/Math.max(.3,this.config.creepRecoverySec));for(let m=0;m<this.vertCount;m++){const y=m*3,S=(this.pos[y]-this.restPos[y])*this.restNorm[y]+(this.pos[y+1]-this.restPos[y+1])*this.restNorm[y+1]+(this.pos[y+2]-this.restPos[y+2])*this.restNorm[y+2],M=S<0?-S:0;if(this.compression[m]=M,this.bulge[m]=S>0?S:0,p>0&&r[m]>.05){const w=Math.max(0,M-this.creep[m])>.001?Math.min(o[m]*.42,M*.52):0;w>this.creep[m]?this.creep[m]+=(w-this.creep[m])*x:(this.creep[m]*=g,this.creep[m]<1e-6&&(this.creep[m]=0))}else this.creep[m]=0}this.recomputeNormals(),this.bvh.refit()}commitExternalUpdate(t=!0){this.prevStepPos.set(this.pos),this.recomputeNormals(),t&&this.bvh.refit()}raycast(t){const e=this.bvh.raycastFirst(t,yi);if(!e||e.faceIndex==null)return null;const n=e.faceIndex*3,s=this.data.indices[n],r=this.data.indices[n+1],o=this.data.indices[n+2],a=s*3,l=r*3,c=o*3;ul.set(this.pos[a],this.pos[a+1],this.pos[a+2]),dl.set(this.pos[l],this.pos[l+1],this.pos[l+2]),fl.set(this.pos[c],this.pos[c+1],this.pos[c+2]),Ge.getBarycoord(e.point,ul,dl,fl,On);const h=this.norm[a]*On.x+this.norm[l]*On.y+this.norm[c]*On.z,u=this.norm[a+1]*On.x+this.norm[l+1]*On.y+this.norm[c+1]*On.z,d=this.norm[a+2]*On.x+this.norm[l+2]*On.y+this.norm[c+2]*On.z,f=new D(h,u,d).normalize();return{point:e.point.clone(),normal:f,distance:e.distance}}stats(){let t=0,e=0,n=0,s=0,r=0;for(let o=0;o<this.vertCount;o++){const a=o*3,l=Math.hypot(this.pos[a]-this.restPos[a],this.pos[a+1]-this.restPos[a+1],this.pos[a+2]-this.restPos[a+2]);l>t&&(t=l),this.compression[o]>e&&(e=this.compression[o]),this.bulge[o]>n&&(n=this.bulge[o]),this.creep[o]>s&&(s=this.creep[o]),r+=this.vel[a]*this.vel[a]+this.vel[a+1]*this.vel[a+1]+this.vel[a+2]*this.vel[a+2]}return{maxDisplacementMm:t*1e3,maxCompressionMm:e*1e3,maxBulgeMm:n*1e3,maxCreepMm:s*1e3,rmsVelocity:Math.sqrt(r/Math.max(1,this.activeVerts.length))}}beginStep(){}endStep(){}query(t,e,n,s,r,o){xp.set(t,e,n);const a=this.bvh.closestPointToPoint(xp,x1,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.data.indices[l],h=this.data.indices[l+1],u=this.data.indices[l+2],d=c*3,f=h*3,p=u*3;ul.set(this.pos[d],this.pos[d+1],this.pos[d+2]),dl.set(this.pos[f],this.pos[f+1],this.pos[f+2]),fl.set(this.pos[p],this.pos[p+1],this.pos[p+2]),Ge.getBarycoord(a.point,ul,dl,fl,On);const x=On.x,g=On.y,m=On.z;pl.set(this.norm[d],this.norm[d+1],this.norm[d+2]),ml.set(this.norm[f],this.norm[f+1],this.norm[f+2]),gl.set(this.norm[p],this.norm[p+1],this.norm[p+2]);let y=pl.x*x+ml.x*g+gl.x*m,S=pl.y*x+ml.y*g+gl.y*m,M=pl.z*x+ml.z*g+gl.z*m;const v=Math.hypot(y,S,M)||1;y/=v,S/=v,M/=v;const w=t-a.point.x,_=e-a.point.y,b=n-a.point.z,E=w*y+_*S+b*M-s;if(E>=r)return!1;o.distance=E,o.nx=y,o.ny=S,o.nz=M;const T=this.prevStepPos[d]*x+this.prevStepPos[f]*g+this.prevStepPos[p]*m,A=this.prevStepPos[d+1]*x+this.prevStepPos[f+1]*g+this.prevStepPos[p+1]*m,R=this.prevStepPos[d+2]*x+this.prevStepPos[f+2]*g+this.prevStepPos[p+2]*m;o.vx=a.point.x-T,o.vy=a.point.y-A,o.vz=a.point.z-R;const I=this.data.softness,C=this.data.thickness;return o.softness=.25+1.55*(I[c]*x+I[h]*g+I[u]*m),o.maxIndent=(C[c]*x+C[h]*g+C[u]*m)*.5,!0}recomputeNormals(){const t=this.pos,e=this.norm,n=this.data.indices;e.fill(0);for(let s=0;s<n.length;s+=3){const r=n[s]*3,o=n[s+1]*3,a=n[s+2]*3,l=t[o]-t[r],c=t[o+1]-t[r+1],h=t[o+2]-t[r+2],u=t[a]-t[r],d=t[a+1]-t[r+1],f=t[a+2]-t[r+2],p=c*f-h*d,x=h*u-l*f,g=l*d-c*u;e[r]+=p,e[r+1]+=x,e[r+2]+=g,e[o]+=p,e[o+1]+=x,e[o+2]+=g,e[a]+=p,e[a+1]+=x,e[a+2]+=g}for(let s=0;s<e.length;s+=3){const r=Math.hypot(e[s],e[s+1],e[s+2]);r>1e-8&&(e[s]/=r,e[s+1]/=r,e[s+2]/=r)}}}const yp=1,vp=4,Ci=8,y1=64,Ys=128,Mp=1,rh=1024,v1=`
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
`;class rc{vertCount;adapterName;device;integratePipeline;couplePipeline;bindGroup;uniformBuf;restDataBuf;posBuf;velBuf;posScratchBuf;metricsBuf;ropeContactBuf;nbrDataBuf;readPosBuf;readMetricsBuf;uniformData=new ArrayBuffer(144);uniformU32=new Uint32Array(this.uniformData);uniformF32=new Float32Array(this.uniformData);restDataPacked;posInitPacked;ropePacked=new Float32Array(rh*4);readbackPending=!1;destroyed=!1;failed=!1;failReason="";pendingImpulse=null;latestPosVec4=null;latestMetricsVec4=null;hasFreshData=!1;get isHealthy(){return!this.destroyed&&!this.failed}get errorReason(){return this.failReason}constructor(t,e,n,s,r){this.device=t,this.adapterName=e,this.vertCount=n.restPositions.length/3;const o=this.vertCount*4*4;this.restDataPacked=new Float32Array(this.vertCount*8),this.posInitPacked=new Float32Array(this.vertCount*4),this.packRest(n,s,r);for(let f=0;f<this.vertCount;f++)this.posInitPacked[f*4]=s[f*3],this.posInitPacked[f*4+1]=s[f*3+1],this.posInitPacked[f*4+2]=s[f*3+2],this.posInitPacked[f*4+3]=0;const a=new Uint32Array(n.neighborOffsets.length+n.neighbors.length);a.set(n.neighborOffsets,0),a.set(n.neighbors,n.neighborOffsets.length),this.uniformBuf=t.createBuffer({size:144,usage:y1|Ci}),this.restDataBuf=t.createBuffer({size:o*2,usage:Ys|Ci}),this.posBuf=t.createBuffer({size:o,usage:Ys|vp|Ci}),this.velBuf=t.createBuffer({size:o,usage:Ys|Ci}),this.posScratchBuf=t.createBuffer({size:o,usage:Ys|Ci}),this.metricsBuf=t.createBuffer({size:o,usage:Ys|vp|Ci}),this.ropeContactBuf=t.createBuffer({size:rh*4*4,usage:Ys|Ci}),this.nbrDataBuf=t.createBuffer({size:Math.max(4,a.byteLength),usage:Ys|Ci}),this.readPosBuf=t.createBuffer({size:o,usage:yp|Ci}),this.readMetricsBuf=t.createBuffer({size:o,usage:yp|Ci}),t.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked),t.queue.writeBuffer(this.posBuf,0,this.posInitPacked),t.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),t.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),t.queue.writeBuffer(this.nbrDataBuf,0,a);const l=t.createShaderModule({code:v1});l.getCompilationInfo?.().then(f=>{const p=f.messages.filter(x=>x.type==="error");p.length>0&&(this.failed=!0,this.failReason=`WGSL compile error L${p[0].lineNum}: ${p[0].message}`,console.error(`[SoftTissueGpuAccelerator] WGSL compilation failed on ${e}:`,f.messages.map(x=>`${x.type} L${x.lineNum}:${x.linePos} ${x.message}`).join(`
`)))}).catch(()=>{}),t.pushErrorScope?.("validation");const c=t,h=c.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:"uniform"}},{binding:1,visibility:4,buffer:{type:"read-only-storage"}},{binding:2,visibility:4,buffer:{type:"storage"}},{binding:3,visibility:4,buffer:{type:"storage"}},{binding:4,visibility:4,buffer:{type:"storage"}},{binding:5,visibility:4,buffer:{type:"storage"}},{binding:6,visibility:4,buffer:{type:"read-only-storage"}},{binding:7,visibility:4,buffer:{type:"read-only-storage"}}]}),u=c.createPipelineLayout({bindGroupLayouts:[h]});this.integratePipeline=t.createComputePipeline({layout:u,compute:{module:l,entryPoint:"pass_integrate"}}),this.couplePipeline=t.createComputePipeline({layout:u,compute:{module:l,entryPoint:"pass_couple"}}),t.popErrorScope?.().then(f=>{f&&!this.failReason.startsWith("WGSL compile")&&(this.failed=!0,this.failReason=f.message,console.error("[SoftTissueGpuAccelerator] pipeline validation error:",f.message))}).catch(()=>{}),this.bindGroup=t.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuf}},{binding:1,resource:{buffer:this.restDataBuf}},{binding:2,resource:{buffer:this.posBuf}},{binding:3,resource:{buffer:this.velBuf}},{binding:4,resource:{buffer:this.posScratchBuf}},{binding:5,resource:{buffer:this.metricsBuf}},{binding:6,resource:{buffer:this.ropeContactBuf}},{binding:7,resource:{buffer:this.nbrDataBuf}}]}),t.addEventListener?.("uncapturederror",f=>{this.failed=!0,this.failReason.startsWith("WGSL compile")||(this.failReason=f?.error?.message??"WebGPU uncapturederror"),console.error("[SoftTissueGpuAccelerator] WebGPU error, falling back to CPU:",this.failReason)})}static async create(t,e,n){const s=typeof navigator<"u"?navigator:null;if(!s?.gpu)return null;try{let r=null;for(const c of[{powerPreference:"high-performance"},void 0,{powerPreference:"low-power"}])if(r=await s.gpu.requestAdapter(c),r)break;if(!r)return null;const o=await r.requestDevice(),a=r.info,l=a?.description||a?.device||a?.vendor||"WebGPU GPU";return new rc(o,l,t,e,n)}catch{return null}}packRest(t,e,n){const s=this.vertCount;for(let r=0;r<s;r++){const o=r*3,a=r*8;this.restDataPacked[a]=e[o],this.restDataPacked[a+1]=e[o+1],this.restDataPacked[a+2]=e[o+2],this.restDataPacked[a+3]=t.thickness[r],this.restDataPacked[a+4]=n[o],this.restDataPacked[a+5]=n[o+1],this.restDataPacked[a+6]=n[o+2],this.restDataPacked[a+7]=t.softness[r]}}syncRestSurface(t,e,n){this.destroyed||(this.packRest(t,e,n),this.device.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked))}reset(t){if(!this.destroyed){for(let e=0;e<this.vertCount;e++){const n=e*3,s=e*4;this.posInitPacked[s]=t[n],this.posInitPacked[s+1]=t[n+1],this.posInitPacked[s+2]=t[n+2],this.posInitPacked[s+3]=0}this.device.queue.writeBuffer(this.posBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),this.pendingImpulse=null}}queueImpulse(t,e,n){this.pendingImpulse=[t,e,n]}dispatchStep(t,e,n,s=[]){if(this.destroyed)return;let r=0,o=1/0,a=1/0,l=1/0,c=-1/0,h=-1/0,u=-1/0,d=.012;for(const S of s){const M=S.contactDepths(),v=S.positions(),w=S.radius*2.2;w>d&&(d=w);for(let _=0;_<M.length&&r<rh;_++){const b=M[_];if(b<=1e-5)continue;const E=v[_*3],T=v[_*3+1],A=v[_*3+2],R=r*4;this.ropePacked[R]=E,this.ropePacked[R+1]=T,this.ropePacked[R+2]=A,this.ropePacked[R+3]=b,E<o&&(o=E),T<a&&(a=T),A<l&&(l=A),E>c&&(c=E),T>h&&(h=T),A>u&&(u=A),r++}}r>0&&(o-=d,a-=d,l-=d,c+=d,h+=d,u+=d,this.device.queue.writeBuffer(this.ropeContactBuf,0,this.ropePacked.subarray(0,r*4))),this.uniformU32[0]=this.vertCount,this.uniformU32[1]=Math.max(1,e.substeps),this.uniformU32[2]=n.mode,this.uniformU32[3]=this.pendingImpulse?1:0,this.uniformU32[4]=r,this.uniformU32[5]=this.vertCount+1,this.uniformU32[6]=0,this.uniformU32[7]=0,this.uniformF32[8]=t,this.uniformF32[9]=e.stiffness,this.uniformF32[10]=e.damping,this.uniformF32[11]=e.gravityScale,this.uniformF32[12]=e.bulgeStrength,this.uniformF32[13]=e.creepRate,this.uniformF32[14]=e.creepRecoverySec,this.uniformF32[15]=n.radius,this.uniformF32[16]=n.anchorX,this.uniformF32[17]=n.anchorY,this.uniformF32[18]=n.anchorZ,this.uniformF32[19]=n.strength,this.uniformF32[20]=n.targetX,this.uniformF32[21]=n.targetY,this.uniformF32[22]=n.targetZ,this.uniformF32[23]=d,this.pendingImpulse?(this.uniformF32[24]=this.pendingImpulse[0],this.uniformF32[25]=this.pendingImpulse[1],this.uniformF32[26]=this.pendingImpulse[2],this.uniformF32[27]=0,this.pendingImpulse=null):(this.uniformF32[24]=0,this.uniformF32[25]=0,this.uniformF32[26]=0,this.uniformF32[27]=0),this.uniformF32[28]=r>0?o:0,this.uniformF32[29]=r>0?a:0,this.uniformF32[30]=r>0?l:0,this.uniformF32[31]=0,this.uniformF32[32]=r>0?c:0,this.uniformF32[33]=r>0?h:0,this.uniformF32[34]=r>0?u:0,this.uniformF32[35]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformData);const f=Math.ceil(this.vertCount/64),p=this.device.createCommandEncoder(),x=p.beginComputePass();x.setPipeline(this.integratePipeline),x.setBindGroup(0,this.bindGroup),x.dispatchWorkgroups(f),x.end();const g=p.beginComputePass();g.setPipeline(this.couplePipeline),g.setBindGroup(0,this.bindGroup),g.dispatchWorkgroups(f),g.end();const m=!this.readbackPending,y=this.vertCount*4*4;m&&(p.copyBufferToBuffer(this.posBuf,0,this.readPosBuf,0,y),p.copyBufferToBuffer(this.metricsBuf,0,this.readMetricsBuf,0,y)),this.device.queue.submit([p.finish()]),m&&(this.readbackPending=!0,Promise.all([this.readPosBuf.mapAsync(Mp),this.readMetricsBuf.mapAsync(Mp)]).then(()=>{if(this.destroyed)return;const S=new Float32Array(this.readPosBuf.getMappedRange()),M=new Float32Array(this.readMetricsBuf.getMappedRange());this.latestPosVec4||(this.latestPosVec4=new Float32Array(S.length)),this.latestMetricsVec4||(this.latestMetricsVec4=new Float32Array(M.length)),this.latestPosVec4.set(S),this.latestMetricsVec4.set(M),this.readPosBuf.unmap(),this.readMetricsBuf.unmap(),this.hasFreshData=!0,this.readbackPending=!1}).catch(S=>{this.failed=!0,this.failReason=S instanceof Error?S.message:String(S),console.error("[SoftTissueGpuAccelerator] Readback failed, falling back to CPU:",this.failReason),this.readbackPending=!1}))}consumeLatest(t,e,n,s){if(!this.hasFreshData||!this.latestPosVec4||!this.latestMetricsVec4)return!1;this.hasFreshData=!1;const r=this.latestPosVec4,o=this.latestMetricsVec4,a=this.vertCount,l=r[1],c=r[Math.floor(a/2)*4+1];if(!Number.isFinite(l)||!Number.isFinite(c)||Math.abs(l)<1e-4&&Math.abs(c)<1e-4)return!1;for(let h=0;h<a;h++){const u=h*3,d=h*4;t[u]=r[d],t[u+1]=r[d+1],t[u+2]=r[d+2],e[h]=o[d],n[h]=o[d+1],s[h]=o[d+2]}return!0}dispose(){this.destroyed=!0,this.uniformBuf.destroy(),this.restDataBuf.destroy(),this.posBuf.destroy(),this.velBuf.destroy(),this.posScratchBuf.destroy(),this.metricsBuf.destroy(),this.ropeContactBuf.destroy(),this.nbrDataBuf.destroy(),this.readPosBuf.destroy(),this.readMetricsBuf.destroy(),this.device.destroy()}}function M1(i,t,e,n){for(const s of Object.keys(t)){const r=i[s]??0,o=t[s]-r,a=e*(n?.[s]??1);i[s]=Math.abs(o)<=a?t[s]:r+Math.sign(o)*a}}function S1(){const i=new Set,t=new Map,e=new Map,n=.0015,s=.05;return{scales(r){const o={};for(const a of Object.keys(r))o[a]=i.has(a)?s:1;return o},observe(r,o,a){for(const l of Object.keys(a)){const c=a[l],h=t.get(l);(h===void 0||Math.abs(c-h)>1e-4)&&(i.delete(l),e.set(l,0),t.set(l,c));const u=(o[l]??0)-(r[l]??0),d=c-(r[l]??0);if(Math.abs(u)>n&&(Math.abs(d)<1e-9||Math.sign(u)===-Math.sign(d)))i.add(l),e.set(l,0);else if(i.has(l))if(Math.abs(u)<=n){const p=(e.get(l)??0)+1;e.set(l,p),p>=3&&i.delete(l)}else e.set(l,0)}}}}const Sp=new D,bp=new D,b1=new D;function Xl(i,t,e){return na(i,Sp,bp),e.copy(Sp).lerp(bp,t)}function ql(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function mg(i,t){const e=Xl(ql(i,t.partA),t.atA,b1),n=Xl(ql(i,t.partB),t.atB,new D);return e.distanceTo(n)}function w1(i,t){return mg(i,t)-t.maxDistance}function js(i,t,e,n,s,r,o=1){const a={id:t,partA:e,atA:n,partB:s,atB:r,maxDistance:0};return a.maxDistance=mg(i,a)*o,a}const is={id:"double-column-wrists",partA:"forearmL",atA:.85,partB:"forearmR",atB:.85},ss={id:"double-column-ankles",partA:"shinL",atA:.85,partB:"shinR",atB:.85};function T1(i,t=1){return[is,ss,{id:"hogtie-connector-l",partA:"forearmL",atA:.85,partB:"shinL",atB:.9},{id:"hogtie-connector-r",partA:"forearmR",atA:.85,partB:"shinR",atB:.9}].map(n=>js(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function E1(i,t=1){return[is,{id:"tk-chest-l",partA:"forearmL",atA:.5,partB:"torso",atB:.8},{id:"tk-chest-r",partA:"forearmR",atA:.5,partB:"torso",atB:.8}].map(n=>js(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function A1(i,t=1){return[ss,{id:"ebi-connector-l",partA:"shinL",atA:.9,partB:"torso",atB:.75},{id:"ebi-connector-r",partA:"shinR",atA:.9,partB:"torso",atB:.75}].map(n=>js(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function R1(i){return{id:`futomomo-${i}`,partA:`shin${i}`,atA:.9,partB:`thigh${i}`,atB:.1}}const wp=new D,Tp=new D,Ep=new D,Ap=new D,P1=new D,C1=new D,Rp=new D,Pp=new D,oh=[0,0];function Cl(i,t){const e=[],n=i.parts;if(t.ties)for(const s of t.ties)Xl(ql(n,s.partA),s.atA,Rp),Xl(ql(n,s.partB),s.atB,Pp),e.push({key:`tie:${s.id}`,value:Rp.distanceTo(Pp)-s.maxDistance});if(t.selfCollision!==!1){const s=t.selfCollision??{},r=s.radiusScale??.92,o=s.touchAllowance??.02,a=s.collideAllowance??.006;for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++){const h=n[l],u=n[c],d=cg(h.name,u.name);if(d==="ignore")continue;na(h,wp,Tp),na(u,Ep,Ap);const f=Math.sqrt(hg(wp,Tp,Ep,Ap,P1,C1,oh)),p=De(h,oh[0])*r,x=De(u,oh[1])*r,g=d==="touch"?o:a;e.push({key:`sc:${h.name}|${u.name}`,value:p+x-f-g})}}return e}function L1(i,t={}){let e={value:0,key:null};for(const n of Cl(i,t))n.value>e.value&&(e={value:n.value,key:n.key});return e}function Cp(i,t,e={}){const n=e.iterations??10,s=e.gain??.8,r=e.tolerance??.0015,o=e.fdStep??.01,a=e.maxStepPerKey??.1,l=Object.keys(t),c=()=>{i.setPose(t),i.updatePartsOnly()};c();let h=Cl(i,e),u=Math.max(0,...h.map(x=>x.value)),d=null,f=Number.POSITIVE_INFINITY,p=0;for(;u>r&&p<n;){p++;const x=h.filter(m=>m.value>r);if(x.length===0)break;if(!d||u>.7*f){d=new Map;for(const m of l){const y=t[m];t[m]=y+o,c();const S=Cl(i,e);t[m]=y;for(const M of x){const v=S.find(_=>_.key===M.key);if(!v)continue;let w=d.get(M.key);w||(w=new Float64Array(l.length),d.set(M.key,w)),w[l.indexOf(m)]=(v.value-M.value)/o}}c()}f=u;const g=new Float64Array(l.length);for(const m of x){const y=d.get(m.key);if(!y)continue;let S=0;for(let v=0;v<l.length;v++)S+=y[v]*y[v];if(S<1e-9)continue;const M=-s*m.value/(S+1e-6);for(let v=0;v<l.length;v++)g[v]+=y[v]*M}for(let m=0;m<l.length;m++){const y=Fe.clamp(g[m],-a,a);t[l[m]]+=y;const S=e.limits?.[l[m]];S&&(t[l[m]]=Fe.clamp(t[l[m]],S.min,S.max))}c(),h=Cl(i,e),u=Math.max(0,...h.map(m=>m.value))}return{maxViolation:u,iterationsUsed:p,converged:u<=r}}const I1=[{id:"light",maxPa:1960},{id:"comfort",maxPa:3920},{id:"above-comfort",maxPa:5880},{id:"discomfort",maxPa:9800},{id:"high",maxPa:Number.POSITIVE_INFINITY}];function Lp(i){for(const t of I1)if(i<=t.maxPa)return t.id;return"high"}const Ip={ok:0,note:1,warn:2};function D1(i){const t=[],e=(s,r,o={})=>t.push({code:s,severity:r,values:o});if(i.ropes.length===0)return e("no-ropes","note"),{findings:t,overall:"note"};for(const s of i.ropes){const r=Lp(s.peakPressurePa);e("pressure",r==="light"||r==="comfort"?"ok":r==="above-comfort"?"note":"warn",{peakKpa:Math.round(s.peakPressurePa/100)/10,band:r}),s.knot?s.knot.state==="locked"?e("knot-locked","ok",{kind:s.knot.kind,latched:s.knot.latchedLocking,locking:s.knot.lockingPairs}):s.knot.state==="friction-held"?e("knot-friction","note",{kind:s.knot.kind,maxSlipMm:s.knot.maxSlipMm}):e("knot-slipping","warn",{kind:s.knot.kind,maxSlipMm:s.knot.maxSlipMm}):e("knot-none","note");const a=s.maxDepthMm<=4.5?"ok":s.maxDepthMm<=8?"note":"warn";e("penetration",a,{maxMm:Math.round(s.maxDepthMm*10)/10})}if(i.pressureZone&&i.pressureZone.peakPa>0){const s=Lp(i.pressureZone.peakPa);e("pressure-zone",s==="light"||s==="comfort"?"ok":s==="above-comfort"?"note":"warn",{part:i.pressureZone.part,peakKpa:Math.round(i.pressureZone.peakPa/100)/10,doseKpaS:Math.round(i.pressureZone.dosePaS/100)/10})}if(i.ties.length>0){const s=i.ties.reduce((o,a)=>a.violationMm>o.violationMm?a:o),r=s.violationMm<=2?"ok":s.violationMm<=10?"note":"warn";e("tie",r,{id:s.id,worstMm:Math.round(s.violationMm*10)/10,count:i.ties.length})}if(i.selfCollision){const s=i.selfCollision.depthMm<=4?"ok":"warn";e("self-collision",s,{a:i.selfCollision.a,b:i.selfCollision.b,depthMm:Math.round(i.selfCollision.depthMm*10)/10})}const n=t.reduce((s,r)=>Ip[r.severity]>Ip[s]?r.severity:s,"ok");return{findings:t,overall:n}}const Ho=16,Rs=24,Dr=Ho*Rs,N1=Ho,F1=Rs;class U1{grids=new Map;record(t,e,n,s,r){if(!(s>0)||!(r>0))return;let o=this.grids.get(t);o||(o={peak:new Float32Array(Dr),dose:new Float32Array(Dr)},this.grids.set(t,o));const a=Math.min(Ho-1,Math.max(0,Math.floor(e*Ho))),l=(n/(Math.PI*2)%1+1)%1,c=Math.floor(l*Rs)%Rs,h=a*Rs+c;s>o.peak[h]&&(o.peak[h]=s),o.dose[h]+=s*r}zoneAt(t,e,n){const s=Math.floor(e/Rs),r=e%Rs;return{part:t,t:(s+.5)/Ho,thetaDeg:(r+.5)/Rs*360,peakPa:n.peak[e],dosePaS:n.dose[e]}}worst(){let t=null;for(const[e,n]of this.grids)for(let s=0;s<Dr;s++)n.peak[s]>0&&(t===null||n.peak[s]>t.peakPa)&&(t=this.zoneAt(e,s,n));return t}topZones(t=5){const e=[];for(const[n,s]of this.grids)for(let r=0;r<Dr;r++)s.peak[r]>0&&e.push(this.zoneAt(n,r,s));return e.sort((n,s)=>s.peakPa-n.peakPa||s.dosePaS-n.dosePaS),e.slice(0,t)}partPeak(t){const e=this.grids.get(t);if(!e)return 0;let n=0;for(let s=0;s<Dr;s++)e.peak[s]>n&&(n=e.peak[s]);return n}reset(){this.grids.clear()}gridFor(t){return this.grids.get(t)??null}maxDose(){let t=0;for(const e of this.grids.values())for(let n=0;n<Dr;n++)e.dose[n]>t&&(t=e.dose[n]);return t}}const B1=9800,O1=.0045,Uo=N1,gi=F1;function k1(i){const t=Math.min(1,Math.max(0,i));if(t<.5){const n=t*2;return[.2*(1-n)+.3*n,.5*(1-n)+.95*n,1*(1-n)+.25*n]}const e=(t-.5)*2;return[.3*(1-e)+1*e,.95*(1-e)+.2*e,.25*(1-e)+.1*e]}function z1(i,t,e,n){const s=t==="peak"?B1:Math.max(1,e);for(let r=0;r<Uo*gi;r++){const o=i?t==="peak"?i.peak[r]:i.dose[r]:0,a=r*4;if(!(o>0)){n[a]=0,n[a+1]=0,n[a+2]=0,n[a+3]=0;continue}const l=Math.min(1,o/s),[c,h,u]=k1(l);n[a]=c,n[a+1]=h,n[a+2]=u,n[a+3]=.25+.65*l}}class V1{object=new oi;material=new Yn({vertexColors:!0,transparent:!0,depthWrite:!1});overlays=new Map;constructor(){this.object.frustumCulled=!1,this.object.visible=!1}syncParts(t){const e=new Set(t.map(n=>n.name));for(const[n,s]of this.overlays)e.has(n)||(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n));for(const n of t){const s=this.overlays.get(n.name);if(s&&s.part===n)continue;s&&(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n.name));const r=Uo*gi,o=new Float32Array(r*3),a=new Float32Array(r*4);for(let u=0;u<Uo;u++){const d=(u+.5)/Uo,f=De(n,d)+O1;for(let p=0;p<gi;p++){const x=(p+.5)/gi*Math.PI*2,g=(u*gi+p)*3;o[g]=f*Math.cos(x),o[g+1]=d*n.length,o[g+2]=f*Math.sin(x)}}const l=[];for(let u=0;u<Uo-1;u++)for(let d=0;d<gi;d++){const f=(d+1)%gi,p=u*gi+d,x=u*gi+f,g=(u+1)*gi+d,m=(u+1)*gi+f;l.push(p,g,m,p,m,x)}const c=new ze;c.setAttribute("position",new he(o,3)),c.setAttribute("color",new he(a,4).setUsage(li)),c.setIndex(l);const h=new Ue(c,this.material);h.matrixAutoUpdate=!1,h.frustumCulled=!1,h.renderOrder=5,this.object.add(h),this.overlays.set(n.name,{part:n,mesh:h,colors:a})}}update(t,e){const n=t.maxDose();for(const s of this.overlays.values()){z1(t.gridFor(s.part.name),e,n,s.colors);const r=s.mesh.geometry.getAttribute("color");r.needsUpdate=!0}}updateMatrices(){for(const t of this.overlays.values())t.mesh.matrix.copy(t.part.matrix),t.mesh.matrixWorldNeedsUpdate=!0}setVisible(t){this.object.visible=t}dispose(){for(const t of this.overlays.values())t.mesh.geometry.dispose();this.overlays.clear(),this.material.dispose()}}function H1(i,t,e={}){const n=e.stepDeg??2,s=e.maxDeg??90,r=e.tolerance??.002,o=n*Math.PI/180,a=Math.max(1,Math.round(s/n)),l={...t},c={},h=(u,d)=>{for(let f=1;f<=a;f++){const p={...l,[u]:l[u]+d*o*f};i.setPose(p),i.updatePartsOnly();const x=L1(i,e);if(x.value>r)return{degrees:(f-1)*n,blocker:x.key,capped:!1}}return{degrees:a*n,blocker:null,capped:!0}};for(const u of Object.keys(l))c[u]={plus:h(u,1),minus:h(u,-1)};return i.setPose(l),i.updatePartsOnly(),c}const Nr={shoulderL:-.05,shoulderR:-.05},G1={shoulderL:0,shoulderR:0,shoulderL_fwd:-.65,shoulderR_fwd:-.65,shoulderL_rot:.3,shoulderR_rot:.3,elbowL:2.4,elbowR:2.4},gg={crisscross:{},helix:{},figure8_wrists:{fixedPart:"forearmL",pose:{shoulderL:-.2,shoulderR:-.2,shoulderL_fwd:.5,shoulderR_fwd:.5,shoulderL_rot:.5,shoulderR_rot:.5,elbowL:2,elbowR:2},turns:3,from:.65,to:.92},figure8_thighs:{fixedPart:"thighL",pose:{hipL:-.12,hipR:-.12},turns:3,from:.25,to:.75},figure8_shins:{fixedPart:"shinL",pose:{hipL:-.3,hipR:-.3,kneeL:2.2,kneeR:2.2},turns:3,from:.6,to:.92},torso_harness:{fixedPart:"torso",pose:{...Nr},turns:3,from:.15,to:.85},arms_torso:{fixedPart:"torso",pose:{...Nr},turns:3,from:.2,to:.8},futomomo:{allowedParts:["thighL","thighR"],poseFor:i=>{const t=i.endsWith("R")?"R":"L";return{[`hip${t}`]:-.15,[`knee${t}`]:2.6}},turns:3,from:.45,to:.75},shinju:{fixedPart:"torso",pose:{...Nr},turns:2,from:.15,to:.85},takatekote:{fixedPart:"torso",pose:{...G1},turns:2,from:.45,to:.95},hishi:{fixedPart:"torso",pose:{...Nr},turns:3,from:.1,to:.9},mermaid:{fixedPart:"thighL",pose:{...Nr},turns:4,from:.1,to:.9},ebi:{fixedPart:"torso",pose:{...Nr,hipL:-2.05,hipR:-2.05,kneeL:1.7,kneeR:1.7,spine:.8},turns:2,from:.15,to:.85}};function _g(i,t){return i.poseFor?i.poseFor(t):i.pose??{}}class W1{caches;constructor(t){this.caches=t.map(e=>{const n={part:e,invMatrix:new Ht,prevMatrix:new Ht().copy(e.matrix),m00:1,m01:0,m02:0,m10:0,m11:1,m12:0,m20:0,m21:0,m22:1,i00:1,i01:0,i02:0,i03:0,i10:0,i11:1,i12:0,i13:0,i20:0,i21:0,i22:1,i23:0,p00:1,p01:0,p02:0,p03:0,p10:0,p11:1,p12:0,p13:0,p20:0,p21:0,p22:1,p23:0};return this.syncCache(n,e.matrix),this.syncPrevCache(n,e.matrix),n})}beginStep(){for(const t of this.caches)this.syncCache(t,t.part.matrix)}endStep(){for(const t of this.caches)t.prevMatrix.copy(t.part.matrix),this.syncPrevCache(t,t.prevMatrix)}query(t,e,n,s,r,o){let a=r,l=null,c=0,h=0,u=0,d=0,f=0,p=0;for(let _=0;_<this.caches.length;_++){const b=this.caches[_],E=b.i00*t+b.i01*e+b.i02*n+b.i03,T=b.i10*t+b.i11*e+b.i12*n+b.i13,A=b.i20*t+b.i21*e+b.i22*n+b.i23,R=b.part.length,I=T<0?0:T>R?R:T,C=R>1e-6?I/R:0,P=De(b.part,C),N=E,U=T-I,O=A,k=Math.hypot(N,U,O),H=k-(P+s);if(H<a)if(a=H,l=b,c=E,h=T,u=A,k>1e-8){const V=1/k;d=N*V,f=U*V,p=O*V}else d=1,f=0,p=0}if(l===null)return!1;const x=l,g=x.m00*d+x.m01*f+x.m02*p,m=x.m10*d+x.m11*f+x.m12*p,y=x.m20*d+x.m21*f+x.m22*p,S=Math.hypot(g,m,y)||1;o.distance=a,o.nx=g/S,o.ny=m/S,o.nz=y/S;const M=x.p00*c+x.p01*h+x.p02*u+x.p03,v=x.p10*c+x.p11*h+x.p12*u+x.p13,w=x.p20*c+x.p21*h+x.p22*u+x.p23;return o.vx=t-M,o.vy=e-v,o.vz=n-w,!0}syncCache(t,e){const n=e.elements;t.m00=n[0],t.m01=n[4],t.m02=n[8],t.m10=n[1],t.m11=n[5],t.m12=n[9],t.m20=n[2],t.m21=n[6],t.m22=n[10],t.invMatrix.copy(e).invert();const s=t.invMatrix.elements;t.i00=s[0],t.i01=s[4],t.i02=s[8],t.i03=s[12],t.i10=s[1],t.i11=s[5],t.i12=s[9],t.i13=s[13],t.i20=s[2],t.i21=s[6],t.i22=s[10],t.i23=s[14]}syncPrevCache(t,e){const n=e.elements;t.p00=n[0],t.p01=n[4],t.p02=n[8],t.p03=n[12],t.p10=n[1],t.p11=n[5],t.p12=n[9],t.p13=n[13],t.p20=n[2],t.p21=n[6],t.p22=n[10],t.p23=n[14]}}const es=(i,t,e)=>new D(i*Math.cos(e),t,i*Math.sin(e));function xg(i,t,e,n,s,r,o){const a=n,l=r[r.length-1],c=Math.atan2(l.z,l.x),h=l.y,u=(t.to-t.from)*i.length/Math.max(1,t.turns),d=_=>De(i,Fe.clamp(_/i.length,0,1))+a,f=_=>d(_)-t.interference,p=[],x=[],g=_=>(p.push(_),p.length-1);if(e==="lark"){const _=p.length,b=s/Math.max(.01,d(h));let E=c,T=h;const A=Math.floor(Math.PI*2*.92/b);for(let O=0;O<=A;O++)E=c+O*b,T=h+u*.3*(O/A),g(es(f(T),T,E));const R=_+Math.floor(A/2);let I=-1;const C=6;for(let O=1;O<=C;O++){const k=O/C;E+=b*.8;const H=T-u*.22*k,V=f(H)+(d(H)+.2*a-f(H))*Math.sin(k*Math.PI/2),X=g(es(V,H,E));O===Math.floor(C/2)&&(I=X),T=H}const P=7;let N=-1;for(let O=1;O<=P;O++){const k=O/P;E+=b*.8;const H=T+u*.1*k,V=d(H)+.2*a+(f(H)+.3*a-d(H)-.2*a)*k,X=g(es(V,H,E));O===Math.floor(P/2)&&(N=X),T=H}const U=p[_+1].clone();x.push({coreLocal:I,otherPos:U,otherIsBase:!1,phi:Math.PI,locking:!0}),x.push({coreLocal:I+2,otherPos:l.clone(),otherIsBase:!0,phi:Math.PI/2,locking:!0}),x.push({coreLocal:N,otherPos:p[R].clone(),otherIsBase:!1,phi:Math.PI/2,locking:!1})}else{const _=e==="hitch2"?2:1;let b=c,E=h;for(let T=0;T<_;T++){const A=b+.18,R=h-u+(A-c)*(u/(Math.PI*2)),I=f(R),C=2*a*.92,P=3,N=T===0?l.clone():p[p.length-1].clone();for(let V=1;V<=P;V++){const X=V/P,st=b+(A-b)*X,W=Fe.lerp(Math.hypot(N.x,N.z),I,X),Z=Fe.lerp(N.y,R+C,X);g(es(W,Z,st))}const U=.55;let O=-1,k=-1;for(let V=U;V<Math.PI*2-1e-6;V+=U){const X=I+C*Math.sin(V),st=R+C*Math.cos(V),W=g(es(X,st,A));Math.abs(V-Math.PI*1.5)<U/2+.01&&(O=W),Math.abs(V-Math.PI)<U/2+.01&&(k=W)}g(es(I,R+C,A));const H=es(I,R,A);O>=0&&x.push({coreLocal:O,otherPos:H,otherIsBase:!0,phi:Math.PI,locking:!0}),k>=0&&x.push({coreLocal:k,otherPos:H,otherIsBase:!0,phi:Math.PI/2,locking:!0}),b=A+.37,E=R+C}for(let T=1;T<=4;T++)b+=.06,E+=s*.8,g(es(f(E)+.4*a,E,b))}const m=p.map(_=>{const b=Math.hypot(_.x,_.z),E=d(_.y),T=E+(b-E)*1.2+a*.3,A=Math.atan2(_.z,_.x);return es(T,h+(_.y-h)*1.06,A)}),y=r.length,S=[...r,...p],M=(_,b,E)=>{let T=-1,A=1/0;for(let R=b;R<=E;R++){const I=S[R].distanceToSquared(_);I<A&&(A=I,T=R)}return T},v=[];for(const _ of x){const b=y+_.coreLocal,E=_.otherIsBase?M(_.otherPos,Math.max(0,y-90),y-1):M(_.otherPos,y,y+p.length-1);E>=0&&E!==b&&v.push({a:b,b:E,phi:_.phi,locking:_.locking})}const w=v.filter(_=>_.locking).reduce((_,b)=>_+b.phi,0);return{tight:S,rest:[...o,...m],meta:{kind:e,pairs:v,coreStart:y,coreEnd:y+p.length-1,lockingPhi:w}}}function Dp(i,t,e){if(e<=i[0])return t[0];for(let n=1;n<i.length;n++)if(e<=i[n]){const s=i[n]-i[n-1],r=s>1e-9?(e-i[n-1])/s:0;return t[n-1]+(t[n]-t[n-1])*r}return t[t.length-1]}function Np(i,t,e,n,s=-t.interference){const r=t.turns*Math.PI*2,o=[],a=Math.round(t.turns),l=x=>x!==void 0&&Math.abs(t.turns-a)<1e-6&&a>=1&&x.length===a,c=l(t.turnPos),h=s<0&&l(t.turnTight),u=[0];for(let x=0;x<a;x++)u.push(x+.5);u.push(t.turns);const d=c?[t.from,...t.turnPos,t.to]:null,f=h?[t.turnTight[0],...t.turnTight,t.turnTight[a-1]]:null;let p=0;for(;p<=r;){const x=p/(Math.PI*2),g=d?Dp(u,d,x):t.from+(t.to-t.from)*(p/r),m=De(i,g)+e,y=f?s*Fe.clamp(Dp(u,f,x),0,3):s,S=m+y;o.push(S*Math.cos(p),g*i.length,S*Math.sin(p)),p+=n/Math.max(.005,m-t.interference)}return new Float32Array(o)}function _l(i,t){const e=new Float32Array(t.length),n=new D;for(let s=0;s<t.length;s+=3)n.set(t[s],t[s+1],t[s+2]).applyMatrix4(i.matrix),e[s]=n.x,e[s+1]=n.y,e[s+2]=n.z;return e}function jn(i,t,e){if(i.length<2)return new Float32Array(0);const n=new Float64Array(i.length);for(let c=1;c<i.length;c++)n[c]=n[c-1]+i[c].distanceTo(i[c-1]);const s=n[i.length-1],r=e??Math.max(2,Math.round(s/t)),o=new Float32Array((r+1)*3);let a=0;const l=new D;for(let c=0;c<=r;c++){const h=c/r*s;for(;a+1<i.length-1&&n[a+1]<h;)a++;const u=n[a+1]-n[a],d=u>1e-9?(h-n[a])/u:0;l.lerpVectors(i[a],i[a+1],d),o[c*3]=l.x,o[c*3+1]=l.y,o[c*3+2]=l.z}return o}function X1(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,h=(f,p)=>{const x=Math.max(24,Math.round(r*.28/n));for(let g=0;g<=x;g++){if(!f&&g===0)continue;const m=g/x,y=f?t.from+(t.to-t.from)*m:t.to+(t.from-t.to)*m,S=c*(f?m*o:o*(1+m)),M=De(i,y)+e+p,v=M+s,w=Math.max(.005,M-t.interference),_=y*i.length,b=Math.cos(S),E=Math.sin(S);a.push(new D(v*b,_,v*E).applyMatrix4(i.matrix)),l.push(new D(w*b,_,w*E).applyMatrix4(i.matrix))}};h(!0,0),h(!1,e*.4);const u=jn(a,n),d=u.length/3-1;return{restingWorld:u,tightWorld:jn(l,n,d),startPart:i,endPart:i,parts:[i]}}function ah(i,t,e,n,s,r){const o=Math.max(1,e.turns),a=e.from,l=e.to;new D(0,a*i.length,0).applyMatrix4(i.matrix),new D(0,a*t.length,0).applyMatrix4(t.matrix);const c=new D().setFromMatrixColumn(i.matrix,1).normalize(),h=new D().setFromMatrixColumn(t.matrix,1).normalize(),u=c.clone().add(h).normalize();u.lengthSq()<1e-6&&u.copy(c);const d=[],f=[],x=o*48;for(let y=0;y<=x;y++){const S=y/x,M=S*o%1,v=a+(l-a)*S,w=new D(0,v*i.length,0).applyMatrix4(i.matrix),_=new D(0,v*t.length,0).applyMatrix4(t.matrix),b=_.clone().sub(w),E=b.length();E>1e-6?b.divideScalar(E):b.set(1,0,0);const T=new D().crossVectors(b,u).normalize(),A=De(i,v)+n,R=De(t,v)+n,I=Math.max(.005,A-e.interference),C=Math.max(.005,R-e.interference),P=new D,N=new D;if(M<.35){const U=Math.PI*.5+M/.35*Math.PI,O=Math.cos(U),k=Math.sin(U);P.copy(w).addScaledVector(b,(A+r)*O).addScaledVector(T,(A+r)*k),N.copy(w).addScaledVector(b,I*O).addScaledVector(T,I*k)}else if(M<.5){const U=(M-.35)/.15,O=w.clone().addScaledVector(T,-(A+r)),k=_.clone().addScaledVector(T,R+r);P.lerpVectors(O,k,U);const H=w.clone().addScaledVector(T,-I),V=_.clone().addScaledVector(T,C);N.lerpVectors(H,V,U)}else if(M<.85){const U=Math.PI*.5-(M-.5)/.35*Math.PI,O=Math.cos(U),k=Math.sin(U);P.copy(_).addScaledVector(b,(R+r)*O).addScaledVector(T,(R+r)*k),N.copy(_).addScaledVector(b,C*O).addScaledVector(T,C*k)}else{const U=(M-.85)/.15,O=_.clone().addScaledVector(T,-(R+r)),k=w.clone().addScaledVector(T,A+r);P.lerpVectors(O,k,U);const H=_.clone().addScaledVector(T,-C),V=w.clone().addScaledVector(T,I);N.lerpVectors(H,V,U)}d.push(P),f.push(N)}const g=jn(d,s),m=g.length/3-1;return{restingWorld:g,tightWorld:jn(f,s,m),startPart:i,endPart:t,parts:[i,t]}}function q1(i,t,e,n,s){const r=Math.max(2,t.turns),o=[],a=[],l=(u,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let p=0;p<=f;p++){if(!u&&p===0)continue;const x=p/f,g=u?t.from+(t.to-t.from)*x:t.to+(t.from-t.to)*x,m=(u?x:1+x)*r*Math.PI*2,y=De(i,g)+e+d,S=y*1.32,M=y*.92,v=g*i.length,w=Math.cos(m),_=Math.sin(m);o.push(new D((S+s)*w,v,(M+s)*_).applyMatrix4(i.matrix)),a.push(new D(Math.max(.01,S-t.interference)*w,v,Math.max(.01,M-t.interference)*_).applyMatrix4(i.matrix))}};l(!0,0),l(!1,e*.4);const c=jn(o,n),h=c.length/3-1;return{restingWorld:c,tightWorld:jn(a,n,h),startPart:i,endPart:i,parts:[i]}}function $1(i,t,e,n,s,r,o){const a=Math.max(2,n.turns),l=[],c=[],h=i.matrix.clone().invert(),u=new D(0,t.length*.5,0).applyMatrix4(t.matrix).applyMatrix4(h),d=new D(0,e.length*.5,0).applyMatrix4(e.matrix).applyMatrix4(h),f=Math.max(.16,.5*Math.abs(u.x-d.x)+t.radiusA+s),p=.5*(u.z+d.z)*.4,x=(y,S)=>{const M=Math.max(64,Math.round(a*.95/r));for(let v=0;v<=M;v++){if(!y&&v===0)continue;const w=v/M,_=y?n.from+(n.to-n.from)*w:n.to+(n.from-n.to)*w,b=(y?w:1+w)*a*Math.PI*2,E=f+S,T=De(i,_)*.95+s+S,A=_*i.length,R=Math.cos(b),I=Math.sin(b);l.push(new D((E+o)*R,A,p+(T+o)*I).applyMatrix4(i.matrix)),c.push(new D(Math.max(.02,E-n.interference)*R,A,p+Math.max(.02,T-n.interference)*I).applyMatrix4(i.matrix))}};x(!0,0),x(!1,s*.4);const g=jn(l,r),m=g.length/3-1;return{restingWorld:g,tightWorld:jn(c,r,m),startPart:i,endPart:i,parts:[i,t,e]}}function uu(i,t,e,n,s,r,o,a,l,c){const h=i.matrix.clone().invert(),u=new D(0,0,0).applyMatrix4(t.matrix).applyMatrix4(h),d=new D(0,t.length,0).applyMatrix4(t.matrix).applyMatrix4(h),f=Math.max(.25,s)*Math.PI*2,p=[],x=[],g=Math.max(32,Math.round(Math.max(.25,s)*.5/o));for(let m=0;m<=g;m++){const y=m/g,S=e+(n-e)*y,M=y*f,v=S*i.length,w=Fe.clamp((v-u.y)/(d.y-u.y||1e-6),0,1),_=u.x+(d.x-u.x)*w,b=u.z+(d.z-u.z)*w,E=Math.hypot(_,b),T=E>1e-6?_/E:1,A=E>1e-6?b/E:0,R=_/2,I=b/2,C=Math.max(De(i,S),De(t,w)),P=M/(Math.PI*2)%1,N=O=>{const k=Math.max(.01,O),H=2*E+2*Math.PI*k;let V=P*H,X=0,st=0;if(V<E)X=-E/2+V,st=k;else if(V<E+Math.PI*k){const W=Math.PI/2-(V-E)/k;X=E/2+k*Math.cos(W),st=k*Math.sin(W)}else if(V<2*E+Math.PI*k)V-=E+Math.PI*k,X=E/2-V,st=-k;else{V-=2*E+Math.PI*k;const W=-Math.PI/2-V/k;X=-E/2+k*Math.cos(W),st=k*Math.sin(W)}return new D(R+T*X-A*st,v,I+A*X+T*st).applyMatrix4(i.matrix)},U=C+r+c;p.push(N(U+a)),x.push(N(U-l))}return{resting:p,tight:x}}function id(i,t,e,n,s,r){const o=jn(i,e),a=o.length/3-1;return{restingWorld:o,tightWorld:jn(t,e,a),startPart:n,endPart:s,parts:r}}function Y1(i,t,e,n,s,r){const o=uu(i,t,e.from,e.to,e.turns,n,s,r,e.interference,0);return id(o.resting,o.tight,s,i,i,[i,t])}function K1(i,t,e,n,s){const r=u=>i.find(d=>d.name===u),o=Math.max(1,t.turns),a=uu(r("thighL"),r("thighR"),.12,.92,o/2,e,n,s,t.interference,0),l=uu(r("shinL"),r("shinR"),.08,.92,o/2,e,n,s,t.interference,e*.4),c=[...a.resting,...l.resting.slice(1)],h=[...a.tight,...l.tight.slice(1)];return id(c,h,n,r("thighL"),r("shinL"),[r("thighL"),r("thighR"),r("shinL"),r("shinR")])}function lh(i,t,e,n,s,r=1,o=.6,a=.4){const l=Math.max(1,t.turns),c=t.to-t.from,h=[t.from+c*o,t.to],u=[t.from,t.from+c*a],d=[],f=[],p=(S,M)=>{const v=De(i,S)+e+M;return{rx:v*1.32,rz:v*.92}},x=(S,M)=>{const v=Math.max(32,Math.round(l*.7/n));for(let w=0;w<=v;w++){if(w===0&&d.length>0)continue;const _=w/v,b=S[1]+(S[0]-S[1])*_,E=r*Math.PI/2+_*l*Math.PI*2,{rx:T,rz:A}=p(b,M),R=b*i.length,I=Math.cos(E),C=Math.sin(E);d.push(new D((T+s)*I,R,(A+s)*C).applyMatrix4(i.matrix)),f.push(new D(Math.max(.01,T-t.interference)*I,R,Math.max(.01,A-t.interference)*C).applyMatrix4(i.matrix))}},g=(S,M,v)=>{const w=Math.max(6,Math.round(Math.abs(M-S)*i.length/n));for(let _=1;_<=w;_++){const b=S+(M-S)*(_/w),{rz:E}=p(b,v),T=b*i.length;d.push(new D(0,T,r*(E+s)).applyMatrix4(i.matrix)),f.push(new D(0,T,r*Math.max(.01,E-t.interference)).applyMatrix4(i.matrix))}};x(h,0),g(h[0],u[1],e*.4),x(u,e*.4),g(u[0],h[0],e*.8);const m=jn(d,n),y=m.length/3-1;return{restingWorld:m,tightWorld:jn(f,n,y),startPart:i,endPart:i,parts:[i]}}function J1(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,h=(u,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let p=0;p<=f;p++){if(!u&&p===0)continue;const x=p/f,g=u?t.from+(t.to-t.from)*x:t.to+(t.from-t.to)*x,m=c*(u?x*o:o*(1-x)),y=De(i,g)+e+d,S=y*1.32,M=y*.92,v=g*i.length,w=Math.cos(m),_=Math.sin(m);a.push(new D((S+s)*w,v,(M+s)*_).applyMatrix4(i.matrix)),l.push(new D(Math.max(.01,S-t.interference)*w,v,Math.max(.01,M-t.interference)*_).applyMatrix4(i.matrix))}};return h(!0,0),h(!1,e*.4),id(a,l,n,i,i,[i])}function yg(i,t,e,n,s=2e-4){const r=h=>{const u=i.find(d=>d.name===h);if(!u)throw new Error(`unknown body part "${h}"`);return u},o=t.pattern??"helix";if(o==="figure8_wrists")return ah(r("forearmL"),r("forearmR"),t,e,n,s);if(o==="figure8_thighs")return ah(r("thighL"),r("thighR"),t,e,n,s);if(o==="figure8_shins")return ah(r("shinL"),r("shinR"),t,e,n,s);if(o==="futomomo"){const h=r(t.part),u=t.part.endsWith("R")?"R":"L";return Y1(h,r(`shin${u}`),t,e,n,s)}if(o==="shinju")return lh(r("torso"),t,e,n,s);if(o==="takatekote")return lh(r("torso"),t,e,n,s,-1,.5,.42);if(o==="ebi")return lh(r("torso"),t,e,n,s);if(o==="hishi")return J1(r("torso"),t,e,n,s);if(o==="mermaid")return K1(i,t,e,n,s);if(o==="torso_harness")return q1(r("torso"),t,e,n,s);if(o==="arms_torso")return $1(r("torso"),r("upperArmL"),r("upperArmR"),t,e,n,s);const a=r(t.part);if(o==="crisscross")return X1(a,t,e,n,s);const l=Np(a,t,e,n,s),c=Np(a,t,e,n,-t.interference);if(t.knot&&t.knot!=="none"){const h=f=>{const p=[];for(let x=0;x<f.length;x+=3)p.push(new D(f[x],f[x+1],f[x+2]));return p},u=f=>{const p=new Float32Array(f.length*3);return f.forEach((x,g)=>{p[g*3]=x.x,p[g*3+1]=x.y,p[g*3+2]=x.z}),p},d=xg(a,t,t.knot,e,n,h(c),h(l));return{restingWorld:_l(a,u(d.rest)),tightWorld:_l(a,u(d.tight)),startPart:a,endPart:a,parts:[a],knot:d.meta}}return{restingWorld:_l(a,l),tightWorld:_l(a,c),startPart:a,endPart:a,parts:[a]}}const In={radius:.005,segmentLength:.01,friction:.5,stretchCompliance:1e-6,bendCompliance:.005,skinCompliance:0,maxIndent:.004,tightness:.92,cinchDuration:.6,particleMass:.002,substeps:10,iterations:4,damping:.92,gravity:-9.81,pinEnds:!0,bindCompliance:2e-6,bindDeadzone:.003},Fp=2e-4;class vg{radius;particleCount;collider;options;pos;prevPos;vel;forces;invMass;restLen;bendRestLen;baseRestLen;baseBendRestLen;lambdaStretch;lambdaBend;depths;tensions;sortOrder;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;cSoft;cMaxInd;aActive;aPx;aPy;aPz;lambdaStep;lambdaPrev;lambdaSub;contactForce;pressures;edgePress;cinchElapsed=0;targetTightness;currentTightness=1;pinned=[];bindParts;bPart;bLocal;bTarget;hasBind=!1;knotMeta;kA;kB;kLock;kLatched;kAnchor;kStick;kLambda;kSlip;knotSlipEvents=0;kPart=null;kLocal;kGuide;kGuideActive=!1;guideElapsed=0;knotSettle=0;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n,s=In){this.collider=Array.isArray(t)?new W1(t):t;const r=Array.isArray(e)?e:Array.isArray(t)?t:[e];this.radius=s.radius,this.options={radius:s.radius,segmentLength:s.segmentLength,friction:s.friction,stretchCompliance:s.stretchCompliance??In.stretchCompliance,bendCompliance:s.bendCompliance??In.bendCompliance,skinCompliance:s.skinCompliance??In.skinCompliance,maxIndent:s.maxIndent??In.maxIndent,tightness:s.tightness??In.tightness,cinchDuration:s.cinchDuration??In.cinchDuration,particleMass:s.particleMass,substeps:s.substeps??In.substeps,iterations:s.iterations??In.iterations,damping:s.damping??In.damping,gravity:s.gravity??In.gravity,pinEnds:s.pinEnds??In.pinEnds,bindAnchors:s.bindAnchors??!1,bindCompliance:s.bindCompliance??In.bindCompliance,bindDeadzone:s.bindDeadzone??In.bindDeadzone,knotFriction:s.knotFriction??(s.friction??In.friction)*1.25,preGenerated:s.preGenerated};const o=s.preGenerated??yg(r,n,s.radius,s.segmentLength,Fp),a=o.restingWorld.length/3;this.particleCount=a,this.pos=new Float32Array(a*3),this.prevPos=new Float32Array(a*3),this.vel=new Float32Array(a*3),this.forces=new Float32Array(a*3),this.invMass=new Float32Array(a),this.restLen=new Float32Array(Math.max(0,a-1)),this.bendRestLen=new Float32Array(Math.max(0,a-2)),this.baseRestLen=new Float32Array(Math.max(0,a-1)),this.baseBendRestLen=new Float32Array(Math.max(0,a-2)),this.lambdaStretch=new Float32Array(Math.max(0,a-1)),this.lambdaBend=new Float32Array(Math.max(0,a-2)),this.depths=new Float32Array(a),this.tensions=new Float32Array(Math.max(0,a-1)),this.sortOrder=new Int32Array(a);for(let p=0;p<a;p++)this.sortOrder[p]=p;this.cActive=new Uint8Array(a),this.cPx=new Float32Array(a),this.cPy=new Float32Array(a),this.cPz=new Float32Array(a),this.cNx=new Float32Array(a),this.cNy=new Float32Array(a),this.cNz=new Float32Array(a),this.cVx=new Float32Array(a),this.cVy=new Float32Array(a),this.cVz=new Float32Array(a),this.cSoft=new Float32Array(a),this.cMaxInd=new Float32Array(a),this.aActive=new Uint8Array(a),this.aPx=new Float32Array(a),this.aPy=new Float32Array(a),this.aPz=new Float32Array(a),this.lambdaStep=new Float32Array(a),this.lambdaPrev=new Float32Array(a),this.lambdaSub=new Float32Array(a),this.contactForce=new Float32Array(a),this.pressures=new Float32Array(a),this.edgePress=new Float32Array(Math.max(0,a-1)),this.bindParts=o.parts.length>0?o.parts:r,this.bPart=new Int32Array(a).fill(-1),this.bLocal=new Float32Array(a*3),this.bTarget=new Float32Array(a*3),this.knotMeta=o.knot;const l=o.knot?.pairs.length??0;this.kA=new Int32Array(l),this.kB=new Int32Array(l),this.kLock=new Uint8Array(l),this.kLatched=new Uint8Array(l),this.kAnchor=new Float32Array(l*3),this.kStick=new Int32Array(l),this.kLambda=new Float32Array(l),this.kSlip=new Float32Array(l),this.kLocal=new Float32Array(a*3),this.kGuide=new Float32Array(a*3),o.knot&&o.knot.pairs.forEach((p,x)=>{this.kA[x]=p.a,this.kB[x]=p.b,this.kLock[x]=p.locking?1:0}),this.targetTightness=this.options.tightness;const c=1/this.options.particleMass;this.invMass.fill(c),this.options.pinEnds&&(a>0&&(this.invMass[0]=0),a>1&&(this.invMass[a-1]=0)),this.collider.beginStep();const h={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0},u=new Float32Array(a*3);for(let p=0;p<a;p++){let x=o.restingWorld[p*3],g=o.restingWorld[p*3+1],m=o.restingWorld[p*3+2];if(s.preGenerated||o.knot&&p>=o.knot.coreStart&&p<=o.knot.coreEnd){u[p*3]=o.tightWorld[p*3],u[p*3+1]=o.tightWorld[p*3+1],u[p*3+2]=o.tightWorld[p*3+2],this.pos[p*3]=x,this.pos[p*3+1]=g,this.pos[p*3+2]=m,this.prevPos[p*3]=x,this.prevPos[p*3+1]=g,this.prevPos[p*3+2]=m;continue}const S=n.pattern==="helix"||n.pattern==="crisscross"||n.pattern==="torso_harness"?.06:.015;if(this.collider.query(x,g,m,s.radius,S,h)){const M=Fp-h.distance;x+=h.nx*M,g+=h.ny*M,m+=h.nz*M;const v=-n.interference-h.distance;u[p*3]=x+h.nx*(v-M),u[p*3+1]=g+h.ny*(v-M),u[p*3+2]=m+h.nz*(v-M)}else u[p*3]=o.tightWorld[p*3],u[p*3+1]=o.tightWorld[p*3+1],u[p*3+2]=o.tightWorld[p*3+2];this.pos[p*3]=x,this.pos[p*3+1]=g,this.pos[p*3+2]=m,this.prevPos[p*3]=x,this.prevPos[p*3+1]=g,this.prevPos[p*3+2]=m}for(let p=0;p+1<a;p++){const x=Math.hypot(u[(p+1)*3]-u[p*3],u[(p+1)*3+1]-u[p*3+1],u[(p+1)*3+2]-u[p*3+2]);this.baseRestLen[p]=x,this.restLen[p]=x}for(let p=0;p+2<a;p++){const x=Math.hypot(u[(p+2)*3]-u[p*3],u[(p+2)*3+1]-u[p*3+1],u[(p+2)*3+2]-u[p*3+2]);this.baseBendRestLen[p]=x,this.bendRestLen[p]=x}const d=o.startPart.matrix.clone().invert(),f=o.endPart.matrix.clone().invert();if(this.options.pinEnds&&a>0){const p=new D(this.pos[0],this.pos[1],this.pos[2]);this.pinned.push({index:0,part:o.startPart,local:p.clone().applyMatrix4(d),prevWorld:p.clone(),targetWorld:p.clone()})}if(this.options.pinEnds&&a>1){const p=(a-1)*3,x=new D(this.pos[p],this.pos[p+1],this.pos[p+2]);this.pinned.push({index:a-1,part:o.endPart,local:x.clone().applyMatrix4(f),prevWorld:x.clone(),targetWorld:x.clone()})}if(this.options.bindAnchors){const p=new D,x=new Ht;for(let g=0;g<a;g++){p.set(u[g*3],u[g*3+1],u[g*3+2]);let m=.02,y=-1,S=0;for(let v=0;v<this.bindParts.length;v++){const w=this.bindParts[v],_=w.matrix.elements;let b=_[4],E=_[5],T=_[6];const A=Math.hypot(b,E,T)||1;b/=A,E/=A,T/=A;const R=p.x-_[12],I=p.y-_[13],C=p.z-_[14];let P=(R*b+I*E+C*T)/w.length;P=Math.max(0,Math.min(1,P));const N=_[12]+b*P*w.length,U=_[13]+E*P*w.length,O=_[14]+T*P*w.length,H=Math.hypot(p.x-N,p.y-U,p.z-O)-De(w,P),V=Math.abs(H);V<m&&(m=V,y=v,S=H)}const M=o.knot&&g>=o.knot.coreStart&&g<=o.knot.coreEnd;if(y>=0&&!(M&&S<-.5*this.options.radius)){x.copy(this.bindParts[y].matrix).invert();const v=p.clone().applyMatrix4(x);this.bPart[g]=y,this.bLocal[g*3]=v.x,this.bLocal[g*3+1]=v.y,this.bLocal[g*3+2]=v.z,this.hasBind=!0}}}if(o.knot){this.kPart=o.endPart;const p=new Ht().copy(o.endPart.matrix).invert(),x=new D;for(let g=o.knot.coreStart;g<=o.knot.coreEnd;g++)x.set(u[g*3],u[g*3+1],u[g*3+2]).applyMatrix4(p),this.kLocal[g*3]=x.x,this.kLocal[g*3+1]=x.y,this.kLocal[g*3+2]=x.z}}step(t=1/60){const e=this.particleCount;if(e===0)return;const{substeps:n,iterations:s,gravity:r,stretchCompliance:o,bendCompliance:a,skinCompliance:l,maxIndent:c,cinchDuration:h,friction:u,damping:d,radius:f,bindCompliance:p,bindDeadzone:x}=this.options;if(h>0&&this.cinchElapsed<h){this.cinchElapsed=Math.min(h,this.cinchElapsed+t);const _=this.cinchElapsed/h,b=_*_*(3-2*_),E=1+(this.targetTightness-1)*b;this.applyTightnessScale(E)}else this.currentTightness!==this.targetTightness&&this.applyTightnessScale(this.targetTightness);this.lambdaStep.fill(0),this.knotSlipEvents=0;const g=t/n,m=g*g,y=o/m,S=a/m,M=Math.pow(d,1/n),v=f*2,w=v*v;this.collider.beginStep();for(const _ of this.pinned){const b=_.index*3;_.prevWorld.set(this.pos[b],this.pos[b+1],this.pos[b+2]),_.targetWorld.copy(_.local).applyMatrix4(_.part.matrix)}if(this.kGuideActive=!1,this.kPart&&this.knotMeta){const _=Math.max(this.options.cinchDuration,.3),b=this.guideElapsed<_;this.guideElapsed=Math.min(_,this.guideElapsed+t),this.kGuideActive=this.guideElapsed<_,b&&!this.kGuideActive&&(this.knotSettle=20)}if(this.knotSettle>0&&this.knotSettle--,this.kGuideActive&&this.kPart&&this.knotMeta){const _=new D;for(let b=this.knotMeta.coreStart;b<=this.knotMeta.coreEnd;b++)_.set(this.kLocal[b*3],this.kLocal[b*3+1],this.kLocal[b*3+2]).applyMatrix4(this.kPart.matrix),this.kGuide[b*3]=_.x,this.kGuide[b*3+1]=_.y,this.kGuide[b*3+2]=_.z}if(this.hasBind)for(let _=0;_<e;_++){const b=this.bPart[_];if(b<0)continue;const E=this.bindParts[b].matrix.elements,T=this.bLocal[_*3],A=this.bLocal[_*3+1],R=this.bLocal[_*3+2];this.bTarget[_*3]=E[0]*T+E[4]*A+E[8]*R+E[12],this.bTarget[_*3+1]=E[1]*T+E[5]*A+E[9]*R+E[13],this.bTarget[_*3+2]=E[2]*T+E[6]*A+E[10]*R+E[14]}for(let _=0;_<n;_++){const b=(_+1)/n;if(this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let P=this.knotMeta.coreStart;P<=this.knotMeta.coreEnd;P++){const N=P*3;this.kGuide[N]=this.pos[N],this.kGuide[N+1]=this.pos[N+1],this.kGuide[N+2]=this.pos[N+2]}for(const P of this.pinned){const N=P.index*3;this.prevPos[N]=this.pos[N],this.prevPos[N+1]=this.pos[N+1],this.prevPos[N+2]=this.pos[N+2],this.pos[N]=P.prevWorld.x+(P.targetWorld.x-P.prevWorld.x)*b,this.pos[N+1]=P.prevWorld.y+(P.targetWorld.y-P.prevWorld.y)*b,this.pos[N+2]=P.prevWorld.z+(P.targetWorld.z-P.prevWorld.z)*b}for(let P=0;P<e;P++){if(this.invMass[P]===0)continue;const N=P*3;this.prevPos[N]=this.pos[N],this.prevPos[N+1]=this.pos[N+1],this.prevPos[N+2]=this.pos[N+2],this.vel[N+1]+=r*g;const U=this.invMass[P];this.vel[N]+=this.forces[N]*U*g,this.vel[N+1]+=this.forces[N+1]*U*g,this.vel[N+2]+=this.forces[N+2]*U*g,this.pos[N]+=this.vel[N]*g,this.pos[N+1]+=this.vel[N+1]*g,this.pos[N+2]+=this.vel[N+2]*g}this.lambdaStretch.fill(0),this.lambdaBend.fill(0),this.lambdaSub.fill(0);const E=e-1,T=e-2;for(let P=0;P<s;P++){const N=(_+P&1)===0;for(let U=0;U<E;U++){const O=N?U:E-1-U;this.solveDistance(O,O+1,this.restLen[O],y,this.lambdaStretch,O)}for(let U=0;U<T;U++){const O=N?U:T-1-U;this.solveDistance(O,O+2,this.bendRestLen[O],S,this.lambdaBend,O)}}const A=u*.8,R=this.sortOrder;for(let P=1;P<e;P++){const N=R[P],U=this.pos[N*3];let O=P-1;for(;O>=0&&this.pos[R[O]*3]>U;)R[O+1]=R[O],O--;R[O+1]=N}for(let P=0;P<e;P++){const N=R[P],U=N*3,O=this.invMass[N],k=this.pos[U];for(let H=P+1;H<e;H++){const V=R[H],X=V*3,st=this.pos[X]-k;if(st>=v)break;if(Math.abs(N-V)<3)continue;const W=this.invMass[V],Z=O+W;if(Z===0)continue;const ct=this.pos[X+1]-this.pos[U+1],wt=this.pos[X+2]-this.pos[U+2],dt=st*st+ct*ct+wt*wt;if(dt>=w||dt<1e-12)continue;const ut=Math.sqrt(dt),Lt=v-ut,Pt=1/ut,zt=st*Pt,jt=ct*Pt,Bt=wt*Pt,te=Lt/Z;if(O>0&&(this.pos[U]-=zt*te*O,this.pos[U+1]-=jt*te*O,this.pos[U+2]-=Bt*te*O),W>0&&(this.pos[X]+=zt*te*W,this.pos[X+1]+=jt*te*W,this.pos[X+2]+=Bt*te*W),A>0){const rt=this.pos[X]-this.prevPos[X]-(this.pos[U]-this.prevPos[U]),ot=this.pos[X+1]-this.prevPos[X+1]-(this.pos[U+1]-this.prevPos[U+1]),pt=this.pos[X+2]-this.prevPos[X+2]-(this.pos[U+2]-this.prevPos[U+2]),xt=rt*zt+ot*jt+pt*Bt,vt=rt-xt*zt,$=ot-xt*jt,mt=pt-xt*Bt,_t=Math.hypot(vt,$,mt);if(_t>1e-9){const z=A*Lt,Et=(_t<=z?1:z/_t)/Z;O>0&&(this.pos[U]+=vt*Et*O,this.pos[U+1]+=$*Et*O,this.pos[U+2]+=mt*Et*O),W>0&&(this.pos[X]-=vt*Et*W,this.pos[X+1]-=$*Et*W,this.pos[X+2]-=mt*Et*W)}}}}const I=_===0||_===Math.floor(n/2);if(I)for(let P=0;P+1<e;P++){const N=this.invMass[P],U=this.invMass[P+1],O=N+U;if(O===0)continue;const k=P*3,H=(P+1)*3,V=.5*(this.pos[k]+this.pos[H]),X=.5*(this.pos[k+1]+this.pos[H+1]),st=.5*(this.pos[k+2]+this.pos[H+2]);if(!this.collider.query(V,X,st,f,0,this.hit))continue;const W=-this.hit.distance,Z=this.hit.maxIndent??c,ct=l*(this.hit.softness??1),wt=Math.max(0,W-Z),dt=.5*O,ut=ct>0?W/(1+ct/(dt*m)):W,Lt=Math.max(wt,ut);this.lambdaStep[P]+=Lt/O,this.lambdaStep[P+1]+=Lt/O,this.lambdaSub[P]+=Lt/O,this.lambdaSub[P+1]+=Lt/O;const Pt=N/O,zt=U/O;N>0&&(this.pos[k]+=this.hit.nx*Lt*Pt,this.pos[k+1]+=this.hit.ny*Lt*Pt,this.pos[k+2]+=this.hit.nz*Lt*Pt),U>0&&(this.pos[H]+=this.hit.nx*Lt*zt,this.pos[H+1]+=this.hit.ny*Lt*zt,this.pos[H+2]+=this.hit.nz*Lt*zt)}this.depths.fill(0);for(let P=0;P<e;P++){const N=this.invMass[P];if(N===0)continue;const U=P*3,O=this.pos[U],k=this.pos[U+1],H=this.pos[U+2];let V,X,st,W,Z,ct,wt,dt,ut;if(I)if(this.collider.query(O,k,H,f,.008,this.hit)){if(this.cActive[P]=1,this.cPx[P]=O-this.hit.nx*this.hit.distance,this.cPy[P]=k-this.hit.ny*this.hit.distance,this.cPz[P]=H-this.hit.nz*this.hit.distance,this.cNx[P]=this.hit.nx,this.cNy[P]=this.hit.ny,this.cNz[P]=this.hit.nz,this.cVx[P]=this.hit.vx,this.cVy[P]=this.hit.vy,this.cVz[P]=this.hit.vz,this.cSoft[P]=this.hit.softness??1,this.cMaxInd[P]=this.hit.maxIndent??c,!this.aActive[P])this.aActive[P]=1,this.aPx[P]=this.cPx[P],this.aPy[P]=this.cPy[P],this.aPz[P]=this.cPz[P];else{_===0&&(this.aPx[P]+=this.hit.vx,this.aPy[P]+=this.hit.vy,this.aPz[P]+=this.hit.vz);const vt=(this.aPx[P]-this.cPx[P])*this.hit.nx+(this.aPy[P]-this.cPy[P])*this.hit.ny+(this.aPz[P]-this.cPz[P])*this.hit.nz;this.aPx[P]-=this.hit.nx*vt,this.aPy[P]-=this.hit.ny*vt,this.aPz[P]-=this.hit.nz*vt}if(this.hasBind&&this.hit.distance<-2*f&&this.ejectDeep(P,O,k,H)){this.cActive[P]=0,this.aActive[P]=0;continue}V=this.hit.distance,X=this.hit.nx,st=this.hit.ny,W=this.hit.nz,Z=this.hit.vx,ct=this.hit.vy,wt=this.hit.vz,dt=this.cSoft[P],ut=this.cMaxInd[P]}else{this.cActive[P]=0,this.aActive[P]=0;continue}else{if(!this.cActive[P])continue;X=this.cNx[P],st=this.cNy[P],W=this.cNz[P],V=(O-this.cPx[P])*X+(k-this.cPy[P])*st+(H-this.cPz[P])*W,Z=this.cVx[P],ct=this.cVy[P],wt=this.cVz[P],dt=this.cSoft[P],ut=this.cMaxInd[P]}if(V>=0)continue;const Lt=-V,Pt=l*dt,zt=Math.max(0,Lt-ut),jt=Pt>0?Lt/(1+Pt/(N*m)):Lt,Bt=Math.max(zt,jt);this.lambdaStep[P]+=Bt/N,this.lambdaSub[P]+=Bt/N;const te=O+X*Bt,rt=k+st*Bt,ot=H+W*Bt,pt=Math.max(0,Lt-Bt);this.depths[P]=pt;const xt=Pt>0?pt*N*m/Pt:0;if(this.aActive[P]){const vt=te-this.aPx[P],$=rt-this.aPy[P],mt=ot-this.aPz[P],_t=vt*X+$*st+mt*W,z=vt-_t*X,Nt=$-_t*st,Et=mt-_t*W,Vt=Math.hypot(z,Nt,Et),ft=u*(this.lambdaSub[P]+this.lambdaPrev[P]/n)*N;if(Vt>1e-9&&ft>0&&Vt<=ft)this.pos[U]=te-z,this.pos[U+1]=rt-Nt,this.pos[U+2]=ot-Et;else if(ft>0){const Zt=Z/n,Tt=ct/n,It=wt/n,B=te-this.prevPos[U]-Zt,L=rt-this.prevPos[U+1]-Tt,Y=ot-this.prevPos[U+2]-It,ht=B*X+L*st+Y*W,at=B-ht*X,St=L-ht*st,bt=Y-ht*W,tt=Math.hypot(at,St,bt);let et=te,Mt=rt,G=ot;if(tt>1e-9){const nt=Math.min(1,ft/tt);et-=at*nt,Mt-=St*nt,G-=bt*nt}this.pos[U]=et,this.pos[U+1]=Mt,this.pos[U+2]=G;const lt=(et-this.cPx[P])*X+(Mt-this.cPy[P])*st+(G-this.cPz[P])*W;this.aPx[P]=et-X*lt,this.aPy[P]=Mt-st*lt,this.aPz[P]=G-W*lt}else this.pos[U]=te,this.pos[U+1]=rt,this.pos[U+2]=ot}else{const vt=Math.max(Bt,xt),$=Z/n,mt=ct/n,_t=wt/n,z=te-this.prevPos[U]-$,Nt=rt-this.prevPos[U+1]-mt,Et=ot-this.prevPos[U+2]-_t,Vt=z*X+Nt*st+Et*W,ft=z-Vt*X,Zt=Nt-Vt*st,Tt=Et-Vt*W,It=Math.hypot(ft,Zt,Tt),B=u*vt;if(It>1e-9&&B>0){const L=It<=B?1:B/It;this.pos[U]=te-ft*L,this.pos[U+1]=rt-Zt*L,this.pos[U+2]=ot-Tt*L}else this.pos[U]=te,this.pos[U+1]=rt,this.pos[U+2]=ot}}if(this.hasBind){const P=p/m;for(let N=0;N<e;N++){if(this.bPart[N]<0)continue;const U=this.invMass[N];if(U===0)continue;const O=N*3,k=this.pos[O]-this.bTarget[O],H=this.pos[O+1]-this.bTarget[O+1],V=this.pos[O+2]-this.bTarget[O+2],X=Math.hypot(k,H,V);if(X<=x)continue;const st=(X-x)/X*(U/(U+P));this.pos[O]-=k*st,this.pos[O+1]-=H*st,this.pos[O+2]-=V*st}}if(this.kGuideActive&&this.knotMeta){const P=1e-6/m;for(let N=this.knotMeta.coreStart;N<=this.knotMeta.coreEnd;N++){const U=this.invMass[N];if(U===0)continue;const O=N*3,k=U/(U+P);this.pos[O]-=(this.pos[O]-this.kGuide[O])*k,this.pos[O+1]-=(this.pos[O+1]-this.kGuide[O+1])*k,this.pos[O+2]-=(this.pos[O+2]-this.kGuide[O+2])*k}}if(this.knotMeta&&this.solveKnotPairs(),this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let N=this.knotMeta.coreStart;N<=this.knotMeta.coreEnd;N++){if(this.invMass[N]===0)continue;const U=N*3,O=this.pos[U]-this.kGuide[U],k=this.pos[U+1]-this.kGuide[U+1],H=this.pos[U+2]-this.kGuide[U+2],V=Math.hypot(O,k,H);if(V>3e-4){const X=3e-4/V;this.pos[U]=this.kGuide[U]+O*X,this.pos[U+1]=this.kGuide[U+1]+k*X,this.pos[U+2]=this.kGuide[U+2]+H*X}}const C=1/g;for(let P=0;P<e;P++){if(this.invMass[P]===0)continue;const N=P*3;this.vel[N]=(this.pos[N]-this.prevPos[N])*C*M,this.vel[N+1]=(this.pos[N+1]-this.prevPos[N+1])*C*M,this.vel[N+2]=(this.pos[N+2]-this.prevPos[N+2])*C*M}}for(let _=0;_+1<e;_++){const b=_*3,E=(_+1)*3,T=Math.hypot(this.pos[E]-this.pos[b],this.pos[E+1]-this.pos[b+1],this.pos[E+2]-this.pos[b+2]),A=this.restLen[_];this.tensions[_]=A>1e-9?Math.max(0,(T-A)/A):0}this.lambdaPrev.set(this.lambdaStep);{const _=n/(t*t),b=2*this.options.radius,E=this.particleCount;for(let T=0;T<E;T++){const A=this.lambdaPrev[T]*_;this.contactForce[T]=A;const R=T>0?this.restLen[T-1]:0,I=T<E-1?this.restLen[T]:0,P=(R>0&&I>0?.5*(R+I):R+I)*b;this.pressures[T]=P>1e-12?A/P:0}for(let T=0;T+1<E;T++)this.edgePress[T]=.5*(this.pressures[T]+this.pressures[T+1])}this.collider.endStep()}ejectDeep(t,e,n,s){let r=0,o=0,a=0,l=0,c=!1;for(const u of this.bindParts){const d=u.matrix.elements;let f=d[4],p=d[5],x=d[6];const g=Math.hypot(f,p,x)||1;f/=g,p/=g,x/=g;const m=e-d[12],y=n-d[13],S=s-d[14];let M=(m*f+y*p+S*x)/u.length;M=Math.max(0,Math.min(1,M));const v=d[12]+f*M*u.length,w=d[13]+p*M*u.length,_=d[14]+x*M*u.length,b=e-v,E=n-w,T=s-_,A=Math.hypot(b,E,T);if(A<1e-6)continue;const R=De(u,M),I=R-A;if(I>r){r=I;const C=(R+this.radius)/A;o=v+b*C,a=w+E*C,l=_+T*C,c=!0}}if(!c)return!1;const h=t*3;return this.pos[h]=o,this.pos[h+1]=a,this.pos[h+2]=l,!0}update(t=1/60){this.step(t)}positions(){return this.pos}invMasses(){return this.invMass}contactDepths(){return this.depths}edgeTensions(){return this.tensions}contactForces(){return this.contactForce}contactPressures(){return this.pressures}pressureSamples(){const t=[],e=new Ht,n=new D;for(let s=0;s<this.particleCount;s++){const r=this.pressures[s];if(!(r>0))continue;const o=this.bPart[s];if(o<0)continue;const a=this.bindParts[o];n.set(this.pos[s*3],this.pos[s*3+1],this.pos[s*3+2]).applyMatrix4(e.copy(a.matrix).invert()),t.push({part:a.name,t:Fe.clamp(n.y/a.length,0,1),theta:Math.atan2(n.z,n.x),pressurePa:r})}return t}edgePressures(){return this.edgePress}peakPressure(){let t=0;for(let e=0;e<this.pressures.length;e++)this.pressures[e]>t&&(t=this.pressures[e]);return t}maxStretch(){let t=0;for(let e=0;e<this.tensions.length;e++)this.tensions[e]>t&&(t=this.tensions[e]);return t}restLength(t){return this.restLen[t]}isPinned(t){return this.invMass[t]===0}solveKnotPairs(){const{pos:t,prevPos:e,invMass:n,radius:s}=this,r=this.knotMeta,o=this.options.knotFriction,a=o*Math.min(6,Math.exp(o*r.lockingPhi)),l=s*2,c=this.kA.length;for(let h=0;h<c;h++){const u=this.kA[h],d=this.kB[h],f=n[u],p=n[d],x=f+p;if(x===0)continue;const g=u*3,m=d*3;let y=t[m]-t[g],S=t[m+1]-t[g+1],M=t[m+2]-t[g+2],v=Math.hypot(y,S,M);if(v<1e-9)continue;let w=0;if(v>l+.02){this.kLatched[h]===1&&(this.kLatched[h]=0,this.knotSlipEvents++),this.kStick[h]=0;continue}if(v!==l){w=v<l?l-v:.002;const X=(v-l)/v*(v<l?.9:.5);if(t[g]+=y*X*(f/x),t[g+1]+=S*X*(f/x),t[g+2]+=M*X*(f/x),t[m]-=y*X*(p/x),t[m+1]-=S*X*(p/x),t[m+2]-=M*X*(p/x),this.kLambda[h]=Math.max(this.kLambda[h]*.95,w),y=t[m]-t[g],S=t[m+1]-t[g+1],M=t[m+2]-t[g+2],v=Math.hypot(y,S,M),v<1e-9)continue}const _=y/v,b=S/v,E=M/v,T=y*_+S*b+M*E,A=y-T*_,R=S-T*b,I=M-T*E;if(this.kLatched[h]===1){const X=A-this.kAnchor[h*3],st=R-this.kAnchor[h*3+1],W=I-this.kAnchor[h*3+2],Z=Math.hypot(X,st,W),wt=.002+(this.kLock[h]===1?a:o)*this.kLambda[h];Z<=wt?(t[g]+=X*(f/x),t[g+1]+=st*(f/x),t[g+2]+=W*(f/x),t[m]-=X*(p/x),t[m+1]-=st*(p/x),t[m+2]-=W*(p/x)):(this.kLatched[h]=0,this.kStick[h]=0,this.kSlip[h]+=Math.min(.05,Z-wt),this.knotSlipEvents++);continue}const C=t[m]-e[m]-(t[g]-e[g]),P=t[m+1]-e[m+1]-(t[g+1]-e[g+1]),N=t[m+2]-e[m+2]-(t[g+2]-e[g+2]),U=C*_+P*b+N*E,O=C-U*_,k=P-U*b,H=N-U*E,V=Math.hypot(O,k,H);if(V>1e-9&&w>0){const X=o*w,st=V<=X?1:X/V,W=st/x;t[g]+=O*W*f,t[g+1]+=k*W*f,t[g+2]+=H*W*f,t[m]-=O*W*p,t[m+1]-=k*W*p,t[m+2]-=H*W*p,st>=1?(this.kStick[h]++,this.kStick[h]>=24&&(this.kLatched[h]=1,this.kAnchor[h*3]=A,this.kAnchor[h*3+1]=R,this.kAnchor[h*3+2]=I)):(this.kStick[h]=0,this.kSlip[h]+=V-X)}else this.kStick[h]=0}}knotReport(){const t=this.knotMeta;if(!t)return null;let e=0,n=0,s=0;for(let o=0;o<this.kA.length;o++)this.kLock[o]===1&&(e++,this.kLatched[o]===1&&n++),this.kSlip[o]>s&&(s=this.kSlip[o]);const r=this.knotSlipEvents>0?"slipping":e>0&&n===e?"locked":"friction-held";return{kind:t.kind,pairs:this.kA.length,lockingPairs:e,latchedLocking:n,maxSlipMm:Math.round(s*1e4)/10,coreStart:t.coreStart,coreEnd:t.coreEnd,state:r}}setParticleForce(t,e,n,s){const r=t*3;this.forces[r]=e,this.forces[r+1]=n,this.forces[r+2]=s}clearParticleForces(){this.forces.fill(0)}setFriction(t){this.options.friction=t}setSkinCompliance(t){this.options.skinCompliance=t}setTightness(t){this.targetTightness=t,this.cinchElapsed>=this.options.cinchDuration&&this.applyTightnessScale(t)}applyTightnessScale(t){this.currentTightness=t;for(let e=0;e<this.restLen.length;e++)this.restLen[e]=this.baseRestLen[e]*t;for(let e=0;e<this.bendRestLen.length;e++)this.bendRestLen[e]=this.baseBendRestLen[e]*t}dispose(){}solveDistance(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const h=t*3,u=e*3,d=this.pos[u]-this.pos[h],f=this.pos[u+1]-this.pos[h+1],p=this.pos[u+2]-this.pos[h+2],x=Math.hypot(d,f,p);if(x<1e-9)return;const m=(-(x-n)-s*r[o])/(c+s);r[o]+=m;const y=m/x;a>0&&(this.pos[h]-=d*y*a,this.pos[h+1]-=f*y*a,this.pos[h+2]-=p*y*a),l>0&&(this.pos[u]+=d*y*l,this.pos[u+1]+=f*y*l,this.pos[u+2]+=p*y*l)}}class Oi{constructor(t,e,n,s,r="div"){this.parent=t,this.object=e,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),Oi.nextNameID=Oi.nextNameID||0,this.$name.id=`lil-gui-name-${++Oi.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(t){return this._name=t,this.$name.textContent=t,this}onChange(t){return this._onChange=t,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(t=!0){return this.disable(!t)}disable(t=!0){return t===this._disabled?this:(this._disabled=t,this.domElement.classList.toggle("lil-disabled",t),this.$disable.toggleAttribute("disabled",t),this)}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(t){const e=this.parent.add(this.object,this.property,t);return e.name(this._name),this.destroy(),e}min(t){return this}max(t){return this}step(t){return this}decimals(t){return this}listen(t=!0){return this._listening=t,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const t=this.save();t!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=t}getValue(){return this.object[this.property]}setValue(t){return this.getValue()!==t&&(this.object[this.property]=t,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(t){return this.setValue(t),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Z1 extends Oi{constructor(t,e,n){super(t,e,n,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function du(i){let t,e;return(t=i.match(/(#|0x)?([a-f0-9]{6})/i))?e=t[2]:(t=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?e=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(e=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),e?"#"+e:!1}const j1={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:du,toHexString:du},ia={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},Q1={isPrimitive:!1,match:i=>Array.isArray(i)||ArrayBuffer.isView(i),fromHexString(i,t,e=1){const n=ia.fromHexString(i);t[0]=(n>>16&255)/255*e,t[1]=(n>>8&255)/255*e,t[2]=(n&255)/255*e},toHexString([i,t,e],n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return ia.toHexString(s)}},tT={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,t,e=1){const n=ia.fromHexString(i);t.r=(n>>16&255)/255*e,t.g=(n>>8&255)/255*e,t.b=(n&255)/255*e},toHexString({r:i,g:t,b:e},n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return ia.toHexString(s)}},eT=[j1,ia,Q1,tT];function nT(i){return eT.find(t=>t.match(i))}class iT extends Oi{constructor(t,e,n,s){super(t,e,n,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=nT(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=du(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(t){if(this._format.isPrimitive){const e=this._format.fromHexString(t);this.setValue(e)}else this._format.fromHexString(t,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(t){return this._setValueFromHexString(t),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class ch extends Oi{constructor(t,e,n){super(t,e,n,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class sT extends Oi{constructor(t,e,n,s,r,o){super(t,e,n,"lil-number"),this._initInput(),this.min(s),this.max(r);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(t){return this._decimals=t,this.updateDisplay(),this}min(t){return this._min=t,this._onUpdateMinMax(),this}max(t){return this._max=t,this._onUpdateMinMax(),this}step(t,e=!0){return this._step=t,this._stepExplicit=e,this}updateDisplay(){const t=this.getValue();if(this._hasSlider){let e=(t-this._min)/(this._max-this._min);e=Math.max(0,Math.min(e,1)),this.$fill.style.width=e*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?t:t.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},n=y=>{const S=parseFloat(this.$input.value);isNaN(S)||(this._snapClampSetValue(S+y),this.$input.value=this.getValue())},s=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y)*-1))},r=y=>{this._inputFocused&&(y.preventDefault(),n(this._step*this._normalizeMouseWheel(y)))};let o=!1,a,l,c,h,u;const d=5,f=y=>{a=y.clientX,l=c=y.clientY,o=!0,h=this.getValue(),u=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",x)},p=y=>{if(o){const S=y.clientX-a,M=y.clientY-l;Math.abs(M)>d?(y.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(S)>d&&x()}if(!o){const S=y.clientY-c;u-=S*this._step*this._arrowKeyMultiplier(y),h+u>this._max?u=this._max-h:h+u<this._min&&(u=this._min-h),this._snapClampSetValue(h+u)}c=y.clientY},x=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",x)},g=()=>{this._inputFocused=!0},m=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",e),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",m)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const t=(m,y,S,M,v)=>(m-y)/(S-y)*(v-M)+M,e=m=>{const y=this.$slider.getBoundingClientRect();let S=t(m,y.left,y.right,this._min,this._max);this._snapClampSetValue(S)},n=m=>{this._setDraggingStyle(!0),e(m.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=m=>{e(m.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,a,l;const c=m=>{m.preventDefault(),this._setDraggingStyle(!0),e(m.touches[0].clientX),o=!1},h=m=>{m.touches.length>1||(this._hasScrollBar?(a=m.touches[0].clientX,l=m.touches[0].clientY,o=!0):c(m),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d))},u=m=>{if(o){const y=m.touches[0].clientX-a,S=m.touches[0].clientY-l;Math.abs(y)>Math.abs(S)?c(m):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d))}else m.preventDefault(),e(m.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),p=400;let x;const g=m=>{if(Math.abs(m.deltaX)<Math.abs(m.deltaY)&&this._hasScrollBar)return;m.preventDefault();const S=this._normalizeMouseWheel(m)*this._step;this._snapClampSetValue(this.getValue()+S),this.$input.value=this.getValue(),clearTimeout(x),x=setTimeout(f,p)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(t,e="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",t),document.body.classList.toggle("lil-dragging",t),document.body.classList.toggle(`lil-${e}`,t)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(t){let{deltaX:e,deltaY:n}=t;return Math.floor(t.deltaY)!==t.deltaY&&t.wheelDelta&&(e=0,n=-t.wheelDelta/120,n*=this._stepExplicit?1:10),e+-n}_arrowKeyMultiplier(t){let e=this._stepExplicit?1:10;return t.shiftKey?e*=10:t.altKey&&(e/=10),e}_snap(t){let e=0;return this._hasMin?e=this._min:this._hasMax&&(e=this._max),t-=e,t=Math.round(t/this._step)*this._step,t+=e,t=parseFloat(t.toPrecision(15)),t}_clamp(t){return t<this._min&&(t=this._min),t>this._max&&(t=this._max),t}_snapClampSetValue(t){this.setValue(this._clamp(this._snap(t)))}get _hasScrollBar(){const t=this.parent.root.$children;return t.scrollHeight>t.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class rT extends Oi{constructor(t,e,n,s){super(t,e,n,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(t){return this._values=Array.isArray(t)?t:Object.values(t),this._names=Array.isArray(t)?t:Object.keys(t),this.$select.replaceChildren(),this._names.forEach(e=>{const n=document.createElement("option");n.textContent=e,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const t=this.getValue(),e=this._values.indexOf(t);return this.$select.selectedIndex=e,this.$display.textContent=e===-1?t:this._names[e],this}}class oT extends Oi{constructor(t,e,n){super(t,e,n,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var aT=`.lil-gui {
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
}`;function lT(i){const t=document.createElement("style");t.innerHTML=i;const e=document.querySelector("head link[rel=stylesheet], head style");e?document.head.insertBefore(t,e):document.head.appendChild(t)}let Up=!1;class sd{constructor({parent:t,autoPlace:e=t===void 0,container:n,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=t,this.root=t?t.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),l&&this.domElement.classList.add("lil-allow-touch-styles"),!Up&&a&&(lT(aT),Up=!0),n?n.appendChild(this.domElement):e&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(t,e,n,s,r){if(Object(n)===n)return new rT(this,t,e,n);const o=t[e];switch(typeof o){case"number":return new sT(this,t,e,n,s,r);case"boolean":return new Z1(this,t,e);case"string":return new oT(this,t,e);case"function":return new ch(this,t,e)}console.error(`gui.add failed
	property:`,e,`
	object:`,t,`
	value:`,o)}addColor(t,e,n=1){return new iT(this,t,e,n)}addFolder(t){const e=new sd({parent:this,title:t});return this.root._closeFolders&&e.close(),e}load(t,e=!0){return t.controllers&&this.controllers.forEach(n=>{n instanceof ch||n._name in t.controllers&&n.load(t.controllers[n._name])}),e&&t.folders&&this.folders.forEach(n=>{n._title in t.folders&&n.load(t.folders[n._title])}),this}save(t=!0){const e={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof ch)){if(n._name in e.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);e.controllers[n._name]=n.save()}}),t&&this.folders.forEach(n=>{if(n._title in e.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);e.folders[n._title]=n.save()}),e}open(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(t){this._closed!==t&&(this._closed=t,this._callOnOpenClose(this))}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const e=this.$children.clientHeight;this.$children.style.height=e+"px",this.domElement.classList.add("lil-transition");const n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const s=t?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!t),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(t){return this._title=t,this.$title.textContent=t,this}reset(t=!0){return(t?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(t){return this._onChange=t,this}_callOnChange(t){this.parent&&this.parent._callOnChange(t),this._onChange!==void 0&&this._onChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(t){this.parent&&this.parent._callOnFinishChange(t),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onOpenClose(t){return this._onOpenClose=t,this}_callOnOpenClose(t){this.parent&&this.parent._callOnOpenClose(t),this._onOpenClose!==void 0&&this._onOpenClose.call(this,t)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(t=>t.destroy())}controllersRecursive(){let t=Array.from(this.controllers);return this.folders.forEach(e=>{t=t.concat(e.controllersRecursive())}),t}foldersRecursive(){let t=Array.from(this.folders);return this.folders.forEach(e=>{t=t.concat(e.foldersRecursive())}),t}}const Mg="3d-tie-sim-lang",Ae={zh:{htmlLang:"zh-CN",pageTitle:"3D 绳索物理仿真器",appTitle:"3D 绳索物理仿真",appSubtitle:"XPBD 软体皮肤接触与张力模拟",quickDemosTitle:"快速展示预设",presets:{forearmCrisscross:"左前臂交叉绑",wristsFigure8:"双腕 8 字绑",thighsFigure8:"双腿 8 字绑",torsoHelix:"躯干螺旋绑",futomomoPreset:"太股缚",shinjuPreset:"真珠缚",takatekotePreset:"高手小手缚",hishiPreset:"龟甲缚",mermaidPreset:"人鱼缚",ebiPreset:"海老缚",hogtiePreset:"驷马缚（组合）"},resetCamera:"重置视角",controlsHint:"拖拽关节调姿势 · 空白处左键旋转 · 右键平移 · 滚轮缩放",tensionLegendTitle:"绳索张力热力图（应变）",tensionLow:"0% 松弛",tensionMid:"4% 中等",tensionHigh:"8%+ 高张力",pressureLegendTitle:"绳索压力热力图（接触压力）",pressureLow:"0 kPa 低压",pressureMid:"≈4.9 kPa 中等",pressureHigh:"9.8 kPa+ 高压",collisionWarningTitle:"肢体穿透警告",knotTitle:"绳结状态",knotStates:{locked:"已锁定","friction-held":"摩擦保持",slipping:"正在滑脱"},romTitle:"剩余活动范围",reportTitle:"验证报告",report:{overallOk:"总体：通过",overallNote:"总体：有注意事项",overallWarn:"总体：有警告",pressure:"峰值压力 {peak} kPa（{band}）",pressureZone:"历史压力峰值区 {part}：{peak} kPa（累积剂量 {dose} kPa·s）",knotLocked:"绳结 {kind}：已锁定（{latched}/{locking}）",knotFriction:"绳结 {kind}：仅摩擦保持，最大滑移 {slip} mm",knotSlipping:"绳结 {kind}：正在滑脱，最大滑移 {slip} mm",knotNone:"无收尾绳结：仅靠摩擦与绑附保持",penetration:"最大压入深度 {mm} mm",tie:"连接约束：最差残余 {mm} mm（共 {count} 条）",selfCollision:"自碰撞：{a} ↔ {b} · {mm} mm",noRopes:"当前没有绳索",pressureBands:{light:"轻压带",comfort:"舒适带","above-comfort":"超出舒适带",discomfort:"不适带",high:"过高"}},romNone:"当前无约束限制（90° 内）",guiTitle:"仿真参数控制",folders:{wrap:"缠绕设置（需重建绳索）",cloth:"布料模拟（Cloth）",physics:"物理参数（实时生效）",pose:"人体姿态调整",softTissue:"软组织实验体（代码生成躯干）",perTurn:"逐圈调节（仅单部位螺旋）",pathEdit:"路径编辑（自定义绑法）",nodeInspector:"当前节点",spanInspector:"当前段（跨部位）"},labels:{pattern:"缠绕模式",knot:"收尾绳结",part:"目标部位",turns:"缠绕圈数",from:"起始位置",to:"结束位置",interference:"预紧过盈量",crossFlip:"交叉方向翻转",turnPos:"第 %d 圈位置",turnTight:"第 %d 圈松紧",enablePerTurn:"启用逐圈调节",resetPerTurn:"重置为等距等紧",disablePerTurn:"关闭逐圈调节",ropeRadius:"绳索半径",rebuild:"重建绳索",addRope:"追加一条绳索 (多部位叠加)",clearRopes:"清空所有绳索",tightness:"收紧倍率",friction:"摩擦系数",skinSoftness:"皮肤柔软度",showTension:"显示张力热力图",showPressure:"显示压力热力图",pressureMapMode:"历史压力图（上身）",clothPreset:"布料服装",clothDenier:"丝袜丹尼尔 (D)",clothSheen:"应变光泽/变薄",demoCorset:"演示：束腰布带 + 绳索耦合",measureRom:"测量剩余活动范围",validateReport:"生成验证报告",raiseArm:"预设：抬起左臂",wristsFront:"预设：双手前伸",resetPose:"重置默认姿态",showJointHandles:"显示关节拖拽控件",bodyMode:"躯体来源",tissueTool:"鼠标交互工具",tissueView:"表面可视化",tissueRadius:"作用半径 (m)",tissueStiffness:"软组织弹性刚度",tissueDamping:"阻尼（越低越晃）",tissueBulge:"挤压溢出隆起",tissueCreep:"粘弹性残余勒痕",torsoBust:"体型：胸部丰满度",torsoWaist:"体型：腰围倍率",torsoHips:"体型：臀围倍率",torsoThigh:"体型：大腿围倍率",jiggleImpulse:"一键晃动测试（施加脉冲）",resetTissue:"重置软组织与残痕",gpuCompute:"启用 GPU 加速（WebGPU 计算）",gpuStatus:"当前 GPU 后端",targetFps:"目标帧率 / 物理频率",fpsReadout:"实时帧率",perfReadout:"帧耗时分解",diagRecord:"诊断日志记录",diagMark:"标记当前时刻",pathEditorOn:"路径编辑模式",pathAddMode:"加点模式",newPath:"新建路径",customPath:"自定义绑法库",buildCustom:"添加到场景",decomposeCopy:"当前预设转编辑副本",deleteCustom:"删除所选绑法",exportPath:"导出所选 (.json)",importPath:"导入绑法 (.json)",pathName:"保存名称",saveToLibrary:"保存编辑结果到库",nodePart:"部位",nodeT:"轴向位置 t",nodeTheta:"环绕角 θ (°)",nodeLift:"抬升 lift",nodeTight:"收紧倍率",deleteNode:"删除节点",insertMidpoint:"段中点插点",addTurn:"本段加一圈",reverseSegment:"反转本段绕向",spanSlack:"跨越段松弛",spanTie:"注册连接带",spanCinch:"连接带收紧",pathUndo:"撤销",pathRedo:"重做"},tooltips:{pattern:"选择绳索的缠绕几何路径",knot:"在绳尾拼接模板绳结（仅单部位螺旋缠绕）：云雀结较弱、双半结最牢",part:"单部位缠绕模式下绑定的身体部位",turns:"沿目标部位缠绕的圈数",from:"沿骨骼轴向的起始比例 (0~0.9)",to:"沿骨骼轴向的结束比例 (0.1~1.0)",interference:"绳索初始半径缩减量（米），越大勒得越紧",crossFlip:"镜像交叉缚/龟甲缚的对角走向，翻转交叉处谁在上（仅交叉缚与龟甲缚）",perTurn:"逐圈设置螺旋每圈的轴向位置与松紧倍率（1=全局过盈量）；改圈数/起止后点重置。需重建绳索",ropeRadius:"绳索横截面半径（米）",tightness:"实时缩放绳索静止长度（<1 更紧，>1 更松）",friction:"绳索与皮肤表面的静/动摩擦系数",skinSoftness:"皮肤法向柔顺度，越大勒痕越深",showTension:"按每段绳索应变率显示蓝-绿-红张力热力图",showPressure:"按每段绳索对身体的接触压力显示蓝-绿-红压力热力图（红色 = 9.8 kPa 以上）",showJointHandles:"在 3D 人物关节上显示可拖拽控件，用鼠标直接拖动调整姿势",pathEditor:"手动编辑绳索路径：拖动橙色节点改走向，加点模式下点击身体落点；编辑中的绳暂停模拟",decomposeCopy:"把当前预设（螺旋/交叉/龟甲/真珠等单部位绑法）反解为可编辑的路径副本并存入库"},pathEditor:{hint:`正在编辑：{name}（已暂停模拟）
拖动橙色节点改路径；加点模式下点击身体落点；长按节点后滚轮微调 t，Alt+滚轮调 θ`,newPathName:"自定义路径",copySuffix:"副本"},patterns:{crisscross:"交叉缠绕 (Crisscross)",helix:"螺旋缠绕 (Helix)",figure8_wrists:"双腕 8 字绑 (Figure-8 Wrists)",figure8_thighs:"双腿 8 字绑 (Figure-8 Thighs)",figure8_shins:"双踝 8 字绑 (Figure-8 Ankles)",torso_harness:"躯干交叉束缚 (Torso Harness)",arms_torso:"双臂+躯干连绑 (Arms & Torso)",futomomo:"太股缚 (Futomomo)",shinju:"真珠缚 (Shinju)",takatekote:"高手小手缚 (TK)",hishi:"龟甲缚 (Hishi)",mermaid:"人鱼缚 (Mermaid)",ebi:"海老缚（虾缚）"},knots:{none:"无结（仅重叠收尾）",lark:"云雀结 (Lark’s Head)",hitch:"半结锁 (Half Hitch)",hitch2:"双半结锁 (Two Half Hitches)"},parts:{torso:"躯干",upperArmL:"左上臂",forearmL:"左前臂",upperArmR:"右上臂",forearmR:"右前臂",thighL:"左大腿",shinL:"左小腿",thighR:"右大腿",shinR:"右小腿"},clothPresets:{none:"无布料（纯白模）",corset_band:"束腰/裹胸布带 (Corset)",skirt_wrap:"裹身短裙 (Skirt Wrap)",stockings:"丝袜（紧身）"},pressureMapModes:{off:"关",peak:"峰值",dose:"剂量"},bodyModes:{vrm_soft:"VRM 1:1 细分软组织版（推荐）",vrm:"VRM 原版白模",procedural:"代码生成参数化人台（可调体型）"},tissueTools:{drag:"拖拽皮肤（拉扯+回弹）",poke:"按压皮肤（凹陷+溢出+残痕）",off:"关闭（仅旋转视角）"},tissueViews:{clay:"白模 + 勒痕着暗/微红",softness:"皮下软度/厚度热图",crease:"压痕(红) / 溢出隆起(青)"},targetFpsModes:{60:"60 FPS（标准省电）",120:"120 FPS（高刷丝滑）"},poseKeys:{shoulderL:"左肩外展",shoulderL_fwd:"左肩前屈",elbowL:"左肘弯曲",shoulderL_rot:"左肩旋转（+内旋）",elbowL_rot:"左前臂旋转（+旋前）",shoulderR:"右肩外展",shoulderR_fwd:"右肩前屈",elbowR:"右肘弯曲",shoulderR_rot:"右肩旋转（+内旋）",elbowR_rot:"右前臂旋转（+旋前）",hipL:"左髋屈曲",hipL_abd:"左髋外展（+）/内收",kneeL:"左膝弯曲",hipL_rot:"左髋旋转（+内旋）",hipR:"右髋屈曲",hipR_abd:"右髋外展（+）/内收",kneeR:"右膝弯曲",hipR_rot:"右髋旋转（+内旋）",spine:"脊柱前倾"},jointHandles:{spine:"胸部 · 拖动调整脊柱前倾",shoulderL:"左肘 · 只调左肩外展（蓝点）",shoulderL_fwd:"左肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowL:"左腕 · 拖动弯曲左肘",shoulderR:"右肘 · 只调右肩外展（蓝点）",shoulderR_fwd:"右肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowR:"右腕 · 拖动弯曲右肘",hipL:"左膝 · 只调左髋屈曲（蓝点）",hipL_abd:"左髋外展 · 只调外展/内收（蓝点，膝旁）",kneeL:"左踝 · 拖动弯曲左膝",hipR:"右膝 · 只调右髋屈曲（蓝点）",hipR_abd:"右髋外展 · 只调外展/内收（蓝点，膝旁）",kneeR:"右踝 · 拖动弯曲右膝",shoulderL_rot:"左肩旋转 · 绕上臂轴拖动（紫点）",shoulderR_rot:"右肩旋转 · 绕上臂轴拖动（紫点）",elbowL_rot:"左前臂旋转 · 绕前臂轴拖动（紫点）",elbowR_rot:"右前臂旋转 · 绕前臂轴拖动（紫点）",hipL_rot:"左髋旋转 · 绕大腿轴拖动（紫点）",hipR_rot:"右髋旋转 · 绕大腿轴拖动（紫点）"}},en:{htmlLang:"en",pageTitle:"3D Tie Simulator",appTitle:"3D Tie Physics Simulator",appSubtitle:"XPBD Soft-Skin Contact & Tension",quickDemosTitle:"Showcase Presets",presets:{forearmCrisscross:"Forearm Crisscross",wristsFigure8:"Figure-8 Wrists",thighsFigure8:"Figure-8 Thighs",torsoHelix:"Torso Helix",futomomoPreset:"Futomomo",shinjuPreset:"Shinju",takatekotePreset:"Takatekote (TK)",hishiPreset:"Hishi",mermaidPreset:"Mermaid Tie",ebiPreset:"Ebi (Shrimp)",hogtiePreset:"Hogtie (Combo)"},resetCamera:"Reset View",controlsHint:"Drag joints to pose · Orbit: Left-drag · Pan: Right-drag · Zoom: Scroll",tensionLegendTitle:"Rope Tension Heatmap (Strain)",tensionLow:"0% Slack",tensionMid:"4% Medium",tensionHigh:"8%+ High",pressureLegendTitle:"Rope Pressure Heatmap (Contact Pressure)",pressureLow:"0 kPa Low",pressureMid:"≈4.9 kPa Medium",pressureHigh:"9.8 kPa+ High",collisionWarningTitle:"Limb Penetration Warning",knotTitle:"Knot Status",knotStates:{locked:"Locked","friction-held":"Friction-held",slipping:"Slipping"},romTitle:"Remaining Range of Motion",reportTitle:"Validation Report",report:{overallOk:"Overall: Pass",overallNote:"Overall: Notes",overallWarn:"Overall: Warnings",pressure:"Peak pressure {peak} kPa ({band})",pressureZone:"Historical peak zone {part}: {peak} kPa (dose {dose} kPa·s)",knotLocked:"Knot {kind}: locked ({latched}/{locking})",knotFriction:"Knot {kind}: friction-held only, max slip {slip} mm",knotSlipping:"Knot {kind}: slipping, max slip {slip} mm",knotNone:"No finishing knot: held by friction and binding only",penetration:"Max indentation {mm} mm",tie:"Connector ties: worst residual {mm} mm ({count} ties)",selfCollision:"Self-collision: {a} ↔ {b} · {mm} mm",noRopes:"No ropes in the scene",pressureBands:{light:"light",comfort:"comfort band","above-comfort":"above comfort",discomfort:"discomfort band",high:"high"}},romNone:"No constraint limits movement (within 90°)",guiTitle:"XPBD Tie Simulator",folders:{wrap:"Wrap (requires rebuild)",cloth:"Cloth Simulation",physics:"Physics (live)",pose:"Pose",softTissue:"Soft Tissue Lab (Procedural Torso)",perTurn:"Per-turn tuning (single-part helix only)",pathEdit:"Path Editor (Custom Bindings)",nodeInspector:"Selected Node",spanInspector:"Selected Span (cross-part)"},labels:{pattern:"Pattern",knot:"Finishing Knot",part:"Body Part",turns:"Turns",from:"Start (from)",to:"End (to)",interference:"Interference (m)",crossFlip:"Flip crossing direction",turnPos:"Turn %d position",turnTight:"Turn %d tightness",enablePerTurn:"Enable per-turn tuning",resetPerTurn:"Reset to even spacing",disablePerTurn:"Disable per-turn tuning",ropeRadius:"Rope Radius (m)",rebuild:"Rebuild Rope",addRope:"Add Rope (Multi-Part)",clearRopes:"Clear All Ropes",tightness:"Tightness Scale",friction:"Friction",skinSoftness:"Skin Softness",showTension:"Tension Heatmap",showPressure:"Pressure Heatmap",pressureMapMode:"Pressure Map (on body)",clothPreset:"Garment",clothDenier:"Stocking Denier (D)",clothSheen:"Strain Sheen/Thinning",demoCorset:"Demo: Cinched Corset + Rope",measureRom:"Measure Remaining ROM",validateReport:"Build Validation Report",raiseArm:"Demo: Raise Left Arm",wristsFront:"Demo: Wrists Front",resetPose:"Reset Pose",showJointHandles:"Show Joint Handles",bodyMode:"Body Source",tissueTool:"Surface Tool",tissueView:"Surface Shading",tissueRadius:"Tool Radius (m)",tissueStiffness:"Tissue Stiffness",tissueDamping:"Tissue Damping",tissueBulge:"Volume Bulge",tissueCreep:"Viscoelastic Creep",torsoBust:"Shape: Bust",torsoWaist:"Shape: Waist",torsoHips:"Shape: Hips",torsoThigh:"Shape: Thighs",jiggleImpulse:"Jiggle Test Impulse",resetTissue:"Reset Tissue & Creases",gpuCompute:"GPU Compute (WebGPU)",gpuStatus:"Active GPU Backend",targetFps:"Target Frame Rate",fpsReadout:"Live FPS",perfReadout:"Frame breakdown",diagRecord:"Diagnostic log",diagMark:"Mark this moment",pathEditorOn:"Path Edit Mode",pathAddMode:"Add-Point Mode",newPath:"New Path",customPath:"Custom Binding Library",buildCustom:"Add to Scene",decomposeCopy:"Edit a Copy of Current Preset",deleteCustom:"Delete Selected Binding",exportPath:"Export Selected (.json)",importPath:"Import Binding (.json)",pathName:"Save Name",saveToLibrary:"Save Edited Path to Library",nodePart:"Part",nodeT:"Axial position t",nodeTheta:"Wrap angle θ (°)",nodeLift:"Lift",nodeTight:"Tightness ×",deleteNode:"Delete Node",insertMidpoint:"Insert Midpoint",addTurn:"Add a Turn Here",reverseSegment:"Reverse Segment Winding",spanSlack:"Span slack",spanTie:"Register Tie",spanCinch:"Tie cinch",pathUndo:"Undo",pathRedo:"Redo"},tooltips:{pattern:"Geometric wrapping pattern around the body",knot:"Template knot spliced onto the rope tail (single-part helix only): lark’s head is weaker, two half hitches lock hardest",part:"Target body segment for single-part patterns",turns:"Number of turns along the segment",from:"Normalized start position along segment (0–0.9)",to:"Normalized end position along segment (0.1–1.0)",interference:"Radial pre-tension offset in meters",crossFlip:"Mirror the diagonals of crisscross / hishi, flipping which strand crosses on top (those two patterns only)",perTurn:"Per-turn axial position and tightness multiplier for the helix (1 = global interference). Reset after changing turns or span. Requires rebuild",ropeRadius:"Cross-sectional rope radius in meters",tightness:"Live rest-length multiplier (<1 tighter, >1 looser)",friction:"Surface friction between rope and skin",skinSoftness:"Skin compliance; higher values produce deeper indentation",showTension:"Color rope segments by strain (blue → green → red)",showPressure:"Color rope segments by contact pressure on the body (red = 9.8 kPa and above)",showJointHandles:"Show draggable 3D joint handles on the character for direct posing",pathEditor:"Edit a rope path by hand: drag the orange nodes, or click the body in add-point mode. The rope being edited is paused",decomposeCopy:"Decompose the current preset (single-part patterns: helix, crisscross, hishi, shinju…) into an editable path copy and save it to the library"},pathEditor:{hint:`Editing: {name} (simulation paused)
Drag the orange nodes to reshape; in add-point mode, click the body to drop a point; long-press a node, then wheel = t, Alt+wheel = θ`,newPathName:"Custom path",copySuffix:"copy"},patterns:{crisscross:"Crisscross",helix:"Helix",figure8_wrists:"Figure-8 Wrists",figure8_thighs:"Figure-8 Thighs",figure8_shins:"Figure-8 Ankles",torso_harness:"Torso Harness",arms_torso:"Arms & Torso",futomomo:"Futomomo",shinju:"Shinju",takatekote:"Takatekote (TK)",hishi:"Hishi (Tortoiseshell)",mermaid:"Mermaid Tie",ebi:"Ebi (Shrimp Tie)"},knots:{none:"None (overlap only)",lark:"Lark’s Head",hitch:"Half Hitch",hitch2:"Two Half Hitches"},parts:{torso:"Torso",upperArmL:"Left Upper Arm",forearmL:"Left Forearm",upperArmR:"Right Upper Arm",forearmR:"Right Forearm",thighL:"Left Thigh",shinL:"Left Shin",thighR:"Right Thigh",shinR:"Right Shin"},clothPresets:{none:"None (Base Mesh Only)",corset_band:"Corset Band",skirt_wrap:"Skirt Wrap",stockings:"Stockings (tight)"},pressureMapModes:{off:"Off",peak:"Peak",dose:"Dose"},bodyModes:{vrm_soft:"VRM 1:1 Subdivided Soft-Tissue (Recommended)",vrm:"VRM Original Base Mesh",procedural:"Procedural Parametric Mannequin"},tissueTools:{drag:"Drag Skin (Shear + Bounce)",poke:"Poke Skin (Indent + Bulge + Creep)",off:"Off (Orbit Only)"},tissueViews:{clay:"Clay + Crease AO / Tint",softness:"Subcutaneous Softness Map",crease:"Compression (Red) / Bulge (Cyan)"},targetFpsModes:{60:"60 FPS (Standard)",120:"120 FPS (High Refresh)"},poseKeys:{shoulderL:"L Shoulder Abduct",shoulderL_fwd:"L Shoulder Forward",elbowL:"L Elbow Bend",shoulderL_rot:"L Shoulder Rotation (+internal)",elbowL_rot:"L Forearm Rotation (+pronation)",shoulderR:"R Shoulder Abduct",shoulderR_fwd:"R Shoulder Forward",elbowR:"R Elbow Bend",shoulderR_rot:"R Shoulder Rotation (+internal)",elbowR_rot:"R Forearm Rotation (+pronation)",hipL:"L Hip Flex",hipL_abd:"L Hip Abduct (+)/Adduct",kneeL:"L Knee Bend",hipL_rot:"L Hip Rotation (+internal)",hipR:"R Hip Flex",hipR_abd:"R Hip Abduct (+)/Adduct",kneeR:"R Knee Bend",hipR_rot:"R Hip Rotation (+internal)",spine:"Spine Bend"},jointHandles:{spine:"Chest · Drag to bend spine",shoulderL:"L Elbow · L shoulder abduction only (blue)",shoulderL_fwd:"L Shoulder Flexion only (blue, beside elbow)",elbowL:"L Wrist · Drag to bend L elbow",shoulderR:"R Elbow · R shoulder abduction only (blue)",shoulderR_fwd:"R Shoulder Flexion only (blue, beside elbow)",elbowR:"R Wrist · Drag to bend R elbow",hipL:"L Knee · L hip flexion only (blue)",hipL_abd:"L Hip Abduction only (blue, beside knee)",kneeL:"L Ankle · Drag to bend L knee",hipR:"R Knee · R hip flexion only (blue)",hipR_abd:"R Hip Abduction only (blue, beside knee)",kneeR:"R Ankle · Drag to bend R knee",shoulderL_rot:"L Shoulder Rotation · Drag around the upper arm (violet)",shoulderR_rot:"R Shoulder Rotation · Drag around the upper arm (violet)",elbowL_rot:"L Forearm Rotation · Drag around the forearm (violet)",elbowR_rot:"R Forearm Rotation · Drag around the forearm (violet)",hipL_rot:"L Hip Rotation · Drag around the thigh (violet)",hipR_rot:"R Hip Rotation · Drag around the thigh (violet)"}}};function cT(){try{const i=window.localStorage.getItem(Mg);if(i==="zh"||i==="en")return i}catch{}return"zh"}function hT(i){try{window.localStorage.setItem(Mg,i)}catch{}}const uT={slack:1.05,tie:!1,cinch:1},Bp=1200;function oc(i,t){return i.spans?.[t]??uT}function fu(i,t,e,n,s,r){const o=Math.max(.005,De(i,t)+n+s),a=t*i.length;return i.name==="torso"?r.set(o*1.32*Math.cos(e),a,o*.92*Math.sin(e)):r.set(o*Math.cos(e),a,o*Math.sin(e)),r}function pu(i,t,e){const n=Fe.clamp(t.y/i.length,0,1);let s,r;if(i.name==="torso"){const a=t.x/1.32,l=t.z/.92;s=Math.atan2(l,a),r=Math.hypot(a,l)}else s=Math.atan2(t.z,t.x),r=Math.hypot(t.x,t.z);const o=Math.max(0,(r-De(i,n)-e)/e);return{t:n,theta:s,lift:o}}function Go(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function Js(i,t,e,n,s,r,o){const a=Go(i,t.part),l=t.lift*e+(s?-n*(t.tight??1):r);return fu(a,t.t,t.theta,e,l,o),o.applyMatrix4(a.matrix)}function mu(i,t,e,n,s){const r=[],o=[];let a=[],l=[],c=null;const h=(u,d,f)=>{f&&r.length>0||(r.push(u),o.push(d))};for(let u=0;u<t.nodes.length-1;u++){const d=t.nodes[u],f=t.nodes[u+1],p=u===0;if(d.part===f.part){const x=Go(i,d.part),g=[],m=[];let y=0,S=0;for(;;){const M=d.t+(f.t-d.t)*y,v=d.theta+(f.theta-d.theta)*y,w=d.lift+(f.lift-d.lift)*y,_=(d.tight??1)+((f.tight??1)-(d.tight??1))*y,b=s+w*e,E=w*e-t.interference*_;if(g.push(fu(x,M,v,e,b,new D)),m.push(fu(x,M,v,e,E,new D)),y>=1)break;const T=De(x,M)+e,A=(f.t-d.t)*x.length,R=(f.theta-d.theta)*T*(x.name==="torso"?1.1:1),I=Math.hypot(A,R),C=I>1e-9?n/I:1;if(y=Math.min(1,y+Math.max(.002,C)),++S>4e3)break}for(let M=0;M<g.length;M++)h(g[M].clone().applyMatrix4(x.matrix),m[M].clone().applyMatrix4(x.matrix),!p&&M===0);l=g,a=m,c=x}else{const x=oc(t,u),g=Js(i,d,e,t.interference,!1,s,new D),m=Js(i,f,e,t.interference,!1,s,new D),y=Js(i,d,e,t.interference,!0,s,new D),S=Js(i,f,e,t.interference,!0,s,new D),M=Op(g,m,x.slack,n),v=Op(y,S,1+(x.slack-1)*.35,n),w=Math.floor(Math.min(M.length,v.length)/3);for(let _=0;_<w;_++){const b=new D().fromArray(M,_*3),E=new D().fromArray(v,_*3);h(b,E,!p&&_===0)}l=[],a=[],c=null}}return{resting:r,tight:o,tailLocalTight:a,tailLocalRest:l,tailPart:c}}function Op(i,t,e,n){const s=i.distanceTo(t);if(s<1e-6)return new Float32Array([i.x,i.y,i.z,t.x,t.y,t.z]);const r=s*Math.max(1,e);let o=(r-s)*.6;const a=[],l=c=>{const h=i.clone().add(t).multiplyScalar(.5);h.y-=c;const u=[],d=40;for(let f=0;f<=d;f++){const p=f/d,x=new D().copy(i).multiplyScalar((1-p)*(1-p)).addScaledVector(h,2*(1-p)*p).addScaledVector(t,p*p);u.push(x)}return u};for(let c=0;c<5;c++){a.length=0,a.push(...l(o));let h=0;for(let u=1;u<a.length;u++)h+=a[u].distanceTo(a[u-1]);if(Math.abs(h-r)<.002||h<1e-9)break;o*=r/h}return jn(a,n)}function dT(i,t,e,n,s=2e-4){if(t.nodes.length<2)throw new Error("RopePath needs at least 2 nodes");let r=mu(i,t,e,n,s);if(r.resting.length>Bp){const f=n*(r.resting.length/Bp);r=mu(i,t,e,f,s)}{const f=[];for(let p=0;p<r.tight.length;p++)(p===0||p===r.tight.length-1||r.tight[p].distanceTo(r.tight[f[f.length-1]])>1e-6)&&f.push(p);f.length<r.tight.length&&(r={...r,resting:f.map(p=>r.resting[p]),tight:f.map(p=>r.tight[p])})}const o=f=>{const p=new Float32Array(f.length*3);return f.forEach((x,g)=>{p[g*3]=x.x,p[g*3+1]=x.y,p[g*3+2]=x.z}),p},a=[];for(const f of t.nodes){const p=Go(i,f.part);a.includes(p)||a.push(p)}const l=Go(i,t.nodes[0].part),c=Go(i,t.nodes[t.nodes.length-1].part);let h,u=r.resting,d=r.tight;if(t.knot&&t.knot!=="none"&&r.tailPart&&r.tailLocalTight.length>4){const f=r.tailPart.matrix.clone().invert(),p=d.map(w=>w.clone().applyMatrix4(f)),x=u.map(w=>w.clone().applyMatrix4(f)),g=t.nodes[t.nodes.length-1],m=t.nodes[t.nodes.length-2],y=Math.abs(g.theta-m.theta);Math.abs(g.t-m.t)*r.tailPart.length;const S={from:Math.min(m.t,g.t),to:Math.max(m.t,g.t),turns:Math.max(1,y/(Math.PI*2)),interference:t.interference},M=xg(r.tailPart,S,t.knot,e,n,p,x),v=r.tailPart.matrix;d=M.tight.map(w=>w.clone().applyMatrix4(v)),u=M.rest.map(w=>w.clone().applyMatrix4(v)),h=M.meta}return{restingWorld:o(u),tightWorld:o(d),startPart:l,endPart:c,parts:a,knot:h}}function fT(i,t,e,n=.01){const s=mu(i,t,e,n,2e-4),r=new Float32Array(s.tight.length*3);return s.tight.forEach((o,a)=>{r[a*3]=o.x,r[a*3+1]=o.y,r[a*3+2]=o.z}),r}function kp(i,t){const e=[];return i.version!==1&&e.push(`unsupported version ${i.version}`),(!Array.isArray(i.nodes)||i.nodes.length<2)&&e.push("needs at least 2 nodes"),i.nodes?.forEach((n,s)=>{n.part||e.push(`node ${s}: missing part`),n.t>=0&&n.t<=1||e.push(`node ${s}: t ${n.t} outside [0,1]`),n.lift>=0||e.push(`node ${s}: negative lift`),Number.isFinite(n.theta)||e.push(`node ${s}: theta not finite`)}),i.interference>=0||e.push("negative interference"),e}function pT(i){for(const t of i.nodes)t.t=Fe.clamp(t.t,0,1),t.lift=Math.max(0,t.lift)}function Is(i){return JSON.parse(JSON.stringify(i))}function mT(i,t,e,n){const s=t.pattern??"helix";if(s==="futomomo"||s==="mermaid"||s.startsWith("figure8"))throw new Error(`pattern "${s}" cannot be decomposed into a single-chain path`);const r=yg(i,t,e,n),o=r.startPart,a=o.matrix.clone().invert(),l=2e-4,c=[];for(let x=0;x<r.restingWorld.length;x+=3)c.push(new D(r.restingWorld[x],r.restingWorld[x+1],r.restingWorld[x+2]).applyMatrix4(a));const h=[];let u=0,d=0;c.forEach((x,g)=>{const m=pu(o,x,e);if(g===0)d=m.theta;else{let S=m.theta-u;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;d+=S}u=m.theta;const y=Math.max(0,m.lift-l/e);h.push({part:o.name,t:m.t,theta:d,lift:y,tight:1})});let f=.0015,p=h;for(let x=0;x<8&&(p=gT(h,c,f),!(p.length<=40));x++)f*=1.6;return{version:1,name:"",nodes:p,knot:t.knot&&t.knot!=="none"?t.knot:"none",interference:t.interference}}function gT(i,t,e){if(t.length<=2)return i;const n=new Uint8Array(t.length);n[0]=1,n[t.length-1]=1;const s=[[0,t.length-1]],r=new D,o=new D;for(;s.length>0;){const[l,c]=s.pop();r.subVectors(t[c],t[l]);const h=r.length();let u=0,d=-1;for(let f=l+1;f<c;f++){o.subVectors(t[f],t[l]);const p=h>1e-9?o.cross(r).length()/h:o.length();o.subVectors(t[f],t[l]),p>u&&(u=p,d=f)}d>=0&&u>e&&(n[d]=1,s.push([l,d],[d,c]))}const a=[];for(let l=0;l<i.length;l++)n[l]&&a.push(i[l]);return a}const zp=["crisscross","helix","figure8_wrists","figure8_thighs","figure8_shins","torso_harness","arms_torso","futomomo","shinju","takatekote","hishi","mermaid","ebi"],Vp=["none","corset_band","skirt_wrap","stockings"],_T=[20,40,80,120],Hp=["off","peak","dose"],Gp=["none","lark","hitch","hitch2"],Wp=["vrm_soft","vrm","procedural"],Xp=["drag","poke","off"],qp=["clay","softness","crease"],$p=["60","120"];function ns(i,t,e){const n={};for(const s of t)n[e[s]??s]=s;i.options(n)}function xT(i,t,e,n="zh"){const s=new sd({title:Ae[n].guiTitle}),r=[],o=s.addFolder(Ae[n].folders.softTissue),a=o.add(i,"bodyMode",Wp).onChange(e.onBodyModeChange),l=o.add(i,"gpuCompute").onChange(e.onTissueParamChange),c=o.add(i,"targetFps",$p).onChange(e.onTissueParamChange),h=o.add(i,"gpuStatus").disable(),u=o.add(i,"fpsReadout").disable(),d=o.add(i,"perfReadout").disable(),f=o.add(i,"diagRecord").onChange(kt=>e.onDiagToggle(kt)),p=o.add({diagMark:e.onDiagMark},"diagMark"),x=o.add(i,"tissueTool",Xp).onChange(e.onTissueParamChange),g=o.add(i,"tissueView",qp).onChange(e.onTissueParamChange),m=o.add(i,"tissueRadius",.025,.14,.005).onChange(e.onTissueParamChange),y=o.add(i,"tissueStiffness",.25,2,.05).onChange(e.onTissueParamChange),S=o.add(i,"tissueDamping",.05,.8,.02).onChange(e.onTissueParamChange),M=o.add(i,"tissueBulge",0,1.5,.05).onChange(e.onTissueParamChange),v=o.add(i,"tissueCreep",0,2,.05).onChange(e.onTissueParamChange),w=o.add(i,"torsoBust",.5,1.6,.05).onChange(e.onTorsoShapeChange),_=o.add(i,"torsoWaist",.75,1.35,.05).onChange(e.onTorsoShapeChange),b=o.add(i,"torsoHips",.75,1.35,.05).onChange(e.onTorsoShapeChange),E=o.add(i,"torsoThigh",.75,1.35,.05).onChange(e.onTorsoShapeChange),T=o.add({jiggleImpulse:e.onJiggleImpulse},"jiggleImpulse"),A=o.add({resetTissue:e.onResetTissue},"resetTissue"),R=s.addFolder(Ae[n].folders.wrap),I=R.add(i,"pattern",zp);I.onChange(()=>e.onPatternChange());const C=R.add(i,"knot",Gp);C.onChange(()=>e.onRebuild());const P=R.add(i,"part",t),N=R.add(i,"turns",1,8,1);N.onChange(()=>W());const U=R.add(i,"from",0,.9,.01),O=R.add(i,"to",.1,1,.01),k=R.add(i,"interference",0,.006,5e-4),H=R.add(i,"crossFlip").onChange(()=>e.onRebuild()),V=R.addFolder(Ae[n].folders.perTurn),X=[],st=kt=>{const j=Math.max(1,Math.round(i.turns)),Me=i.turnTight;i.turnPos=Array.from({length:j},(Xe,Mn)=>i.from+(i.to-i.from)*((Mn+.5)/j)),i.turnTight=Array.from({length:j},(Xe,Mn)=>kt&&Me[Mn]!==void 0?Me[Mn]:1)};function W(){for(const Mn of X)Mn.destroy();X.length=0;const kt=Ae[Bs],j=Math.round(i.turns);if(i.turnPos.length!==j||i.turnTight.length!==j||j<1)return;const Me=i.turnPos,Xe=i.turnTight;for(let Mn=0;Mn<j;Mn++)X.push(V.add(Me,String(Mn),.02,.98,.005).name(kt.labels.turnPos.replace("%d",String(Mn+1))),V.add(Xe,String(Mn),0,2,.05).name(kt.labels.turnTight.replace("%d",String(Mn+1))))}const Z=V.add({enablePerTurn(){st(!1),W(),e.onRebuild()}},"enablePerTurn"),ct=V.add({resetPerTurn(){st(!0),W(),e.onRebuild()}},"resetPerTurn"),wt=V.add({disablePerTurn(){i.turnPos=[],i.turnTight=[],W(),e.onRebuild()}},"disablePerTurn"),dt=R.add(i,"ropeRadius",.002,.012,.001),ut=R.add({rebuild:e.onRebuild},"rebuild"),Lt=R.add({addRope:e.onAddRope},"addRope"),Pt=R.add({clearRopes:e.onClearRopes},"clearRopes"),zt=R.add({measureRom:e.onMeasureRom},"measureRom"),jt=R.add({validateReport:e.onValidate},"validateReport"),Bt=s.addFolder(Ae[n].folders.cloth),te=Bt.add(i,"clothPreset",Vp).onChange(e.onClothChange),rt=Bt.add(i,"clothDenier",_T).onChange(e.onClothChange),ot=Bt.add(i,"clothSheen",0,1,.05).onChange(e.onDisplayChange),pt=Bt.add({demoCorset:e.onDemoCorset},"demoCorset"),xt=s.addFolder(Ae[n].folders.physics),vt=xt.add(i,"tightness",.7,1.05,.005).onChange(e.onSimParamChange),$=xt.add(i,"friction",0,1.2,.05).onChange(e.onSimParamChange),mt=xt.add(i,"skinSoftness",0,3,.1).onChange(e.onSimParamChange),_t=xt.add(i,"showTension").onChange(e.onDisplayChange),z=xt.add(i,"showPressure").onChange(e.onDisplayChange),Nt=xt.add(i,"pressureMapMode",Hp).onChange(e.onDisplayChange),Et=s.addFolder(Ae[n].folders.pose),Vt=Et.add(i,"showJointHandles").onChange(e.onDisplayChange);r.push(Vt);const ft=[];for(const kt of Object.keys(i.pose)){const j=Zr[kt]??{min:-1.6,max:1.6},Me=Et.add(i.pose,kt,j.min,j.max,.01);ft.push({key:kt,ctrl:Me}),r.push(Me)}const Zt=Et.add({raiseArm(){i.pose.shoulderL=.6,i.pose.shoulderL_fwd=.5,i.pose.elbowL=1;for(const kt of ft)kt.ctrl.updateDisplay()}},"raiseArm"),Tt=Et.add({wristsFront(){for(const kt of Object.keys(i.pose))i.pose[kt]=0;i.pose.shoulderL=.05,i.pose.shoulderL_fwd=.75,i.pose.elbowL=1.15,i.pose.shoulderR=.05,i.pose.shoulderR_fwd=.75,i.pose.elbowR=1.15;for(const kt of ft)kt.ctrl.updateDisplay()}},"wristsFront"),It=Et.add({reset(){for(const kt of Object.keys(i.pose))i.pose[kt]=0;i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45;for(const kt of ft)kt.ctrl.updateDisplay()}},"reset"),B="silkcord.customPaths.v1";let L=(()=>{try{const kt=localStorage.getItem(B);if(!kt)return[];const j=JSON.parse(kt);return Array.isArray(j)?j.filter(Me=>kp(Me).length===0):[]}catch{return[]}})();const Y=()=>{try{localStorage.setItem(B,JSON.stringify(L))}catch{}},ht=s.addFolder(Ae[n].folders.pathEdit),at=ht.add(i,"pathEditorOn").onChange(kt=>e.onTogglePathEditor(kt)),St=ht.add(i,"pathAddMode").onChange(kt=>e.onPathAddMode(kt)),bt=ht.add({newPath:e.onNewCustomPath},"newPath"),tt=ht.add({decomposeCopy:e.onDecomposeCopy},"decomposeCopy");let et;const Mt=()=>{const kt=L.map(Me=>Me.name);kt.includes(i.customPathName)||(i.customPathName=kt[0]??"");const j={};for(const Me of kt)j[Me]=Me;et.options(kt.length>0?j:{"":""}),et.updateDisplay()};et=ht.add(i,"customPathName",[""]);const G=()=>L.find(kt=>kt.name===i.customPathName),lt=ht.add({buildCustom(){const kt=G();kt&&e.onBuildCustomPath(Is(kt))}},"buildCustom"),nt=ht.add({deleteCustom(){L=L.filter(kt=>kt.name!==i.customPathName),Y(),Mt()}},"deleteCustom"),Rt=ht.add({exportPath(){const kt=G();if(!kt)return;const j=URL.createObjectURL(new Blob([JSON.stringify(kt,null,1)],{type:"application/json"})),Me=document.createElement("a");Me.href=j,Me.download=`${kt.name}.ropepath.json`,Me.click(),URL.revokeObjectURL(j)}},"exportPath"),yt=document.createElement("input");yt.type="file",yt.accept=".json,application/json",yt.style.display="none",document.body.appendChild(yt);const gt=kt=>{const j=Is(kt),Me=L.findIndex(Xe=>Xe.name===j.name);Me>=0?L[Me]=j:L.push(j),i.customPathName=j.name,Y(),Mt()};yt.addEventListener("change",async()=>{const kt=yt.files?.[0];if(yt.value="",!!kt)try{const j=JSON.parse(await kt.text());kp(j).length===0&&gt(j)}catch{}});const qt=ht.add({importPath(){yt.click()}},"importPath"),ie=ht.add(i,"pathNameField"),At=ht.add({saveToLibrary:e.onPathSaveRequest},"saveToLibrary"),Yt=ht.add({pathUndo:e.onPathUndo},"pathUndo"),se=ht.add({pathRedo:e.onPathRedo},"pathRedo");Mt();const Ct=ht.addFolder(Ae[n].folders.nodeInspector),pe=Ct.add(i,"nodePartLabel").disable(),Ce=Ct.add(i,"nodeT",0,1,.005).onChange(()=>e.onPathNodeEdit({t:i.nodeT})),Pn=Ct.add(i,"nodeThetaDeg",-2880,2880,1).onChange(()=>e.onPathNodeEdit({theta:i.nodeThetaDeg*Math.PI/180})),Xi=Ct.add(i,"nodeLift",0,3,.05).onChange(()=>e.onPathNodeEdit({lift:i.nodeLift})),qi=Ct.add(i,"nodeTight",0,2,.05).onChange(()=>e.onPathNodeEdit({tight:i.nodeTight})),cc=Ct.add({deleteNode:e.onPathDeleteNode},"deleteNode"),ha=Ct.add({insertMidpoint:e.onPathInsertMidpoint},"insertMidpoint"),ua=Ct.add({addTurn:e.onPathAddTurn},"addTurn"),$i=Ct.add({reverseSegment:e.onPathReverseSegment},"reverseSegment"),ms=ht.addFolder(Ae[n].folders.spanInspector),ao=ms.add(i,"spanSlack",1,1.3,.01).onChange(()=>e.onPathSpanEdit({slack:i.spanSlack})),lo=ms.add(i,"spanTie").onChange(()=>e.onPathSpanEdit({tie:i.spanTie})),Us=ms.add(i,"spanCinch",.7,1,.01).onChange(()=>e.onPathSpanEdit({cinch:i.spanCinch})),co=[at,St,et,ie,pe,Ce,Pn,Xi,qi,ao,lo,Us];r.push(...co),r.push(I,C,P,N,U,O,k,H,Z,ct,wt,dt,te,rt,ot,vt,$,mt,_t,z,Nt,a,l,c,h,u,d,f,p,x,g,m,y,S,M,v,w,_,b,E);let Bs=n,gs=null,da=!1;const or=kt=>{Bs=kt;const j=Ae[kt];s.title(j.guiTitle),R.title(j.folders.wrap),Bt.title(j.folders.cloth),xt.title(j.folders.physics),Et.title(j.folders.pose),o.title(j.folders.softTissue),a.name(j.labels.bodyMode),l.name(j.labels.gpuCompute),c.name(j.labels.targetFps),h.name(j.labels.gpuStatus),u.name(j.labels.fpsReadout),d.name(j.labels.perfReadout),f.name(j.labels.diagRecord),p.name(j.labels.diagMark),x.name(j.labels.tissueTool),g.name(j.labels.tissueView),m.name(j.labels.tissueRadius),y.name(j.labels.tissueStiffness),S.name(j.labels.tissueDamping),M.name(j.labels.tissueBulge),v.name(j.labels.tissueCreep),w.name(j.labels.torsoBust),_.name(j.labels.torsoWaist),b.name(j.labels.torsoHips),E.name(j.labels.torsoThigh),T.name(j.labels.jiggleImpulse),A.name(j.labels.resetTissue),I.name(j.labels.pattern),C.name(j.labels.knot),P.name(j.labels.part),N.name(j.labels.turns),U.name(j.labels.from),O.name(j.labels.to),k.name(j.labels.interference),H.name(j.labels.crossFlip),V.title(j.folders.perTurn),Z.name(j.labels.enablePerTurn),ct.name(j.labels.resetPerTurn),wt.name(j.labels.disablePerTurn),dt.name(j.labels.ropeRadius),ut.name(j.labels.rebuild),Lt.name(j.labels.addRope),Pt.name(j.labels.clearRopes),zt.name(j.labels.measureRom),jt.name(j.labels.validateReport),te.name(j.labels.clothPreset),rt.name(j.labels.clothDenier),ot.name(j.labels.clothSheen),pt.name(j.labels.demoCorset),vt.name(j.labels.tightness),$.name(j.labels.friction),mt.name(j.labels.skinSoftness),_t.name(j.labels.showTension),z.name(j.labels.showPressure),Nt.name(j.labels.pressureMapMode),ns(Nt,Hp,j.pressureMapModes),Zt.name(j.labels.raiseArm),Tt.name(j.labels.wristsFront),It.name(j.labels.resetPose),Vt.name(j.labels.showJointHandles),ht.title(j.folders.pathEdit),Ct.title(j.folders.nodeInspector),ms.title(j.folders.spanInspector),at.name(j.labels.pathEditorOn),St.name(j.labels.pathAddMode),bt.name(j.labels.newPath),tt.name(j.labels.decomposeCopy),et.name(j.labels.customPath),lt.name(j.labels.buildCustom),nt.name(j.labels.deleteCustom),Rt.name(j.labels.exportPath),qt.name(j.labels.importPath),ie.name(j.labels.pathName),At.name(j.labels.saveToLibrary),Yt.name(j.labels.pathUndo),se.name(j.labels.pathRedo),pe.name(j.labels.nodePart),Ce.name(j.labels.nodeT),Pn.name(j.labels.nodeTheta),Xi.name(j.labels.nodeLift),qi.name(j.labels.nodeTight),cc.name(j.labels.deleteNode),ha.name(j.labels.insertMidpoint),ua.name(j.labels.addTurn),$i.name(j.labels.reverseSegment),ao.name(j.labels.spanSlack),lo.name(j.labels.spanTie),Us.name(j.labels.spanCinch),at.domElement.title=j.tooltips.pathEditor,tt.domElement.title=j.tooltips.decomposeCopy,ns(I,zp,j.patterns),ns(C,Gp,j.knots),ns(P,[...gs??t],j.parts),da?P.disable():P.enable(),ns(te,Vp,j.clothPresets),ns(a,Wp,j.bodyModes),ns(x,Xp,j.tissueTools),ns(g,qp,j.tissueViews),ns(c,$p,j.targetFpsModes);for(const Me of ft)Me.ctrl.name(j.poseKeys[Me.key]??Me.key);I.domElement.title=j.tooltips.pattern,C.domElement.title=j.tooltips.knot,P.domElement.title=j.tooltips.part,N.domElement.title=j.tooltips.turns,U.domElement.title=j.tooltips.from,O.domElement.title=j.tooltips.to,k.domElement.title=j.tooltips.interference,H.domElement.title=j.tooltips.crossFlip,V.domElement.title=j.tooltips.perTurn,dt.domElement.title=j.tooltips.ropeRadius,vt.domElement.title=j.tooltips.tightness,$.domElement.title=j.tooltips.friction,mt.domElement.title=j.tooltips.skinSoftness,_t.domElement.title=j.tooltips.showTension,z.domElement.title=j.tooltips.showPressure,Vt.domElement.title=j.tooltips.showJointHandles,W()};return or(n),{gui:s,setLang:or,updateDisplay:()=>{for(const kt of r)kt.updateDisplay();for(const kt of X)kt.updateDisplay()},updateGpuStatusDisplay:()=>{h.updateDisplay(),u.updateDisplay(),d.updateDisplay()},setPartConstraints:(kt,j)=>{gs=kt,da=j,or(Bs)},setTorsoShapeEnabled:kt=>{for(const j of[w,_,b,E])kt?j.enable():j.disable()},addCustomPath:kt=>{gt(kt)},setEditorSelection:(kt,j)=>{const Me=Ae[Bs];if(j&&kt.nodeIndex>=0&&kt.nodeIndex<j.nodes.length){const Xe=j.nodes[kt.nodeIndex];i.nodePartLabel=Me.parts[Xe.part]??Xe.part,i.nodeT=Xe.t,i.nodeThetaDeg=Xe.theta*180/Math.PI,i.nodeLift=Xe.lift,i.nodeTight=Xe.tight??1}if(j&&kt.segmentIndex>=0&&kt.segmentIndex<j.nodes.length-1){const Xe=oc(j,kt.segmentIndex);i.spanSlack=Xe.slack,i.spanTie=Xe.tie,i.spanCinch=Xe.cinch}!i.pathNameField&&j&&(i.pathNameField=j.name);for(const Xe of co)Xe.updateDisplay()}}}const yT={futomomoPreset:"futomomo",shinjuPreset:"shinju",takatekotePreset:"takatekote",hishiPreset:"hishi",mermaidPreset:"mermaid",ebiPreset:"ebi"},Yp=["forearmCrisscross","wristsFigure8","thighsFigure8","torsoHelix","futomomoPreset","shinjuPreset","takatekotePreset","hishiPreset","mermaidPreset","ebiPreset","hogtiePreset"];function vT(i,t){for(const n of Object.keys(i.pose))i.pose[n]=0;const e=yT[t];if(e){const n=gg[e];i.pattern=e,i.part=n.fixedPart??n.allowedParts?.[0]??i.part,n.turns!==void 0&&(i.turns=n.turns),n.from!==void 0&&(i.from=n.from),n.to!==void 0&&(i.to=n.to),Object.assign(i.pose,_g(n,i.part));return}switch(t){case"hogtiePreset":i.pose.shoulderL=-.05,i.pose.shoulderR=-.05,i.pose.shoulderL_fwd=-.5,i.pose.shoulderR_fwd=-.5,i.pose.shoulderL_rot=.3,i.pose.shoulderR_rot=.3,i.pose.elbowL=2,i.pose.elbowR=2,i.pose.hipL=.25,i.pose.hipR=.25,i.pose.kneeL=2,i.pose.kneeR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"forearmCrisscross":i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45,i.pattern="crisscross",i.part="forearmL",i.turns=3,i.from=.2,i.to=.8;break;case"wristsFigure8":i.pose.shoulderL=-.2,i.pose.shoulderL_fwd=.5,i.pose.shoulderL_rot=.5,i.pose.elbowL=2,i.pose.shoulderR=-.2,i.pose.shoulderR_fwd=.5,i.pose.shoulderR_rot=.5,i.pose.elbowR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"thighsFigure8":i.pose.hipL=-.12,i.pose.hipR=-.12,i.pattern="figure8_thighs",i.part="thighL",i.turns=3,i.from=.25,i.to=.75;break;case"torsoHelix":i.pose.shoulderL=.45,i.pose.shoulderR=.45,i.pattern="helix",i.part="torso",i.turns=4,i.from=.15,i.to=.85;break}}function MT(i,t,e){let n=i,s="forearmCrisscross",r=t?"tension":null,o=null;const a=document.createElement("div");a.className="hud-top-left";const l=document.createElement("div");l.className="hud-card";const c=document.createElement("div");c.className="hud-header";const h=document.createElement("div"),u=document.createElement("h1");u.className="hud-title";const d=document.createElement("p");d.className="hud-subtitle",h.append(u,d);const f=document.createElement("div");f.className="lang-switch";const p=document.createElement("button");p.type="button",p.className="lang-btn",p.textContent="中文",p.addEventListener("click",()=>e.onLangChange("zh"));const x=document.createElement("button");x.type="button",x.className="lang-btn",x.textContent="EN",x.addEventListener("click",()=>e.onLangChange("en")),f.append(p,x),c.append(h,f);const g=document.createElement("p");g.className="hud-section-label",g.style.marginTop="10px";const m=document.createElement("div");m.className="preset-grid";const y=new Map;for(const ut of Yp){const Lt=document.createElement("button");Lt.type="button",Lt.className="preset-btn",Lt.addEventListener("click",()=>e.onSelectPreset(ut)),m.appendChild(Lt),y.set(ut,Lt)}l.append(c,g,m),a.appendChild(l);const S=document.createElement("div");S.className="hud-bottom-left";const M=document.createElement("div");M.className="tension-legend";const v=document.createElement("div");v.className="hud-section-label",v.style.marginBottom="2px";const w=document.createElement("div");w.className="tension-bar";const _=document.createElement("div");_.className="tension-ticks";const b=document.createElement("span"),E=document.createElement("span"),T=document.createElement("span");_.append(b,E,T),M.append(v,w,_);const A=document.createElement("div");A.className="hud-toolbar";const R=document.createElement("span");R.className="hud-controls-hint";const I=document.createElement("button");I.type="button",I.className="hud-action-btn",I.addEventListener("click",e.onResetCamera),A.append(R,I);const C=document.createElement("div");C.className="hidden",C.style.cssText="background:rgba(160,30,30,0.88);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let P=null;const N=document.createElement("div");N.className="hidden",N.style.cssText="color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let U=null;const O=document.createElement("div");O.className="hidden",O.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let k=null;const H=document.createElement("div");H.className="hidden",H.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let V=null;const X=document.createElement("div");X.className="hidden",X.style.cssText="background:rgba(146,64,14,0.92);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;",S.append(C,N,O,H,X,M,A),document.body.append(a,S);function st(){V?(X.classList.remove("hidden"),X.textContent=V):(X.classList.add("hidden"),X.textContent="")}function W(){k&&k.length>0?(H.classList.remove("hidden"),H.textContent=`${Ae[n].reportTitle}
${k.join(`
`)}`):H.classList.add("hidden")}function Z(){U&&U.length>0?(O.classList.remove("hidden"),O.textContent=`${Ae[n].romTitle}
${U.join(`
`)}`):O.classList.add("hidden")}function ct(){const ut=Ae[n];if(P){N.classList.remove("hidden");const Lt=P.state==="locked"?"rgba(24,110,52,0.88)":P.state==="slipping"?"rgba(160,30,30,0.88)":"rgba(150,105,20,0.88)";N.style.background=Lt;const Pt=ut.knots[P.kind]??P.kind,zt=ut.knotStates[P.state]??P.state;N.textContent=`🪢 ${ut.knotTitle}: ${Pt} · ${zt} (${P.latchedLocking}/${P.lockingPairs})`+(P.maxSlipMm>.05?` · max slip ${P.maxSlipMm.toFixed(1)} mm`:"")}else N.classList.add("hidden")}function wt(){const ut=Ae[n];if(o){C.classList.remove("hidden");const Lt=Pt=>ut.parts[Pt]??Pt;C.textContent=`⚠ ${ut.collisionWarningTitle}: ${Lt(o.a)} ↔ ${Lt(o.b)} · ${o.depthMm.toFixed(0)} mm`}else C.classList.add("hidden")}function dt(){const ut=Ae[n];document.documentElement.lang=ut.htmlLang,document.title=ut.pageTitle,u.textContent=ut.appTitle,d.textContent=ut.appSubtitle,p.classList.toggle("active",n==="zh"),x.classList.toggle("active",n==="en"),g.textContent=ut.quickDemosTitle;for(const Lt of Yp){const Pt=y.get(Lt);Pt.textContent=ut.presets[Lt],Pt.classList.toggle("active",s===Lt)}M.classList.toggle("hidden",r===null),r==="pressure"?(v.textContent=ut.pressureLegendTitle,b.textContent=ut.pressureLow,E.textContent=ut.pressureMid,T.textContent=ut.pressureHigh):(v.textContent=ut.tensionLegendTitle,b.textContent=ut.tensionLow,E.textContent=ut.tensionMid,T.textContent=ut.tensionHigh),R.textContent=ut.controlsHint,I.textContent=ut.resetCamera,wt(),ct(),Z(),W()}return dt(),{setLang(ut){ut!==n&&(n=ut,dt())},setActivePreset(ut){s=ut,dt()},setTensionVisible(ut){r=ut?"tension":r==="tension"?null:r,dt()},setPressureVisible(ut){r=ut?"pressure":r==="pressure"?null:r,dt()},setCollisionWarning(ut){o=ut,wt()},setKnotStatus(ut){P=ut,ct()},setRomReport(ut){U=ut,Z()},setValidationReport(ut){k=ut,W()},setEditorHint(ut){V=ut,st()},destroy(){a.remove(),S.remove()}}}const ST=[{id:"spine",controlBone:"J_Bip_C_Spine",endBone:"J_Bip_C_UpperChest"},{id:"shoulderL",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm"},{id:"shoulderL_fwd",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_LowerArm",offset:[0,0,.095]},{id:"elbowL",controlBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand"},{id:"shoulderR",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm"},{id:"shoulderR_fwd",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_LowerArm",offset:[0,0,.095]},{id:"elbowR",controlBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand"},{id:"hipL",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg"},{id:"hipL_abd",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",baseBone:"J_Bip_L_LowerLeg",offset:[.095,0,0]},{id:"kneeL",controlBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot"},{id:"hipR",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg"},{id:"hipR_abd",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",baseBone:"J_Bip_R_LowerLeg",offset:[.095,0,0]},{id:"kneeR",controlBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot"}],bT=3718648,wT=10980346,TT=16498468,ET=16347926,AT=[{id:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",baseBone:"J_Bip_L_LowerArm",partName:"upperArmL",offset:[0,.075,0]},{id:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",baseBone:"J_Bip_R_LowerArm",partName:"upperArmR",offset:[0,.075,0]},{id:"elbowL_rot",boneName:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_Hand",partName:"forearmL",offset:[0,0,.095]},{id:"elbowR_rot",boneName:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_Hand",partName:"forearmR",offset:[0,0,.095]},{id:"hipL_rot",boneName:"J_Bip_L_UpperLeg",baseBone:"J_Bip_L_LowerLeg",partName:"thighL",offset:[0,0,.105]},{id:"hipR_rot",boneName:"J_Bip_R_UpperLeg",baseBone:"J_Bip_R_LowerLeg",partName:"thighR",offset:[0,0,.105]}];function RT(i){const{scene:t,camera:e,domElement:n,orbitControls:s,body:r,pose:o,onPoseChange:a}=i;let l=i.initialLang,c=!0,h=null,u=null,d=null,f=null,p=0,x=0,g=!1;const m=450,y=new oi;y.name="JointControlHandles",t.add(y);const S=new er(.042,12,12),M=new er(.017,16,16),v=new zu(.022,.028,24),w=new Yn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),_=[],b=[],E=new Map,T=[...ST.map(rt=>({spec:rt,baseColor:bT})),...AT.map(rt=>({spec:{id:rt.id,controlBone:rt.boneName,endBone:rt.baseBone},twist:rt,baseColor:wT}))];for(const{spec:rt,twist:ot,baseColor:pt}of T){const xt=new oi,vt=new Yn({color:pt,transparent:!0,opacity:.78,depthTest:!1,depthWrite:!1}),$=new Yn({color:16777215,transparent:!0,opacity:.65,side:qn,depthTest:!1,depthWrite:!1}),mt=new Ue(S,w);mt.renderOrder=997;const _t=new Ue(M,vt);_t.renderOrder=999;const z=new Ue(v,$);z.renderOrder=998,xt.add(mt,z,_t),y.add(xt);const Nt={spec:rt,twist:ot,baseColor:pt,group:xt,hitMesh:mt,dotMesh:_t,ringMesh:z,dotMat:vt,ringMat:$};_.push(Nt),b.push(mt),E.set(mt,Nt)}const A=document.createElement("div");A.className="joint-tooltip",A.style.display="none",document.body.appendChild(A);const R=new qu,I=new Jt,C=new Xn,P=new D,N=new D,U=new D,O=new Qt,k=new D;let H=null;const V=rt=>((rt+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function X(rt,ot){return k.copy(ot).sub(rt.axisOrigin),Math.atan2(k.dot(rt.v),k.dot(rt.u))}function st(rt){const ot=rt.twist,pt=Gw(ot.id),xt=r.parts.find(ft=>ft.name===ot.partName);if(!pt||!xt)return;const vt=r.getBoneWorldPosition(ot.boneName,new D),$=new D(0,1,0).transformDirection(xt.matrix).normalize(),mt=rt.group.position,_t=mt.clone().sub(vt);_t.addScaledVector($,-_t.dot($)),_t.lengthSq()<1e-8&&_t.set(1,0,0),_t.normalize();const z=new D().crossVectors($,_t).normalize(),Nt={x:new D(1,0,0),y:new D(0,1,0),z:new D(0,0,1)}[pt.axis];r.getBoneWorldQuaternion(ot.boneName,O);const Et=Nt.clone().applyQuaternion(O),Vt=Math.sign(Et.dot($))||1;H={axisOrigin:vt,axisDir:$,u:_t,v:z,startAngle:0,startValue:o[ot.id]??0,signFactor:Vt/pt.sign},H.startAngle=X(H,mt),C.setFromNormalAndCoplanarPoint($,vt)}function W(rt,ot){const pt=n.getBoundingClientRect();I.x=(rt-pt.left)/pt.width*2-1,I.y=-((ot-pt.top)/pt.height)*2+1}function Z(rt,ot,pt){const xt=Ae[l].jointHandles;A.textContent=xt[rt.spec.id]??rt.spec.id,A.style.left=`${ot+14}px`,A.style.top=`${pt+14}px`,A.style.display="block"}function ct(){A.style.display="none"}const wt=new D;function dt(rt){const ot=Ae[l].jointHandles,pt=(o[rt.spec.id]??0)*180/Math.PI;A.textContent=`${ot[rt.spec.id]??rt.spec.id} · ${pt.toFixed(0)}°`,wt.copy(rt.group.position).project(e);const xt=n.getBoundingClientRect();A.style.left=`${xt.left+(wt.x+1)/2*xt.width+14}px`,A.style.top=`${xt.top+(1-wt.y)/2*xt.height+14}px`,A.style.display="block"}function ut(){for(const rt of _)rt===u||rt===d?(rt.dotMat.color.setHex(ET),rt.dotMat.opacity=1,rt.ringMat.opacity=.95,rt.group.scale.setScalar(1.32)):rt===h?(rt.dotMat.color.setHex(TT),rt.dotMat.opacity=.95,rt.ringMat.opacity=.9,rt.group.scale.setScalar(1.25)):(rt.dotMat.color.setHex(rt.baseColor),rt.dotMat.opacity=.78,rt.ringMat.opacity=.65,rt.group.scale.setScalar(1))}function Lt(rt,ot){if(!c)return null;W(rt,ot),R.setFromCamera(I,e);const pt=R.intersectObjects(b,!1);if(pt.length===0)return null;for(const xt of pt){const vt=E.get(xt.object);if(vt&&!vt.twist)return vt}return E.get(pt[0].object)??null}const Pt=rt=>{if(rt.button!==0||!c)return;const ot=Lt(rt.clientX,rt.clientY);if(!ot){d&&(d=null,ut(),ct());return}rt.stopImmediatePropagation(),d&&d!==ot&&(d=null),u=ot,h=ot,s.enabled=!1,n.style.cursor="grabbing",p=rt.clientX,x=rt.clientY,g=!1,f&&clearTimeout(f),f=setTimeout(()=>{u===ot&&!g&&(d=ot,ut(),dt(ot))},m),ot.twist?st(ot):(H=null,e.getWorldDirection(N),C.setFromNormalAndCoplanarPoint(N,ot.group.position)),ut(),Z(ot,rt.clientX,rt.clientY)},zt=rt=>{if(u){if(Math.hypot(rt.clientX-p,rt.clientY-x)>5&&(g=!0),W(rt.clientX,rt.clientY),R.setFromCamera(I,e),R.ray.intersectPlane(C,P))if(u.twist&&H){const pt=V(X(H,P)-H.startAngle),xt=Zr[u.twist.id]??{min:-1.6,max:1.6};o[u.twist.id]=Fe.clamp(H.startValue+pt*H.signFactor,xt.min,xt.max),a()}else r.getBoneWorldPosition(u.spec.endBone,U),k.copy(P).sub(u.group.position).add(U),r.solveKeyPoint(u.spec.id,u.spec.controlBone,u.spec.endBone,k,o),a();Z(u,rt.clientX,rt.clientY);return}if(!c||rt.target!==n){h&&(h=null,n.style.cursor="",ct(),ut());return}const ot=Lt(rt.clientX,rt.clientY);ot!==h&&(h=ot,ut()),ot?(n.style.cursor="grab",Z(ot,rt.clientX,rt.clientY)):(n.style.cursor="",ct())},jt=()=>{f&&(clearTimeout(f),f=null),u&&(u=null,H=null,s.enabled=!0,n.style.cursor=h?"grab":"",d?dt(d):h||ct(),ut())},Bt=rt=>{const ot=u??d;if(!ot||!c)return;rt.preventDefault(),rt.stopImmediatePropagation();const pt=ot.spec.id,xt=Zr[pt]??{min:-1.6,max:1.6},vt=(rt.deltaY>0?-1:1)*(rt.shiftKey?.004:.02);o[pt]=Fe.clamp((o[pt]??0)+vt,xt.min,xt.max),a(),dt(ot)},te=rt=>{rt.key==="Escape"&&d&&(d=null,ut(),ct())};return n.addEventListener("pointerdown",Pt,!0),n.addEventListener("wheel",Bt,{capture:!0,passive:!1}),window.addEventListener("pointermove",zt),window.addEventListener("pointerup",jt),window.addEventListener("pointercancel",jt),window.addEventListener("keydown",te),{setVisible(rt){c=rt,y.visible=rt,rt||(u&&jt(),d=null,h=null,n.style.cursor="",ct(),ut())},setLang(rt){l=rt},update(){if(c)for(const rt of _)rt.twist?(r.getBoneWorldPosition(rt.twist.baseBone,U),r.getBoneWorldQuaternion(rt.twist.boneName,O),k.set(...rt.twist.offset).applyQuaternion(O),rt.group.position.copy(U).add(k)):rt.spec.offset&&rt.spec.baseBone?(r.getBoneWorldPosition(rt.spec.baseBone,U),r.getBoneWorldQuaternion(rt.spec.controlBone,O),k.set(...rt.spec.offset).applyQuaternion(O),rt.group.position.copy(U).add(k)):(r.getBoneWorldPosition(rt.spec.endBone,U),rt.group.position.copy(U)),rt.ringMesh.quaternion.copy(e.quaternion)},dispose(){f&&clearTimeout(f),n.removeEventListener("pointerdown",Pt,!0),n.removeEventListener("wheel",Bt,{capture:!0}),window.removeEventListener("pointermove",zt),window.removeEventListener("pointerup",jt),window.removeEventListener("pointercancel",jt),window.removeEventListener("keydown",te),t.remove(y),A.remove(),S.dispose(),M.dispose(),v.dispose(),w.dispose();for(const rt of _)rt.dotMat.dispose(),rt.ringMat.dispose()}}}const Kp=16096779,PT=16498468,CT=15680580,LT=450,IT=50;function DT(i){const{scene:t,camera:e,domElement:n,orbitControls:s}=i;let r=null,o=!1,a=!1,l=-1,c=-1,h=[],u=[];const d=new oi;d.name="PathEditorHandles",d.visible=!1,t.add(d);const f=new er(.04,10,10),p=new er(.014,14,14),x=new Yn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1});let g=[];const m=new Map,y=new ze,S=new ku({color:16096779,transparent:!0,opacity:.95,depthTest:!1}),M=new Ql(y,S);M.renderOrder=990,M.frustumCulled=!1,d.add(M);const v=new qu,w=new Jt,_=new D,b=new D,E=new Ht,T=$=>(($+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function A(){i.onSelectionChange({nodeIndex:l,segmentIndex:c})}function R(){return JSON.stringify(r)}function I(){r&&(h.push(R()),h.length>IT&&h.shift(),u=[])}function C(){r&&(pT(r),P(),i.onCommit(Is(r)))}function P(){for(const $ of g)d.remove($.group),$.dotMat.dispose();g=[],m.clear(),r&&(r.nodes.forEach(($,mt)=>{const _t=new oi,z=new Yn({color:Kp,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),Nt=new Ue(f,x);Nt.renderOrder=996;const Et=new Ue(p,z);Et.renderOrder=998,_t.add(Nt,Et),d.add(_t),g.push({group:_t,hitMesh:Nt,dotMat:z}),m.set(Nt,mt)}),N())}function N(){g.forEach(($,mt)=>{mt===l||mt===H?($.dotMat.color.setHex(CT),$.group.scale.setScalar(1.35)):mt===k?($.dotMat.color.setHex(PT),$.group.scale.setScalar(1.2)):($.dotMat.color.setHex(Kp),$.group.scale.setScalar(1))})}function U(){if(!r||r.nodes.length<2){y.setAttribute("position",new he(new Float32Array(0),3));return}const $=fT(i.getParts(),r,i.getRopeRadius());y.setAttribute("position",new he($,3))}function O(){if(!r)return;const $=i.getParts(),mt=i.getRopeRadius();r.nodes.forEach((_t,z)=>{const Nt=g[z];Nt&&(Js($,_t,mt,r.interference,!0,2e-4,_),Nt.group.position.copy(_))})}let k=-1,H=-1,V=-1,X=null,st=0,W=0,Z=!1,ct=0,wt=!1,dt=null;function ut($){const mt=n.getBoundingClientRect();w.x=($.clientX-mt.left)/mt.width*2-1,w.y=-(($.clientY-mt.top)/mt.height)*2+1,v.setFromCamera(w,e)}function Lt($){ut($);const mt=v.intersectObjects(g.map(_t=>_t.hitMesh),!1);return mt.length===0?-1:m.get(mt[0].object)??-1}function Pt($,mt){const _t=_.set(0,0,0).applyMatrix4($.matrix),z=b.set(0,1,0).transformDirection($.matrix).normalize(),Nt=v.ray.origin,Et=v.ray.direction,Vt=new D().subVectors(Nt,_t),ft=Et.dot(z),Zt=z.dot(Vt),Tt=Et.clone().addScaledVector(z,-ft),It=Vt.clone().addScaledVector(z,-Zt),B=Tt.dot(Tt),L=2*It.dot(Tt),Y=It.dot(It)-mt*mt;let ht;const at=L*L-4*B*Y;if(B<1e-10)return null;if(at>=0){const et=Math.sqrt(at),Mt=(-L-et)/(2*B),G=(-L+et)/(2*B);if(ht=Mt>0?Mt:G,ht<=0)return null}else if(ht=-L/(2*B),ht<=0)return null;const St=Nt.clone().addScaledVector(Et,ht),bt=St.clone().sub(_t),tt=bt.dot(z);return bt.addScaledVector(z,-tt),bt.lengthSq()>1e-12&&(bt.normalize().multiplyScalar(mt),St.copy(_t).addScaledVector(z,tt).add(bt)),E.copy($.matrix).invert(),St.applyMatrix4(E)}function zt($){if(!r||H<0)return;const mt=r.nodes[H],_t=i.getParts(),z=_t.find(Zt=>Zt.name===mt.part);if(!z)return;ut($),Js(_t,mt,i.getRopeRadius(),r.interference,!0,2e-4,_),E.copy(z.matrix).invert();const Nt=_.clone().applyMatrix4(E),Et=Math.hypot(Nt.x,Nt.z),Vt=Pt(z,Math.max(.01,Et));if(!Vt)return;const ft=pu(z,Vt,i.getRopeRadius());mt.t=ft.t,mt.theta+=T(ft.theta-ct),ct=ft.theta,wt=!0,U(),O()}function jt($){if(!r)return;ut($);const mt=i.getRaycastTargets(),_t=v.intersectObjects(mt,!0);if(_t.length===0)return;const z=_t[0].point,Nt=i.getParts();let Et=null,Vt=null,ft=1/0;for(const L of Nt){E.copy(L.matrix).invert();const Y=z.clone().applyMatrix4(E),ht=pu(L,Y,i.getRopeRadius()),at=ht.lift*i.getRopeRadius();at<ft&&(ft=at,Et=L,Vt=ht)}if(!Et||!Vt)return;I();const Zt=c>=0?c+1:r.nodes.length,Tt=r.nodes[Zt-1];let It=Vt.theta;Tt&&(It=Tt.theta+T(It-Tt.theta));const B={part:Et.name,t:Vt.t,theta:It,lift:0,tight:1};r.nodes.splice(Zt,0,B),l=Zt,c=Zt-1,A(),C()}const Bt=$=>{if($.button!==0||!o||!r)return;const mt=Lt($);if(mt>=0){$.stopImmediatePropagation(),V>=0&&V!==mt&&(V=-1),l=mt,c=mt-1>=0?mt-1:0,A(),H=mt,s.enabled=!1,n.style.cursor="grabbing",st=$.clientX,W=$.clientY,Z=!1,wt=!1,I();const _t=r.nodes[mt],z=i.getParts().find(Nt=>Nt.name===_t.part);if(z){E.copy(z.matrix).invert(),Js(i.getParts(),_t,i.getRopeRadius(),r.interference,!0,2e-4,_);const Nt=_.clone().applyMatrix4(E);ct=Math.atan2(Nt.z,Nt.x),z.name==="torso"&&(ct=Math.atan2(Nt.z/.92,Nt.x/1.32))}X&&clearTimeout(X),X=setTimeout(()=>{H===mt&&!Z&&(V=mt)},LT),N();return}if(a){jt($);return}(l>=0||V>=0)&&(l=-1,c=-1,V=-1,A(),N())},te=$=>{if(!o||!r)return;if(H>=0){Math.hypot($.clientX-st,$.clientY-W)>5&&(Z=!0),zt($);return}if($.target!==n){k>=0&&(k=-1,n.style.cursor="",N());return}const mt=Lt($);mt!==k&&(k=mt,n.style.cursor=mt>=0?"grab":"",N())},rt=()=>{X&&(clearTimeout(X),X=null),!(H<0)&&(H=-1,s.enabled=!0,n.style.cursor="",wt?C():h.pop(),wt=!1,N())},ot=()=>{dt&&clearTimeout(dt),dt=setTimeout(()=>{dt=null,C()},250)},pt=$=>{const mt=H>=0?H:V;if(!o||!r||mt<0)return;$.preventDefault(),$.stopImmediatePropagation(),dt===null&&I();const _t=r.nodes[mt],z=$.deltaY>0?-1:1;$.altKey?_t.theta+=z*($.shiftKey?.002:.017):_t.t=Fe.clamp(_t.t+z*($.shiftKey?.001:.005),0,1),U(),O(),ot()},xt=$=>{if(!o||!r)return;const mt=$.ctrlKey||$.metaKey;mt&&$.key.toLowerCase()==="z"?($.preventDefault(),$.shiftKey?vt.redo():vt.undo()):mt&&$.key.toLowerCase()==="y"?($.preventDefault(),vt.redo()):$.key==="Delete"||$.key==="Backspace"?l>=0&&($.preventDefault(),vt.deleteSelectedNode()):$.key==="Escape"&&(V=-1,l=-1,c=-1,A(),N())};n.addEventListener("pointerdown",Bt,!0),n.addEventListener("wheel",pt,{capture:!0,passive:!1}),window.addEventListener("pointermove",te),window.addEventListener("pointerup",rt),window.addEventListener("pointercancel",rt),window.addEventListener("keydown",xt);const vt={setPath($){r=$?Is($):null,l=-1,c=-1,h=[],u=[],V=-1,H=-1,P(),U(),O(),A()},getPath:()=>r?Is(r):null,setVisible($){o=$,d.visible=$,!$&&H>=0&&rt()},setAddMode($){a=$},update(){!o||!r||(O(),U())},undo(){!r||h.length===0||(u.push(R()),r=JSON.parse(h.pop()),l=Math.min(l,r.nodes.length-1),C(),A())},redo(){!r||u.length===0||(h.push(R()),r=JSON.parse(u.pop()),l=Math.min(l,r.nodes.length-1),C(),A())},deleteSelectedNode(){!r||l<0||r.nodes.length<=2||(I(),r.nodes.splice(l,1),r.spans={},l=Math.min(l,r.nodes.length-1),c=Math.max(0,l-1),C(),A())},insertMidpoint(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],mt=r.nodes[c+1];I(),r.nodes.splice(c+1,0,{part:($.part===mt.part,$.part),t:($.t+mt.t)/2,theta:($.theta+mt.theta)/2,lift:($.lift+mt.lift)/2,tight:(($.tight??1)+(mt.tight??1))/2}),l=c+1,C(),A()},addTurn(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],mt=r.nodes[c+1];if($.part!==mt.part)return;I();const _t=mt.theta-$.theta,z=_t!==0?Math.sign(_t):1,Nt={part:$.part,t:($.t+mt.t)/2,theta:$.theta+_t/2+Math.PI*2*z,lift:($.lift+mt.lift)/2,tight:(($.tight??1)+(mt.tight??1))/2};r.nodes.splice(c+1,0,Nt);for(let Et=c+2;Et<r.nodes.length;Et++)r.nodes[Et].theta+=Math.PI*2*z;l=c+1,C(),A()},reverseSegment(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],mt=r.nodes[c+1];if($.part!==mt.part)return;I();const _t=mt.theta-$.theta;mt.theta=$.theta-_t;for(let z=c+2;z<r.nodes.length;z++)r.nodes[z].theta-=2*_t;C()},setSelectedNode($){!r||l<0||(I(),Object.assign(r.nodes[l],$),C())},setSelectedSpan($){!r||c<0||(I(),r.spans=r.spans??{},r.spans[c]={...oc(r,c),...$},C())},getSelection:()=>({nodeIndex:l,segmentIndex:c}),dispose(){X&&clearTimeout(X),dt&&clearTimeout(dt),n.removeEventListener("pointerdown",Bt,!0),n.removeEventListener("wheel",pt,{capture:!0}),window.removeEventListener("pointermove",te),window.removeEventListener("pointerup",rt),window.removeEventListener("pointercancel",rt),window.removeEventListener("keydown",xt),t.remove(d),f.dispose(),p.dispose(),x.dispose(),y.dispose(),S.dispose();for(const $ of g)$.dotMat.dispose()}};return vt}function NT(i){const{scene:t,camera:e,domElement:n,orbitControls:s,sim:r}=i;let o=r,a="drag",l=!1,c=.068,h=!1;const u=new D,d=new D,f=new D(0,0,1),p=new Xn,x=new qu,g=new Jt,m=new D,y=new Ue(new er(.012,16,12),new Yn({color:16743252,transparent:!0,opacity:.75,depthTest:!1}));y.visible=!1,y.renderOrder=10,t.add(y);const S=_=>{const b=n.getBoundingClientRect();g.x=(_.clientX-b.left)/b.width*2-1,g.y=-((_.clientY-b.top)/b.height)*2+1,x.setFromCamera(g,e)},M=_=>{if(!l||a==="off"||_.button!==0||!s.enabled)return;S(_);const b=o.raycast(x.ray);b&&(h=!0,s.enabled=!1,u.copy(b.point),d.copy(b.point),f.copy(b.normal),e.getWorldDirection(m),p.setFromNormalAndCoplanarPoint(m.negate(),b.point),y.position.copy(b.point),y.material.color.setHex(a==="drag"?5558783:16739156),y.visible=!0,n.setPointerCapture(_.pointerId))},v=_=>{if(h){if(S(_),a==="drag")x.ray.intersectPlane(p,d),y.position.copy(d);else if(a==="poke"){const b=o.raycast(x.ray);b&&(u.copy(b.point),f.copy(b.normal),y.position.copy(b.point))}}},w=_=>{h&&(h=!1,s.enabled=!0,y.visible=!1,_&&n.hasPointerCapture(_.pointerId)&&n.releasePointerCapture(_.pointerId))};return n.addEventListener("pointerdown",M),n.addEventListener("pointermove",v),n.addEventListener("pointerup",w),n.addEventListener("pointercancel",w),{setMode(_){a=_,a==="off"&&w()},setRadius(_){c=_},setEnabled(_){l=_,l||w()},setSim(_){o=_,w()},applyActiveForce(){!h||!l||(a==="drag"?o.applyDrag(u.x,u.y,u.z,d.x,d.y,d.z,c,480):a==="poke"&&o.applyPoke(u.x,u.y,u.z,f.x,f.y,f.z,c*.72,18))},getGpuToolState(){return!h||!l||a==="off"?{mode:0,anchorX:0,anchorY:0,anchorZ:0,targetX:0,targetY:0,targetZ:0,radius:c,strength:0}:a==="drag"?{mode:1,anchorX:u.x,anchorY:u.y,anchorZ:u.z,targetX:d.x,targetY:d.y,targetZ:d.z,radius:c,strength:480}:{mode:2,anchorX:u.x,anchorY:u.y,anchorZ:u.z,targetX:f.x,targetY:f.y,targetZ:f.z,radius:c*.72,strength:18}},dispose(){w(),n.removeEventListener("pointerdown",M),n.removeEventListener("pointermove",v),n.removeEventListener("pointerup",w),n.removeEventListener("pointercancel",w),t.remove(y),y.geometry.dispose(),y.material.dispose()}}}const FT=1/60,UT=2,_e=await ed.load("/silkcord/public/models/fem_vroid.vrm"),Hi=o1();document.body.appendChild(Hi.domElement);const jr=await a1(Hi),Ke=new V0;Ke.background=new ne(2106411);const ds=new kn(45,window.innerWidth/window.innerHeight,.05,50);ds.position.set(.9,1.2,2.2);const Ns=new XS(ds,Hi.domElement);Ns.target.set(0,.95,0);Ns.update();Ke.add(new P_(16185599,3883084,1.05));const ps=new Gu(16775149,2.05);ps.position.set(2.2,4,3);ps.castShadow=!0;ps.shadow.mapSize.set(2048,2048);ps.shadow.camera.left=-2;ps.shadow.camera.right=2;ps.shadow.camera.top=2.5;ps.shadow.camera.bottom=-.5;ps.shadow.bias=-4e-4;Ke.add(ps);const Sg=new Gu(12375807,.85);Sg.position.set(-2.4,2.2,-2.5);Ke.add(Sg);const rd=new Ue(new oa(12,12),new Vi({color:2896186,roughness:.95}));rd.rotation.x=-Math.PI/2;rd.receiveShadow=!0;Ke.add(rd);const $l=new s1(_e.mesh,new Vi({color:15131099,roughness:.55,metalness:.02}));Ke.add(_e.root);Ke.add($l.mesh);const Vn=jw(_e.skinMesh),sn=new Float32Array(Vn.data.restPositions.length),Fn=new Float32Array(Vn.data.restNormals.length);Vn.skinToWorld(sn,Fn);const Qn=new pg(Vn.data,sn,Fn),Kn=await rc.create(Vn.data,sn,Fn),ac=new fg(Qn,Vn.data);Ke.add(ac.mesh);const Re=new Jw,fs=new pg(Re.data,Re.posedPositions,Re.posedNormals),Qr=await rc.create(Re.data,Re.posedPositions,Re.posedNormals),la=new fg(fs,Re.data);la.mesh.visible=!1;Ke.add(la.mesh);const to=NT({scene:Ke,camera:ds,domElement:Hi.domElement,orbitControls:Ns,sim:Qn});function gu(){return K.bodyMode==="procedural"?fs:Qn}function Ll(){return K.bodyMode==="procedural"?Qr:Kn}function Yl(){return K.bodyMode==="vrm_soft"?Qn:K.bodyMode==="procedural"?fs:_e.collider}function ir(){return K.bodyMode==="procedural"?Re.parts:_e.parts}const od=new Vi({color:11569754,roughness:.85,vertexColors:!0}),ni=new Vi({color:7111324,roughness:.88,metalness:.02,side:qn}),bg={value:.7};ni.onBeforeCompile=i=>{i.uniforms.uClothSheen=bg,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      roughnessFactor = mix(roughnessFactor, 0.22, clamp(vStrain / 0.25, 0.0, 1.0) * uClothSheen);`)};ni.customProgramCacheKey=()=>"cloth-sheen-v1";const K={pose:{shoulderL:.15,shoulderL_fwd:.25,elbowL:.45,shoulderL_rot:0,elbowL_rot:0,shoulderR:0,shoulderR_fwd:0,elbowR:0,shoulderR_rot:0,elbowR_rot:0,hipL:0,hipL_abd:0,kneeL:0,hipL_rot:0,hipR:0,hipR_abd:0,kneeR:0,hipR_rot:0,spine:0},pattern:"crisscross",knot:"none",part:"forearmL",turns:3,from:.2,to:.8,interference:.002,turnPos:[],turnTight:[],crossFlip:!1,ropeRadius:.005,clothPreset:"none",clothDenier:40,clothSheen:.7,tightness:.9,friction:.75,skinSoftness:.7,showTension:!1,showPressure:!1,pressureMapMode:"off",showJointHandles:!0,bodyMode:"vrm_soft",tissueTool:"drag",tissueView:"clay",tissueRadius:.068,tissueStiffness:1,tissueDamping:.22,tissueBulge:.75,tissueCreep:1,torsoBust:1.05,torsoWaist:1,torsoHips:1.05,torsoThigh:1,gpuCompute:Kn!==null,gpuStatus:Kn?`WebGPU Compute · ${Kn.adapterName}`:`${jr.webgl2?"WebGL2":"WebGL"} GPU Shader · ${jr.webglRenderer}`,targetFps:Kn?"120":"60",fpsReadout:"-- fps",perfReadout:"--",diagRecord:!1,pathEditorOn:!1,pathAddMode:!1,customPathName:"",pathNameField:"",nodePartLabel:"",nodeT:0,nodeThetaDeg:0,nodeLift:0,nodeTight:1,spanSlack:1.05,spanTie:!1,spanCinch:1},Qe=[],Kl=new U1,eo=new V1;Ke.add(eo.object);eo.syncParts(_e.parts);let je=[],mn=null,lc=!1,Jp=0,Qs=null,Ks=null,Wo=0,An=null;const zn=new h1;function _u(){if(zn.event("cloth-rebuild",{preset:K.clothPreset,denier:K.clothDenier}),Ks&&(Ke.remove(Ks.mesh),Ks.dispose(),Ks=null),Qs=null,K.clothPreset==="none")return;let i;if(K.clothPreset==="stockings"){const t=Yl().renderMesh;t&&(i=new m1(t.positions,t.normals,t.indices))}Qs=new f1(Yl(),ir(),{preset:K.clothPreset,denier:K.clothDenier,renderSurface:i}),K.clothPreset==="stockings"?(ni.color.setHex(2038295),ni.roughness=.55,ni.transparent=!0,ni.opacity=Fe.clamp(.35+K.clothDenier*.0045,0,.95)):(ni.color.setHex(7111324),ni.roughness=.88,ni.transparent=!1,ni.opacity=1),ni.needsUpdate=!0,Ks=new r1(Qs,ni),Ke.add(Ks.mesh)}function wg(){for(const t of[Qn,fs])t.config.stiffness=K.tissueStiffness,t.config.damping=K.tissueDamping,t.config.bulgeStrength=K.tissueBulge,t.config.creepRate=K.tissueCreep;to.setMode(K.tissueTool),to.setRadius(K.tissueRadius),ac.setMode(K.tissueView),la.setMode(K.tissueView);const i=Ll();K.gpuCompute&&(An=null),An&&i?.errorReason.startsWith("WGSL compile")&&(An=i.errorReason),K.gpuCompute&&!i&&(K.gpuCompute=!1,An="WebGPU unavailable for this body mode"),K.gpuStatus=An?`CPU Fallback (${An})`:K.gpuCompute&&i?`WebGPU Compute · ${i.adapterName}`:`${jr.webgl2?"WebGL2":"WebGL"} GPU Shader · ${jr.webglRenderer}`,vn.updateDisplay()}function xu(){const i=K.bodyMode;zn.event("body-mode",{mode:i});const t=i==="vrm_soft",e=i==="vrm",n=i==="procedural";_e.root.visible=!n,$l.mesh.visible=e,ac.mesh.visible=t,la.mesh.visible=n;const s=t||n;to.setSim(gu()),to.setEnabled(s),sr.setVisible(!n&&K.showJointHandles&&!lc),eo.syncParts(ir()),t?(Vn.skinToWorld(sn,Fn),Qn.setRestSurface(sn,Fn),Qn.reset(),Kn?.syncRestSurface(Vn.data,sn,Fn),Kn?.reset(sn)):n&&(fs.reset(),Qr?.reset(Re.posedPositions)),Wo=0,wg(),vn.setTorsoShapeEnabled(n),_u(),Or()}function BT(){for(const{rope:i}of Qe)i.setTightness(K.tightness),i.setFriction(K.friction),i.setSkinCompliance(K.skinSoftness*1e-4)}function OT(){od.color.setHex(K.showTension||K.showPressure?16777215:11569754),He.setTensionVisible(K.showTension),He.setPressureVisible(K.showPressure||K.pressureMapMode!=="off"),eo.setVisible(K.pressureMapMode!=="off"),bg.value=K.clothSheen,sr.setVisible(K.bodyMode==="vrm"&&K.showJointHandles&&!lc)}function Tg(){for(const{rope:i,tube:t}of Qe)i.dispose(),t.dispose(),Ke.remove(t.mesh);Qe.length=0,je=[],Kl.reset(),mn&&(mn=null,Il(!1))}function ad(){if(K.bodyMode!=="procedural"&&Jl(!1),K.turnPos.length>0||K.turnTight.length>0){const r=Math.max(1,Math.round(K.turns));if(K.turnPos.length!==r&&(K.turnPos=Array.from({length:r},(o,a)=>K.from+(K.to-K.from)*((a+.5)/r))),K.turnTight.length!==r){const o=K.turnTight;K.turnTight=Array.from({length:r},(a,l)=>o[l]??1)}}const i=K.pattern==="torso_harness"||K.pattern==="arms_torso",t=new vg(Yl(),ir(),K,{radius:K.ropeRadius,segmentLength:i?.015:.01,friction:K.friction,skinCompliance:K.skinSoftness*1e-4,tightness:K.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0}),e=new dg(t.particleCount,t.radius,od);if(Ke.add(e.mesh),Qe.push({rope:t,tube:e}),K.pattern==="figure8_wrists"&&!je.some(r=>r.id===is.id)&&je.push(js(_e.parts,is.id,is.partA,is.atA,is.partB,is.atB,1)),K.pattern==="futomomo"){const r=R1(K.part.endsWith("R")?"R":"L");je.some(o=>o.id===r.id)||je.push(js(_e.parts,r.id,r.partA,r.atA,r.partB,r.atB,.9))}K.pattern==="figure8_shins"&&!je.some(r=>r.id===ss.id)&&je.push(js(_e.parts,ss.id,ss.partA,ss.atA,ss.partB,ss.atB,1));const n=r=>{for(const o of r)je.some(a=>a.id===o.id)||je.push(o)};K.pattern==="takatekote"&&n(E1(_e.parts,1)),K.pattern==="ebi"&&n(A1(_e.parts,.7));const s=r=>je.some(o=>o.id===r);if(s(is.id)&&s(ss.id)&&!s("hogtie-connector-l"))for(const r of T1(_e.parts,.9))s(r.id)||je.push(r)}function Or(){Tg(),ad()}function Xo(i,t){if(t&&(t.rope.dispose(),t.tube.dispose(),Ke.remove(t.tube.mesh),t.tieIds)){const l=t.tieIds;je=je.filter(c=>!l.includes(c.id))}const e=dT(ir(),i,K.ropeRadius,.01),n=new vg(Yl(),ir(),{part:i.nodes[0].part,pattern:"helix",turns:1,from:0,to:1,interference:i.interference,knot:i.knot??"none"},{radius:K.ropeRadius,segmentLength:.01,friction:K.friction,skinCompliance:K.skinSoftness*1e-4,tightness:K.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0,preGenerated:e}),s=new dg(n.particleCount,n.radius,od);Ke.add(s.mesh);const r=t?t.tieIds?.[0]?.split(":")[1]??String(++Jp):String(++Jp),o=[];for(let l=0;l<i.nodes.length-1;l++){const c=i.nodes[l],h=i.nodes[l+1];if(c.part===h.part)continue;const u=oc(i,l);if(!u.tie)continue;const d=`pathspan:${r}:${l}`;je.push(js(_e.parts,d,c.part,c.t,h.part,h.t,u.cinch)),o.push(d)}if(t)return t.rope=n,t.tube=s,t.path=Is(i),t.tieIds=o,t.peakEma=void 0,s.mesh.visible=!t.editing,t;const a={rope:n,tube:s,path:Is(i),tieIds:o};return Qe.push(a),a}function Eg(){const i=K.part;return{version:1,name:Ae[Zs].pathEditor.newPathName,interference:K.interference??.002,knot:"none",nodes:[{part:i,t:K.from,theta:0,lift:0,tight:1},{part:i,t:(K.from+K.to)/2,theta:Math.PI*2,lift:0,tight:1},{part:i,t:K.to,theta:Math.PI*4,lift:0,tight:1}]}}function Ag(i){return Ae[Zs].pathEditor.hint.replace("{name}",i)}function Il(i){lc=i,K.pathEditorOn=i,i?(mn=[...Qe].reverse().find(t=>t.path)??null,mn||(mn=Xo(Eg())),mn.editing=!0,mn.tube.mesh.visible=!1,gn.setPath(mn.path),gn.setAddMode(K.pathAddMode),gn.setVisible(!0),sr.setVisible(!1),He.setEditorHint(Ag(mn.path.name))):(mn&&(mn.editing=!1,mn.tube.mesh.visible=!0),mn=null,gn.setVisible(!1),gn.setPath(null),sr.setVisible(K.bodyMode==="vrm"&&K.showJointHandles),He.setEditorHint(null)),vn.updateDisplay()}const ca=cT();let Zs=ca;function Jl(i){const t=gg[K.pattern];if(t.fixedPart?K.part=t.fixedPart:t.allowedParts&&!t.allowedParts.includes(K.part)&&(K.part=t.allowedParts[0]),vn.setPartConstraints(t.fixedPart?[t.fixedPart]:t.allowedParts??null,!!t.fixedPart),i&&(t.turns!==void 0&&(K.turns=t.turns),t.from!==void 0&&(K.from=t.from),t.to!==void 0&&(K.to=t.to),t.pose||t.poseFor)){for(const e of Object.keys(K.pose))K.pose[e]=0;Object.assign(K.pose,_g(t,K.part)),Object.assign(si,K.pose),_e.setPose(si),_e.update(),K.bodyMode==="vrm_soft"&&(Vn.skinToWorld(sn,Fn),Qn.setRestSurface(sn,Fn),Qn.reset(),Kn?.syncRestSurface(Vn.data,sn,Fn),Kn?.reset(sn))}vn.updateDisplay()}const vn=xT(K,_e.parts.map(i=>i.name),{onPatternChange:()=>{He.setActivePreset(null),Jl(!0),Or()},onRebuild:()=>{He.setActivePreset(null),Or()},onAddRope:()=>{He.setActivePreset(null),ad()},onNewCustomPath:()=>{He.setActivePreset(null),Xo(Eg()),Il(!0)},onBuildCustomPath:i=>{He.setActivePreset(null),Xo(Is(i))},onDecomposeCopy:()=>{He.setActivePreset(null);try{const i=mT(ir(),K,K.ropeRadius,.01);i.name=`${Ae[Zs].patterns[K.pattern]??K.pattern} ${Ae[Zs].pathEditor.copySuffix}`,vn.addCustomPath(i),Xo(i),Il(!0)}catch{}},onTogglePathEditor:i=>Il(i),onPathAddMode:i=>gn.setAddMode(i),onPathUndo:()=>gn.undo(),onPathRedo:()=>gn.redo(),onPathDeleteNode:()=>gn.deleteSelectedNode(),onPathInsertMidpoint:()=>gn.insertMidpoint(),onPathAddTurn:()=>gn.addTurn(),onPathReverseSegment:()=>gn.reverseSegment(),onPathNodeEdit:i=>gn.setSelectedNode(i),onPathSpanEdit:i=>gn.setSelectedSpan(i),onPathSaveRequest:()=>{const i=gn.getPath();i&&(K.pathNameField.trim()&&(i.name=K.pathNameField.trim()),vn.addCustomPath(i))},onClearRopes:()=>{He.setActivePreset(null),Tg()},onClothChange:()=>{He.setActivePreset(null),_u()},onMeasureRom:()=>{const i=H1(_e,si,{ties:je}),t=n=>n.capped?"≥90°":`${n.degrees}°${n.blocker?` ⛔ ${n.blocker.replace(/^tie:/,"")}`:""}`,e=[];for(const[n,s]of Object.entries(i))s.plus.capped&&s.minus.capped||e.push(`${n}: +${t(s.plus)} / −${t(s.minus)}`);He.setRomReport(e.length>0?e.slice(0,10):[Ae[Zs].romNone])},onValidate:()=>{const i=Ae[Zs],t=ug(_e.parts),e=D1({ropes:Qe.map(o=>{const a=o.rope.contactDepths();let l=0;for(let c=0;c<a.length;c++)l=Math.max(l,a[c]);return{peakPressurePa:o.peakEma??0,maxDepthMm:l*1e3,knot:o.rope.knotReport()}}),ties:je.map(o=>({id:o.id,violationMm:w1(_e.parts,o)*1e3})),selfCollision:t.length>0?{a:t[0].a,b:t[0].b,depthMm:t[0].depth*1e3}:null,pressureZone:Kl.worst()}),n=(o,a)=>Object.entries(a).reduce((l,[c,h])=>l.replace(`{${c}}`,String(h)),o),s=o=>{const a=o.severity==="ok"?"✓":o.severity==="note"?"•":"⚠",l=o.values;switch(o.code){case"pressure":return`${a} ${n(i.report.pressure,{peak:l.peakKpa,band:i.report.pressureBands[String(l.band)]??String(l.band)})}`;case"pressure-zone":return`${a} ${n(i.report.pressureZone,{part:i.parts[String(l.part)]??String(l.part),peak:l.peakKpa,dose:l.doseKpaS})}`;case"knot-locked":return`${a} ${n(i.report.knotLocked,{kind:i.knots[String(l.kind)]??String(l.kind),latched:l.latched,locking:l.locking})}`;case"knot-friction":return`${a} ${n(i.report.knotFriction,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-slipping":return`${a} ${n(i.report.knotSlipping,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-none":return`${a} ${i.report.knotNone}`;case"penetration":return`${a} ${n(i.report.penetration,{mm:l.maxMm})}`;case"tie":return`${a} ${n(i.report.tie,{mm:l.worstMm,count:l.count})}`;case"self-collision":return`${a} ${n(i.report.selfCollision,{a:i.parts[String(l.a)]??String(l.a),b:i.parts[String(l.b)]??String(l.b),mm:l.depthMm})}`;case"no-ropes":return`${a} ${i.report.noRopes}`;default:return a}},r=e.overall==="ok"?i.report.overallOk:e.overall==="note"?i.report.overallNote:i.report.overallWarn;He.setValidationReport([r,...e.findings.map(s)])},onDemoCorset:()=>{He.setActivePreset(null),K.clothPreset="corset_band",K.pattern="torso_harness",K.part="torso",K.turns=3,K.from=.15,K.to=.58,K.tightness=.9,_u(),Or(),vn.updateDisplay()},onSimParamChange:BT,onDisplayChange:OT,onBodyModeChange:xu,onTissueParamChange:wg,onTorsoShapeChange:()=>{Re.rebuild({bust:K.torsoBust,waist:K.torsoWaist,hips:K.torsoHips,thigh:K.torsoThigh}),fs.setRestSurface(Re.posedPositions,Re.posedNormals),fs.reset(),Qr?.syncRestSurface(Re.data,Re.posedPositions,Re.posedNormals),Qr?.reset(Re.posedPositions),K.bodyMode==="procedural"&&Or()},onJiggleImpulse:()=>{K.bodyMode==="vrm"&&(K.bodyMode="vrm_soft",xu());const i=Ll();K.gpuCompute&&i&&i.isHealthy?i.queueImpulse(.45,-.32,.38):gu().applyImpulse(.45,-.32,.38)},onResetTissue:()=>{gu().reset();const i=K.bodyMode==="procedural"?Re.posedPositions:sn;Ll()?.reset(i)},onDiagToggle:i=>{if(i){const t=performance.getEntriesByType("resource").map(e=>e.name).find(e=>/index-[\w-]+\.js/.test(e));zn.start({userAgent:navigator.userAgent,webglRenderer:jr.webglRenderer,webgpuAdapter:jr.webgpuAdapter,accelAdapter:Ll()?.adapterName??null,devicePixelRatio:window.devicePixelRatio,canvas:[Hi.domElement.width,Hi.domElement.height],bundle:t?t.split("/").pop():null,settings:{bodyMode:K.bodyMode,targetFps:K.targetFps,gpuCompute:K.gpuCompute,clothPreset:K.clothPreset,clothDenier:K.clothDenier,tissueStiffness:K.tissueStiffness,tissueDamping:K.tissueDamping,tissueBulge:K.tissueBulge,tissueCreep:K.tissueCreep}})}else zn.recording&&zn.stopAndDownload()},onDiagMark:()=>zn.mark()},ca),He=MT(ca,K.showTension,{onLangChange:i=>{Zs=i,hT(i),He.setLang(i),vn.setLang(i),sr.setLang(i),lc&&mn?.path&&He.setEditorHint(Ag(mn.path.name))},onSelectPreset:i=>{vT(K,i),Jl(!1),Object.assign(si,K.pose),_e.setPose(si),_e.update(),K.bodyMode==="vrm_soft"&&(Vn.skinToWorld(sn,Fn),Qn.setRestSurface(sn,Fn),Qn.reset(),Kn?.syncRestSurface(Vn.data,sn,Fn),Kn?.reset(sn)),Or(),i==="hogtiePreset"&&(K.pattern="figure8_shins",K.part="shinL",ad(),K.pattern="figure8_wrists",K.part="forearmL",Jl(!1)),vn.updateDisplay(),He.setActivePreset(i)},onResetCamera:()=>{ds.position.set(.9,1.2,2.2),Ns.target.set(0,.95,0),Ns.update()}}),sr=RT({scene:Ke,camera:ds,domElement:Hi.domElement,orbitControls:Ns,body:_e,pose:K.pose,initialLang:ca,onPoseChange:()=>{He.setActivePreset(null),vn.updateDisplay()}}),gn=DT({scene:Ke,camera:ds,domElement:Hi.domElement,orbitControls:Ns,getParts:()=>ir(),getRaycastTargets:()=>[_e.root],getRopeRadius:()=>K.ropeRadius,onCommit:i=>{mn&&Xo(i,mn)},onSelectionChange:i=>{vn.setEditorSelection(i,gn.getPath())},initialLang:ca});_e.setPose(K.pose);_e.update();xu();sr.setVisible(K.bodyMode!=="procedural"&&K.showJointHandles);window.addEventListener("resize",()=>{ds.aspect=window.innerWidth/window.innerHeight,ds.updateProjectionMatrix(),Hi.setSize(window.innerWidth,window.innerHeight)});const kT=new q_,si={...K.pose},Zp=S1();let Lo={...K.pose},jp="",Qp=-1e3,xl=0,zT=0,tm=-1,em=-1,yl=0,nm=-1,vl=0,hh=performance.now();const En={pose:0,tissue:0,clothRope:0,render:0};let im=!1,yu=0,vu=0,uh=0,Mu=0,Zl=0;try{new PerformanceObserver(i=>{for(const t of i.getEntries())Mu++,Zl=Math.max(Zl,t.duration)}).observe({entryTypes:["longtask"]})}catch{}window.addEventListener("error",i=>{zn.event("window-error",{message:String(i.message).slice(0,300)})});window.addEventListener("unhandledrejection",i=>{zn.event("unhandled-rejection",{message:String(i.reason).slice(0,300)})});const VT=console.error.bind(console);console.error=(...i)=>{zn.event("console-error",{message:i.map(t=>String(t)).join(" ").slice(0,300)}),VT(...i)};function sm(i,t,e){if(i.config.substeps=K.targetFps==="120"?2:3,K.gpuCompute&&t&&t.isHealthy)if(yl++,yu++,t.dispatchStep(e,i.config,to.getGpuToolState(),Qe.map(n=>n.rope)),t.consumeLatest(i.renderMesh.positions,i.compression,i.bulge,i.creep)){Wo=0,vu++;const n=K.bodyMode==="procedural"?Re.surfaceVersion:_e.poseVersion,s=n!==nm;nm=n;const r=Qs?s||yl%2===0:Qe.length>0?yl%2===0:yl%6===0;i.commitExternalUpdate(r)}else++Wo>120&&(An="GPU readback stalled",zn.event("gpu-fallback",{reason:An}),K.gpuCompute=!1,K.targetFps="60",K.gpuStatus=`CPU Fallback (${An})`,Wo=0,vn.updateDisplay());else K.gpuCompute&&t&&!t.isHealthy?(An=t.errorReason||"WebGPU error",zn.event("gpu-fallback",{reason:An}),K.gpuCompute=!1,K.targetFps="60",K.gpuStatus=`CPU Fallback (${An})`,vn.updateDisplay()):An&&t?.errorReason.startsWith("WGSL compile")&&An!==t.errorReason&&(An=t.errorReason,K.gpuStatus=`CPU Fallback (${An})`,vn.updateDisplay()),to.applyActiveForce(),i.applyRopeContacts(Qe.map(n=>n.rope)),i.step(e)}function Rg(){const i=performance.now(),t=K.targetFps==="120"?1/120:FT,e=K.targetFps==="120"?3:4;xl+=Math.min(kT.getDelta(),.05);let n=0,s=0,r=0;for(;xl>=t&&n<e;){const l=je.map(u=>u.id).join(",")+"|"+Object.values(K.pose).map(u=>u.toFixed(4)).join(",");l!==jp&&performance.now()-Qp>80&&(Lo={...K.pose},Cp(_e,Lo,{ties:je,iterations:30,tolerance:8e-4,limits:Zr}),jp=l,Qp=performance.now()),M1(si,Lo,UT*t,Zp.scales(Lo));const c={...si};if(Cp(_e,si,{ties:je,iterations:5,limits:Zr}),Zp.observe(c,si,Lo),K.bodyMode==="procedural"){Re.setPose(si),Re.update();const u=Re.surfaceVersion;u!==tm&&(fs.setRestSurface(Re.posedPositions,Re.posedNormals),Qr?.syncRestSurface(Re.data,Re.posedPositions,Re.posedNormals),tm=u);const d=performance.now();sm(fs,Qr,t),s+=performance.now()-d}else if(K.bodyMode==="vrm_soft"){_e.setPose(si),_e.updatePartsOnly();const u=_e.poseVersion;u!==em&&(Vn.skinToWorld(sn,Fn),Qn.setRestSurface(sn,Fn),Kn?.syncRestSurface(Vn.data,sn,Fn),em=u);const d=performance.now();sm(Qn,Kn,t),s+=performance.now()-d}else _e.setPose(si),_e.update();const h=performance.now();for(const u of Qe)u.editing||u.rope.step(t);Qs&&(Qs.step(t),Qe.length>0&&g1(Qe.map(u=>u.rope),Qs,2)),r+=performance.now()-h,xl-=t,n++}n===e&&(xl=0),uh+=n;const o=performance.now();En.tissue+=s,En.clothRope+=r,En.pose+=Math.max(0,o-i-s-r),vl++;const a=performance.now();if(a-hh>=500){const l=Math.round(vl*1e3/(a-hh)),c=1/Math.max(1,vl);if(K.fpsReadout=`${l} fps (${K.targetFps} Hz target)`,K.perfReadout=`姿态${(En.pose*c).toFixed(1)} 组织${(En.tissue*c).toFixed(1)} 布绳${(En.clothRope*c).toFixed(1)} 渲染${(En.render*c).toFixed(1)} ms`,zn.recording){const h={};for(const[d,f]of Object.entries(K.pose))Math.abs(f)>.001&&(h[d]=Math.round(f*1e3)/1e3);const u=performance.memory;zn.sample({fps:l,targetFps:K.targetFps,stepsPerFrame:Math.round(uh*c*100)/100,poseMs:Math.round(En.pose*c*10)/10,tissueMs:Math.round(En.tissue*c*10)/10,clothRopeMs:Math.round(En.clothRope*c*10)/10,renderMs:Math.round(En.render*c*10)/10,bodyMode:K.bodyMode,gpuCompute:K.gpuCompute,gpuStatus:K.gpuStatus,gpuDispatched:yu,gpuDelivered:vu,gpuStaleSteps:Wo,clothPreset:K.clothPreset,clothDenier:K.clothDenier,ropeCount:Qe.length,pattern:K.pattern,longTasks:Mu,longTaskMaxMs:Math.round(Zl),...u?{heapMB:Math.round(u.usedJSHeapSize/1048576)}:{},pose:h})}yu=vu=uh=0,Mu=0,Zl=0,En.pose=En.tissue=En.clothRope=En.render=0,!im&&K.targetFps==="120"&&l<45&&a>4e3&&(im=!0,K.targetFps="60",zn.event("auto-degrade-60hz",{fps:l}),vn.updateDisplay()),vn.updateGpuStatusDisplay(),vl=0,hh=a}if(K.bodyMode==="procedural"?la.update():K.bodyMode==="vrm_soft"?ac.update():($l.applyIndentation(Qe.map(l=>l.rope)),$l.update()),++zT%6===0){const c=ug(_e.parts).filter(h=>h.depth>.004)[0];He.setCollisionWarning(c?{a:c.a,b:c.b,depthMm:c.depth*1e3}:null),He.setKnotStatus(Qe.map(h=>h.rope.knotReport()).find(h=>h)??null);for(const h of Qe){const u=Array.from(h.rope.contactPressures()).sort((p,x)=>x-p),d=u.slice(0,Math.min(3,u.length)),f=d.length>0?d.reduce((p,x)=>p+x,0)/d.length:0;h.peakEma=h.peakEma===void 0?f:Math.max(h.peakEma*.9,f)}for(const h of Qe){if(h.editing)continue;const u=Math.max(500,2*(h.peakEma??0));for(const d of h.rope.pressureSamples())Kl.record(d.part,d.t,d.theta,Math.min(d.pressurePa,u),.1)}K.pressureMapMode!=="off"&&eo.update(Kl,K.pressureMapMode)}Ks?.update();for(const{rope:l,tube:c}of Qe)K.showPressure?c.update(l.positions(),l.edgePressures(),9800):K.showTension?c.update(l.positions(),l.edgeTensions()):c.update(l.positions(),null);Ns.update(),sr.update(),gn.update(),eo.updateMatrices(),Hi.render(Ke,ds),En.render+=performance.now()-o,requestAnimationFrame(Rg)}Rg();
