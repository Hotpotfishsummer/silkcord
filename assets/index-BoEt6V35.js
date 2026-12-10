(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ea="187",Br={ROTATE:0,DOLLY:1,PAN:2},Nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sg=0,ed=1,bg=2,pl=1,Jp=2,Co=3,xi=0,Ln=1,Wn=2,Or=0,Fo=1,nd=2,id=3,sd=4,wg=5,Dr=100,Tg=101,Eg=102,Ag=103,Rg=104,Pg=200,Cg=201,Lg=202,Ig=203,Zp=204,jp=205,Dg=206,Ng=207,Fg=208,Ug=209,Bg=210,Og=211,kg=212,zg=213,Vg=214,rh=0,oh=1,ah=2,Go=3,lh=4,ch=5,hh=6,uh=7,Qp=0,Hg=1,Gg=2,is=0,tm=1,em=2,nm=3,fu=4,im=5,sm=6,rm=7,El="attached",Wg="detached",om=300,Gr=301,Wo=302,ic=303,sc=304,Wr=1e3,Ni=1001,Al=1002,Qe=1003,am=1004,Lo=1005,xn=1006,ml=1007,Fi=1008,Xn=1009,lm=1010,cm=1011,Xo=1012,pu=1013,ki=1014,si=1015,zi=1016,mu=1017,gu=1018,Xr=1020,hm=35902,um=35899,dm=1021,fm=1022,gi=1023,Ps=1026,Es=1027,_u=1028,xu=1029,Zs=1030,yu=1031,vu=1033,gl=33776,_l=33777,xl=33778,yl=33779,dh=35840,fh=35841,ph=35842,mh=35843,gh=36196,_h=37492,xh=37496,yh=37488,vh=37489,Rl=37490,Mh=37491,Sh=37808,bh=37809,wh=37810,Th=37811,Eh=37812,Ah=37813,Rh=37814,Ph=37815,Ch=37816,Lh=37817,Ih=37818,Dh=37819,Nh=37820,Fh=37821,Uh=36492,Bh=36494,Oh=36495,kh=36283,zh=36284,Pl=36285,Vh=36286,qo=2300,$o=2301,rc=2302,rd=2303,od=2400,ad=2401,ld=2402,Xg=2500,qg=0,pm=1,Hh=2,$g=3200,Gh=0,Yg=1,Ts="",_n="srgb",Kn="srgb-linear",Cl="linear",Se="srgb",oc=7680,Kg=519,Jg=512,Zg=513,jg=514,mm=515,Qg=516,t0=517,gm=518,_m=519,xm=35044,ai=35048,cd="300 es",_i=2e3,Yo=2001;function e0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function n0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){const i=Ko("canvas");return i.style.display="block",i}const hd={};function Ll(...i){const t="THREE."+i.shift();console.log(t,...i)}function ym(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=ym(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=ym(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kr(...i){const t=i.join(" ");t in hd||(hd[t]=!0,Jt(...i))}function s0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const r0={[rh]:rh,[ah]:hh,[lh]:lh,[Go]:ch,[oh]:oh,[hh]:ah,[uh]:uh,[ch]:Go};class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ud=1234567;const Uo=Math.PI/180,qr=180/Math.PI;function Hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Mu(i,t){return(i%t+t)%t}function o0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function a0(i,t,e){return i!==t?(e-i)/(t-i):0}function Bo(i,t,e){return(1-e)*i+e*t}function l0(i,t,e,n){return Bo(i,t,1-Math.exp(-e*n))}function c0(i,t=1){return t-Math.abs(Mu(i,t*2)-t)}function h0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function u0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function d0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function f0(i,t){return i+Math.random()*(t-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(ud=i);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function g0(i){return i*Uo}function _0(i){return i*qr}function x0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function y0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function v0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,t){if(t.constructor===Float32Array)return i;const e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bu(i,t){if(t.constructor===Float32Array)return i;const e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Fe={DEG2RAD:Uo,RAD2DEG:qr,generateUUID:Hi,clamp:se,euclideanModulo:Mu,mapLinear:o0,inverseLerp:a0,lerp:Bo,damp:l0,pingpong:c0,smoothstep:h0,smootherstep:u0,randInt:d0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:_0,isPowerOfTwo:x0,ceilPowerOfTwo:y0,floorPowerOfTwo:vm,setQuaternionFromProperEuler:v0,normalize:bu,denormalize:Su};class Zt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){const y=Math.acos(g),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ac=new D,dd=new jt;class ae{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],S=s[4],v=s[7],M=s[2],w=s[5],_=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*g+a*S+l*w,r[6]=o*m+a*v+l*_,r[1]=c*x+h*y+u*M,r[4]=c*g+h*S+u*w,r[7]=c*m+h*v+u*_,r[2]=d*x+f*y+p*M,r[5]=d*g+f*S+p*w,r[8]=d*m+f*v+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lc=new ae,fd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){const i={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Cl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kn]:{primaries:t,whitePoint:n,transfer:Cl,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}const fe=M0();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rr;class S0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=Ko("canvas")),rr.width=t.width,rr.height=t.height;const s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let b0=0;class wu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?S0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}let w0=0;const hc=new D;class dn extends Ls{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ni,s=Ni,r=xn,o=Fi,a=gi,l=Xn,c=dn.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Hi(),this.name="",this.source=new wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==om)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=om;dn.DEFAULT_ANISOTROPY=1;class Re{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,M=(m+1)/2,w=(h+d)/4,_=(u+x)/4,b=(p+g)/4;return S>v&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=_/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T0 extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new wu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends T0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mm extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class E0 extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Wt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,R0)}lookAt(t,e,n){const s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ps.crossVectors(n,zn),ps.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ps.crossVectors(n,zn)),ps.normalize(),la.crossVectors(zn,ps),s[0]=ps.x,s[4]=la.x,s[8]=zn.x,s[1]=ps.y,s[5]=la.y,s[9]=zn.y,s[2]=ps.z,s[6]=la.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],S=n[7],v=n[11],M=n[15],w=s[0],_=s[4],b=s[8],T=s[12],E=s[1],R=s[5],C=s[9],I=s[13],P=s[2],A=s[6],N=s[10],U=s[14],O=s[3],z=s[7],V=s[11],H=s[15];return r[0]=o*w+a*E+l*P+c*O,r[4]=o*_+a*R+l*A+c*z,r[8]=o*b+a*C+l*N+c*V,r[12]=o*T+a*I+l*U+c*H,r[1]=h*w+u*E+d*P+f*O,r[5]=h*_+u*R+d*A+f*z,r[9]=h*b+u*C+d*N+f*V,r[13]=h*T+u*I+d*U+f*H,r[2]=p*w+x*E+g*P+m*O,r[6]=p*_+x*R+g*A+m*z,r[10]=p*b+x*C+g*N+m*V,r[14]=p*T+x*I+g*U+m*H,r[3]=y*w+S*E+v*P+M*O,r[7]=y*_+S*R+v*A+M*z,r[11]=y*b+S*C+v*N+M*V,r[15]=y*T+S*I+v*U+M*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*d,S=a*f-c*u,v=a*d-l*u,M=o*f-c*h,w=o*d-l*h,_=o*u-a*h;return e*(x*y-g*S+m*v)-n*(p*y-g*M+m*w)+s*(p*S-x*M+m*_)-r*(p*v-x*w+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,S=e*l-s*o,v=e*c-r*o,M=n*l-s*a,w=n*c-r*a,_=s*c-r*l,b=h*x-u*p,T=h*g-d*p,E=h*m-f*p,R=u*g-d*x,C=u*m-f*x,I=d*m-f*g,P=y*I-S*C+v*R+M*E-w*T+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return t[0]=(a*I-l*C+c*R)*A,t[1]=(s*C-n*I-r*R)*A,t[2]=(x*_-g*w+m*M)*A,t[3]=(d*w-u*_-f*M)*A,t[4]=(l*E-o*I-c*T)*A,t[5]=(e*I-s*E+r*T)*A,t[6]=(g*v-p*_-m*S)*A,t[7]=(h*_-d*v+f*S)*A,t[8]=(o*C-a*E+c*b)*A,t[9]=(n*E-e*C-r*b)*A,t[10]=(p*w-x*v+m*y)*A,t[11]=(u*v-h*w-f*y)*A,t[12]=(a*T-o*R-l*b)*A,t[13]=(e*R-n*T+s*b)*A,t[14]=(x*S-p*M-g*y)*A,t[15]=(h*M-u*S+d*y)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,S=l*h,v=l*u,M=n.x,w=n.y,_=n.z;return s[0]=(1-(x+m))*M,s[1]=(f+v)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+S)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length();const a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);const c=1/o,h=1/a,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=_i,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===_i)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===_i)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const or=new D,hi=new Wt,A0=new D(0,0,0),R0=new D(1,1,1),ps=new D,la=new D,zn=new D,md=new Wt,gd=new jt;class rs{constructor(t=0,e=0,n=0,s=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let P0=0;const _d=new D,ar=new jt,Xi=new Wt,ca=new D,lo=new D,C0=new D,L0=new jt,xd=new D(1,0,0),yd=new D(0,1,0),vd=new D(0,0,1),Md={type:"added"},I0={type:"removed"},lr={type:"childadded",child:null},uc={type:"childremoved",child:null};class Ie extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new rs,n=new jt,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ae}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(lo,ca,this.up):Xi.lookAt(ca,lo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Xi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),lr.child=t,this.dispatchEvent(lr),lr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,C0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ri extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const D0={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ha={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Mu(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=Sm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return fe.workingToColorSpace(wn.copy(this),t),Math.round(se(wn.r*255,0,255))*65536+Math.round(se(wn.g*255,0,255))*256+Math.round(se(wn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(wn.copy(this),e);const n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=_n){fe.workingToColorSpace(wn.copy(this),t);const e=wn.r,n=wn.g,s=wn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(ha);const n=Bo(ms.h,ha.h,e),s=Bo(ms.s,ha.s,e),r=Bo(ms.l,ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new ee;ee.NAMES=Sm;class N0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ui=new D,qi=new D,pc=new D,$i=new D,cr=new D,hr=new D,Sd=new D,mc=new D,gc=new D,_c=new D,xc=new Re,yc=new Re,vc=new Re;class We{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),qi.subVectors(n,e),pc.subVectors(t,e);const o=ui.dot(ui),a=ui.dot(qi),l=ui.dot(pc),c=qi.dot(qi),h=qi.dot(pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),qi.subVectors(t,e),ui.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ui.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return We.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return We.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return We.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return We.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return We.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;cr.subVectors(s,n),hr.subVectors(r,n),mc.subVectors(t,n);const l=cr.dot(mc),c=hr.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);const h=cr.dot(gc),u=hr.dot(gc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);_c.subVectors(t,r);const f=cr.dot(_c),p=hr.dot(_c);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(hr,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Sd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Sd,a);const m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class on{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),da.subVectors(this.max,co),ur.subVectors(t.a,co),dr.subVectors(t.b,co),fr.subVectors(t.c,co),gs.subVectors(dr,ur),_s.subVectors(fr,dr),Os.subVectors(ur,fr);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Os.z,Os.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Os.z,0,-Os.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Os.y,Os.x,0];return!Mc(e,ur,dr,fr,da)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,ur,dr,fr,da))?!1:(fa.crossVectors(gs,_s),e=[fa.x,fa.y,fa.z],Mc(e,ur,dr,fr,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new D,new D,new D,new D,new D,new D,new D,new D],di=new D,ua=new on,ur=new D,dr=new D,fr=new D,gs=new D,_s=new D,Os=new D,co=new D,da=new D,fa=new D,ks=new D;function Mc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);const a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const $e=new D,pa=new Zt;let F0=0;class he extends Ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xm,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Su(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.array)}}class bm extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wm extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class yn extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}const U0=new on,ho=new D,Sc=new D;class Gi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):U0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);const e=ho.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Sc)),this.expandByPoint(ho.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let B0=0;const jn=new Wt,bc=new Ie,pr=new D,Vn=new on,uo=new on,ln=new D;class ze extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?wm:bm)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Vn.min,uo.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,uo.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(uo.min),Vn.expandByPoint(uo.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),ln.add(pr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new D,l[T]=new D;const h=new D,u=new D,d=new D,f=new Zt,p=new Zt,x=new Zt,g=new D,m=new D;function y(T,E,R){c[T]=c[E]=c[R]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),a[T].add(g),a[E].add(g),a[R].add(g),l[T].add(m),l[E].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,E=S.length;T<E;++T){const R=S[T],C=R.start,I=R.count;for(let P=C,A=C+I;P<A;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const v=new D,M=new D,w=new D,_=new D;function b(T){w.fromBufferAttribute(s,T),_.copy(w);const E=a[T];v.copy(E),v.sub(w.multiplyScalar(w.dot(E))).normalize(),M.crossVectors(_,E);const C=M.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,C)}for(let T=0,E=n.count;T<E;++T)c[T]&&b(T);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new he(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class O0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xm,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Rn=new D;class Eu{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Xl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ll("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Eu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ll("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Su(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.data.array)}}const wc=new D,k0=new D,z0=new ae;class Gn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wc.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||z0.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let V0=0;class Bi extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Fo,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zp,this.blendDst=jp,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ki=new D,Tc=new D,ma=new D,ga=new D;class nr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(Tc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);const n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),M=Math.abs(c),w=Math.abs(h);let _,b,T,E,R,C,I,P,A,N,U,O;if(v>=M&&v>=w?(T=l,C=u,A=p,O=m,l>=0?(_=c,b=h,E=d,R=f,I=x,P=g,N=y,U=S):(_=h,b=c,E=f,R=d,I=g,P=x,N=S,U=y)):M>=w?(T=c,C=d,A=x,O=y,c>=0?(_=h,b=l,E=f,R=u,I=g,P=p,N=S,U=m):(_=l,b=h,E=u,R=f,I=p,P=g,N=m,U=S)):(T=h,C=f,A=g,O=S,h>=0?(_=l,b=c,E=u,R=d,I=p,P=x,N=m,U=y):(_=c,b=l,E=d,R=u,I=x,P=p,N=y,U=m)),T===0)return null;const z=_/T,V=b/T,H=1/T,q=E-z*C,at=R-V*C,W=I-z*A,j=P-V*A,ht=N-z*O,Et=U-V*O,dt=ht*j-Et*W,ct=q*Et-at*ht,It=W*at-j*q;if(s){if(dt<0||ct<0||It<0)return null}else if((dt<0||ct<0||It<0)&&(dt>0||ct>0||It>0))return null;const At=dt+ct+It;if(At===0)return null;const kt=H*(dt*C+ct*A+It*O);return(At>0?kt<0:kt>0)?null:this.at(kt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qn extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wd=new Wt,zs=new nr,_a=new Gi,Td=new D,xa=new D,ya=new D,va=new D,Ec=new D,Ma=new D,Ed=new D,Sa=new D;class Ue extends Ie{constructor(t=new ze,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ec.fromBufferAttribute(u,t),o?Ma.addScaledVector(Ec,h):Ma.addScaledVector(Ec.sub(e),h))}e.add(Ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(_a.containsPoint(zs.origin)===!1&&(zs.intersectSphere(_a,Td)===null||zs.origin.distanceToSquared(Td)>(t.far-t.near)**2))&&(wd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=S;v<M;v+=3){const w=a.getX(v),_=a.getX(v+1),b=a.getX(v+2);s=ba(this,m,t,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=ba(this,o,t,n,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=S;v<M;v+=3){const w=v,_=v+1,b=v+2;s=ba(this,m,t,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=g,S=g+1,v=g+2;s=ba(this,o,t,n,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function H0(i,t,e,n,s,r,o,a){let l;if(t.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,xa),i.getVertexPosition(l,ya),i.getVertexPosition(c,va);const h=H0(i,t,e,n,xa,ya,va,Ed);if(h){const u=new D;We.getBarycoord(Ed,xa,ya,va,u),s&&(h.uv=We.getInterpolatedAttribute(s,a,l,c,u,new Zt)),r&&(h.uv1=We.getInterpolatedAttribute(r,a,l,c,u,new Zt)),o&&(h.normal=We.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};We.getNormal(xa,ya,va,d.normal),h.face=d,h.barycoord=u}return h}const fo=new Re,Ad=new Re,Rd=new Re,G0=new Re,Pd=new Wt,wa=new D,Ac=new Gi,Cd=new Wt,Rc=new nr;class W0 extends Ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(s),t.ray.intersectsSphere(Ac)!==!1&&(Cd.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Cd),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Ad.fromBufferAttribute(s.attributes.skinIndex,t),Rd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fo.copy(e),e.set(0,0,0,0)):(fo.set(e.x,e.y,e.z,1),e.set(0,0,0)),fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Rd.getComponent(r);if(o!==0){const a=Ad.getComponent(r);Pd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(G0.copy(fo).applyMatrix4(Pd),o)}}return e.isVector4&&(e.w=fo.w),e.applyMatrix4(this.bindMatrixInverse)}}class Tm extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Au extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qe,h=Qe,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ld=new Wt,X0=new Wt;class Ru{constructor(t=[],e=[]){this.uuid=Hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:X0;Ld.multiplyMatrices(a,e[r]),Ld.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ru(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Au(e,t,t,gi,si);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Jt("Skeleton: No bone found with UUID:",r),o=new Tm),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Il extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const mr=new Wt,Id=new Wt,Ta=[],Dd=new on,q0=new Wt,po=new Ue,mo=new Gi;class $0 extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Dd.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(Dd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),mo.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),t.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Id.multiplyMatrices(n,mr),po.matrixWorld=Id,po.raycast(t,Ta);for(let o=0,a=Ta.length;o<a;o++){const l=Ta[o];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Au(new Float32Array(s*this.count),s,this.count,_u,si));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vs=new Gi,Y0=new Zt(.5,.5),Ea=new D;class Jo{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],S=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,m-p,M-y).normalize(),s[1].setComponents(c+o,f+h,m+p,M+y).normalize(),s[2].setComponents(c+a,f+u,m+x,M+S).normalize(),s[3].setComponents(c-a,f-u,m-x,M-S).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,M-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,M-v).normalize(),e===_i)s[5].setComponents(c+l,f+d,m+g,M+v).normalize();else if(e===Yo)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);const e=Y0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nd=new Wt;class Pu{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jo),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jo),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Pu().copy(this)}}class Cu extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dl=new D,Nl=new D,Fd=new Wt,go=new nr,Aa=new Gi,Pc=new D,Ud=new D;class ql extends Ie{constructor(t=new ze,e=new Cu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Nl);t.setAttribute("lineDistance",new yn(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Fd.copy(s).invert(),go.copy(t.ray).applyMatrix4(Fd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),y=h.getX(x+1),S=Ra(this,t,go,l,m,y,x);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=Ra(this,t,go,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=Ra(this,t,go,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Ra(this,t,go,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ra(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Nl,Pc,Ud)>n)return;Pc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:Ud.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Bd=new D,Od=new D;class K0 extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bd.fromBufferAttribute(e,s),Od.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bd.distanceTo(Od);t.setAttribute("lineDistance",new yn(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class J0 extends ql{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Em extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kd=new Wt,Wh=new nr,Pa=new Gi,Ca=new D;class Z0 extends Ie{constructor(t=new ze,e=new Em){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;kd.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(kd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);Ca.fromBufferAttribute(u,g),zd(Ca,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ca.fromBufferAttribute(u,p),zd(Ca,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zd(i,t,e,n,s,r,o){const a=Wh.distanceSqToPoint(i);if(a<e){const l=new D;Wh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Am extends dn{constructor(t=[],e=Gr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $r extends dn{constructor(t,e,n=ki,s,r,o,a=Qe,l=Qe,c,h=Ps,u=1){if(h!==Ps&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Rm extends $r{constructor(t,e=ki,n=Gr,s,r,o=Qe,a=Qe,l,c=Ps){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Pm extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class na extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yn(c,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2));function p(x,g,m,y,S,v,M,w,_,b,T){const E=v/_,R=M/b,C=v/2,I=M/2,P=w/2,A=_+1,N=b+1;let U=0,O=0;const z=new D;for(let V=0;V<N;V++){const H=V*R-I;for(let q=0;q<A;q++){const at=q*E-C;z[x]=at*y,z[g]=H*S,z[m]=P,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(q/_),u.push(1-V/b),U+=1}}for(let V=0;V<b;V++)for(let H=0;H<_;H++){const q=d+H+A*V,at=d+H+A*(V+1),W=d+(H+1)+A*(V+1),j=d+(H+1)+A*V;l.push(q,at,j),l.push(at,W,j),O+=6}a.addGroup(f,O,T),f+=O,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ia extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const y=m*d-o;for(let S=0;S<c;S++){const v=S*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const S=y+c*m,v=y+c*(m+1),M=y+1+c*(m+1),w=y+1+c*m;f.push(S,v,w),f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.width,t.height,t.widthSegments,t.heightSegments)}}class Lu extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new D,p=new Zt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const y=m+g,S=y,v=y+n+1,M=y+n+2,w=y+1;a.push(S,v,w),a.push(v,M,w)}}this.setIndex(a),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(c,3)),this.setAttribute("uv",new yn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class js extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const y=[],S=m/n,v=o+S*a,M=t*Math.cos(v),w=Math.sqrt(t*t-M*M);let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const T=b/e,E=s+T*r;u.x=-w*Math.cos(E),u.y=M,u.z=w*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=h[m][y+1],v=h[m][y],M=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&f.push(S,v,w),(m!==n-1||l<Math.PI)&&f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Yr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Vd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){const t={};for(let e=0;e<i.length;e++){const n=Yr(i[e]);for(const s in n)t[s]=n[s]}return t}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function j0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Q0={clone:Yr,merge:Cn};var t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qs extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=e_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=j0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class n_ extends Qs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vi extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vi extends Vi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class i_ extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class s_ extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function r_(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Hd(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function o_(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class to{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class a_ extends to{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ad:r=t,a=2*e-n;break;case ld:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:o=t,l=2*n-e;break;case ld:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+y*o[c+M]+S*o[l+M]+v*o[u+M];return r}}class l_ extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class c_ extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class h_ extends to{interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}const d=a*2,f=t-1;for(let p=0;p!==a;++p){const x=o[c+p],g=o[l+p],m=f*d+p*2,y=u[m],S=u[m+1],v=t*d+p*2,M=h[v],w=h[v+1],_=d_(n,e,y,M,s);r[p]=Lm(_,x,S,w,g)}return r}}function Lm(i,t,e,n,s){const r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function u_(i,t,e,n,s){const r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function d_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){const a=Lm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;const l=u_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Mi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Io(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new c_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new l_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new a_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new h_(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case rd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return rd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Io(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Io(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&n0(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=$o;class eo extends Mi{constructor(t,e,n){super(t,e,n)}}eo.prototype.ValueTypeName="bool";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=qo;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;class Im extends Mi{constructor(t,e,n,s){super(t,e,n,s)}}Im.prototype.ValueTypeName="color";class Zo extends Mi{constructor(t,e,n,s){super(t,e,n,s)}}Zo.prototype.ValueTypeName="number";class f_ extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let h=c+a;c!==h;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class jo extends Mi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new f_(this.times,this.values,this.getValueSize(),t)}}jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;class no extends Mi{constructor(t,e,n){super(t,e,n)}}no.prototype.ValueTypeName="string";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=qo;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;class Fl extends Mi{constructor(t,e,n,s){super(t,e,n,s)}}Fl.prototype.ValueTypeName="vector";class p_{constructor(t="",e=-1,n=[],s=Xg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(g_(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=r_(l);l=Hd(l,1,h),c=Hd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Zo(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function m_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zo;case"vector":case"vector2":case"vector3":case"vector4":return Fl;case"color":return Im;case"quaternion":return jo;case"bool":case"boolean":return eo;case"string":return no}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=m_(i.type);if(i.times===void 0){const n=[],s=[];o_(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Io(i.settings)&&(e.settings={inTangents:Ss(i.settings.inTangents,Float32Array),outTangents:Ss(i.settings.outTangents,Float32Array)}),e}const ns={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Xd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Xd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xd(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class __{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const x_=new __;class io{constructor(t){this.manager=t!==void 0?t:x_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}io.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ji={};class y_ extends Error{constructor(t,e){super(t),this.response=e}}class Dm extends io{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=ns.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ji[t]!==void 0){Ji[t].push({onLoad:e,onProgress:n,onError:s});return}Ji[t]=[],Ji[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ji[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:S,value:v})=>{if(S)m.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,_=h.length;w<_;w++){const b=h[w];b.onProgress&&b.onProgress(M)}m.enqueue(v),y()}},S=>{m.error(S)})}}});return new Response(g)}else throw new y_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ns.add(`file:${t}`,c);const h=Ji[t];delete Ji[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ji[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gr=new WeakMap;class v_ extends io{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ns.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=gr.get(o);u===void 0&&(u=[],gr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Ko("img");function l(){h(),e&&e(this);const u=gr.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}gr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ns.remove(`image:${t}`);const d=gr.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}gr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ns.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class M_ extends io{constructor(t){super(t)}load(t,e,n,s){const r=new dn,o=new v_(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class $l extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class S_ extends $l{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Cc=new Wt,qd=new D,$d=new D;class Iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Yo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const La=new D,Ia=new jt,bi=new D;class Nm extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Ia,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ia,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(La,Ia,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ia,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xs=new D,Yd=new Zt,Kd=new Zt;class On extends Nm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,Kd),e.subVectors(Kd,Yd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class b_ extends Iu{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=qr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class w_ extends $l{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new b_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class T_ extends Iu{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}}class E_ extends $l{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new T_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Du extends Nm{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class A_ extends Iu{constructor(){super(new Du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nu extends $l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new A_}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Oo{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Lc=new WeakMap;class R_ extends io{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Jt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Jt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ns.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Lc.has(o)===!0?(s&&s(Lc.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ns.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Lc.set(l,c),ns.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});ns.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const _r=-90,xr=1;class Xh extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(_r,xr,t,e);s.layers=this.layers,this.add(s);const r=new On(_r,xr,t,e);r.layers=this.layers,this.add(r);const o=new On(_r,xr,t,e);o.layers=this.layers,this.add(o);const a=new On(_r,xr,t,e);a.layers=this.layers,this.add(a);const l=new On(_r,xr,t,e);l.layers=this.layers,this.add(l);const c=new On(_r,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class P_ extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Fu="\\[\\]\\.:\\/",C_=new RegExp("["+Fu+"]","g"),Uu="[^"+Fu+"]",L_="[^"+Fu.replace("\\.","")+"]",I_=/((?:WC+[\/:])*)/.source.replace("WC",Uu),D_=/(WCOD+)?/.source.replace("WCOD",L_),N_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),U_=new RegExp("^"+I_+D_+N_+F_+"$"),B_=["material","materials","bones","map"];class O_{constructor(t,e,n){const s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class be{constructor(t,e,n){this.path=e,this.parsedPath=n||be.parseTrackName(e),this.node=be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new be.Composite(t,e,n):new be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C_,"")}static parseTrackName(t){const e=U_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);B_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}be.Composite=O_;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Jd=new Wt;class Bu{constructor(t,e,n=0,s=1/0){this.ray=new nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jd),this}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(Zd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(Zd),n}}function Zd(i,t){return i.distance-t.distance}function qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)qh(r[o],t,e,!0)}}class k_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Jt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class jd{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Qd=new D,Da=new D,yr=new D,vr=new D,Ic=new D,z_=new D,V_=new D;class os{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Qd.subVectors(t,this.start),Da.subVectors(this.end,this.start);const n=Da.dot(Da);if(n===0)return 0;let r=Da.dot(Qd)/n;return e&&(r=se(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=z_,n=V_){const s=10000000000000001e-32;let r,o;const a=this.start,l=t.start,c=this.end,h=t.end;yr.subVectors(c,a),vr.subVectors(h,l),Ic.subVectors(a,l);const u=yr.dot(yr),d=vr.dot(vr),f=vr.dot(Ic);if(u<=s&&d<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,o=f/d,o=se(o,0,1);else{const p=yr.dot(Ic);if(d<=s)o=0,r=se(-p/u,0,1);else{const x=yr.dot(vr),g=u*d-x*x;g!==0?r=se((x*f-p*d)/g,0,1):r=0,o=(x*r+f)/d,o<0?(o=0,r=se(-p/u,0,1)):o>1&&(o=1,r=se((x-p)/u,0,1))}}return e.copy(a).addScaledVector(yr,r),n.copy(l).addScaledVector(vr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class H_ extends Ls{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function tf(i,t,e,n){const s=G_(n);switch(e){case dm:return i*t;case _u:return i*t/s.components*s.byteLength;case xu:return i*t/s.components*s.byteLength;case Zs:return i*t*2/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case fm:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case vu:return i*t*4/s.components*s.byteLength;case gl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:case mh:return Math.max(i,16)*Math.max(t,8)/4;case dh:case ph:return Math.max(i,8)*Math.max(t,8)/2;case gh:case _h:case yh:case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xh:case Rl:case Mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uh:case Bh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kh:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G_(i){switch(i){case Xn:case lm:return{byteLength:1,components:1};case Xo:case cm:case zi:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case ki:case pu:case si:return{byteLength:4,components:1};case hm:case um:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ea}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ea);function Fm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W_(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var X_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q_=`#ifdef USE_ALPHAHASH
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
#endif`,$_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z_=`#ifdef USE_AOMAP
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
#endif`,j_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q_=`#ifdef USE_BATCHING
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
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
}`,Gx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Py=`float getShadowMask() {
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform float backgroundBlurriness;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,_v=`#define TOON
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
}`,xv=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:X_,alphahash_pars_fragment:q_,alphamap_fragment:$_,alphamap_pars_fragment:Y_,alphatest_fragment:K_,alphatest_pars_fragment:J_,aomap_fragment:Z_,aomap_pars_fragment:j_,batching_pars_vertex:Q_,batching_vertex:tx,begin_vertex:ex,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:dx,color_vertex:fx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:_x,emissivemap_fragment:xx,emissivemap_pars_fragment:yx,colorspace_fragment:vx,colorspace_pars_fragment:Mx,envmap_fragment:Sx,envmap_common_pars_fragment:bx,envmap_pars_fragment:wx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Ux,envmap_vertex:Ex,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Px,fog_pars_fragment:Cx,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Ix,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Fx,lights_toon_fragment:Bx,lights_toon_pars_fragment:Ox,lights_phong_fragment:kx,lights_phong_pars_fragment:zx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:Jx,map_fragment:Zx,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:ty,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:oy,morphtarget_vertex:ay,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:dy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:_y,opaque_fragment:xy,packing:yy,premultiplied_alpha_fragment:vy,project_vertex:My,dithering_fragment:Sy,dithering_pars_fragment:by,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ry,shadowmask_pars_fragment:Py,skinbase_vertex:Cy,skinning_pars_vertex:Ly,skinning_vertex:Iy,skinnormal_vertex:Dy,specularmap_fragment:Ny,specularmap_pars_fragment:Fy,tonemapping_fragment:Uy,tonemapping_pars_fragment:By,transmission_fragment:Oy,transmission_pars_fragment:ky,uv_pars_fragment:zy,uv_pars_vertex:Vy,uv_vertex:Hy,worldpos_vertex:Gy,background_vert:Wy,background_frag:Xy,backgroundCube_vert:qy,backgroundCube_frag:$y,cube_vert:Yy,cube_frag:Ky,depth_vert:Jy,depth_frag:Zy,distance_vert:jy,distance_frag:Qy,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:dv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:_v,points_vert:xv,points_frag:yv,shadow_vert:vv,shadow_frag:Mv,sprite_vert:Sv,sprite_frag:bv},Ut={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Di={basic:{uniforms:Cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Cn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Cn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Cn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Cn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Cn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Cn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Cn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Cn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Cn([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Cn([Ut.lights,Ut.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Di.physical={uniforms:Cn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Na={r:0,b:0,g:0},wv=new Wt,Um=new ae;Um.set(-1,0,0,0,1,0,0,0,1);function Tv(i,t,e,n,s,r){const o=new ee(0);let a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const v=y.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(y){let S=!1;const v=f(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),S=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){const v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new na(1,1,1),new Qs({name:"BackgroundCubeMaterial",uniforms:Yr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Um),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Se,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new ia(2,2),new Qs({name:"BackgroundMaterial",uniforms:Yr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,S){y.getRGB(Na,Cm(i)),e.buffers.color.setClear(Na.r,Na.g,Na.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Ev(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(R,C,I,P,A){let N=!1;const U=u(R,P,I,C);r!==U&&(r=U,c(r.object)),N=f(R,P,I,A),N&&p(R,P,I,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(R,C,I,P),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,C,I,P){const A=P.wireframe===!0;let N=n[C.id];N===void 0&&(N={},n[C.id]=N);const U=R.isInstancedMesh===!0?R.id:0;let O=N[U];O===void 0&&(O={},N[U]=O);let z=O[I.id];z===void 0&&(z={},O[I.id]=z);let V=z[A];return V===void 0&&(V=d(l()),z[A]=V),V}function d(R){const C=[],I=[],P=[];for(let A=0;A<e;A++)C[A]=0,I[A]=0,P[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:P,object:R,attributes:{},index:null}}function f(R,C,I,P){const A=r.attributes,N=C.attributes;let U=0;const O=I.getAttributes();for(const z in O)if(O[z].location>=0){const H=A[z];let q=N[z];if(q===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),H===void 0||H.attribute!==q||q&&H.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function p(R,C,I,P){const A={},N=C.attributes;let U=0;const O=I.getAttributes();for(const z in O)if(O[z].location>=0){let H=N[z];H===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(H=R.instanceColor));const q={};q.attribute=H,H&&H.data&&(q.data=H.data),A[z]=q,U++}r.attributes=A,r.attributesNum=U,r.index=P}function x(){const R=r.newAttributes;for(let C=0,I=R.length;C<I;C++)R[C]=0}function g(R){m(R,0)}function m(R,C){const I=r.newAttributes,P=r.enabledAttributes,A=r.attributeDivisors;I[R]=1,P[R]===0&&(i.enableVertexAttribArray(R),P[R]=1),A[R]!==C&&(i.vertexAttribDivisor(R,C),A[R]=C)}function y(){const R=r.newAttributes,C=r.enabledAttributes;for(let I=0,P=C.length;I<P;I++)C[I]!==R[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function S(R,C,I,P,A,N,U){U===!0?i.vertexAttribIPointer(R,C,I,A,N):i.vertexAttribPointer(R,C,I,P,A,N)}function v(R,C,I,P){x();const A=P.attributes,N=I.getAttributes(),U=C.defaultAttributeValues;for(const O in N){const z=N[O];if(z.location>=0){let V=A[O];if(V===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){const H=V.normalized,q=V.itemSize,at=t.get(V);if(at===void 0)continue;const W=at.buffer,j=at.type,ht=at.bytesPerElement,Et=j===i.INT||j===i.UNSIGNED_INT||V.gpuType===pu;if(V.isInterleavedBufferAttribute){const dt=V.data,ct=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,It=V.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let At=0;At<z.locationSize;At++)m(z.location+At,dt.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let At=0;At<z.locationSize;At++)g(z.location+At);i.bindBuffer(i.ARRAY_BUFFER,W);for(let At=0;At<z.locationSize;At++)S(z.location+At,q/z.locationSize,j,H,ct*ht,(It+q/z.locationSize*At)*ht,Et)}else{if(V.isInstancedBufferAttribute){for(let dt=0;dt<z.locationSize;dt++)m(z.location+dt,V.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let dt=0;dt<z.locationSize;dt++)g(z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let dt=0;dt<z.locationSize;dt++)S(z.location+dt,q/z.locationSize,j,H,q*ht,q/z.locationSize*dt*ht,Et)}}else if(U!==void 0){const H=U[O];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(z.location,H);break;case 3:i.vertexAttrib3fv(z.location,H);break;case 4:i.vertexAttrib4fv(z.location,H);break;default:i.vertexAttrib1fv(z.location,H)}}}}y()}function M(){T();for(const R in n){const C=n[R];for(const I in C){const P=C[I];for(const A in P){const N=P[A];for(const U in N)h(N[U].object),delete N[U];delete P[A]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;const C=n[R.id];for(const I in C){const P=C[I];for(const A in P){const N=P[A];for(const U in N)h(N[U].object),delete N[U];delete P[A]}}delete n[R.id]}function _(R){for(const C in n){const I=n[C];for(const P in I){const A=I[P];if(A[R.id]===void 0)continue;const N=A[R.id];for(const U in N)h(N[U].object),delete N[U];delete A[R.id]}}}function b(R){for(const C in n){const I=n[C],P=R.isInstancedMesh===!0?R.id:0,A=I[P];if(A!==void 0){for(const N in A){const U=A[N];for(const O in U)h(U[O].object),delete U[O];delete A[N]}delete I[P],Object.keys(I).length===0&&delete n[C]}}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Av(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const b=_===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Xn&&_!==si&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Pv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Gn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,S=y*4;let v=m.clippingState||null;l.value=v,v=h(p,d,S,f);for(let M=0;M!==S;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=f;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class Ou extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Am(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new na(5,5,5),r=new Qs({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Or});r.uniforms.tEquirect.value=e;const o=new Ue(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=xn),new Xh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ef=256,Cv=3,Lv=20,Bm=256,Om=16,Iv=3,Dv=new D,Nv=new ee;class Ul{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xh(1,10,null),this._boxMesh=new Ue(new na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Dv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Nv));const g=new Xh(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,vm(t))}_fromTexture(t,e){t.mapping===Gr||t.mapping===Wo?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=nf(t,!1,!1),n=Math.log2(t)-Cv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gr||t.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fv(),this._integrationMaterial=Uv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Om);for(let o=0;o<=n;o++){const a=Ul.lodToRoughness(o,n);if(o>n-Iv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Bv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function nf(i,t,e){return new Ou(i,{minFilter:Fi,generateMipmaps:t,type:zi,colorSpace:Kn,depthBuffer:e})}function sa(i,t,e){return new Qs({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Ln,blending:Or,depthTest:!1,depthWrite:!1})}function Fv(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Uv(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function Bv(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lv}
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
	`)}function sf(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ov(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ic||f===sc)if(t.has(d)){const p=t.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new Ou(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===ic||f===sc,x=f===Gr||f===Wo;if(p||x){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ul(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ul(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===ic?d.mapping=Gr:f===sc&&(d.mapping=Wo),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function kv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&kr("WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?wm:bm,v=new S(Math.ceil(y/3)*6,1),M=v.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,T=0;b<y;b+=3){const E=_[b+0],R=_[b+1],C=_[b+2];M[T++]=E,M[T++]=R,M[T++]=R,M[T++]=C,M[T++]=C,M[T++]=E}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){const T=_+0,E=_+1,R=_+2;M[b++]=T,M[b++]=E,M[b++]=E,M[b++]=R,M[b++]=R,M[b++]=T}}v.version=m;const w=r.get(p);w&&t.remove(w),r.set(p,v)}function d(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Vv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gv(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let T=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*M*4*u),_=new Mm(w,v,M,u);_.type=si,_.needsUpdate=!0;const b=S*4;for(let E=0;E<u;E++){const R=g[E],C=m[E],I=y[E],P=v*M*4*E;for(let A=0;A<R.count;A++){const N=A*b;f===!0&&(s.fromBufferAttribute(R,A),w[P+N+0]=s.x,w[P+N+1]=s.y,w[P+N+2]=s.z,w[P+N+3]=0),p===!0&&(s.fromBufferAttribute(C,A),w[P+N+4]=s.x,w[P+N+5]=s.y,w[P+N+6]=s.z,w[P+N+7]=0),x===!0&&(s.fromBufferAttribute(I,A),w[P+N+8]=s.x,w[P+N+9]=s.y,w[P+N+10]=s.z,w[P+N+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Zt(v,M)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wv(i,t,e,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Xv={[tm]:"LINEAR_TONE_MAPPING",[em]:"REINHARD_TONE_MAPPING",[nm]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[sm]:"AGX_TONE_MAPPING",[rm]:"NEUTRAL_TONE_MAPPING",[im]:"CUSTOM_TONE_MAPPING"};function qv(i,t,e,n,s,r){const o=new Ui(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new ze;h.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yn([0,2,0,0,2,0],2));const u=new n_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,u),f=new Du(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,y=null,S=[],v=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let _=0;_<S.length;_++){const b=S[_];b.setSize&&b.setSize(M,w)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;const w=o.width,_=o.height;S.length>0&&a===null&&(a=new Ui(w,_,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(w,_,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&S.some(T=>T.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new $r(w,_),r===!0&&(c.format=Es,c.type=Xr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let T=0;T<S.length;T++){const E=S[T];E.setSize&&E.setSize(w,_),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,w){if(g||M.toneMapping===is&&S.length===0)return!1;if(y=w,w!==null){const _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return v===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=is,!0},this.hasRenderPass=function(){return v},this.end=function(M,w){M.toneMapping=m,g=!0;let _=o,b=a;for(let T=0;T<S.length;T++){const E=S[T];E.enabled!==!1&&(E.render(M,b,_,w),E.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},fe.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");const T=Xv[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(y),M.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const km=new dn,zm=new $r(1,1),Vm=new Rm(1),Hm=new Mm,Gm=new E0,Wm=new Am,of=[],af=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function so(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $v(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Zv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),rn(e,n)}}function jv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),rn(e,n)}}function Qv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),rn(e,n)}}function tM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function nM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function iM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function sM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function aM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Kl(i){return i.version===0&&(i.compareFunction=_m,i.needsUpdate=!0),i}function lM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(zm):r=km,e.setTexture2D(t||r,s)}function cM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gm,s)}function hM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(Vm):r=Wm,e.setTextureCube(t||r,s)}function uM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hm,s)}function dM(i){switch(i){case 5126:return $v;case 35664:return Yv;case 35665:return Kv;case 35666:return Jv;case 35674:return Zv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function fM(i,t){i.uniform1fv(this.addr,t)}function pM(i,t){const e=so(t,this.size,2);i.uniform2fv(this.addr,e)}function mM(i,t){const e=so(t,this.size,3);i.uniform3fv(this.addr,e)}function gM(i,t){const e=so(t,this.size,4);i.uniform4fv(this.addr,e)}function _M(i,t){const e=so(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xM(i,t){const e=so(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yM(i,t){const e=so(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vM(i,t){i.uniform1iv(this.addr,t)}function MM(i,t){i.uniform2iv(this.addr,t)}function SM(i,t){i.uniform3iv(this.addr,t)}function bM(i,t){i.uniform4iv(this.addr,t)}function wM(i,t){i.uniform1uiv(this.addr,t)}function TM(i,t){i.uniform2uiv(this.addr,t)}function EM(i,t){i.uniform3uiv(this.addr,t)}function AM(i,t){i.uniform4uiv(this.addr,t)}function RM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kl(zm):o=km;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function PM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gm,r[o])}function CM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kl(Vm):o=Wm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function LM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hm,r[o])}function IM(i){switch(i){case 5126:return fM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return _M;case 35675:return xM;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return MM;case 35668:case 35672:return SM;case 35669:case 35673:return bM;case 5125:return wM;case 36294:return TM;case 36295:return EM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return LM}}class DM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dM(e.type)}}class NM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=IM(e.type)}}class FM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function uf(i,t){i.seq.push(t),i.map[t.id]=t}function UM(i,t,e){const n=i.name,s=n.length;for(Dc.lastIndex=0;;){const r=Dc.exec(n),o=Dc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uf(e,c===void 0?new DM(a,i,t):new NM(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new FM(a),uf(e,u)),e=u}}}class vl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);UM(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function df(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const BM=37297;let OM=0;function kM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ff=new ae;function zM(i){fe._getMatrix(ff,fe.workingColorSpace,i);const t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Cl:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kM(i.getShaderSource(t),a)}else return r}function VM(i,t){const e=zM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const HM={[tm]:"Linear",[em]:"Reinhard",[nm]:"Cineon",[fu]:"ACESFilmic",[sm]:"AgX",[rm]:"Neutral",[im]:"Custom"};function GM(i,t){const e=HM[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new D;function WM(){fe.getLuminanceCoefficients(Fa);const i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function qM(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $M(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Do(i){return i!==""}function mf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const YM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(YM,KM)}function KM(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}const JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(JM,ZM)}function ZM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const jM={[pl]:"SHADOWMAP_TYPE_PCF",[Co]:"SHADOWMAP_TYPE_VSM"};function QM(i){return jM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tS={[Wo]:"ENVMAP_MODE_REFRACTION"};function eS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nS={[Qp]:"ENVMAP_BLENDING_MULTIPLY",[Hg]:"ENVMAP_BLENDING_MIX",[Gg]:"ENVMAP_BLENDING_ADD"};function iS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nS[i.combine]||"ENVMAP_BLENDING_NONE"}function sS(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=QM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eS(e),u=iS(e),d=XM(e),f=qM(r),p=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Do).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Do).join(`
`),g.length>0&&(g+=`
`)):(x=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),g=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?ce.tonemapping_pars_fragment:"",e.toneMapping!==is?GM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,VM("linearToOutputTexel",e.outputColorSpace),WM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),o=$h(o),o=mf(o,e),o=gf(o,e),a=$h(a),a=mf(a,e),a=gf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+x+o,S=m+g+a,v=df(s,s.VERTEX_SHADER,y),M=df(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(M)||"",P=R.trim(),A=C.trim(),N=I.trim();let U=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,M);else{const z=pf(s,v,"vertex"),V=pf(s,M,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+z+`
`+V)}else P!==""?Jt("WebGLProgram: Program Info Log:",P):(A===""||N==="")&&(O=!1);O&&(E.diagnostics={runnable:U,programLog:P,vertexShader:{log:A,prefix:x},fragmentShader:{log:N,prefix:g}})}s.deleteShader(v),s.deleteShader(M),_=new vl(s,p),b=$M(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,BM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=OM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}let rS=0;class oS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new aS(t),e.set(t,n)),n}}class aS{constructor(t){this.id=rS++,this.code=t,this.usedTimes=0}}function lS(i){return i===Zs||i===Rl||i===Pl}function cS(i,t,e,n,s,r){const o=new Tu,a=new oS,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,T,E,R,C){const I=E.fog,P=R.geometry,A=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||A,N),O=d[_.type];let z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=V!==void 0?V.length:0;let q=0;P.morphAttributes.position!==void 0&&(q=1),P.morphAttributes.normal!==void 0&&(q=2),P.morphAttributes.color!==void 0&&(q=3);let at,W,j,ht;if(O){const Ft=Di[O];at=Ft.vertexShader,W=Ft.fragmentShader}else{at=_.vertexShader,W=_.fragmentShader;const Ft=a.getVertexShaderStage(_),pe=a.getFragmentShaderStage(_);a.update(_,Ft,pe),j=Ft.id,ht=pe.id}const Et=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),ct=R.isInstancedMesh===!0,It=R.isBatchedMesh===!0,At=!!_.map,kt=!!_.matcap,Qt=!!U,Xt=Qt&&U.isPMREMTexture===!0,ne=!!_.aoMap,tt=!!_.lightMap,ot=!!_.bumpMap&&_.wireframe===!1,ft=!!_.normalMap,St=!!_.displacementMap,yt=!!_.emissiveMap,$=!!_.metalnessMap,pt=!!_.roughnessMap,gt=_.anisotropy>0,k=_.clearcoat>0,Lt=_.diffuseRoughness>0,Pt=_.dispersion>0,zt=_.retroreflectivity>0,ut=_.iridescence>0,Kt=_.sheen>0,Mt=_.transmission>0,Ct=gt&&!!_.anisotropyMap,B=k&&!!_.clearcoatMap,L=k&&!!_.clearcoatNormalMap,Y=k&&!!_.clearcoatRoughnessMap,mt=Lt&&!!_.diffuseRoughnessMap,lt=ut&&!!_.iridescenceMap,xt=ut&&!!_.iridescenceThicknessMap,vt=Kt&&!!_.sheenColorMap,et=Kt&&!!_.sheenRoughnessMap,rt=!!_.specularMap,bt=!!_.specularColorMap,G=!!_.specularIntensityMap,it=Mt&&!!_.transmissionMap,nt=Mt&&!!_.thicknessMap,Rt=!!_.gradientMap,Tt=!!_.alphaMap,_t=_.alphaTest>0,qt=!!_.alphaHash,re=!!_.extensions;let wt=is;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(wt=i.toneMapping);const Yt=Xt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ie={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:at,fragmentShader:W,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:It,batchingColor:It&&R._colorsTexture!==null,instancing:ct,instancingColor:ct&&R.instanceColor!==null,instancingMorph:ct&&R.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:At,matcap:kt,envMap:Qt,envMapMode:Qt&&U.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Yt.length-1:null,envMapSize:Xt?Yt[0].width:null,aoMap:ne,lightMap:tt,bumpMap:ot,normalMap:ft,displacementMap:St,emissiveMap:yt,normalMapObjectSpace:ft&&_.normalMapType===Yg,normalMapTangentSpace:ft&&_.normalMapType===Gh,packedNormalMap:ft&&_.normalMapType===Gh&&lS(_.normalMap.format),metalnessMap:$,roughnessMap:pt,anisotropy:gt,anisotropyMap:Ct,clearcoat:k,clearcoatMap:B,clearcoatNormalMap:L,clearcoatRoughnessMap:Y,diffuseRoughness:Lt,diffuseRoughnessMap:mt,dispersion:Pt,retroreflection:zt,iridescence:ut,iridescenceMap:lt,iridescenceThicknessMap:xt,sheen:Kt,sheenColorMap:vt,sheenRoughnessMap:et,specularMap:rt,specularColorMap:bt,specularIntensityMap:G,transmission:Mt,transmissionMap:it,thicknessMap:nt,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===Fo&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:_t,alphaHash:qt,combine:_.combine,mapUv:At&&f(_.map.channel),aoMapUv:ne&&f(_.aoMap.channel),lightMapUv:tt&&f(_.lightMap.channel),bumpMapUv:ot&&f(_.bumpMap.channel),normalMapUv:ft&&f(_.normalMap.channel),displacementMapUv:St&&f(_.displacementMap.channel),emissiveMapUv:yt&&f(_.emissiveMap.channel),metalnessMapUv:$&&f(_.metalnessMap.channel),roughnessMapUv:pt&&f(_.roughnessMap.channel),anisotropyMapUv:Ct&&f(_.anisotropyMap.channel),clearcoatMapUv:B&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:L&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(_.sheenRoughnessMap.channel),specularMapUv:rt&&f(_.specularMap.channel),specularColorMapUv:bt&&f(_.specularColorMap.channel),specularIntensityMapUv:G&&f(_.specularIntensityMap.channel),transmissionMapUv:it&&f(_.transmissionMap.channel),thicknessMapUv:nt&&f(_.thicknessMap.channel),alphaMapUv:Tt&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ft||gt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(At||Tt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:At&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wn,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)b.push(T),b.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){const b=d[_.type];let T;if(b){const E=Di[b];T=Q0.clone(E.uniforms)}else T=_.uniforms;return T}function S(_,b){let T=h.get(b);return T!==void 0?++T.usedTimes:(T=new sS(i,b,_,s),c.push(T),h.set(b,T)),T}function v(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:w}}function hS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);const S=a(d,f,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,x,g,m){const y=a(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||uS),n.length>1&&n.sort(f||yf),s.length>1&&s.sort(f||yf)}function u(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function dS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new vf,i.set(n,[o])):s>=r.length?(o=new vf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ee};break;case"SpotLight":e={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function pS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mS=0;function gS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _S(i){const t=new fS,e=pS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Wt,o=new Wt;function a(c){let h=0,u=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,S=0,v=0,M=0,w=0,_=0,b=0,T=0,E=0;c.sort(gS);for(let C=0,I=c.length;C<I;C++){const P=c[C],A=P.color,N=P.intensity,U=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Zs?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=A.r*N,u+=A.g*N,d+=A.b*N;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],N);E++}else if(P.isSunLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,H=e.get(P);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=O;const q=V.getViewportCount();for(let at=0;at<q;at++)n.sunShadowMatrix[x+at]=V.getMatrix(at),n.sunShadowCascade[x+at]=V._cascadeData[at];x+=q,p++}n.sun[f]=z,f++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,H=e.get(P);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=P.shadow.matrix,M++}n.directional[g]=z,g++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(A).multiplyScalar(N),z.distance=U,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[y]=z;const V=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,V.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[y]=V.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=O,_++}y++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(A).multiplyScalar(N),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=z,S++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const V=P.shadow,H=e.get(P);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=z,m++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(N),z.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[v]=z,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==M||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=M,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=E,n.version=mS++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){const v=c[y];if(v.isSunLight){const M=n.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),u++}else if(v.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Mf(i){const t=new _S(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Mf(i),t.set(s,[a])):r>=o.length?(a=new Mf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const yS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vS=`uniform sampler2D shadow_pass;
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
}`,MS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],SS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Sf=new Wt,_o=new D,Nc=new D;function bS(i,t,e){let n=new Jo;const s=new Zt,r=new Zt,o=new Re,a=new i_,l=new s_,c={},h=e.maxTextureSize,u={[xi]:Ln,[Ln]:xi,[Wn]:Wn},d=new Qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:yS,fragmentShader:vS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ze;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ue(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let m=this.type;this.render=function(w,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Jp&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pl);const T=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Or),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=m!==this.type;I&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(A=>A.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,A=w.length;P<A;P++){const N=w[P],U=N.shadow;if(U===void 0){Jt("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const O=U.getFrameExtents();s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y));const z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Co){if(N.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ui(s.x,s.y,{format:Zs,type:zi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new $r(s.x,s.y,si),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Ps,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe}else N.isPointLight?(U.map=new Ou(s.x),U.map.depthTexture=new Rm(s.x,ki)):(U.map=new Ui(s.x,s.y),U.map.depthTexture=new $r(s.x,s.y,ki)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Ps,this.type===pl?(U.map.depthTexture.compareFunction=z?gm:mm,U.map.depthTexture.minFilter=xn,U.map.depthTexture.magFilter=xn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,b);const H=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let q=0;q<V;q++){const at=U.getCamera(q);if(N.isPointLight){const W=U.camera,j=U.matrix,ht=N.distance||W.far;ht!==W.far&&(W.far=ht,W.updateProjectionMatrix()),_o.setFromMatrixPosition(N.matrixWorld),W.position.copy(_o),Nc.copy(W.position),Nc.add(MS[q]),W.up.copy(SS[q]),W.lookAt(Nc),W.updateMatrixWorld(),j.makeTranslation(-_o.x,-_o.y,-_o.z),Sf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Sf,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,q),i.clear();else{q===0&&(i.setRenderTarget(U.map),i.clear());const W=U.getViewport(q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o)}n=U.getFrustum(q),v(_,b,at,N,H,this.type)}U.isPointLightShadow!==!0&&this.type===Co&&y(U,b),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,E,R)};function y(w,_){const b=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ui(s.x,s.y,{format:Zs,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function S(w,_,b,T){let E=null;const R=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)E=R;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const C=E.uuid,I=_.uuid;let P=c[C];P===void 0&&(P={},c[C]=P);let A=P[I];A===void 0&&(A=E.clone(),P[I]=A,_.addEventListener("dispose",M)),E=A}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Co?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const C=i.properties.get(E);C.light=b}return E}function v(w,_,b,T,E,R){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Co)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const P=t.update(w),A=w.material;if(Array.isArray(A)){const N=P.groups;for(let U=0,O=N.length;U<O;U++){const z=N[U],V=A[z.materialIndex];if(V&&V.visible){const H=S(w,V,T,R);w.onBeforeShadow(i,w,_,b,P,H,z),i.renderBufferDirect(b,null,P,H,w,z),w.onAfterShadow(i,w,_,b,P,H,z)}}}else if(A.visible){const N=S(w,A,T,R);w.onBeforeShadow(i,w,_,b,P,N,null),i.renderBufferDirect(b,null,P,N,w,null),w.onAfterShadow(i,w,_,b,P,N,null)}}const I=w.children;for(let P=0,A=I.length;P<A;P++)v(I[P],_,b,T,E,R)}function M(w){w.target.removeEventListener("dispose",M);for(const b in c){const T=c[b],E=w.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function wS(i,t){function e(){let G=!1;const it=new Re;let nt=null;const Rt=new Re(0,0,0,0);return{setMask:function(Tt){nt!==Tt&&!G&&(i.colorMask(Tt,Tt,Tt,Tt),nt=Tt)},setLocked:function(Tt){G=Tt},setClear:function(Tt,_t,qt,re,wt){wt===!0&&(Tt*=re,_t*=re,qt*=re),it.set(Tt,_t,qt,re),Rt.equals(it)===!1&&(i.clearColor(Tt,_t,qt,re),Rt.copy(it))},reset:function(){G=!1,nt=null,Rt.set(-1,0,0,0)}}}function n(){let G=!1,it=!1,nt=null,Rt=null,Tt=null;return{setReversed:function(_t){if(it!==_t){const qt=t.get("EXT_clip_control");_t?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),it=_t;const re=Tt;Tt=null,this.setClear(re)}},getReversed:function(){return it},setTest:function(_t){_t?dt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!G&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(it&&(_t=r0[_t]),Rt!==_t){switch(_t){case rh:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case ah:i.depthFunc(i.LESS);break;case Go:i.depthFunc(i.LEQUAL);break;case lh:i.depthFunc(i.EQUAL);break;case ch:i.depthFunc(i.GEQUAL);break;case hh:i.depthFunc(i.GREATER);break;case uh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=_t}},setLocked:function(_t){G=_t},setClear:function(_t){Tt!==_t&&(Tt=_t,it&&(_t=1-_t),i.clearDepth(_t))},reset:function(){G=!1,nt=null,Rt=null,Tt=null,it=!1}}}function s(){let G=!1,it=null,nt=null,Rt=null,Tt=null,_t=null,qt=null,re=null,wt=null;return{setTest:function(Yt){G||(Yt?dt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!G&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,ie,Ft){(nt!==Yt||Rt!==ie||Tt!==Ft)&&(i.stencilFunc(Yt,ie,Ft),nt=Yt,Rt=ie,Tt=Ft)},setOp:function(Yt,ie,Ft){(_t!==Yt||qt!==ie||re!==Ft)&&(i.stencilOp(Yt,ie,Ft),_t=Yt,qt=ie,re=Ft)},setLocked:function(Yt){G=Yt},setClear:function(Yt){wt!==Yt&&(i.clearStencil(Yt),wt=Yt)},reset:function(){G=!1,it=null,nt=null,Rt=null,Tt=null,_t=null,qt=null,re=null,wt=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,S=null,v=null,M=null,w=null,_=null,b=new ee(0,0,0),T=0,E=!1,R=null,C=null,I=null,P=null,A=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,O=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=O>=2);let V=null,H={};const q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),W=new Re().fromArray(q),j=new Re().fromArray(at);function ht(G,it,nt,Rt){const Tt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(G,_t),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<nt;qt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(it+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return _t}const Et={};Et[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Go),ot(!1),ft(ed),dt(i.CULL_FACE),ne(Or);function dt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ct(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function It(G,it){return d[G]!==it?(i.bindFramebuffer(G,it),d[G]=it,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function At(G,it){let nt=p,Rt=!1;if(G){nt=f.get(it),nt===void 0&&(nt=[],f.set(it,nt));const Tt=G.textures;if(nt.length!==Tt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,qt=Tt.length;_t<qt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=Tt.length,Rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(nt)}function kt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}const Qt={[Dr]:i.FUNC_ADD,[Tg]:i.FUNC_SUBTRACT,[Eg]:i.FUNC_REVERSE_SUBTRACT};Qt[Ag]=i.MIN,Qt[Rg]=i.MAX;const Xt={[Pg]:i.ZERO,[Cg]:i.ONE,[Lg]:i.SRC_COLOR,[Zp]:i.SRC_ALPHA,[Bg]:i.SRC_ALPHA_SATURATE,[Fg]:i.DST_COLOR,[Dg]:i.DST_ALPHA,[Ig]:i.ONE_MINUS_SRC_COLOR,[jp]:i.ONE_MINUS_SRC_ALPHA,[Ug]:i.ONE_MINUS_DST_COLOR,[Ng]:i.ONE_MINUS_DST_ALPHA,[Og]:i.CONSTANT_COLOR,[kg]:i.ONE_MINUS_CONSTANT_COLOR,[zg]:i.CONSTANT_ALPHA,[Vg]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(G,it,nt,Rt,Tt,_t,qt,re,wt,Yt){if(G===Or){g===!0&&(ct(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),G!==wg){if(G!==m||Yt!==E){if((y!==Dr||M!==Dr)&&(i.blendEquation(i.FUNC_ADD),y=Dr,M=Dr),Yt)switch(G){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nd:i.blendFunc(i.ONE,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",G);break}else switch(G){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case id:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sd:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",G);break}S=null,v=null,w=null,_=null,b.set(0,0,0),T=0,m=G,E=Yt}return}Tt=Tt||it,_t=_t||nt,qt=qt||Rt,(it!==y||Tt!==M)&&(i.blendEquationSeparate(Qt[it],Qt[Tt]),y=it,M=Tt),(nt!==S||Rt!==v||_t!==w||qt!==_)&&(i.blendFuncSeparate(Xt[nt],Xt[Rt],Xt[_t],Xt[qt]),S=nt,v=Rt,w=_t,_=qt),(re.equals(b)===!1||wt!==T)&&(i.blendColor(re.r,re.g,re.b,wt),b.copy(re),T=wt),m=G,E=!1}function tt(G,it){G.side===Wn?ct(i.CULL_FACE):dt(i.CULL_FACE);let nt=G.side===Ln;it&&(nt=!nt),ot(nt),G.blending===Fo&&G.transparent===!1?ne(Or):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const Rt=G.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),yt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(G){R!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),R=G)}function ft(G){G!==Sg?(dt(i.CULL_FACE),G!==C&&(G===ed?i.cullFace(i.BACK):G===bg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),C=G}function St(G){G!==I&&(U&&i.lineWidth(G),I=G)}function yt(G,it,nt){G?(dt(i.POLYGON_OFFSET_FILL),(P!==it||A!==nt)&&(P=it,A=nt,o.getReversed()&&(it=-it,nt=-nt),i.polygonOffset(it,nt))):ct(i.POLYGON_OFFSET_FILL)}function $(G){G?dt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function pt(G){G===void 0&&(G=i.TEXTURE0+N-1),V!==G&&(i.activeTexture(G),V=G)}function gt(G,it,nt){nt===void 0&&(V===null?nt=i.TEXTURE0+N-1:nt=V);let Rt=H[nt];Rt===void 0&&(Rt={type:void 0,texture:void 0},H[nt]=Rt),(Rt.type!==G||Rt.texture!==it)&&(V!==nt&&(i.activeTexture(nt),V=nt),i.bindTexture(G,it||Et[G]),Rt.type=G,Rt.texture=it)}function k(){const G=H[V];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(G){te("WebGLState:",G)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(G){te("WebGLState:",G)}}function zt(){try{i.texSubImage2D(...arguments)}catch(G){te("WebGLState:",G)}}function ut(){try{i.texSubImage3D(...arguments)}catch(G){te("WebGLState:",G)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){te("WebGLState:",G)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){te("WebGLState:",G)}}function Ct(){try{i.texStorage2D(...arguments)}catch(G){te("WebGLState:",G)}}function B(){try{i.texStorage3D(...arguments)}catch(G){te("WebGLState:",G)}}function L(){try{i.texImage2D(...arguments)}catch(G){te("WebGLState:",G)}}function Y(){try{i.texImage3D(...arguments)}catch(G){te("WebGLState:",G)}}function mt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function lt(G,it){u[G]!==it&&(i.pixelStorei(G,it),u[G]=it)}function xt(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function vt(G){j.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),j.copy(G))}function et(G,it){let nt=c.get(it);nt===void 0&&(nt=new WeakMap,c.set(it,nt));let Rt=nt.get(G);Rt===void 0&&(Rt=i.getUniformBlockIndex(it,G.name),i.uniformBlockBinding(it,Rt,Rt),nt.set(G,Rt))}function rt(G,it,nt){const Tt=c.get(it).get(G);l[Tt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,nt),l[Tt]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,H={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,S=null,v=null,M=null,w=null,_=null,b=new ee(0,0,0),T=0,E=!1,R=null,C=null,I=null,P=null,A=null,W.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:ct,bindFramebuffer:It,drawBuffers:At,useProgram:kt,setBlending:ne,setMaterial:tt,setFlipSided:ot,setCullFace:ft,setLineWidth:St,setPolygonOffset:yt,setScissorTest:$,activeTexture:pt,bindTexture:gt,unbindTexture:k,compressedTexImage2D:Lt,compressedTexImage3D:Pt,texImage2D:L,texImage3D:Y,pixelStorei:lt,getParameter:mt,updateUBOMapping:et,uniformBlockBinding:rt,texStorage2D:Ct,texStorage3D:B,texSubImage2D:zt,texSubImage3D:ut,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Mt,scissor:xt,viewport:vt,reset:bt}}function TS(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,L){return g?new OffscreenCanvas(B,L):Ko("canvas")}function y(B,L,Y){let mt=1;const lt=Ct(B);if((lt.width>Y||lt.height>Y)&&(mt=Y/Math.max(lt.width,lt.height)),mt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const xt=Math.floor(mt*lt.width),vt=Math.floor(mt*lt.height);d===void 0&&(d=m(xt,vt));const et=L?m(xt,vt):d;return et.width=xt,et.height=vt,et.getContext("2d").drawImage(B,0,0,xt,vt),Jt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+xt+"x"+vt+")."),et}else return"data"in B&&Jt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),B;return B}function S(B){return B.generateMipmaps}function v(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(B,L,Y,mt,lt,xt=!1){if(B!==null){if(i[B]!==void 0)return i[B];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let vt;mt&&(vt=t.get("EXT_texture_norm16"),vt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=L;if(L===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),Y===i.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),L===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),L===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),Y===i.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),L===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),L===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),L===i.RGB&&(Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),Y===i.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),L===i.RGBA){const rt=xt?Cl:fe.getTransfer(lt);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=rt===Se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),Y===i.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(B,L){let Y;return B?L===null||L===ki||L===Xr?Y=i.DEPTH24_STENCIL8:L===si?Y=i.DEPTH32F_STENCIL8:L===Xo&&(Y=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ki||L===Xr?Y=i.DEPTH_COMPONENT24:L===si?Y=i.DEPTH_COMPONENT32F:L===Xo&&(Y=i.DEPTH_COMPONENT16),Y}function b(B,L){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==Qe&&B.minFilter!==xn?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function T(B){const L=new WeakRef(B);n.get(B).__ref=L,p.add(L),x.register(B,L,L)}function E(B){const L=n.get(B).__ref;L!==void 0&&(p.delete(L),x.unregister(L))}function R(B){I(B.target)}function C(B){P(B.target)}function I(B){B.removeEventListener("dispose",R),E(B),N(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function P(B){B.removeEventListener("dispose",C),E(B),O(B)}function A(){for(const B of p){const L=B.deref();L!==void 0&&(L.isRenderTarget===!0?P(L):I(L))}p.clear(),u.clear()}function N(B){const L=n.get(B);if(L.__webglInit===void 0)return;const Y=B.source,mt=f.get(Y);if(mt){const lt=mt[L.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&U(B),Object.keys(mt).length===0&&f.delete(Y)}n.remove(B)}function U(B){const L=n.get(B);i.deleteTexture(L.__webglTexture);const Y=B.source,mt=f.get(Y);delete mt[L.__cacheKey],o.memory.textures--}function O(B){const L=n.get(B);L.__depthDisposeCallback&&L.__depthDisposeCallback();const Y=B.depthTexture;if(Y&&Y.renderTarget===B&&I(Y),B.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(L.__webglFramebuffer[lt]))for(let xt=0;xt<L.__webglFramebuffer[lt].length;xt++)i.deleteFramebuffer(L.__webglFramebuffer[lt][xt]);else i.deleteFramebuffer(L.__webglFramebuffer[lt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[lt])}else{if(Array.isArray(L.__webglFramebuffer))for(let lt=0;lt<L.__webglFramebuffer.length;lt++)i.deleteFramebuffer(L.__webglFramebuffer[lt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let lt=0;lt<L.__webglColorRenderbuffer.length;lt++)L.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[lt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const mt=B.textures;for(let lt=0,xt=mt.length;lt<xt;lt++){const vt=n.get(mt[lt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(mt[lt])}n.remove(B)}let z=0;function V(){z=0}function H(){return z}function q(B){z=B}function at(){const B=z;return B>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,B}function W(B){const L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.mipmapsAutoUpdate),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function j(B,L){const Y=n.get(B);if(B.isVideoTexture&&Kt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){const mt=B.image;if(mt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Y,B,L);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+L)}function ht(B,L){const Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){tt(Y,B,L);return}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+L)}function Et(B,L){const Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){tt(Y,B,L);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+L)}function dt(B,L){const Y=n.get(B);if(B.version>0&&Y.__version!==B.version){ot(Y,B,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+L)}const ct={[Wr]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},It={[Qe]:i.NEAREST,[am]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},At={[Jg]:i.NEVER,[_m]:i.ALWAYS,[Zg]:i.LESS,[mm]:i.LEQUAL,[jg]:i.EQUAL,[gm]:i.GEQUAL,[Qg]:i.GREATER,[t0]:i.NOTEQUAL};function kt(B,L){if(L.type===si&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===xn||L.magFilter===ml||L.magFilter===Lo||L.magFilter===Fi||L.minFilter===xn||L.minFilter===ml||L.minFilter===Lo||L.minFilter===Fi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,ct[L.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,ct[L.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,ct[L.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,It[L.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,It[L.minFilter]),L.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,At[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Qe||L.minFilter!==Lo&&L.minFilter!==Fi||L.type===si&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Qt(B,L){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",R),T(L));const mt=L.source;let lt=f.get(mt);lt===void 0&&(lt={},f.set(mt,lt));const xt=W(L);if(xt!==B.__cacheKey){lt[xt]===void 0&&(lt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[xt].usedTimes++;const vt=lt[B.__cacheKey];vt!==void 0&&(lt[B.__cacheKey].usedTimes--,vt.usedTimes===0&&U(L)),B.__cacheKey=xt,B.__webglTexture=lt[xt].texture}return Y}function Xt(B,L,Y){return Math.floor(Math.floor(B/Y)/L)}function ne(B,L,Y,mt){const xt=B.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,Y,mt,L.data);else{xt.sort((G,it)=>G.start-it.start);let vt=0;for(let G=1;G<xt.length;G++){const it=xt[vt],nt=xt[G],Rt=it.start+it.count,Tt=Xt(nt.start,L.width,4),_t=Xt(it.start,L.width,4);nt.start<=Rt+1&&Tt===_t&&Xt(nt.start+nt.count-1,L.width,4)===Tt?it.count=Math.max(it.count,nt.start+nt.count-it.start):(++vt,xt[vt]=nt)}xt.length=vt+1;const et=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let G=0,it=xt.length;G<it;G++){const nt=xt[G],Rt=Math.floor(nt.start/4),Tt=Math.ceil(nt.count/4),_t=Rt%L.width,qt=Math.floor(Rt/L.width),re=Tt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,_t,qt,re,wt,Y,mt,L.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function tt(B,L,Y){let mt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(mt=i.TEXTURE_3D);const lt=Qt(B,L),xt=L.source;e.bindTexture(mt,B.__webglTexture,i.TEXTURE0+Y);const vt=n.get(xt);if(xt.version!==vt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){const wt=fe.getPrimaries(fe.workingColorSpace),Yt=L.colorSpace===Ts?null:fe.getPrimaries(L.colorSpace),ie=L.colorSpace===Ts||wt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let rt=y(L.image,!1,s.maxTextureSize);rt=Mt(L,rt);const bt=r.convert(L.format,L.colorSpace),G=r.convert(L.type);let it=w(L.internalFormat,bt,G,L.normalized,L.colorSpace,L.isVideoTexture);kt(mt,L);let nt;const Rt=L.mipmaps,Tt=L.isVideoTexture!==!0,_t=vt.__version===void 0||lt===!0,qt=xt.dataReady,re=b(L,rt);if(L.isDepthTexture)it=_(L.format===Es,L.type),_t&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,it,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,it,rt.width,rt.height,0,bt,G,null));else if(L.isDataTexture)if(Rt.length>0){Tt&&_t&&e.texStorage2D(i.TEXTURE_2D,re,it,Rt[0].width,Rt[0].height);for(let wt=0,Yt=Rt.length;wt<Yt;wt++)nt=Rt[wt],Tt?qt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,nt.width,nt.height,bt,G,nt.data):e.texImage2D(i.TEXTURE_2D,wt,it,nt.width,nt.height,0,bt,G,nt.data);L.generateMipmaps=!1}else Tt?(_t&&e.texStorage2D(i.TEXTURE_2D,re,it,rt.width,rt.height),qt&&ne(L,rt,bt,G)):e.texImage2D(i.TEXTURE_2D,0,it,rt.width,rt.height,0,bt,G,rt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Tt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,it,Rt[0].width,Rt[0].height,rt.depth);for(let wt=0,Yt=Rt.length;wt<Yt;wt++)if(nt=Rt[wt],L.format!==gi)if(bt!==null)if(Tt){if(qt)if(L.layerUpdates.size>0){const ie=tf(nt.width,nt.height,L.format,L.type);for(const Ft of L.layerUpdates){const pe=nt.data.subarray(Ft*ie/nt.data.BYTES_PER_ELEMENT,(Ft+1)*ie/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Ft,nt.width,nt.height,1,bt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,nt.width,nt.height,rt.depth,bt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,it,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,nt.width,nt.height,rt.depth,bt,G,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,it,nt.width,nt.height,rt.depth,0,bt,G,nt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Tt&&_t&&e.texStorage2D(i.TEXTURE_2D,re,it,Rt[0].width,Rt[0].height);for(let wt=0,Yt=Rt.length;wt<Yt;wt++)nt=Rt[wt],L.format!==gi?bt!==null?Tt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,nt.width,nt.height,bt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,it,nt.width,nt.height,0,nt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?qt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,nt.width,nt.height,bt,G,nt.data):e.texImage2D(i.TEXTURE_2D,wt,it,nt.width,nt.height,0,bt,G,nt.data)}else if(L.isDataArrayTexture)if(Tt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,it,rt.width,rt.height,rt.depth),qt)if(L.layerUpdates.size>0){const wt=tf(rt.width,rt.height,L.format,L.type);for(const Yt of L.layerUpdates){const ie=rt.data.subarray(Yt*wt/rt.data.BYTES_PER_ELEMENT,(Yt+1)*wt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,rt.width,rt.height,1,bt,G,ie)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,G,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,rt.width,rt.height,rt.depth,0,bt,G,rt.data);else if(L.isData3DTexture)Tt?(_t&&e.texStorage3D(i.TEXTURE_3D,re,it,rt.width,rt.height,rt.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,G,rt.data)):e.texImage3D(i.TEXTURE_3D,0,it,rt.width,rt.height,rt.depth,0,bt,G,rt.data);else if(L.isFramebufferTexture){if(_t)if(Tt)e.texStorage2D(i.TEXTURE_2D,re,it,rt.width,rt.height);else{let wt=rt.width,Yt=rt.height;for(let ie=0;ie<re;ie++)e.texImage2D(i.TEXTURE_2D,ie,it,wt,Yt,0,bt,G,null),wt>>=1,Yt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){const wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),rt.parentNode!==wt){wt.appendChild(rt),u.add(L),wt.onpaint=Yt=>{const ie=Yt.changedElements;for(const Ft of u)ie.includes(Ft.image)&&(Ft.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{const ie=i.RGBA,Ft=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Ft,pe,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Tt&&_t){const wt=Ct(Rt[0]);e.texStorage2D(i.TEXTURE_2D,re,it,wt.width,wt.height)}for(let wt=0,Yt=Rt.length;wt<Yt;wt++)nt=Rt[wt],Tt?qt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,bt,G,nt):e.texImage2D(i.TEXTURE_2D,wt,it,bt,G,nt);L.generateMipmaps=!1}else if(Tt){if(_t){const wt=Ct(rt);e.texStorage2D(i.TEXTURE_2D,re,it,wt.width,wt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,G,rt)}else e.texImage2D(i.TEXTURE_2D,0,it,bt,G,rt);S(L)&&L.mipmapsAutoUpdate===!0&&v(mt),vt.__version=xt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function ot(B,L,Y){if(L.image.length!==6)return;const mt=Qt(B,L),lt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Y);const xt=n.get(lt);if(lt.version!==xt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);const vt=fe.getPrimaries(fe.workingColorSpace),et=L.colorSpace===Ts?null:fe.getPrimaries(L.colorSpace),rt=L.colorSpace===Ts||vt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);const bt=L.isCompressedTexture||L.image[0].isCompressedTexture,G=L.image[0]&&L.image[0].isDataTexture,it=[];for(let Ft=0;Ft<6;Ft++)!bt&&!G?it[Ft]=y(L.image[Ft],!0,s.maxCubemapSize):it[Ft]=G?L.image[Ft].image:L.image[Ft],it[Ft]=Mt(L,it[Ft]);const nt=it[0],Rt=r.convert(L.format,L.colorSpace),Tt=r.convert(L.type);let _t=w(L.internalFormat,Rt,Tt,L.normalized,L.colorSpace);const qt=L.isVideoTexture!==!0,re=xt.__version===void 0||mt===!0,wt=lt.dataReady;let Yt=b(L,nt);kt(i.TEXTURE_CUBE_MAP,L);let ie;if(L.isDepthTexture){if(_t=_(L.format===Es,L.type),re)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,nt.width,nt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,_t,nt.width,nt.height,0,Rt,Tt,null)}else if(bt){qt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,nt.width,nt.height);for(let Ft=0;Ft<6;Ft++){ie=it[Ft].mipmaps;for(let pe=0;pe<ie.length;pe++){const Pe=ie[pe];L.format!==gi?Rt!==null?qt?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,0,0,Pe.width,Pe.height,Rt,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,_t,Pe.width,Pe.height,0,Pe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,0,0,Pe.width,Pe.height,Rt,Tt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,_t,Pe.width,Pe.height,0,Rt,Tt,Pe.data)}}}else{if(ie=L.mipmaps,qt&&re){ie.length>0&&Yt++;const Ft=Ct(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(G){qt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,it[Ft].width,it[Ft].height,Rt,Tt,it[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,_t,it[Ft].width,it[Ft].height,0,Rt,Tt,it[Ft].data);for(let pe=0;pe<ie.length;pe++){const Nn=ie[pe].image[Ft].image;qt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,0,0,Nn.width,Nn.height,Rt,Tt,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,_t,Nn.width,Nn.height,0,Rt,Tt,Nn.data)}}else{qt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Rt,Tt,it[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,_t,Rt,Tt,it[Ft]);for(let pe=0;pe<ie.length;pe++){const Pe=ie[pe];qt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,0,0,Rt,Tt,Pe.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,_t,Rt,Tt,Pe.image[Ft])}}}S(L)&&L.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xt.__version=lt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function ft(B,L,Y,mt,lt,xt){const vt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),rt=w(Y.internalFormat,vt,et,Y.normalized,Y.colorSpace),bt=n.get(L),G=n.get(Y);if(G.__renderTarget=L,!bt.__hasExternalTextures){const it=Math.max(1,L.width>>xt),nt=Math.max(1,L.height>>xt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,xt,rt,it,nt,L.depth,0,vt,et,null):e.texImage2D(lt,xt,rt,it,nt,0,vt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),ut(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,lt,G.__webglTexture,0,zt(L)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,lt,G.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(B,L,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,B),L.depthBuffer){const mt=L.depthTexture,lt=mt&&mt.isDepthTexture?mt.type:null,xt=_(L.stencilBuffer,lt),vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(L),xt,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(L),xt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,xt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,B)}else{const mt=L.textures;for(let lt=0;lt<mt.length;lt++){const xt=mt[lt],vt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),rt=w(xt.internalFormat,vt,et,xt.normalized,xt.colorSpace);ut(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(L),rt,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(L),rt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,rt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(B,L,Y){const mt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const lt=n.get(L.depthTexture);lt.__renderTarget=L;const xt=mt?L.depthTexture.image[0]:L.depthTexture.image;(!lt.__webglTexture||xt.width!==L.width||xt.height!==L.height)&&(xt.width=L.width,xt.height=L.height,L.depthTexture.needsUpdate=!0),mt?dt(L.depthTexture,0):j(L.depthTexture,0);const vt=lt.__webglTexture,et=zt(L),rt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,bt=L.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ps)ut(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,vt,0);else if(L.depthTexture.format===Es)ut(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(B){const L=n.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){const mt=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),mt){const lt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,mt.removeEventListener("dispose",lt)};mt.addEventListener("dispose",lt),L.__depthDisposeCallback=lt}L.__boundDepthTexture=mt}if(B.depthTexture&&!L.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)yt(L.__webglFramebuffer[mt],B,mt);else B.texture.mipmaps.length>0?yt(L.__webglFramebuffer[0],B,0):yt(L.__webglFramebuffer,B,0);else if(Y){L.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[mt]),L.__webglDepthbuffer[mt]===void 0)L.__webglDepthbuffer[mt]=i.createRenderbuffer(),St(L.__webglDepthbuffer[mt],B,!1);else{const lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,xt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),St(L.__webglDepthbuffer,B,!1);else{const lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(B,L,Y){const mt=n.get(B);L!==void 0&&ft(mt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&$(B)}function gt(B){const L=B.texture,Y=n.get(B),mt=n.get(L);B.addEventListener("dispose",C),T(B);const lt=B.textures,xt=B.isWebGLCubeRenderTarget===!0,vt=lt.length>1;if(vt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=L.version,o.memory.textures++),xt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(L.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let rt=0;rt<L.mipmaps.length;rt++)Y.__webglFramebuffer[et][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(L.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<L.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(vt)for(let et=0,rt=lt.length;et<rt;et++){const bt=n.get(lt[et]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ut(B)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<lt.length;et++){const rt=lt[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);const bt=r.convert(rt.format,rt.colorSpace),G=r.convert(rt.type),it=w(rt.internalFormat,bt,G,rt.normalized,rt.colorSpace,B.isXRRenderTarget===!0),nt=zt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,it,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),St(Y.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),kt(i.TEXTURE_CUBE_MAP,L);for(let et=0;et<6;et++)if(L.mipmaps.length>0)for(let rt=0;rt<L.mipmaps.length;rt++)ft(Y.__webglFramebuffer[et][rt],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,rt);else ft(Y.__webglFramebuffer[et],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(L)?v(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let et=0,rt=lt.length;et<rt;et++){const bt=lt[et],G=n.get(bt);let it=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(it=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,G.__webglTexture),kt(it,bt),ft(Y.__webglFramebuffer,B,bt,i.COLOR_ATTACHMENT0+et,it,0),S(bt)&&v(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(et=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,mt.__webglTexture),kt(et,L),L.mipmaps.length>0)for(let rt=0;rt<L.mipmaps.length;rt++)ft(Y.__webglFramebuffer[rt],B,L,i.COLOR_ATTACHMENT0,et,rt);else ft(Y.__webglFramebuffer,B,L,i.COLOR_ATTACHMENT0,et,0);S(L)?v(et):L.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&$(B)}function k(B){const L=B.textures;for(let Y=0,mt=L.length;Y<mt;Y++){const lt=L[Y];if(S(lt)&&lt.mipmapsAutoUpdate===!0){const xt=M(B),vt=n.get(lt).__webglTexture;e.bindTexture(xt,vt),v(xt),e.unbindTexture()}}}const Lt=[];function Pt(B){if(B.samples>0){if(ut(B)===!1){const L=B.textures,Y=B.width,mt=B.height;let lt=i.COLOR_BUFFER_BIT;const xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(B),et=L.length>1;if(et)for(let bt=0;bt<L.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let bt=0;bt<L.length;bt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);const G=n.get(L[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,lt,i.NEAREST),l===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+bt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Lt.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let bt=0;bt<L.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);const G=n.get(L[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){const L=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function zt(B){return Math.min(s.maxSamples,B.samples)}function ut(B){const L=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Kt(B){const L=o.render.frame;h.get(B)!==L&&(h.set(B,L),B.update())}function Mt(B,L){const Y=B.colorSpace,mt=B.format,lt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==Kn&&Y!==Ts&&(fe.getTransfer(Y)===Se?(mt!==gi||lt!==Xn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Y)),L}function Ct(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=V,this.getTextureUnits=H,this.setTextureUnits=q,this.setTexture2D=j,this.setTexture2DArray=ht,this.setTexture3D=Et,this.setTextureCube=dt,this.rebindTextures=pt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ut,this.dispose=A}function ES(i,t){function e(n,s=Ts){let r;const o=fe.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===um)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lm)return i.BYTE;if(n===cm)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===pu)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===dm)return i.ALPHA;if(n===fm)return i.RGB;if(n===gi)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===xu)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===yu)return i.RG_INTEGER;if(n===vu)return i.RGBA_INTEGER;if(n===gl||n===_l||n===xl||n===yl)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===fh||n===ph||n===mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gh||n===_h||n===xh||n===yh||n===vh||n===Rl||n===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gh||n===_h)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yh)return r.COMPRESSED_R11_EAC;if(n===vh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rl)return r.COMPRESSED_RG11_EAC;if(n===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sh||n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===Ph||n===Ch||n===Lh||n===Ih||n===Dh||n===Nh||n===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ih)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uh||n===Bh||n===Oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===zh||n===Pl||n===Vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const AS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`;class PS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pm(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qs({vertexShader:AS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class CS extends Ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new PS,m={},y=e.getContextAttributes();let S=null,v=null;const M=[],w=[],_=new Zt;let b=null,T=null;const E=new On;E.viewport=new Re;const R=new On;R.viewport=new Re;const C=[E,R],I=new P_;let P=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=M[W];return j===void 0&&(j=new dc,M[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=M[W];return j===void 0&&(j=new dc,M[W]=j),j.getGripSpace()},this.getHand=function(W){let j=M[W];return j===void 0&&(j=new dc,M[W]=j),j.getHandSpace()};function N(W){const j=w.indexOf(W.inputSource);if(j===-1)return;const ht=M[j];ht!==void 0&&(ht.update(W.inputSource,W.frame,c||o),ht.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let W=0;W<M.length;W++){const j=w[W];j!==null&&(w[W]=null,M[W].disconnect(j))}P=null,A=null,g.reset();for(const W in m)delete m[W];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),T!==null){const W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Et=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Es:Ps,Et=y.stencil?Xr:ki);const ct={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ui(d.textureWidth,d.textureHeight,{format:gi,type:Xn,depthTexture:new $r(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ui(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(W){for(let j=0;j<W.removed.length;j++){const ht=W.removed[j],Et=w.indexOf(ht);Et>=0&&(w[Et]=null,M[Et].disconnect(ht))}for(let j=0;j<W.added.length;j++){const ht=W.added[j];let Et=w.indexOf(ht);if(Et===-1){for(let ct=0;ct<M.length;ct++)if(ct>=w.length){w.push(ht),Et=ct;break}else if(w[ct]===null){w[ct]=ht,Et=ct;break}if(Et===-1)break}const dt=M[Et];dt&&dt.connect(ht)}}function z(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,ht=W.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),I.near=R.near=E.near=j,I.far=R.far=E.far=ht,(P!==I.near||A!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,A=I.far),I.layers.mask=W.layers.mask|6,E.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const Et=W.parent,dt=I.cameras;z(I,Et);for(let ct=0;ct<dt.length;ct++)z(dt[ct],Et);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),V(W,I,Et)};function V(W,j,ht){ht===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(ht.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let H=null;function q(W,j){if(h=j.getViewerPose(c||o),p=j,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Et=!1;ht.length!==I.cameras.length&&(I.cameras.length=0,Et=!0);for(let At=0;At<ht.length;At++){const kt=ht[At];let Qt=null;if(f!==null)Qt=f.getViewport(kt);else{const ne=u.getViewSubImage(d,kt);Qt=ne.viewport,At===0&&(t.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(v))}let Xt=C[At];Xt===void 0&&(Xt=new On,Xt.layers.enable(At),Xt.viewport=new Re,C[At]=Xt),Xt.matrix.fromArray(kt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(kt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),At===0&&(I.matrix.copy(Xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Et===!0&&I.cameras.push(Xt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const At=u.getDepthInformation(ht[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let At=0;At<ht.length;At++){const kt=ht[At].camera;if(kt){let Qt=m[kt];Qt||(Qt=new Pm,m[kt]=Qt);const Xt=u.getCameraImage(kt);Qt.sourceTexture=Xt}}}}for(let ht=0;ht<M.length;ht++){const Et=w[ht],dt=M[ht];Et!==null&&dt!==void 0&&dt.update(Et,j,c||o)}H&&H(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}const at=new Fm;at.setAnimationLoop(q),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}}const LS=new Wt,Xm=new ae;Xm.set(-1,0,0,0,1,0,0,0,1);function IS(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cm(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(LS.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function DS(i,t,e,n){let s={},r={};function o(y,S){const v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));const M=S.program;n.updateUBOMapping(y,M);const w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){const S=i.createBuffer(),v=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){const S=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,_=v.length;w<_;w++){const b=v[w];if(Array.isArray(b))for(let T=0,E=b.length;T<E;T++)h(b[T],w,T,M);else h(b,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,M){if(d(y,S,v,M)===!0){const w=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let T=0;T<_.length;T++){const E=_[T],R=x(E,!0);u(E,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function d(y,S,v,M){const w=y.value,_=S+"_"+v;if(Array.isArray(w)){M[_]===void 0&&(M[_]=[]);const b=M[_];let T=!1;for(let E=0;E<w.length;E++)f(w[E],b,E)===!0&&(T=!0);return T}return f(w,M,_)}function f(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{const M=S[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){const S=y.uniforms;let v=0;const M=16;for(let _=0,b=S.length;_<b;_++){const T=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,R=T.length;E<R;E++){const C=T[E],I=Array.isArray(C.value)?C.value:[C.value],P=Array.isArray(S[_])||Array.isArray(C.value);let A=v;for(let U=0,O=I.length;U<O;U++){const z=I[U],V=x(z,P),H=v%M,q=H%V.boundary,at=H+q;v+=q,at!==0&&M-at<V.storage&&(v+=M-at),U===0&&(A=v),v+=V.storage}const N=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new N((v-A)/Float32Array.BYTES_PER_ELEMENT),C.__offset=A}}const w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y,S){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){const S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}const NS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function FS(){return wi===null&&(wi=new Au(NS,16,16,Zs,zi),wi.name="DFG_LUT",wi.minFilter=xn,wi.magFilter=xn,wi.wrapS=Ni,wi.wrapT=Ni,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class US{constructor(t={}){const{canvas:e=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=f,g=new Set([vu,yu,xu]),m=new Set([Xn,ki,Xo,Xr,mu,gu]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const _=[],b=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let R=!1,C=null,I=null,P=null,A=null;this._outputColorSpace=_n;let N=0,U=0,O=null,z=-1,V=null;const H=new Re,q=new Re;let at=null;const W=new ee(0);let j=0,ht=e.width,Et=e.height,dt=1,ct=null,It=null;const At=new Re(0,0,ht,Et),kt=new Re(0,0,ht,Et);let Qt=!1;const Xt=new Jo,ne=new Pu;let tt=!1,ot=!1;const ft=new Wt,St=new D,yt=new Re,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function gt(){return O===null?dt:1}let k=n;function Lt(F,X){return e.getContext(F,X)}let Pt,zt,ut,Kt,Mt,Ct,B,L,Y,mt,lt,xt,vt,et,rt,bt,G,it,nt,Rt,Tt,_t,qt;try{const F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ea}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),k===null){const X="webgl2";if(k=Lt(X,F),k===null)throw Lt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(F){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),te("WebGLRenderer: "+F.message),F}function re(){Pt=new kv(k),Pt.init(),Tt=new ES(k,Pt),zt=new Rv(k,Pt,t,Tt),ut=new wS(k,Pt),zt.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),I=k.createFramebuffer(),P=k.createFramebuffer(),A=k.createFramebuffer(),Kt=new Hv(k),Mt=new hS,Ct=new TS(k,Pt,ut,Mt,zt,Tt,Kt),B=new Ov(E),L=new W_(k),_t=new Ev(k,L),Y=new zv(k,L,Kt,_t),mt=new Wv(k,Y,L,_t,Kt),it=new Gv(k,zt,Ct),rt=new Pv(Mt),lt=new cS(E,B,Pt,zt,_t,rt),xt=new IS(E,Mt),vt=new dS,et=new xS(Pt),G=new Tv(E,B,ut,mt,p,l),bt=new bS(E,mt,zt),qt=new DS(k,Kt,zt,ut),nt=new Av(k,Pt,Kt),Rt=new Vv(k,Pt,Kt),Kt.programs=lt.programs,E.capabilities=zt,E.extensions=Pt,E.properties=Mt,E.renderLists=vt,E.shadowMap=bt,E.state=ut,E.info=Kt}x!==Xn&&(T=new qv(x,e.width,e.height,a,s,r));const wt=new CS(E,k);this.xr=wt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const F=Pt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=Pt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(F){F!==void 0&&(dt=F,this.setSize(ht,Et,!1))},this.getSize=function(F){return F.set(ht,Et)},this.setSize=function(F,X,st=!0){if(wt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=F,Et=X,e.width=Math.floor(F*dt),e.height=Math.floor(X*dt),st===!0&&(e.style.width=F+"px",e.style.height=X+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,F,X)},this.getDrawingBufferSize=function(F){return F.set(ht*dt,Et*dt).floor()},this.setDrawingBufferSize=function(F,X,st){ht=F,Et=X,dt=st,e.width=Math.floor(F*st),e.height=Math.floor(X*st),this.setViewport(0,0,F,X)},this.setEffects=function(F){if(x===Xn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let X=0;X<F.length;X++)if(F[X].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(H)},this.getViewport=function(F){return F.copy(At)},this.setViewport=function(F,X,st,K){F.isVector4?At.set(F.x,F.y,F.z,F.w):At.set(F,X,st,K),ut.viewport(H.copy(At).multiplyScalar(gt()).round())},this.getScissor=function(F){return F.copy(kt)},this.setScissor=function(F,X,st,K){F.isVector4?kt.set(F.x,F.y,F.z,F.w):kt.set(F,X,st,K),ut.scissor(q.copy(kt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(F){ut.setScissorTest(Qt=F)},this.setOpaqueSort=function(F){ct=F},this.setTransparentSort=function(F){It=F},this.getClearColor=function(F){return F.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(F=!0,X=!0,st=!0){let K=0;if(F){let J=!1;if(O!==null){const Nt=O.texture.format;J=g.has(Nt)}if(J){const Nt=O.texture.type,Vt=m.has(Nt),Dt=G.getClearColor(),Bt=G.getClearAlpha(),$t=Dt.r,oe=Dt.g,me=Dt.b;Vt?(y[0]=$t,y[1]=oe,y[2]=me,y[3]=Bt,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=$t,S[1]=oe,S[2]=me,S[3]=Bt,k.clearBufferiv(k.COLOR,0,S))}else K|=k.COLOR_BUFFER_BIT}X&&(K|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),C=F},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),G.dispose(),vt.dispose(),et.dispose(),Ct.dispose(),Mt.dispose(),B.dispose(),mt.dispose(),Y.dispose(),_t.dispose(),qt.dispose(),lt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ds),wt.removeEventListener("sessionend",ro),Si.stop()};function Yt(F){F.preventDefault(),Ll("WebGLRenderer: Context Lost."),R=!0}function ie(){Ll("WebGLRenderer: Context Restored."),R=!1;const F=Kt.autoReset,X=bt.enabled,st=bt.autoUpdate,K=bt.needsUpdate,J=bt.type;re(),Kt.autoReset=F,bt.enabled=X,bt.autoUpdate=st,bt.needsUpdate=K,bt.type=J}function Ft(F){te("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function pe(F){const X=F.target;X.removeEventListener("dispose",pe),Pe(X)}function Pe(F){Nn(F),Mt.remove(F)}function Nn(F){const X=Mt.get(F).programs;X!==void 0&&(X.forEach(function(st){lt.releaseProgram(st)}),F.isShaderMaterial&&lt.releaseShaderCache(F))}this.renderBufferDirect=function(F,X,st,K,J,Nt){X===null&&(X=$);const Vt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Dt=En(F,X,st,K,J);ut.setMaterial(K,Vt);let Bt=st.index,$t=1;if(K.wireframe===!0){if(Bt=Y.getWireframeAttribute(st),Bt===void 0)return;$t=2}const oe=st.drawRange,me=st.attributes.position;let Ht=oe.start*$t,ge=(oe.start+oe.count)*$t;Nt!==null&&(Ht=Math.max(Ht,Nt.start*$t),ge=Math.min(ge,(Nt.start+Nt.count)*$t)),Bt!==null?(Ht=Math.max(Ht,0),ge=Math.min(ge,Bt.count)):me!=null&&(Ht=Math.max(Ht,0),ge=Math.min(ge,me.count));const qe=ge-Ht;if(qe<0||qe===1/0)return;_t.setup(J,K,Dt,st,Bt);let Ee,Te=nt;if(Bt!==null&&(Ee=L.get(Bt),Te=Rt,Te.setIndex(Ee)),J.isMesh)K.wireframe===!0?(ut.setLineWidth(K.wireframeLinewidth*gt()),Te.setMode(k.LINES)):Te.setMode(k.TRIANGLES);else if(J.isLine){let Mn=K.linewidth;Mn===void 0&&(Mn=1),ut.setLineWidth(Mn*gt()),J.isLineSegments?Te.setMode(k.LINES):J.isLineLoop?Te.setMode(k.LINE_LOOP):Te.setMode(k.LINE_STRIP)}else J.isPoints?Te.setMode(k.POINTS):J.isSprite&&Te.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Mn=J._multiDrawStarts,Gt=J._multiDrawCounts,An=J._multiDrawCount,ye=Bt?L.get(Bt).bytesPerElement:1,Us=Mt.get(K).currentProgram.getUniforms();for(let Sn=0;Sn<An;Sn++)Us.setValue(k,"_gl_DrawID",Sn),Te.render(Mn[Sn]/ye,Gt[Sn])}else if(J.isInstancedMesh)Te.renderInstances(Ht,qe,J.count);else if(st.isInstancedBufferGeometry){const Mn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Gt=Math.min(st.instanceCount,Mn);Te.renderInstances(Ht,qe,Gt)}else Te.render(Ht,qe)};function us(F,X,st,K){C!==null&&F.isNodeMaterial&&C.setObject(K,F),tt===!0&&rt.setState(F,st,!1),F.transparent===!0&&F.side===Wn&&F.forceSinglePass===!1?(F.side=Ln,F.needsUpdate=!0,Ot(F,X,K),F.side=xi,F.needsUpdate=!0,Ot(F,X,K),F.side=Wn):Ot(F,X,K)}this.compile=function(F,X,st=null){st===null&&(st=F),C!==null&&C.renderStart(F,X,st),w=et.get(st),w.init(X),b.push(w),st.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),F!==st&&F.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),ot=this.localClippingEnabled,tt=rt.init(this.clippingPlanes,ot),tt===!0&&rt.setGlobalState(this.clippingPlanes,X),C!==null&&bt.render(w.state.shadowsArray,st,X);const K=new Set;return F.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Nt=J.material;if(Nt)if(Array.isArray(Nt))for(let Vt=0;Vt<Nt.length;Vt++){const Dt=Nt[Vt];us(Dt,st,X,J),K.add(Dt)}else us(Nt,st,X,J),K.add(Nt)}),w=b.pop(),C!==null&&C.renderEnd(),K},this.compileAsync=function(F,X,st=null){const K=this.compile(F,X,st);return new Promise(J=>{function Nt(){if(K.forEach(function(Vt){const Bt=Mt.get(Vt).currentProgram;(Bt===void 0||Bt.isReady())&&K.delete(Vt)}),K.size===0){J(F);return}setTimeout(Nt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ds=null;function nc(F){ds&&ds(F)}function Ds(){Si.stop()}function ro(){Si.start()}const Si=new Fm;Si.setAnimationLoop(nc),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(F){ds=F,wt.setAnimationLoop(F),F===null?Si.stop():Si.start()},wt.addEventListener("sessionstart",Ds),wt.addEventListener("sessionend",ro),this.render=function(F,X){if(X!==void 0&&X.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(F,X);const st=wt.enabled===!0&&wt.isPresenting===!0,K=T!==null&&(O===null||st)&&T.begin(E,O);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(X),X=wt.getCamera()),F.isScene===!0&&F.onBeforeRender(E,F,X,O),w=et.get(F,b.length),w.init(X),w.state.textureUnits=Ct.getTextureUnits(),b.push(w),ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ne.setFromArrayCamera(X):Xt.setFromProjectionMatrix(ft,_i,X.reversedDepth),ot=this.localClippingEnabled,tt=rt.init(this.clippingPlanes,ot),M=vt.get(F,_.length),M.init(),_.push(M),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){const Vt=E.xr.getDepthSensingMesh();Vt!==null&&ir(Vt,X,-1/0,E.sortObjects)}ir(F,X,0,E.sortObjects),M.finish(),C!==null&&C.updateLights(w.state.lightsArray),E.sortObjects===!0&&M.sort(ct,It),pt=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,pt&&G.addToRenderList(M,F),this.info.autoReset===!0&&this.info.reset(),tt===!0&&rt.beginShadows();const J=w.state.shadowsArray;if(bt.render(J,F,X),tt===!0&&rt.endShadows(),(K&&T.hasRenderPass())===!1){const Vt=M.opaque,Dt=M.transmissive;if(w.setupLights(),X.isArrayCamera){const Bt=X.cameras;if(Dt.length>0)for(let $t=0,oe=Bt.length;$t<oe;$t++){const me=Bt[$t];Ns(Vt,Dt,F,me)}pt&&G.render(F);for(let $t=0,oe=Bt.length;$t<oe;$t++){const me=Bt[$t];oo(M,F,me,me.viewport)}}else Dt.length>0&&Ns(Vt,Dt,F,X),pt&&G.render(F),oo(M,F,X)}O!==null&&U===0&&(Ct.updateMultisampleRenderTarget(O),Ct.updateRenderTargetMipmap(O)),K&&T.end(E),F.isScene===!0&&F.onAfterRender(E,F,X),_t.resetDefaultState(),z=-1,V=null,b.pop(),b.length>0?(w=b[b.length-1],Ct.setTextureUnits(w.state.textureUnits),tt===!0&&rt.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,C!==null&&C.renderEnd()};function ir(F,X,st,K){if(F.visible===!1)return;if(F.layers.test(X.layers)){if(F.isGroup)st=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(X);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){const Vt=X.isArrayCamera?ne:Xt;if(!F.frustumCulled||F.intersectsFrustum(Vt)){K&&yt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ft);const Dt=mt.update(F),Bt=F.material;Bt.visible&&M.push(F,Dt,Bt,st,yt.z,null,X)}}else if(F.isMesh||F.isLine||F.isPoints){const Vt=X.isArrayCamera?ne:Xt;if(!F.frustumCulled||F.intersectsFrustum(Vt)){const Dt=mt.update(F),Bt=F.material;if(K&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),yt.copy(F.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),yt.copy(Dt.boundingSphere.center)),yt.applyMatrix4(F.matrixWorld).applyMatrix4(ft)),Array.isArray(Bt)){const $t=Dt.groups;for(let oe=0,me=$t.length;oe<me;oe++){const Ht=$t[oe],ge=Bt[Ht.materialIndex];ge&&ge.visible&&M.push(F,Dt,ge,st,yt.z,Ht,X)}}else Bt.visible&&M.push(F,Dt,Bt,st,yt.z,null,X)}}}const Nt=F.children;for(let Vt=0,Dt=Nt.length;Vt<Dt;Vt++)ir(Nt[Vt],X,st,K)}function oo(F,X,st,K){const{opaque:J,transmissive:Nt,transparent:Vt}=F;w.setupLightsView(st),tt===!0&&rt.setGlobalState(E.clippingPlanes,st),K&&ut.viewport(H.copy(K)),J.length>0&&Fs(J,X,st),Nt.length>0&&Fs(Nt,X,st),Vt.length>0&&Fs(Vt,X,st),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ns(F,X,st,K){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const Ht=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Ui(1,1,{generateMipmaps:!0,type:Ht?zi:Xn,minFilter:Fi,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Nt=w.state.transmissionRenderTarget[K.id],Vt=K.viewport||H;Nt.setSize(Vt.z*E.transmissionResolutionScale,Vt.w*E.transmissionResolutionScale);const Dt=E.getRenderTarget(),Bt=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Nt),E.getClearColor(W),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),pt&&G.render(st);const oe=E.toneMapping;E.toneMapping=is;const me=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),tt===!0&&rt.setGlobalState(E.clippingPlanes,K),Fs(F,st,K),Ct.updateMultisampleRenderTarget(Nt),Ct.updateRenderTargetMipmap(Nt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ge=0,qe=X.length;ge<qe;ge++){const Ee=X[ge],{object:Te,geometry:Mn,material:Gt,group:An}=Ee;if(Gt.side===Wn&&Te.layers.test(K.layers)){const ye=Gt.side;Gt.side=Ln,Gt.needsUpdate=!0,ao(Te,st,K,Mn,Gt,An),Gt.side=ye,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Ct.updateMultisampleRenderTarget(Nt),Ct.updateRenderTargetMipmap(Nt))}E.setRenderTarget(Dt,Bt,$t),E.setClearColor(W,j),me!==void 0&&(K.viewport=me),E.toneMapping=oe}function Fs(F,X,st){const K=X.isScene===!0?X.overrideMaterial:null;for(let J=0,Nt=F.length;J<Nt;J++){const Vt=F[J],{object:Dt,geometry:Bt,group:$t}=Vt;let oe=Vt.material;oe.allowOverride===!0&&K!==null&&(oe=K),Dt.layers.test(st.layers)&&ao(Dt,X,st,Bt,oe,$t)}}function ao(F,X,st,K,J,Nt){C!==null&&J.isNodeMaterial&&C.setObject(F,J),F.onBeforeRender(E,X,st,K,J,Nt),F.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),J.onBeforeRender(E,X,st,K,F,Nt),J.transparent===!0&&J.side===Wn&&J.forceSinglePass===!1?(J.side=Ln,J.needsUpdate=!0,E.renderBufferDirect(st,X,K,J,F,Nt),J.side=xi,J.needsUpdate=!0,E.renderBufferDirect(st,X,K,J,F,Nt),J.side=Wn):E.renderBufferDirect(st,X,K,J,F,Nt),F.onAfterRender(E,X,st,K,J,Nt)}function sr(F){let X=0;for(const st of F)st.texture!==null&&X++;return X}function Ot(F,X,st){X.isScene!==!0&&(X=$);const K=Mt.get(F),J=w.state.lights,Nt=w.state.shadowsArray,Vt=J.state.version,Dt=lt.getParameters(F,J.state,Nt,X,st,w.state.lightProbeGridArray),Bt=lt.getProgramCacheKey(Dt);let $t=K.programs;K.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?X.environment:null,K.fog=X.fog;const oe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;K.envMap=B.get(F.envMap||K.environment,oe),K.envMapRotation=K.environment!==null&&F.envMap===null?X.environmentRotation:F.envMapRotation,$t===void 0&&(F.addEventListener("dispose",pe),$t=new Map,K.programs=$t,K.programVariants=new Map);let me=$t.get(Bt);if(me!==void 0){if(K.currentProgram===me&&K.lightsStateVersion===Vt)return Ve(F,Dt),me}else Dt.uniforms=lt.getUniforms(F),C!==null&&F.isNodeMaterial&&C.build(F,st,Dt),F.onBeforeCompile(Dt,E),me=lt.acquireProgram(Dt,Bt),$t.set(Bt,me),K.uniforms=Dt.uniforms;const Ht=K.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ht.clippingPlanes=rt.uniform),Ve(F,Dt),K.needsLights=Mg(F),K.lightsStateVersion=Vt,K.needsLights&&(Ht.ambientLightColor.value=J.state.ambient,Ht.lightProbe.value=J.state.probe,Ht.sunLights.value=J.state.sun,Ht.sunLightShadows.value=J.state.sunShadow,Ht.directionalLights.value=J.state.directional,Ht.directionalLightShadows.value=J.state.directionalShadow,Ht.spotLights.value=J.state.spot,Ht.spotLightShadows.value=J.state.spotShadow,Ht.rectAreaLights.value=J.state.rectArea,Ht.ltc_1.value=J.state.rectAreaLTC1,Ht.ltc_2.value=J.state.rectAreaLTC2,Ht.pointLights.value=J.state.point,Ht.pointLightShadows.value=J.state.pointShadow,Ht.hemisphereLights.value=J.state.hemi,Ht.sunShadowMatrix.value=J.state.sunShadowMatrix,Ht.sunShadowCascade.value=J.state.sunShadowCascade,Ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ht.spotLightMatrix.value=J.state.spotLightMatrix,Ht.spotLightMap.value=J.state.spotLightMap,Ht.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=sr(w.state.lightProbeGridArray),K.currentProgram=me,K.uniformsList=null,me}function Z(F,X,st,K,J){const Nt=Mt.get(F),Vt=Nt.currentProgram.id+","+K+","+J;let Dt=Nt.programVariants.get(Vt);return Dt===void 0?(Dt=Ot(F,X,st),Nt.programVariants.set(Vt,Dt)):(Nt.currentProgram=Dt,Nt.uniformsList=null,Nt.outputColorSpace=K,Nt.toneMapping=J),Dt}function Me(F){if(F.uniformsList===null){const X=F.currentProgram.getUniforms();F.uniformsList=vl.seqWithValue(X.seq,F.uniforms)}return F.uniformsList}function Ve(F,X){const st=Mt.get(F);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function En(F,X,st,K,J){X.isScene!==!0&&(X=$),Ct.resetTextureUnits();const Nt=X.fog,Vt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?X.environment:null,Dt=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:fe.workingColorSpace,Bt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$t=B.get(K.envMap||Vt,Bt),oe=K.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,me=!!st.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ht=!!st.morphAttributes.position,ge=!!st.morphAttributes.normal,qe=!!st.morphAttributes.color;let Ee=is;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ee=E.toneMapping);const Te=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Mn=Te!==void 0?Te.length:0,Gt=Mt.get(K),An=w.state.lights;if(tt===!0&&(ot===!0||F!==V)){const Ne=F===V&&K.id===z;rt.setState(K,F,Ne)}let ye=!1,Us=!1;K.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==An.state.version||J.isBatchedMesh&&Gt.batching===!1||!J.isBatchedMesh&&Gt.batching===!0||J.isBatchedMesh&&Gt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Gt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Gt.instancing===!1||!J.isInstancedMesh&&Gt.instancing===!0||J.isSkinnedMesh&&Gt.skinning===!1||!J.isSkinnedMesh&&Gt.skinning===!0||J.isInstancedMesh&&Gt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Gt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Gt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Gt.instancingMorph===!1&&J.morphTexture!==null||Gt.envMap!==$t||K.fog===!0&&Gt.fog!==Nt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==oe||Gt.vertexTangents!==me||Gt.morphTargets!==Ht||Gt.morphNormals!==ge||Gt.morphColors!==qe||Gt.morphTargetsCount!==Mn||Gt.numLightProbeGrids!==sr(w.state.lightProbeGridArray)?ye=!0:(Gt.outputColorSpace!==Dt||Gt.toneMapping!==Ee)&&(Us=!0):(ye=!0,Gt.__version=K.version);let Sn=Gt.currentProgram;(ye===!0||Us===!0)&&(Sn=Us===!0?Z(K,X,J,Dt,Ee):Ot(K,X,J),C&&K.isNodeMaterial&&C.onUpdateProgram(K,Sn,Gt));let aa=!1,fs=!1,Bs=!1;const xe=Sn.getUniforms(),fn=Gt.uniforms;if(ut.useProgram(Sn.program)&&(aa=!0,fs=!0,Bs=!0),K.id!==z&&(z=K.id,fs=!0),aa||V!==F){ut.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",F.projectionMatrix),xe.setValue(k,"viewMatrix",F.matrixWorldInverse);const an=xe.map.cameraPosition;an!==void 0&&an.setValue(k,St.setFromMatrixPosition(F.matrixWorld)),zt.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xe.setValue(k,"isOrthographic",F.isOrthographicCamera===!0),V!==F&&(V=F,fs=!0,Bs=!0)}if(Gt.needsLights&&(An.state.sunShadowMap.length>0&&xe.setValue(k,"sunShadowMap",An.state.sunShadowMap,Ct),An.state.directionalShadowMap.length>0&&xe.setValue(k,"directionalShadowMap",An.state.directionalShadowMap,Ct),An.state.spotShadowMap.length>0&&xe.setValue(k,"spotShadowMap",An.state.spotShadowMap,Ct),An.state.pointShadowMap.length>0&&xe.setValue(k,"pointShadowMap",An.state.pointShadowMap,Ct)),J.isSkinnedMesh){xe.setOptional(k,J,"bindMatrix"),xe.setOptional(k,J,"bindMatrixInverse");const Ne=J.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(k,"boneTexture",Ne.boneTexture,Ct))}J.isBatchedMesh&&(xe.setOptional(k,J,"batchingTexture"),xe.setValue(k,"batchingTexture",J._matricesTexture,Ct),xe.setOptional(k,J,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",J._indirectTexture,Ct),xe.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",J._colorsTexture,Ct));const ci=st.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&it.update(J,st,Sn),(fs||Gt.receiveShadow!==J.receiveShadow)&&(Gt.receiveShadow=J.receiveShadow,xe.setValue(k,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=FS()),fs){if(xe.setValue(k,"toneMappingExposure",E.toneMappingExposure),Gt.needsLights&&vg(fn,Bs),Nt&&K.fog===!0&&xt.refreshFogUniforms(fn,Nt),xt.refreshMaterialUniforms(fn,K,dt,Et,w.state.transmissionRenderTarget[F.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){const Ne=v;let an=0;for(const Wi of w.state.lightProbeGridArray)Wi.texture!==null&&(Ne.textures[an]=Wi.texture,Ne.min[an]=Wi.boundingBox.min,Ne.max[an]=Wi.boundingBox.max,Ne.resolution[an]=Wi.resolution,an++);for(const Wi in Ne)Ne[Wi].length=an;fn.probesSH.value=Ne.textures,fn.probesMin.value=Ne.min,fn.probesMax.value=Ne.max,fn.probesResolution.value=Ne.resolution}vl.upload(k,Me(Gt),fn,Ct)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(vl.upload(k,Me(Gt),fn,Ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xe.setValue(k,"center",J.center),xe.setValue(k,"modelViewMatrix",J.modelViewMatrix),xe.setValue(k,"normalMatrix",J.normalMatrix),xe.setValue(k,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const Ne=K.uniformsGroups;for(let an=0,Wi=Ne.length;an<Wi;an++){const td=Ne[an];qt.update(td,Sn),qt.bind(td,Sn)}}return Sn}function vg(F,X){F.ambientLightColor.needsUpdate=X,F.lightProbe.needsUpdate=X,F.sunLights.needsUpdate=X,F.sunLightShadows.needsUpdate=X,F.directionalLights.needsUpdate=X,F.directionalLightShadows.needsUpdate=X,F.pointLights.needsUpdate=X,F.pointLightShadows.needsUpdate=X,F.spotLights.needsUpdate=X,F.spotLightShadows.needsUpdate=X,F.rectAreaLights.needsUpdate=X,F.hemisphereLights.needsUpdate=X}function Mg(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(F,X,st){const K=Mt.get(F);K.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Mt.get(F.texture).__webglTexture=X,Mt.get(F.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:st,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,X){const st=Mt.get(F);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(F,X=0,st=0){O=F,N=X,U=st;let K=null,J=!1,Nt=!1;if(F){const Dt=Mt.get(F);if(Dt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(k.FRAMEBUFFER,Dt.__webglFramebuffer),H.copy(F.viewport),q.copy(F.scissor),at=F.scissorTest,ut.viewport(H),ut.scissor(q),ut.setScissorTest(at),z=-1;return}else if(Dt.__webglFramebuffer===void 0)Ct.setupRenderTarget(F);else if(Dt.__hasExternalTextures)Ct.rebindTextures(F,Mt.get(F.texture).__webglTexture,Mt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const oe=F.depthTexture;if(Dt.__boundDepthTexture!==oe){if(oe!==null&&Mt.has(oe)&&(F.width!==oe.image.width||F.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(F)}}const Bt=F.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Nt=!0);const $t=Mt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($t[X])?K=$t[X][st]:K=$t[X],J=!0):F.samples>0&&Ct.useMultisampledRTT(F)===!1?K=Mt.get(F).__webglMultisampledFramebuffer:Array.isArray($t)?K=$t[st]:K=$t,H.copy(F.viewport),q.copy(F.scissor),at=F.scissorTest}else H.copy(At).multiplyScalar(dt).floor(),q.copy(kt).multiplyScalar(dt).floor(),at=Qt;if(st!==0&&(K=I),ut.bindFramebuffer(k.FRAMEBUFFER,K)&&ut.drawBuffers(F,K),ut.viewport(H),ut.scissor(q),ut.setScissorTest(at),J){const Dt=Mt.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,st)}else if(Nt){const Dt=X;for(let Bt=0;Bt<F.textures.length;Bt++){const $t=Mt.get(F.textures[Bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Bt,$t.__webglTexture,st,Dt)}}else if(F!==null&&st!==0){const Dt=Mt.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dt.__webglTexture,st)}z=-1};function Qu(F){const X=Mt.get(F);return(X.__readFormat!==F.format||X.__readType!==F.type)&&(X.__readFormat=F.format,X.__readType=F.type,X.__formatReadable=zt.textureFormatReadable(F.format),X.__typeReadable=zt.textureTypeReadable(F.type)),X}this.readRenderTargetPixels=function(F,X,st,K,J,Nt,Vt,Dt=0){if(!(F&&F.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Mt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Vt!==void 0&&(Bt=Bt[Vt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){ut.bindFramebuffer(k.FRAMEBUFFER,Bt);try{const $t=F.textures[Dt],oe=$t.format,me=$t.type;F.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);const Ht=Qu($t);if(Ht.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=F.width-K&&st>=0&&st<=F.height-J&&k.readPixels(X,st,K,J,Tt.convert(oe),Tt.convert(me),Nt)}finally{const $t=O!==null?Mt.get(O).__webglFramebuffer:null;ut.bindFramebuffer(k.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(F,X,st,K,J,Nt,Vt,Dt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Mt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Vt!==void 0&&(Bt=Bt[Vt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(X>=0&&X<=F.width-K&&st>=0&&st<=F.height-J){ut.bindFramebuffer(k.FRAMEBUFFER,Bt);const $t=F.textures[Dt],oe=$t.format,me=$t.type;F.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);const Ht=Qu($t);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(X,st,K,J,Tt.convert(oe),Tt.convert(me),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const qe=O!==null?Mt.get(O).__webglFramebuffer:null;ut.bindFramebuffer(k.FRAMEBUFFER,qe);const Ee=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await s0(k,Ee,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ge),k.deleteSync(Ee),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,X=null,st=0){const K=Math.pow(2,-st),J=Math.floor(F.image.width*K),Nt=Math.floor(F.image.height*K),Vt=X!==null?X.x:0,Dt=X!==null?X.y:0;Ct.setTexture2D(F,0),k.copyTexSubImage2D(k.TEXTURE_2D,st,0,0,Vt,Dt,J,Nt),ut.unbindTexture()},this.copyTextureToTexture=function(F,X,st=null,K=null,J=0,Nt=0){let Vt,Dt,Bt,$t,oe,me,Ht,ge,qe;const Ee=F.isCompressedTexture?F.mipmaps[Nt]:F.image;if(st!==null)Vt=st.max.x-st.min.x,Dt=st.max.y-st.min.y,Bt=st.isBox3?st.max.z-st.min.z:1,$t=st.min.x,oe=st.min.y,me=st.isBox3?st.min.z:0;else{const xe=Math.pow(2,-J);Vt=Math.floor(Ee.width*xe),Dt=Math.floor(Ee.height*xe),F.isDataArrayTexture?Bt=Ee.depth:F.isData3DTexture?Bt=Math.floor(Ee.depth*xe):Bt=1,$t=0,oe=0,me=0}K!==null?(Ht=K.x,ge=K.y,qe=K.z):(Ht=0,ge=0,qe=0);const Te=Tt.convert(X.format),Mn=Tt.convert(X.type);let Gt;X.isData3DTexture?(Ct.setTexture3D(X,0),Gt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ct.setTexture2DArray(X,0),Gt=k.TEXTURE_2D_ARRAY):(Ct.setTexture2D(X,0),Gt=k.TEXTURE_2D),ut.activeTexture(k.TEXTURE0),ut.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),ut.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ut.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const An=ut.getParameter(k.UNPACK_ROW_LENGTH),ye=ut.getParameter(k.UNPACK_IMAGE_HEIGHT),Us=ut.getParameter(k.UNPACK_SKIP_PIXELS),Sn=ut.getParameter(k.UNPACK_SKIP_ROWS),aa=ut.getParameter(k.UNPACK_SKIP_IMAGES);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Ee.width),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee.height),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),ut.pixelStorei(k.UNPACK_SKIP_ROWS,oe),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,me);const fs=F.isDataArrayTexture||F.isData3DTexture,Bs=X.isDataArrayTexture||X.isData3DTexture;if(F.isDepthTexture){const xe=Mt.get(F),fn=Mt.get(X),ci=Mt.get(xe.__renderTarget),Ne=Mt.get(fn.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,ci.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let an=0;an<Bt;an++)fs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,J,me+an),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(X).__webglTexture,Nt,qe+an)),k.blitFramebuffer($t,oe,$t+Vt,oe+Dt,Ht,ge,Ht+Vt,ge+Dt,k.DEPTH_BUFFER_BIT,k.NEAREST);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||F.isRenderTargetTexture||Mt.has(F)){const xe=Mt.get(F),fn=Mt.get(X);ut.bindFramebuffer(k.READ_FRAMEBUFFER,P),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,A);for(let ci=0;ci<Bt;ci++)fs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xe.__webglTexture,J,me+ci):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xe.__webglTexture,J),Bs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fn.__webglTexture,Nt,qe+ci):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fn.__webglTexture,Nt),J!==0?k.blitFramebuffer($t,oe,$t+Vt,oe+Dt,Ht,ge,Ht+Vt,ge+Dt,k.COLOR_BUFFER_BIT,k.NEAREST):Bs?k.copyTexSubImage3D(Gt,Nt,Ht,ge,qe+ci,$t,oe,Vt,Dt):k.copyTexSubImage2D(Gt,Nt,Ht,ge,$t,oe,Vt,Dt);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Bs?F.isDataTexture||F.isData3DTexture?k.texSubImage3D(Gt,Nt,Ht,ge,qe,Vt,Dt,Bt,Te,Mn,Ee.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,Nt,Ht,ge,qe,Vt,Dt,Bt,Te,Ee.data):k.texSubImage3D(Gt,Nt,Ht,ge,qe,Vt,Dt,Bt,Te,Mn,Ee):F.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,Ht,ge,Vt,Dt,Te,Mn,Ee.data):F.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,Ht,ge,Ee.width,Ee.height,Te,Ee.data):k.texSubImage2D(k.TEXTURE_2D,Nt,Ht,ge,Vt,Dt,Te,Mn,Ee);ut.pixelStorei(k.UNPACK_ROW_LENGTH,An),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,Us),ut.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,aa),Nt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&k.generateMipmap(Gt),ut.unbindTexture()},this.initRenderTarget=function(F){Mt.get(F).__webglFramebuffer===void 0&&Ct.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Ct.setTextureCube(F,0):F.isData3DTexture?Ct.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Ct.setTexture2DArray(F,0):Ct.setTexture2D(F,0),ut.unbindTexture()},this.resetState=function(){N=0,U=0,O=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const bf={type:"change"},ku={type:"start"},qm={type:"end"},Ua=new nr,wf=new Gn,BS=Math.cos(70*Fe.DEG2RAD),Je=new D,Fn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fc=1e-6;class OS extends H_{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Br.ROTATE,MIDDLE:Br.DOLLY,RIGHT:Br.PAN},this.touches={ONE:Nr.ROTATE,TWO:Nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new jt,this._lastTargetPosition=new D,this._quat=new jt().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jd,this._sphericalDelta=new jd,this._scale=1,this._panOffset=new D,this._rotateStart=new Zt,this._rotateEnd=new Zt,this._rotateDelta=new Zt,this._panStart=new Zt,this._panEnd=new Zt,this._panDelta=new Zt,this._dollyStart=new Zt,this._dollyEnd=new Zt,this._dollyDelta=new Zt,this._dollyDirection=new D,this._mouse=new Zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zS.bind(this),this._onPointerDown=kS.bind(this),this._onPointerUp=VS.bind(this),this._onContextMenu=YS.bind(this),this._onMouseWheel=WS.bind(this),this._onKeyDown=XS.bind(this),this._onTouchStart=qS.bind(this),this._onTouchMove=$S.bind(this),this._onMouseDown=HS.bind(this),this._onMouseMove=GS.bind(this),this._interceptControlDown=KS.bind(this),this._interceptControlUp=JS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bf),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ua.origin.copy(this.object.position),Ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ua.direction))<BS?this.object.lookAt(this.target):(wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ua.intersectPlane(wf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fc||this._lastTargetPosition.distanceToSquared(this.target)>Fc?(this.dispatchEvent(bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function kS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function VS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qm),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function HS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Br.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case Br.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case Br.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(ku)}function GS(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function WS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qm))}function XS(i){this.enabled!==!1&&this._handleKeyDown(i)}function qS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Nr.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case Nr.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case Nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case Nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(ku)}function $S(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function YS(i){this.enabled!==!1&&i.preventDefault()}function KS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tf(i,t){if(t===qg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Hh||t===pm){let e=i.getIndex();if(e===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===Hh)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function ZS(i){const t=new Map,e=new Map,n=i.clone();return $m(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $m(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)$m(i.children[n],t.children[n],e)}class jS extends io{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ib(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new mb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new lb(e)}),this.register(function(e){return new cb(e)}),this.register(function(e){return new hb(e)}),this.register(function(e){return new nb(e)}),this.register(function(e){return new ub(e)}),this.register(function(e){return new ob(e)}),this.register(function(e){return new fb(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new Ef(e,ue.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ef(e,ue.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _b(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Oo.extractUrlBase(t);o=Oo.resolveURL(c,this.path)}else o=Oo.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Dm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ym){try{o[ue.KHR_BINARY_GLTF]=new xb(t)}catch(u){s&&s(u);return}r=JSON.parse(o[ue.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Lb(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ue.KHR_MATERIALS_UNLIT:o[u]=new eb;break;case ue.KHR_DRACO_MESH_COMPRESSION:o[u]=new yb(r,this.dracoLoader);break;case ue.KHR_TEXTURE_TRANSFORM:o[u]=new vb;break;case ue.KHR_MESH_QUANTIZATION:o[u]=new Mb;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function QS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Be(i,t,e){const n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tb{constructor(t){this.parser=t,this.name=ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Kn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Nu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new E_(h),c.distance=u;break;case"spot":c=new w_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class eb{constructor(){this.name=ue.KHR_MATERIALS_UNLIT}getMaterialType(){return qn}extendParams(t,e,n){const s=[];t.color=new ee(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Kn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,_n))}return Promise.all(s)}}class nb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class ib{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Zt(r,r)}return Promise.all(s)}}class sb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class rb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class ob{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class ab{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SHEEN}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(e.sheenColor=new ee(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Kn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,_n)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class lb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class cb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_VOLUME}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new ee().setRGB(r[0],r[1],r[2],Kn),Promise.all(s)}}class hb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IOR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class ub{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new ee().setRGB(r[0],r[1],r[2],Kn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,_n)),Promise.all(s)}}class db{constructor(t){this.parser=t,this.name=ue.EXT_MATERIALS_BUMP}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}}class fb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Be(this.parser,t,this.name)!==null?vi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class pb{constructor(t){this.parser=t,this.name=ue.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class mb{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class gb{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Ef{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class _b{constructor(t){this.name=ue.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const x=new Wt,g=new D,m=new jt,y=new D(1,1,1),S=new $0(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(g,m,y));let v=null;for(const M in l)if(M==="_COLOR_0"){const w=l[M];S.instanceColor=new Il(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){const _=S.geometry;v=new ze,v.name=_.name;for(const b in _.attributes)v.setAttribute(b,_.attributes[b]);for(const b in _.morphAttributes)v.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(const b of _.groups)v.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),S.geometry=v}const w=l[M];v.setAttribute(M,new Il(w.array,w.itemSize,w.normalized))}Ie.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Ym="glTF",xo=12,Af={JSON:1313821514,BIN:5130562};class xb{constructor(t){this.name=ue.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-xo,r=new DataView(t,xo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Af.JSON){const c=new Uint8Array(t,xo+o,a);this.content=n.decode(c)}else if(l===Af.BIN){const c=xo+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ue.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Yh[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Yh[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Vr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const p in f.attributes){const x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,Kn,d)})})}}class vb{constructor(){this.name=ue.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class Mb{constructor(){this.name=ue.KHR_MESH_QUANTIZATION}}class Km extends to{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,g=-2*f+3*d,m=f-d,y=1-g,S=m-d+u;for(let v=0;v!==a;v++){const M=o[x+v+a],w=o[x+v+l]*h,_=o[p+v+a],b=o[p+v]*h;r[v]=y*M+S*w+g*_+m*b}return r}}const Sb=new jt;class bb extends Km{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return Sb.fromArray(r).normalize().toArray(r),r}}const ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rf={9728:Qe,9729:xn,9984:am,9985:ml,9986:Lo,9987:Fi},Pf={33071:Ni,33648:Al,10497:Wr},Uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wb={CUBICSPLINE:void 0,LINEAR:$o,STEP:qo},Bc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),i.DefaultMaterial}function Hs(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Li(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Eb(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Ab(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rb(i){let t;const e=i.extensions&&i.extensions[ue.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Oc(e.attributes):t=i.indices+":"+Oc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Oc(i.targets[n]);return t}function Oc(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Kh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Pb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Cb=new Wt;class Lb{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new QS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new M_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new R_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Hs(r,a,s),Li(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ue.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Oo.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=Uc[s.type],a=Vr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new he(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Uc[s.type],c=Vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,g;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let S=e.cache.get(y);S||(x=new c(a,m*f,s.count*f/h),S=new O0(x,f/h),e.cache.add(y,S)),g=new Eu(S,l,d%f/h,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),g=new he(x,l,p);if(s.sparse!==void 0){const m=Uc.SCALAR,y=Vr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,M=new y(o[1],S,s.sparse.count*m),w=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new he(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=M.length;_<b;_++){const T=M[_];if(g.setX(T,w[_*l]),l>=2&&g.setY(T,w[_*l+1]),l>=3&&g.setZ(T,w[_*l+2]),l>=4&&g.setW(T,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Rf[d.magFilter]||xn,h.minFilter=Rf[d.minFilter]||Fi,h.wrapS=Pf[d.wrapS]||Wr,h.wrapT=Pf[d.wrapT]||Wr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qe&&h.minFilter!==xn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=s.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;e.isImageBitmapLoader===!0&&(x=function(g){const m=new dn(g);m.needsUpdate=!0,f(m)}),e.load(Oo.resolveURL(d,r.path),x,void 0,p)})})}const u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Li(d,o),d.userData.mimeType=o.mimeType||Pb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ue.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ue.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Em,Bi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Cu,Bi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Vi}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ue.KHR_MATERIALS_UNLIT]){const u=s[ue.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Kn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,_n)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Wn);const h=r.alphaMode||Bc.OPAQUE;if(h===Bc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Bc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Zt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==qn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qn){const u=r.emissiveFactor;a.emissive=new ee().setRGB(u[0],u[1],u[2],Kn)}return r.emissiveTexture!==void 0&&o!==qn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,_n)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Li(u,r),e.associations.set(u,{materials:t}),r.extensions&&Hs(s,u,r),u})}createUniqueName(t){const e=be.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Cf(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Rb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ue.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Cf(new ze,c,e),c.mode===ni.TRIANGLE_STRIP?d=d.then(f=>Tf(f,pm)):c.mode===ni.TRIANGLE_FAN&&(d=d.then(f=>Tf(f,Hh))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Tb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const x=h[f],g=o[f];let m;const y=c[f];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0){const S=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&v?new W0(x,y):new Ue(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ni.LINES)m=new K0(x,y);else if(g.mode===ni.LINE_STRIP)m=new ql(x,y);else if(g.mode===ni.LINE_LOOP)m=new J0(x,y);else if(g.mode===ni.POINTS)m=new Z0(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ab(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Li(m,r),g.extensions&&Hs(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Hs(s,u[0],r),u[0];const d=new ri;r.extensions&&Hs(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new On(Fe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Du(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Li(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Wt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ru(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let S=0,v=d.length;S<v;S++){const M=d[S],w=f[S],_=p[S],b=x[S],T=g[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const E=n._createAnimationTracks(M,w,_,b,T);if(E)for(let R=0;R<E.length;R++)m.push(E[R])}const y=new p_(r,void 0,m);return Li(y,s),y})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Cb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Tm:c.length>1?h=new ri:c.length===1?h=c[0]:h=new Ie,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Li(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){const u=new Wt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new ri;n.name&&(r.name=s.createUniqueName(n.name)),Li(r,n),n.extensions&&Hs(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(ZS(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Bi||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ys[r.path]===ys.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(ys[r.path]){case ys.weights:h=Zo;break;case ys.rotation:h=jo;break;case ys.translation:case ys.scale:h=Fl;break;default:n.itemSize===1?h=Zo:h=Fl;break}const u=s.interpolation!==void 0?wb[s.interpolation]:$o,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const x=new h(l[f]+"."+ys[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Kh(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof jo?bb:Km;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ib(i,t,e){const n=t.attributes,s=new on;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){const h=Kh(Vr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const x=Kh(Vr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Gi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Cf(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Yh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return fe.workingColorSpace!==Kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),Li(i,t),Ib(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Eb(i,t.targets,e):i})}const Jm=0,Db=1,Nb=2,Lf=2,kc=1.25,If=1,Yn=32,Ye=Yn/4,Zm=65535,Ml=Math.pow(2,-24),zu=Symbol("SKIP_GENERATION"),jm={strategy:Jm,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[zu]:!1};function ke(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Jh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Df(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function zc(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function Xe(i,t){return t[i+15]===Zm}function hn(i,t){return t[i+6]}function Tn(i,t){return t[i+14]}function tn(i){return i+Ye}function en(i,t){const e=t[i+6];return i+e*Ye}function Vu(i,t){return t[i+7]}function Vc(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,f=1/0,p=-1/0,x=-1/0,g=-1/0;const m=i.offset||0;for(let y=(t-m)*6,S=(t+e-m)*6;y<S;y+=6){const v=i[y+0],M=i[y+1],w=v-M,_=v+M;w<r&&(r=w),_>l&&(l=_),v<u&&(u=v),v>p&&(p=v);const b=i[y+2],T=i[y+3],E=b-T,R=b+T;E<o&&(o=E),R>c&&(c=R),b<d&&(d=b),b>x&&(x=b);const C=i[y+4],I=i[y+5],P=C-I,A=C+I;P<a&&(a=P),A>h&&(h=A),C<f&&(f=C),C>g&&(g=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,s[0]=u,s[1]=d,s[2]=f,s[3]=p,s[4]=x,s[5]=g}const Ii=8,Hu=8,Hc=new Int32Array(Ii),Ti=new Float32Array(Ii*6),Mr=new Float32Array(Ii*6),fi=new Float32Array(6),Ba=new Float32Array(6),vs=new Int32Array(Hu),Nf=new Float32Array(Hu*6);function Fb(i,t,e,n){for(let s=0;s<3;s++){const r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function Ff(i,t){const e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function Ub(i,t,e,n,s,r){let o=-1,a=0;if(r===Jm)o=Jh(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Db)o=Jh(i),o!==-1&&(a=Bb(e,n,s,o));else if(r===Nb){const l=zc(i);let c=kc*s;const h=e.offset||0,u=(n-h)*6,d=(n+s-h)*6;for(let f=0;f<3;f++){const p=t[f],m=(t[f+3]-p)/Ii;if(s<Hu){for(let y=0;y<s;y++){const S=u+y*6,v=e[S+2*f];let M=y;for(;M>0&&e[vs[M-1]+2*f]>v;)vs[M]=vs[M-1],M--;vs[M]=S}for(let y=0;y<3;y++)fi[y]=1/0,fi[y+3]=-1/0,Ba[y]=1/0,Ba[y+3]=-1/0;for(let y=s-1;y>=0;y--)Df(vs[y],e,Ba),Nf.set(Ba,y*6);for(let y=0;y<s-1;y++){Df(vs[y],e,fi);const S=e[vs[y+1]+2*f];if(e[vs[y]+2*f]===S)continue;const v=y+1,M=s-v,w=zc(fi)/l,_=Ff(Nf,v*6)/l,b=If+kc*(w*v+_*M);b<c&&(o=f,c=b,a=S)}}else{for(let v=0;v<Ii;v++){Hc[v]=0;for(let M=0;M<3;M++)Ti[v*6+M]=1/0,Ti[v*6+M+3]=-1/0}for(let v=u;v<d;v+=6){let _=~~((e[v+2*f]-p)/m);_>=Ii&&(_=Ii-1),Hc[_]++,Fb(v,e,Ti,_*6)}const y=(Ii-1)*6;for(let v=0;v<6;v++)Mr[y+v]=Ti[y+v];for(let v=Ii-2;v>=0;v--){const M=v*6,w=M+6;for(let _=0;_<3;_++)Mr[M+_]=Math.min(Ti[M+_],Mr[w+_]),Mr[M+_+3]=Math.max(Ti[M+_+3],Mr[w+_+3])}let S=0;for(let v=0;v<Ii-1;v++){const M=v*6,w=Hc[v];if(w!==0)for(let R=0;R<3;R++)S===0?(fi[R]=Ti[M+R],fi[R+3]=Ti[M+R+3]):(fi[R]=Math.min(fi[R],Ti[M+R]),fi[R+3]=Math.max(fi[R+3],Ti[M+R+3]));S+=w;let _=0,b=0;S!==0&&(_=zc(fi)/l);const T=s-S;T!==0&&(b=Ff(Mr,M+6)/l);const E=If+kc*(_*S+b*T);E<c&&(o=f,c=E,a=p+m+v*m)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Bb(i,t,e,n){let s=0;const r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function Ob(i,t,e,n,s,r){let o=n,a=n+s-1;const l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+c]<l;)o++;for(;o<=a&&e[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<t;u++){let d=i[o*t+u];i[o*t+u]=i[a*t+u],i[a*t+u]=d}for(let u=0;u<6;u++){const d=o-h,f=a-h,p=e[d*6+u];e[d*6+u]=e[f*6+u],e[f*6+u]=p}o++,a--}else return o}}const kb=Math.pow(2,32),Sr=new Float32Array(6),Oa=new Float32Array(6);function zb(i,t,e,n,s,r){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=s,f=i.primitiveBuffer,p=i.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,g=new x(Yn*Math.max(1,2*Math.ceil(n)-1)),m=new Float32Array(g),y=new Uint32Array(g),S=new Uint16Array(g);let v=0,M=!1;return Vc(t,e,n,Sr,Oa),b(e,n,0),g.slice(0,v*Yn);function w(T){u&&u((T-r.offset)/r.count)}function _(T,E,R){const C=T*2;y[T+6]=E,S[C+14]=R,S[C+15]=Zm,w(E+R)}function b(T,E,R){const C=v++,I=C*Ye;m.set(Sr,I),!M&&R>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const P=E>c;if(E<=l&&!P||R>=o){_(I,T,E);return}const A=Ub(Sr,Oa,t,T,E,h);let N=A.axis===-1?-1:Ob(f,p,t,T,E,A);if(A.axis===-1||N===T||N===T+E){if(!P){_(I,T,E);return}A.axis=Math.max(0,Jh(Sr)),N=T+Math.max(1,Math.floor(E/2))}y[I+7]=A.axis;const U=N-T;Vc(t,T,U,Sr,Oa),b(T,U,R+1);const O=v-C;if(O>kb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[I+6]=O;const z=E-U;Vc(t,N,z,Sr,Oa),b(N,z,R+1)}}function Vb(i,t){const e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>zb(i,o,a.offset,a.count,t,r))}class Gu{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Hb{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const we=new Hb;let As,Fr;const br=[],ka=new Gu(()=>new on);function Gb(i,t,e,n,s,r){As=ka.getPrimitive(),Fr=ka.getPrimitive(),br.push(As,Fr),we.setBuffer(i._roots[t]);const o=Zh(0,i.geometry,e,n,s,r);we.clearBuffer(),ka.releasePrimitive(As),ka.releasePrimitive(Fr),br.pop(),br.pop();const a=br.length;return a>0&&(Fr=br[a-1],As=br[a-2]),o}function Zh(i,t,e,n,s=null,r=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=we;let h=i*2;if(Xe(h,l)){const d=hn(i,c),f=Tn(h,l);return ke(i,a,As),n(d,f,!1,o,r+i/Ye,As)}else{let E=function(C){const{uint16Array:I,uint32Array:P}=we;let A=C*2;for(;!Xe(A,I);)C=tn(C),A=C*2;return hn(C,P)},R=function(C){const{uint16Array:I,uint32Array:P}=we;let A=C*2;for(;!Xe(A,I);)C=en(C,P),A=C*2;return hn(C,P)+Tn(A,I)};const d=tn(i),f=en(i,c);let p=d,x=f,g,m,y,S;if(s&&(y=As,S=Fr,ke(p,a,y),ke(x,a,S),g=s(y),m=s(S),m<g)){p=f,x=d;const C=g;g=m,m=C,y=S}y||(y=As,ke(p,a,y));const v=Xe(p*2,l),M=e(y,v,g,o+1,r+p/Ye);let w;if(M===Lf){const C=E(p),P=R(p)-C;w=n(C,P,!0,o+1,r+p/Ye,y)}else w=M&&Zh(p,t,e,n,s,r,o+1);if(w)return!0;S=Fr,ke(x,a,S);const _=Xe(x*2,l),b=e(S,_,m,o+1,r+x/Ye);let T;if(b===Lf){const C=E(x),P=R(x)-C;T=n(C,P,!0,o+1,r+x/Ye,S)}else T=b&&Zh(x,t,e,n,s,r,o+1);return!!T}}const ko=new we.constructor,Bl=new we.constructor,bs=new Gu(()=>new on),wr=new on,Tr=new on,Gc=new on,Wc=new on;let Xc=!1;function Wb(i,t,e,n){if(Xc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Xc=!0;const s=i._roots,r=t._roots;let o,a=0,l=0;const c=new Wt().copy(e).invert();for(let h=0,u=s.length;h<u;h++){ko.setBuffer(s[h]),l=0;const d=bs.getPrimitive();ke(0,ko.float32Array,d),d.applyMatrix4(c);for(let f=0,p=r.length;f<p&&(Bl.setBuffer(r[f]),o=pi(0,0,e,c,n,a,l,0,0,d),Bl.clearBuffer(),l+=r[f].byteLength/Yn,!o);f++);if(bs.releasePrimitive(d),ko.clearBuffer(),a+=s[h].byteLength/Yn,o)break}return Xc=!1,o}function pi(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=Bl,d=ko):(u=ko,d=Bl);const f=u.float32Array,p=u.uint32Array,x=u.uint16Array,g=d.float32Array,m=d.uint32Array,y=d.uint16Array,S=i*2,v=t*2,M=Xe(S,x),w=Xe(v,y);let _=!1;if(w&&M)h?_=s(hn(t,m),Tn(t*2,y),hn(i,p),Tn(i*2,x),l,o+t/Ye,a,r+i/Ye):_=s(hn(i,p),Tn(i*2,x),hn(t,m),Tn(t*2,y),a,r+i/Ye,l,o+t/Ye);else if(w){const b=bs.getPrimitive();ke(t,g,b),b.applyMatrix4(e);const T=tn(i),E=en(i,p);ke(T,f,wr),ke(E,f,Tr);const R=b.intersectsBox(wr),C=b.intersectsBox(Tr);_=R&&pi(t,T,n,e,s,o,r,l,a+1,b,!h)||C&&pi(t,E,n,e,s,o,r,l,a+1,b,!h),bs.releasePrimitive(b)}else{const b=tn(t),T=en(t,m);ke(b,g,Gc),ke(T,g,Wc);const E=c.intersectsBox(Gc),R=c.intersectsBox(Wc);if(E&&R)_=pi(i,b,e,n,s,r,o,a,l+1,c,h)||pi(i,T,e,n,s,r,o,a,l+1,c,h);else if(E)if(M)_=pi(i,b,e,n,s,r,o,a,l+1,c,h);else{const C=bs.getPrimitive();C.copy(Gc).applyMatrix4(e);const I=tn(i),P=en(i,p);ke(I,f,wr),ke(P,f,Tr);const A=C.intersectsBox(wr),N=C.intersectsBox(Tr);_=A&&pi(b,I,n,e,s,o,r,l,a+1,C,!h)||N&&pi(b,P,n,e,s,o,r,l,a+1,C,!h),bs.releasePrimitive(C)}else if(R)if(M)_=pi(i,T,e,n,s,r,o,a,l+1,c,h);else{const C=bs.getPrimitive();C.copy(Wc).applyMatrix4(e);const I=tn(i),P=en(i,p);ke(I,f,wr),ke(P,f,Tr);const A=C.intersectsBox(wr),N=C.intersectsBox(Tr);_=A&&pi(T,I,n,e,s,o,r,l,a+1,C,!h)||N&&pi(T,P,n,e,s,o,r,l,a+1,C,!h),bs.releasePrimitive(C)}}return _}const qc=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!Xe(o,e);)r=tn(r),o=r*2;return hn(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!Xe(o,e);)r=en(r,t),o=r*2;return hn(r,t)+Tn(o,e)};const s=(r,o,a)=>{const l=o*2,c=Xe(l,e);if(!r(a,c,o)&&!c){const u=tn(o),d=en(o,t);s(r,u,a+1),s(r,d,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,h=t[l+6],u=e[c+14];return r(o,a,new Float32Array(i,l*4,6),h,u)}else{const c=Vu(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}},Xb="0.10.0",Uf=new on,Er=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Xb);class qb{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...jm,...t},Vb(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,d=t+e;u<d;u++){this.writePrimitiveBounds(u,Er,0);const[f,p,x,g,m,y]=Er;f<r&&(r=f),g>l&&(l=g),p<o&&(o=p),m>c&&(c=m),x<a&&(a=x),y>h&&(h=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(t,e,n){const s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Er,0);const[a,l,c,h,u,d]=Er,f=(a+h)/2,p=(l+u)/2,x=(c+d)/2,g=(h-a)/2,m=(u-l)/2,y=(d-c)/2,S=(r-s)*6;n[S+0]=f,n[S+1]=g+(Math.abs(f)+g)*Ml,n[S+2]=p,n[S+3]=m+(Math.abs(p)+m)*Ml,n[S+4]=x,n[S+5]=y+(Math.abs(x)+y)*Ml}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){const n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{const n=this._roots;for(let s=0;s<n.length;s++){const r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/Yn;for(let c=0;c<l;c++){const h=Ye*c,u=2*h;Xe(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){qc.setBVH(this,e),qc.traverse(t),qc.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/Yn;for(let c=l-1;c>=0;c--){const h=c*Ye,u=h*2;if(Xe(u,o)){const f=hn(h,r),p=Tn(u,o);this.writePrimitiveRangeBounds(f,p,Er,0),a.set(Er,h)}else{const f=tn(h),p=en(h,r);for(let x=0;x<3;x++){const g=a[f+x],m=a[f+x+3],y=a[p+x],S=a[p+x+3];a[h+x]=g<y?g:y,a[h+x+3]=m>S?m:S}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ke(0,new Float32Array(n),Uf),t.union(Uf)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const u=s;s=(d,f,p,x,g)=>u(d,f,p,x,g)?!0:a(d,f,this,r,p,x,o)}else s||(r?s=(u,d,f,p)=>a(u,d,this,r,f,p,o):s=(u,d,f)=>f);let l=!1,c=0;const h=this._roots;for(let u=0,d=h.length;u<d;u++){const f=h[u];if(l=Gb(this,u,n,s,e,c),l)break;c+=f.byteLength/Yn}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return Wb(this,t,e,s)}}function $b(){return typeof SharedArrayBuffer<"u"}function Wu(i){return i.index?i.index.count:i.attributes.position.count}function Jl(i){return Wu(i)/3}function Yb(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Kb(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Yb(e,n);i.setIndex(new he(s,1));for(let r=0;r<e;r++)s[r]=r}}function Jb(i,t,e){const n=Wu(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function Zb(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Bf(i,t,e){const n=Jb(i,t,e),s=Zb(i,e);if(!s.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,l=Wu(i)/e,c=[];for(const d of s){const{offset:f,count:p}=d,x=f,g=isFinite(p)?p:l-f,m=f+g;x<a&&m>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,m),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let h=0,u=null;for(const d of c){const f=d.pos;h!==0&&f!==u&&r.push({offset:u,count:f-u}),h+=d.isStart?1:-1,u=f}return r}function jb(i,t){const e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<i.length;c++){const{offset:h,count:u}=i[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}class Qb extends qb{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!$b())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...jm,...e},e[zu]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const s=Bf(e,t.range,n),r=jb(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else Kb(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new on))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Bf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class as{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}as.prototype.setFromBox=(function(){const i=new D;return function(e,n){const s=n.min,r=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);const u=e.dot(i);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();const tw=(function(){const i=new D,t=new D,e=new D;return function(s,r,o){const a=s.start,l=i,c=r.start,h=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const u=e.dot(h),d=h.dot(l),f=h.dot(h),p=e.dot(l),g=l.dot(l)*f-d*d;let m,y;g!==0?m=(u*d-p*f)/g:m=0,y=(u+m*d)/f,o.x=m,o.y=y}})(),Xu=(function(){const i=new Zt,t=new D,e=new D;return function(s,r,o,a){tw(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;const d=t,f=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),d.distanceToSquared(u)<=f.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(f);return}}}})(),ew=(function(){const i=new D,t=new D,e=new Gn,n=new os;return function(r,o){const{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;const x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){const m=x.projectPoint(l,t);if(o.containsPoint(m))return!0}return!1}})(),nw=["x","y","z"],es=1e-15,Of=es*es;function Qn(i){return Math.abs(i)<es}class yi extends We{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new as),this.points=[this.a,this.b,this.c],this.plane=new Gn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new os,this.needsUpdate=!0}intersectsSphere(t){return ew(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);const c=r[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,s);const u=r[2],d=o[2];u.subVectors(e,n),d.setFromPoints(u,s);const f=r[3],p=o[3];f.subVectors(n,t),p.setFromPoints(f,s);const x=c.length(),g=u.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<es?g<es||m<es?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<es?m<es?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):m<es&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}yi.prototype.closestPointToSegment=(function(){const i=new D,t=new D,e=new os;return function(s,r=null,o=null){this.needsUpdate&&this.update();const{start:a,end:l}=s,c=this.points;let h,u=1/0;const d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let p=0;p<3;p++){const x=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[x]),Xu(e,s,i,t),h=i.distanceToSquared(t),h<u&&(u=h,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(u)}})();yi.prototype.intersectsTriangle=(function(){const i=new yi,t=new as,e=new as,n=new D,s=new D,r=new D,o=new D,a=new os,l=new os,c=new D,h=new Zt,u=new Zt;function d(S,v,M,w){const _=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?_.copy(S.plane.normal):_.copy(v.plane.normal);const b=S.satBounds,T=S.satAxes;for(let C=1;C<4;C++){const I=b[C],P=T[C];if(t.setFromPoints(P,v.points),I.isSeparated(t)||(o.copy(_).cross(P),t.setFromPoints(o,S.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}const E=v.satBounds,R=v.satAxes;for(let C=1;C<4;C++){const I=E[C],P=R[C];if(t.setFromPoints(P,S.points),I.isSeparated(t)||(o.crossVectors(_,P),t.setFromPoints(o,S.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}return M&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function f(S,v,M,w,_,b,T,E,R,C,I){let P=T/(T-E);C.x=w+(_-w)*P,I.start.subVectors(v,S).multiplyScalar(P).add(S),P=T/(T-R),C.y=w+(b-w)*P,I.end.subVectors(M,S).multiplyScalar(P).add(S)}function p(S,v,M,w,_,b,T,E,R,C,I){if(_>0)f(S.c,S.a,S.b,w,v,M,R,T,E,C,I);else if(b>0)f(S.b,S.a,S.c,M,v,w,E,T,R,C,I);else if(E*R>0||T!=0)f(S.a,S.b,S.c,v,M,w,T,E,R,C,I);else if(E!=0)f(S.b,S.a,S.c,M,v,w,E,T,R,C,I);else if(R!=0)f(S.c,S.a,S.b,w,v,M,R,T,E,C,I);else return!0;return!1}function x(S,v,M,w){const _=v.degenerateSegment,b=S.plane.distanceToPoint(_.start),T=S.plane.distanceToPoint(_.end);return Qn(b)?Qn(T)?d(S,v,M,w):(M&&(M.start.copy(_.start),M.end.copy(_.start)),S.containsPoint(_.start)):Qn(T)?(M&&(M.start.copy(_.end),M.end.copy(_.end)),S.containsPoint(_.end)):S.plane.intersectLine(_,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),S.containsPoint(n)):!1}function g(S,v,M){const w=v.a;return Qn(S.plane.distanceToPoint(w))&&S.containsPoint(w)?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function m(S,v,M){const w=S.degenerateSegment,_=v.a;return w.closestPointToPoint(_,!0,n),_.distanceToSquared(n)<Of?(M&&(M.start.copy(_),M.end.copy(_)),!0):!1}function y(S,v,M,w){if(S.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){const _=S.degenerateSegment,b=v.degenerateSegment,T=s,E=r;_.delta(T),b.delta(E);const R=n.subVectors(b.start,_.start),C=T.x*E.y-T.y*E.x;if(Qn(C))return!1;const I=(R.x*E.y-R.y*E.x)/C,P=-(T.x*R.y-T.y*R.x)/C;if(I<0||I>1||P<0||P>1)return!1;const A=_.start.z+T.z*I,N=b.start.z+E.z*P;return Qn(A-N)?(M&&(M.start.copy(_.start).addScaledVector(T,I),M.end.copy(_.start).addScaledVector(T,I)),!0):!1}else return v.isDegenerateIntoPoint?m(S,v,M):x(v,S,M,w);else{if(S.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(S.a)<Of?(M&&(M.start.copy(S.a),M.end.copy(S.a)),!0):!1:v.isDegenerateIntoSegment?m(v,S,M):g(v,S,M);if(v.isDegenerateIntoPoint)return g(S,v,M);if(v.isDegenerateIntoSegment)return x(S,v,M,w)}}return function(v,M=null,w=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);const _=y(this,v,M,w);if(_!==void 0)return _;const b=this.plane,T=v.plane;let E=T.distanceToPoint(this.a),R=T.distanceToPoint(this.b),C=T.distanceToPoint(this.c);Qn(E)&&(E=0),Qn(R)&&(R=0),Qn(C)&&(C=0);const I=E*R,P=E*C;if(I>0&&P>0)return!1;let A=b.distanceToPoint(v.a),N=b.distanceToPoint(v.b),U=b.distanceToPoint(v.c);Qn(A)&&(A=0),Qn(N)&&(N=0),Qn(U)&&(U=0);const O=A*N,z=A*U;if(O>0&&z>0)return!1;s.copy(b.normal),r.copy(T.normal);const V=s.cross(r);let H=0,q=Math.abs(V.x);const at=Math.abs(V.y);at>q&&(q=at,H=1),Math.abs(V.z)>q&&(H=2);const j=nw[H],ht=this.a[j],Et=this.b[j],dt=this.c[j],ct=v.a[j],It=v.b[j],At=v.c[j];if(p(this,ht,Et,dt,I,P,E,R,C,h,a))return d(this,v,M,w);if(p(v,ct,It,At,O,z,A,N,U,u,l))return d(this,v,M,w);if(h.y<h.x){const kt=h.y;h.y=h.x,h.x=kt,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){const kt=u.y;u.y=u.x,u.x=kt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(l.start):M.start.copy(a.start),u.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();yi.prototype.distanceToPoint=(function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();yi.prototype.distanceToTriangle=(function(){const i=new D,t=new D,e=["a","b","c"],n=new os,s=new os;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d;const f=e[u],p=o[f];this.closestPointToPoint(p,i),d=p.distanceToSquared(i),d<h&&(h=d,a&&a.copy(i),l&&l.copy(p));const x=this[f];o.closestPointToPoint(x,i),d=x.distanceToSquared(i),d<h&&(h=d,a&&a.copy(x),l&&l.copy(i))}for(let u=0;u<3;u++){const d=e[u],f=e[(u+1)%3];n.set(this[d],this[f]);for(let p=0;p<3;p++){const x=e[p],g=e[(p+1)%3];s.set(o[x],o[g]),Xu(n,s,i,t);const m=i.distanceToSquared(t);m<h&&(h=m,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();class Dn{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Wt,this.invMatrix=new Wt,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new as),this.alignedSatBounds=new Array(3).fill().map(()=>new as),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Dn.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){const d=1*c|2*h|4*u,f=s[d];f.x=c?n.x:e.x,f.y=h?n.y:e.y,f.z=u?n.z:e.z,f.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){const h=o[c],u=r[c],d=1<<c,f=s[d];h.subVectors(a,f),u.setFromPoints(h,s)}const l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Dn.prototype.intersectsBox=(function(){const i=new as;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){const c=o[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();Dn.prototype.intersectsTriangle=(function(){const i=new yi,t=new Array(3),e=new as,n=new as,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);const a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let d=0;d<3;d++){const f=a[d],p=l[d];if(e.setFromPoints(p,t),f.isSeparated(e))return!1}const c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){const f=c[d],p=h[d];if(e.setFromPoints(p,u),f.isSeparated(e))return!1}for(let d=0;d<3;d++){const f=l[d];for(let p=0;p<4;p++){const x=h[p];if(s.crossVectors(f,x),e.setFromPoints(s,t),n.setFromPoints(s,u),e.isSeparated(n))return!1}}return!0}})();Dn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Dn.prototype.distanceToPoint=(function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Dn.prototype.distanceToBox=(function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new os),e=new Array(12).fill().map(()=>new os),n=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;const h=a*a,u=o.min,d=o.max,f=this.points;let p=1/0;for(let g=0;g<8;g++){const m=f[g];s.copy(m).clamp(u,d);const y=m.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(m),c&&c.copy(s),y<h))return Math.sqrt(y)}let x=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){const S=(g+1)%3,v=(g+2)%3,M=m<<S|y<<v,w=1<<g|m<<S|y<<v,_=f[M],b=f[w];t[x].set(_,b);const E=i[g],R=i[S],C=i[v],I=e[x],P=I.start,A=I.end;P[E]=u[E],P[R]=m?u[R]:d[R],P[C]=y?u[C]:d[C],A[E]=d[E],A[R]=m?u[R]:d[R],A[C]=y?u[C]:d[C],x++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){s.x=g?d.x:u.x,s.y=m?d.y:u.y,s.z=y?d.z:u.z,this.closestPointToPoint(s,n);const S=s.distanceToSquared(n);if(S<p&&(p=S,l&&l.copy(n),c&&c.copy(s),S<h))return Math.sqrt(S)}for(let g=0;g<12;g++){const m=t[g];for(let y=0;y<12;y++){const S=e[y];Xu(m,S,n,s);const v=n.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<h))return Math.sqrt(v)}}return Math.sqrt(p)}})();class iw extends Gu{constructor(){super(()=>new yi)}}const oi=new iw,yo=new D,$c=new D;function sw(i,t,e={},n=0,s=1/0){const r=n*n,o=s*s;let a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(yo.copy(t).clamp(h.min,h.max),yo.distanceToSquared(t)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,yo);const d=t.distanceToSquared(yo);return d<a&&($c.copy(yo),a=d,l=u),d<r}}),a===1/0)return null;const c=Math.sqrt(a);return e.point?e.point.copy($c):e.point=$c.clone(),e.distance=c,e.faceIndex=l,e}const za=parseInt(ea)>=169,rw=parseInt(ea)<=161,Gs=new D,Ws=new D,Xs=new D,Va=new Zt,Ha=new Zt,Ga=new Zt,kf=new D,zf=new D,Vf=new D,vo=new D;function ow(i,t,e,n,s,r,o,a){let l;if(r===Ln?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==Wn,s),l===null)return null;const c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Hf(i,t,e,n,s,r,o,a,l,c,h){Gs.fromBufferAttribute(t,r),Ws.fromBufferAttribute(t,o),Xs.fromBufferAttribute(t,a);const u=ow(i,Gs,Ws,Xs,vo,l,c,h);if(u){if(n){Va.fromBufferAttribute(n,r),Ha.fromBufferAttribute(n,o),Ga.fromBufferAttribute(n,a),u.uv=new Zt;const f=We.getInterpolation(vo,Gs,Ws,Xs,Va,Ha,Ga,u.uv);za||(u.uv=f)}if(s){Va.fromBufferAttribute(s,r),Ha.fromBufferAttribute(s,o),Ga.fromBufferAttribute(s,a),u.uv1=new Zt;const f=We.getInterpolation(vo,Gs,Ws,Xs,Va,Ha,Ga,u.uv1);za||(u.uv1=f),rw&&(u.uv2=u.uv1)}if(e){kf.fromBufferAttribute(e,r),zf.fromBufferAttribute(e,o),Vf.fromBufferAttribute(e,a),u.normal=new D;const f=We.getInterpolation(vo,Gs,Ws,Xs,kf,zf,Vf,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),za||(u.normal=f)}const d={a:r,b:o,c:a,normal:new D,materialIndex:0};if(We.getNormal(Gs,Ws,Xs,d.normal),u.face=d,u.faceIndex=r,za){const f=new D;We.getBarycoord(vo,Gs,Ws,Xs,f),u.barycoord=f}}return u}function Gf(i){return i&&i.isMaterial?i.side:i}function Zl(i,t,e,n,s,r,o){const a=n*3;let l=a+0,c=a+1,h=a+2;const{index:u,groups:d}=i;i.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));const{position:f,normal:p,uv:x,uv1:g}=i.attributes;if(Array.isArray(t)){const m=n*3;for(let y=0,S=d.length;y<S;y++){const{start:v,count:M,materialIndex:w}=d[y];if(m>=v&&m<v+M){const _=Gf(t[w]),b=Hf(e,f,p,x,g,l,c,h,_,r,o);if(b)if(b.faceIndex=n,b.face.materialIndex=w,s)s.push(b);else return b}}}else{const m=Gf(t),y=Hf(e,f,p,x,g,l,c,h,m,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function un(i,t,e,n){const s=i.a,r=i.b,o=i.c;let a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function aw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++)Zl(l,t,e,h,r,o,a)}function lw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,h=null;for(let u=n,d=n+s;u<d;u++){let f;f=Zl(a,t,e,u,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function cw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,u=t+i;h<u;h++){let d;if(d=h,un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function hw(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const h=i._roots;for(let d=0,f=h.length;d<f;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,f,p=!1){const x=d*2;if(Xe(x,a)){const g=hn(d,o),m=Tn(x,a);let y=1/0,S=1/0,v=1/0,M=-1/0,w=-1/0,_=-1/0;for(let b=3*g,T=3*(g+m);b<T;b++){let E=n[b];const R=s.getX(E),C=s.getY(E),I=s.getZ(E);R<y&&(y=R),R>M&&(M=R),C<S&&(S=C),C>w&&(w=C),I<v&&(v=I),I>_&&(_=I)}return l[d+0]!==y||l[d+1]!==S||l[d+2]!==v||l[d+3]!==M||l[d+4]!==w||l[d+5]!==_?(l[d+0]=y,l[d+1]=S,l[d+2]=v,l[d+3]=M,l[d+4]=w,l[d+5]=_,!0):!1}else{const g=tn(d),m=en(d,o);let y=p,S=!1,v=!1;if(t){if(!y){const E=g/Ye+f/Yn,R=m/Ye+f/Yn;S=t.has(E),v=t.has(R),y=!S&&!v}}else S=!0,v=!0;const M=y||S,w=y||v;let _=!1;M&&(_=u(g,f,y));let b=!1;w&&(b=u(m,f,y));const T=_||b;if(T)for(let E=0;E<3;E++){const R=g+E,C=m+E,I=l[R],P=l[R+3],A=l[C],N=l[C+3];l[d+E]=I<A?I:A,l[d+E+3]=P>N?P:N}return T}}}function li(i,t,e,n,s){let r,o,a,l,c,h;const u=1/e.direction.x,d=1/e.direction.y,f=1/e.direction.z,p=e.origin.x,x=e.origin.y,g=e.origin.z;let m=t[i],y=t[i+3],S=t[i+1],v=t[i+3+1],M=t[i+2],w=t[i+3+2];return u>=0?(r=(m-p)*u,o=(y-p)*u):(r=(y-p)*u,o=(m-p)*u),d>=0?(a=(S-x)*d,l=(v-x)*d):(a=(v-x)*d,l=(S-x)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(M-g)*f,h=(w-g)*f):(c=(w-g)*f,h=(M-g)*f),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=n)}function uw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++){let d=c?c[h]:h;Zl(l,t,e,d,r,o,a)}}function dw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,h=null;for(let u=n,d=n+s;u<d;u++){let f;f=Zl(a,t,e,l?l[u]:u,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function fw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,u=t+i;h<u;h++){let d;if(d=e.resolveTriangleIndex(h),un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function pw(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),li(0,we.float32Array,n,r,o)&&jh(0,i,e,n,s,r,o),we.clearBuffer()}function jh(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,h=i*2;if(Xe(h,l)){const d=hn(i,c),f=Tn(h,l);aw(t,e,n,d,f,s,r,o)}else{const d=tn(i);li(d,a,n,r,o)&&jh(d,t,e,n,s,r,o);const f=en(i,c);li(f,a,n,r,o)&&jh(f,t,e,n,s,r,o)}}const mw=["x","y","z"];function gw(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return li(0,we.float32Array,n,s,r)&&(o=Qh(0,i,e,n,s,r)),we.clearBuffer(),o}function Qh(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(Xe(c,a)){const u=hn(i,l),d=Tn(c,a);return lw(t,e,n,u,d,s,r)}else{const u=Vu(i,l),d=mw[u],p=n.direction[d]>=0;let x,g;p?(x=tn(i),g=en(i,l)):(x=en(i,l),g=tn(i));const y=li(x,o,n,s,r)?Qh(x,t,e,n,s,r):null;if(y){const M=y.point[d];if(p?M<=o[g+u]:M>=o[g+u+3])return y}const v=li(g,o,n,s,r)?Qh(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}const Wa=new on,Ar=new yi,Rr=new yi,Mo=new Wt,Wf=new Dn,Xa=new Dn;function _w(i,t,e,n){we.setBuffer(i._roots[t]);const s=tu(0,i,e,n);return we.clearBuffer(),s}function tu(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Wf.set(e.boundingBox.min,e.boundingBox.max,n),s=Wf),Xe(l,o)){const h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,p=e.attributes.position,x=hn(i,a),g=Tn(l,o);if(Mo.copy(n).invert(),e.boundsTree)return ke(i,r,Xa),Xa.matrix.copy(Mo),Xa.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Xa.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=x*3,v=(g+x)*3;S<v;S+=3)if(un(Rr,S,u,d),Rr.needsUpdate=!0,y.intersectsTriangle(Rr))return!0;return!1}});{const m=Jl(e);for(let y=x*3,S=(g+x)*3;y<S;y+=3){un(Ar,y,u,d),Ar.a.applyMatrix4(Mo),Ar.b.applyMatrix4(Mo),Ar.c.applyMatrix4(Mo),Ar.needsUpdate=!0;for(let v=0,M=m*3;v<M;v+=3)if(un(Rr,v,f,p),Rr.needsUpdate=!0,Ar.intersectsTriangle(Rr))return!0}}}else{const h=tn(i),u=en(i,a);return ke(h,r,Wa),!!(s.intersectsBox(Wa)&&tu(h,t,e,n,s)||(ke(u,r,Wa),s.intersectsBox(Wa)&&tu(u,t,e,n,s)))}}const qa=new Wt,Yc=new Dn,So=new Dn,xw=new D,yw=new D,vw=new D,Mw=new D;function Sw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Yc.set(t.boundingBox.min,t.boundingBox.max,e),Yc.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=oi.getPrimitive(),f=oi.getPrimitive();let p=xw,x=yw,g=null,m=null;s&&(g=vw,m=Mw);let y=1/0,S=null,v=null;return qa.copy(e).invert(),So.matrix.copy(qa),i.shapecast({boundsTraverseOrder:M=>Yc.distanceToBox(M),intersectsBounds:(M,w,_)=>_<y&&_<o?(w&&(So.min.copy(M.min),So.max.copy(M.max),So.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>So.distanceToBox(b),intersectsBounds:(b,T,E)=>E<y&&E<o,intersectsRange:(b,T)=>{for(let E=b,R=b+T;E<R;E++){un(f,3*E,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let C=M,I=M+w;C<I;C++){un(d,3*C,c,l),d.needsUpdate=!0;const P=d.distanceToTriangle(f,p,g);if(P<y&&(x.copy(p),m&&m.copy(g),y=P,S=C,v=E),P<r)return!0}}}});{const _=Jl(t);for(let b=0,T=_;b<T;b++){un(f,3*b,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=M,R=M+w;E<R;E++){un(d,3*E,c,l),d.needsUpdate=!0;const C=d.distanceToTriangle(f,p,g);if(C<y&&(x.copy(p),m&&m.copy(g),y=C,S=E,v=b),C<r)return!0}}}}}),oi.releasePrimitive(d),oi.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(qa),x.applyMatrix4(qa),s.distance=x.sub(s.point).length(),s.faceIndex=v),n)}function bw(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const h=i._roots;for(let d=0,f=h.length;d<f;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,f,p=!1){const x=d*2;if(Xe(x,a)){const g=hn(d,o),m=Tn(x,a);let y=1/0,S=1/0,v=1/0,M=-1/0,w=-1/0,_=-1/0;for(let b=g,T=g+m;b<T;b++){const E=3*i.resolveTriangleIndex(b);for(let R=0;R<3;R++){let C=E+R;C=n?n[C]:C;const I=s.getX(C),P=s.getY(C),A=s.getZ(C);I<y&&(y=I),I>M&&(M=I),P<S&&(S=P),P>w&&(w=P),A<v&&(v=A),A>_&&(_=A)}}return l[d+0]!==y||l[d+1]!==S||l[d+2]!==v||l[d+3]!==M||l[d+4]!==w||l[d+5]!==_?(l[d+0]=y,l[d+1]=S,l[d+2]=v,l[d+3]=M,l[d+4]=w,l[d+5]=_,!0):!1}else{const g=tn(d),m=en(d,o);let y=p,S=!1,v=!1;if(t){if(!y){const E=g/Ye+f/Yn,R=m/Ye+f/Yn;S=t.has(E),v=t.has(R),y=!S&&!v}}else S=!0,v=!0;const M=y||S,w=y||v;let _=!1;M&&(_=u(g,f,y));let b=!1;w&&(b=u(m,f,y));const T=_||b;if(T)for(let E=0;E<3;E++){const R=g+E,C=m+E,I=l[R],P=l[R+3],A=l[C],N=l[C+3];l[d+E]=I<A?I:A,l[d+E+3]=P>N?P:N}return T}}}function ww(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),li(0,we.float32Array,n,r,o)&&eu(0,i,e,n,s,r,o),we.clearBuffer()}function eu(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,h=i*2;if(Xe(h,l)){const d=hn(i,c),f=Tn(h,l);uw(t,e,n,d,f,s,r,o)}else{const d=tn(i);li(d,a,n,r,o)&&eu(d,t,e,n,s,r,o);const f=en(i,c);li(f,a,n,r,o)&&eu(f,t,e,n,s,r,o)}}const Tw=["x","y","z"];function Ew(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return li(0,we.float32Array,n,s,r)&&(o=nu(0,i,e,n,s,r)),we.clearBuffer(),o}function nu(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(Xe(c,a)){const u=hn(i,l),d=Tn(c,a);return dw(t,e,n,u,d,s,r)}else{const u=Vu(i,l),d=Tw[u],p=n.direction[d]>=0;let x,g;p?(x=tn(i),g=en(i,l)):(x=en(i,l),g=tn(i));const y=li(x,o,n,s,r)?nu(x,t,e,n,s,r):null;if(y){const M=y.point[d];if(p?M<=o[g+u]:M>=o[g+u+3])return y}const v=li(g,o,n,s,r)?nu(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}const $a=new on,Pr=new yi,Cr=new yi,bo=new Wt,Xf=new Dn,Ya=new Dn;function Aw(i,t,e,n){we.setBuffer(i._roots[t]);const s=iu(0,i,e,n);return we.clearBuffer(),s}function iu(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Xf.set(e.boundingBox.min,e.boundingBox.max,n),s=Xf),Xe(l,o)){const h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,p=e.attributes.position,x=hn(i,a),g=Tn(l,o);if(bo.copy(n).invert(),e.boundsTree)return ke(i,r,Ya),Ya.matrix.copy(bo),Ya.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Ya.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=x,v=g+x;S<v;S++)if(un(Cr,3*t.resolveTriangleIndex(S),u,d),Cr.needsUpdate=!0,y.intersectsTriangle(Cr))return!0;return!1}});{const m=Jl(e);for(let y=x,S=g+x;y<S;y++){const v=t.resolveTriangleIndex(y);un(Pr,3*v,u,d),Pr.a.applyMatrix4(bo),Pr.b.applyMatrix4(bo),Pr.c.applyMatrix4(bo),Pr.needsUpdate=!0;for(let M=0,w=m*3;M<w;M+=3)if(un(Cr,M,f,p),Cr.needsUpdate=!0,Pr.intersectsTriangle(Cr))return!0}}}else{const h=tn(i),u=en(i,a);return ke(h,r,$a),!!(s.intersectsBox($a)&&iu(h,t,e,n,s)||(ke(u,r,$a),s.intersectsBox($a)&&iu(u,t,e,n,s)))}}const Ka=new Wt,Kc=new Dn,wo=new Dn,Rw=new D,Pw=new D,Cw=new D,Lw=new D;function Iw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Kc.set(t.boundingBox.min,t.boundingBox.max,e),Kc.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=oi.getPrimitive(),f=oi.getPrimitive();let p=Rw,x=Pw,g=null,m=null;s&&(g=Cw,m=Lw);let y=1/0,S=null,v=null;return Ka.copy(e).invert(),wo.matrix.copy(Ka),i.shapecast({boundsTraverseOrder:M=>Kc.distanceToBox(M),intersectsBounds:(M,w,_)=>_<y&&_<o?(w&&(wo.min.copy(M.min),wo.max.copy(M.max),wo.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree){const _=t.boundsTree;return _.shapecast({boundsTraverseOrder:b=>wo.distanceToBox(b),intersectsBounds:(b,T,E)=>E<y&&E<o,intersectsRange:(b,T)=>{for(let E=b,R=b+T;E<R;E++){const C=_.resolveTriangleIndex(E);un(f,3*C,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let I=M,P=M+w;I<P;I++){const A=i.resolveTriangleIndex(I);un(d,3*A,c,l),d.needsUpdate=!0;const N=d.distanceToTriangle(f,p,g);if(N<y&&(x.copy(p),m&&m.copy(g),y=N,S=I,v=E),N<r)return!0}}}})}else{const _=Jl(t);for(let b=0,T=_;b<T;b++){un(f,3*b,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=M,R=M+w;E<R;E++){const C=i.resolveTriangleIndex(E);un(d,3*C,c,l),d.needsUpdate=!0;const I=d.distanceToTriangle(f,p,g);if(I<y&&(x.copy(p),m&&m.copy(g),y=I,S=E,v=b),I<r)return!0}}}}}),oi.releasePrimitive(d),oi.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Ka),x.applyMatrix4(Ka),s.distance=x.sub(s.point).length(),s.faceIndex=v),n)}function qf(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}const Ja=new Dn,Za=new nr,$f=new D,Yf=new Wt,Kf=new D,Jc=["getX","getY","getZ"];class Kr extends Qb{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));const a=new Kr(e,{...n,[zu]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const c=e.getIndex();if(c===null){const h=new he(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){const u=c[h],d=new Uint32Array(u),f=new Uint16Array(u);for(let p=0,x=u.byteLength/Yn;p<x;p++){const g=Ye*p,m=2*g;Xe(m,f)||(d[g+6]=d[g+6]/Ye-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3;let h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let f=0;f<3;f++){const p=o[Jc[f]](h),x=o[Jc[f]](u),g=o[Jc[f]](d);let m=p;x<m&&(m=x),g<m&&(m=g);let y=p;x>y&&(y=x),g>y&&(y=g),e[n+f]=m,e[n+f+3]=y}return e}computePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,h=o.offset||0;let u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);const d=["getX","getY","getZ"],f=n.offset;for(let p=t,x=t+e;p<x;p++){const m=(r?r[p]:p)*3,y=(p-f)*6;let S=m+0,v=m+1,M=m+2;a&&(S=a[S],v=a[v],M=a[M]),l||(S=S*u+h,v=v*u+h,M=M*u+h);for(let w=0;w<3;w++){let _,b,T;l?(_=o[d[w]](S),b=o[d[w]](v),T=o[d[w]](M)):(_=c[S+w],b=c[v+w],T=c[M+w]);let E=_;b<E&&(E=b),T<E&&(E=T);let R=_;b>R&&(R=b),T>R&&(R=T);const C=(R-E)/2,I=w*2;n[y+I+0]=E+C,n[y+I+1]=C+(Math.abs(E)+C)*Ml}}return n}raycastObject3D(t,e,n=[]){const{material:s}=t;if(s===void 0)return;Yf.copy(t.matrixWorld).invert(),Za.copy(e.ray).applyMatrix4(Yf),Kf.setFromMatrixScale(t.matrixWorld),$f.copy(Za.direction).multiply(Kf);const r=$f.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(Za,s,o,a);l=qf(l,t,e),l&&n.push(l)}else{const l=this.raycast(Za,s,o,a);for(let c=0,h=l.length;c<h;c++){const u=qf(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?bw:hw)(this,t)}raycast(t,e=xi,n=0,s=1/0){const r=this._roots,o=[],a=this.indirect?ww:pw;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=xi,n=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?Ew:gw;for(let l=0,c=r.length;l<c;l++){const h=a(this,l,e,t,n,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?Aw:_w;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=oi.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?fw:cw});return oi.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const o=oi.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=oi.getPrimitive(),h=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof Kr))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const d=(f,p,x,g,m,y,S,v)=>{for(let M=x,w=x+g;M<w;M++){const _=t.resolveTriangleIndex(M);un(c,_*3,h,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let b=f,T=f+p;b<T;b++){const E=this.resolveTriangleIndex(b);if(un(o,E*3,a,l),o.needsUpdate=!0,r(o,c,E,_,m,y,S,v))return!0}}return!1};if(s){const f=s;s=function(p,x,g,m,y,S,v,M){return f(p,x,g,m,y,S,v,M)?!0:d(p,x,g,m,y,S,v,M)}}else s=d}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return Ja.set(t.min,t.max,e),Ja.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ja.intersectsBox(n),intersectsTriangle:n=>Ja.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Iw:Sw)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return sw(this,t,e,n,s)}}const Jf=new D,Zf=new D,jf=new D,ja=new D,Qa=new D,tl=new D,el=new D,Qf=new D,Dw={point:new D,distance:0,faceIndex:0};class Nw{renderMesh;mesh;vertCount;restPos;restNorm;skinIndices;skinWeights;indices;worldPos;prevWorldPos;worldNorm;vertexSoftness;vertexMaxIndent;geometry;bvh;bindToWorld=new Wt;dirty=!0;constructor(t,e){this.mesh=t;const n=t.geometry,s=n.getAttribute("position"),r=n.getAttribute("normal"),o=n.getIndex(),a=n.getAttribute("skinIndex"),l=n.getAttribute("skinWeight");if(this.vertCount=s.count,this.restPos=Float32Array.from(s.array),this.restNorm=Float32Array.from(r.array),this.skinIndices=a.array,this.skinWeights=l.array,o)this.indices=Uint32Array.from(o.array);else{this.indices=new Uint32Array(this.vertCount);for(let c=0;c<this.vertCount;c++)this.indices[c]=c}if(this.worldPos=new Float32Array(this.vertCount*3),this.prevWorldPos=new Float32Array(this.vertCount*3),this.worldNorm=new Float32Array(this.vertCount*3),this.vertexSoftness=new Float32Array(this.vertCount).fill(1),this.vertexMaxIndent=new Float32Array(this.vertCount).fill(.004),e){const c=t.skeleton.bones;for(let h=0;h<this.vertCount;h++){const u=h*4;let d=0,f=0,p=0;for(let x=0;x<4;x++){const g=this.skinWeights[u+x];if(g===0)continue;const m=c[this.skinIndices[u+x]],y=m?e.get(m.name):void 0;d+=g*(y?.softness??1),f+=g*(y?.maxIndent??.0035),p+=g}p>1e-6&&(this.vertexSoftness[h]=d/p,this.vertexMaxIndent[h]=f/p)}}this.renderMesh={positions:new Float32Array(this.vertCount*3),normals:new Float32Array(this.vertCount*3),indices:this.indices},this.geometry=new ze,this.geometry.setAttribute("position",new he(this.worldPos,3)),this.geometry.setIndex(new he(this.indices,1)),this.syncSkin(!0),this.prevWorldPos.set(this.worldPos),this.bvh=new Kr(this.geometry,{indirect:!1})}markDirty(){this.dirty=!0}refreshRenderMesh(){this.renderMesh.positions.set(this.worldPos),this.renderMesh.normals.set(this.worldNorm)}beginStep(){this.dirty&&(this.syncSkin(!1),this.bvh.refit(),this.dirty=!1)}endStep(){this.prevWorldPos.set(this.worldPos)}query(t,e,n,s,r,o){Qf.set(t,e,n);const a=this.bvh.closestPointToPoint(Qf,Dw,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.indices[l],h=this.indices[l+1],u=this.indices[l+2],d=c*3,f=h*3,p=u*3;Jf.set(this.worldPos[d],this.worldPos[d+1],this.worldPos[d+2]),Zf.set(this.worldPos[f],this.worldPos[f+1],this.worldPos[f+2]),jf.set(this.worldPos[p],this.worldPos[p+1],this.worldPos[p+2]),We.getBarycoord(a.point,Jf,Zf,jf,el);const x=el.x,g=el.y,m=el.z;ja.set(this.worldNorm[d],this.worldNorm[d+1],this.worldNorm[d+2]),Qa.set(this.worldNorm[f],this.worldNorm[f+1],this.worldNorm[f+2]),tl.set(this.worldNorm[p],this.worldNorm[p+1],this.worldNorm[p+2]);let y=ja.x*x+Qa.x*g+tl.x*m,S=ja.y*x+Qa.y*g+tl.y*m,v=ja.z*x+Qa.z*g+tl.z*m;const M=Math.hypot(y,S,v)||1;y/=M,S/=M,v/=M;const w=t-a.point.x,_=e-a.point.y,b=n-a.point.z,T=w*y+_*S+b*v-s;if(T>=r)return!1;o.distance=T,o.nx=y,o.ny=S,o.nz=v;const E=this.prevWorldPos[d]*x+this.prevWorldPos[f]*g+this.prevWorldPos[p]*m,R=this.prevWorldPos[d+1]*x+this.prevWorldPos[f+1]*g+this.prevWorldPos[p+1]*m,C=this.prevWorldPos[d+2]*x+this.prevWorldPos[f+2]*g+this.prevWorldPos[p+2]*m;return o.vx=a.point.x-E,o.vy=a.point.y-R,o.vz=a.point.z-C,o.softness=this.vertexSoftness[c]*x+this.vertexSoftness[h]*g+this.vertexSoftness[u]*m,o.maxIndent=this.vertexMaxIndent[c]*x+this.vertexMaxIndent[h]*g+this.vertexMaxIndent[u]*m,!0}syncSkin(t){this.mesh.updateWorldMatrix(!0,!1),this.mesh.skeleton.update();const e=this.mesh.skeleton.boneMatrices;if(!e)return;const n=this.mesh.bindMatrix.elements;this.bindToWorld.multiplyMatrices(this.mesh.matrixWorld,this.mesh.bindMatrixInverse);const s=this.bindToWorld.elements,r=this.mesh.bindMode===El,o=this.vertCount;for(let a=0;a<o;a++){const l=a*3,c=a*4,h=this.restPos[l],u=this.restPos[l+1],d=this.restPos[l+2],f=n[0]*h+n[4]*u+n[8]*d+n[12],p=n[1]*h+n[5]*u+n[9]*d+n[13],x=n[2]*h+n[6]*u+n[10]*d+n[14],g=this.restNorm[l],m=this.restNorm[l+1],y=this.restNorm[l+2],S=n[0]*g+n[4]*m+n[8]*y,v=n[1]*g+n[5]*m+n[9]*y,M=n[2]*g+n[6]*m+n[10]*y;let w=0,_=0,b=0,T=0,E=0,R=0;for(let I=0;I<4;I++){const P=this.skinWeights[c+I];if(P===0)continue;const A=this.skinIndices[c+I]*16;w+=P*(e[A]*f+e[A+4]*p+e[A+8]*x+e[A+12]),_+=P*(e[A+1]*f+e[A+5]*p+e[A+9]*x+e[A+13]),b+=P*(e[A+2]*f+e[A+6]*p+e[A+10]*x+e[A+14]),T+=P*(e[A]*S+e[A+4]*v+e[A+8]*M),E+=P*(e[A+1]*S+e[A+5]*v+e[A+9]*M),R+=P*(e[A+2]*S+e[A+6]*v+e[A+10]*M)}if(r)this.worldPos[l]=w,this.worldPos[l+1]=_,this.worldPos[l+2]=b;else{this.worldPos[l]=s[0]*w+s[4]*_+s[8]*b+s[12],this.worldPos[l+1]=s[1]*w+s[5]*_+s[9]*b+s[13],this.worldPos[l+2]=s[2]*w+s[6]*_+s[10]*b+s[14];const I=s[0]*T+s[4]*E+s[8]*R,P=s[1]*T+s[5]*E+s[9]*R,A=s[2]*T+s[6]*E+s[10]*R;T=I,E=P,R=A}const C=Math.hypot(T,E,R)||1;this.worldNorm[l]=T/C,this.worldNorm[l+1]=E/C,this.worldNorm[l+2]=R/C}t&&this.refreshRenderMesh()}}const Fw=[{name:"torso",startBone:"J_Bip_C_Hips",endBone:"J_Bip_C_UpperChest",radiusA:.115,radiusB:.11},{name:"upperArmL",startBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmL",startBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand",radiusA:.033,radiusB:.023},{name:"upperArmR",startBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmR",startBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand",radiusA:.033,radiusB:.023},{name:"thighL",startBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinL",startBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot",radiusA:.048,radiusB:.032},{name:"thighR",startBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinR",startBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot",radiusA:.048,radiusB:.032}],Jr={shoulderL:{min:-.55,max:2.65},shoulderL_fwd:{min:-1.05,max:2.9},elbowL:{min:0,max:2.62},shoulderR:{min:-.55,max:2.65},shoulderR_fwd:{min:-1.05,max:2.9},elbowR:{min:0,max:2.62},hipL:{min:-2.1,max:.5},kneeL:{min:0,max:2.5},hipR:{min:-2.1,max:.5},kneeR:{min:0,max:2.5},hipL_abd:{min:-.52,max:.79},hipR_abd:{min:-.52,max:.79},shoulderL_rot:{min:-1.55,max:1.55},shoulderR_rot:{min:-1.55,max:1.55},elbowL_rot:{min:-1.5,max:1.5},elbowR_rot:{min:-1.5,max:1.5},hipL_rot:{min:-.9,max:.7},hipR_rot:{min:-.9,max:.7},spine:{min:-.35,max:1.1}};function Uw(i){const t=Sl.find(e=>e.key===i&&e.twist);return t?{boneName:t.boneName,axis:t.axis,sign:t.sign}:null}const Bw={min:-1.6,max:1.6};function nl(i,t){const e=Jr[i]??Bw;return Math.max(e.min,Math.min(e.max,t))}const Sl=[{key:"shoulderL",boneName:"J_Bip_L_UpperArm",axis:"z",sign:-1,restOffset:1.25},{key:"shoulderL_fwd",boneName:"J_Bip_L_UpperArm",axis:"y",sign:-1,restOffset:0},{key:"elbowL",boneName:"J_Bip_L_LowerArm",axis:"y",sign:-1,restOffset:0},{key:"shoulderR",boneName:"J_Bip_R_UpperArm",axis:"z",sign:1,restOffset:-1.25},{key:"shoulderR_fwd",boneName:"J_Bip_R_UpperArm",axis:"y",sign:1,restOffset:0},{key:"elbowR",boneName:"J_Bip_R_LowerArm",axis:"y",sign:1,restOffset:0},{key:"hipL",boneName:"J_Bip_L_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipL_abd",boneName:"J_Bip_L_UpperLeg",axis:"z",sign:-1,restOffset:0},{key:"kneeL",boneName:"J_Bip_L_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR",boneName:"J_Bip_R_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR_abd",boneName:"J_Bip_R_UpperLeg",axis:"z",sign:1,restOffset:0},{key:"kneeR",boneName:"J_Bip_R_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowL_rot",boneName:"J_Bip_L_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowR_rot",boneName:"J_Bip_R_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"hipL_rot",boneName:"J_Bip_L_UpperLeg",axis:"y",sign:1,restOffset:0,twist:!0},{key:"hipR_rot",boneName:"J_Bip_R_UpperLeg",axis:"y",sign:-1,restOffset:0,twist:!0},{key:"spine",boneName:"J_Bip_C_Spine",axis:"x",sign:-1,restOffset:0}],To=new D,il=new D,Ei=new D,Eo=new D,tp=new D,sl=new D,ep=new Wt,Ow=new Map([["J_Bip_C_Hips",{softness:1.5,maxIndent:.005}],["J_Bip_C_Spine",{softness:1.6,maxIndent:.005}],["J_Bip_C_Chest",{softness:1.4,maxIndent:.0045}],["J_Bip_C_UpperChest",{softness:1.1,maxIndent:.0035}],["J_Bip_L_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_R_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_L_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_R_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_L_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_R_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_L_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_R_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_L_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_R_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_L_Hand",{softness:.25,maxIndent:.0012}],["J_Bip_R_Hand",{softness:.25,maxIndent:.0012}]]);function np(i){return(Array.isArray(i.material)?i.material[0]:i.material)?.name??""}class qu{root;skinMesh;parts=[];mesh;collider;bones=new Map;restQuats=new Map;partRefs=[];pose={};poseDirty=!0;skinVersion=0;constructor(t,e){this.root=t,this.skinMesh=e,t.traverse(r=>{if(r.isBone){const o=r;this.bones.set(o.name,o),this.restQuats.set(o.name,o.quaternion.clone())}});const n=new Vi({color:15262428,roughness:.58,metalness:.02}),s=new Vi({color:12762294,roughness:.65,metalness:.02});t.traverse(r=>{if(!r.isSkinnedMesh)return;const o=r,a=np(o);o===e||a.includes("HAIR")?o.visible=!1:a.includes("Face_00_SKIN")?(o.material=n,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1):a.includes("EyeHighlight")?o.visible=!1:(o.material=s,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),this.collider=new Nw(e,Ow),this.mesh=this.collider.renderMesh;for(const r of Fw){const o=this.bones.get(r.startBone),a=this.bones.get(r.endBone);if(!o||!a)throw new Error(`Missing bone for part "${r.name}": ${r.startBone} -> ${r.endBone}`);const l={name:r.name,matrix:new Wt,length:.22,radiusA:r.radiusA,radiusB:r.radiusB};this.parts.push(l),this.partRefs.push({part:l,start:o,end:a})}this.update()}static async load(t="/silkcord/public/models/fem_vroid.vrm"){const s=(await new jS().loadAsync(t)).scene;s.rotation.y=Math.PI,s.updateMatrixWorld(!0);let r=null;if(s.traverse(o=>{if(o.isSkinnedMesh){const a=o;np(a).includes("Body_00_SKIN")&&(r=a)}}),!r)throw new Error(`Could not find Body_00_SKIN SkinnedMesh in ${t}`);return new qu(s,r)}setPose(t){for(const e of Object.keys(t)){const n=nl(e,t[e]);this.pose[e]!==n&&(this.pose[e]=n,this.poseDirty=!0)}}get poseVersion(){return this.skinVersion}update(){this.applyPoseToParts(),this.collider.beginStep(),this.collider.refreshRenderMesh()}updatePartsOnly(){this.applyPoseToParts()}applyPoseToParts(){if(this.poseDirty){const t=new Map,e=new Map,n={x:new D(1,0,0),y:new D(0,1,0),z:new D(0,0,1)};for(const s of Sl){const r=(this.pose[s.key]??0)*s.sign+s.restOffset;if(s.twist){const o=e.get(s.boneName)??new jt;o.multiply(new jt().setFromAxisAngle(n[s.axis],r)),e.set(s.boneName,o)}else t.has(s.boneName)||t.set(s.boneName,{x:0,y:0,z:0}),t.get(s.boneName)[s.axis]+=r}for(const s of new Set([...t.keys(),...e.keys()])){const r=this.bones.get(s),o=this.restQuats.get(s);if(!r||!o)continue;const a=t.get(s)??{x:0,y:0,z:0},l=new jt().setFromEuler(new rs(a.x,a.y,a.z,"ZYX"));r.quaternion.copy(o).multiply(l);const c=e.get(s);c&&r.quaternion.multiply(c)}this.root.updateMatrixWorld(!0),this.collider.markDirty(),this.poseDirty=!1,this.skinVersion++}for(const{part:t,start:e,end:n}of this.partRefs){To.setFromMatrixPosition(e.matrixWorld),il.setFromMatrixPosition(n.matrixWorld),Ei.subVectors(il,To);const s=Ei.length();t.length=s,s>1e-6?Ei.divideScalar(s):Ei.set(0,1,0),sl.setFromMatrixColumn(e.matrixWorld,2).normalize(),Math.abs(sl.dot(Ei))>.95&&sl.set(1,0,0),Eo.crossVectors(Ei,sl).normalize(),tp.crossVectors(Eo,Ei).normalize(),ep.makeBasis(Eo,Ei,tp),t.matrix.copy(ep).setPosition(To)}}part(t){const e=this.parts.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}getBoneWorldPosition(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return e.setFromMatrixPosition(n.matrixWorld)}getBoneWorldQuaternion(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return n.getWorldQuaternion(e)}solveJointTarget(t,e,n,s){const r=this.bones.get(t),o=this.bones.get(e),a=this.restQuats.get(t);if(!r||!o||!a||!r.parent)return;const l=Sl.filter(T=>T.boneName===t&&!T.twist);if(l.length===0)return;const c=To.setFromMatrixPosition(r.matrixWorld),h=il.setFromMatrixPosition(o.matrixWorld),u=Ei.subVectors(n,c),d=Eo.subVectors(h,c);if(u.lengthSq()<1e-8||d.lengthSq()<1e-8)return;const f=new jt;r.getWorldQuaternion(f);const p=d.clone().applyQuaternion(f.invert()).normalize(),x=new jt;r.parent.getWorldQuaternion(x);const g=x.multiply(a),m=u.clone().applyQuaternion(g.invert()).normalize(),y=T=>{let E=(T+Math.PI)%(2*Math.PI);return E<0&&(E+=2*Math.PI),E-Math.PI};if(l.length===1){const T=l[0],E=T.axis==="x"?new D(1,0,0):T.axis==="y"?new D(0,1,0):new D(0,0,1),R=p.clone().addScaledVector(E,-p.dot(E)),C=m.clone().addScaledVector(E,-m.dot(E));if(R.lengthSq()<1e-6||C.lengthSq()<1e-6)return;R.normalize(),C.normalize();const I=E.dot(new D().crossVectors(R,C)),P=R.dot(C),A=Math.atan2(I,P),N=y((A-T.restOffset)/T.sign);s[T.key]=nl(T.key,N);return}const S=T=>T==="x"?new D(1,0,0):T==="y"?new D(0,1,0):new D(0,0,1),v=[...l].sort((T,E)=>T.axis.localeCompare(E.axis)),M=new Map;for(const T of v)M.set(T.key,(s[T.key]??0)*T.sign+T.restOffset);const w=()=>{const T=p.clone();for(const E of v)T.applyAxisAngle(S(E.axis),M.get(E.key));return T},_=T=>{const E=S(T.axis);for(const R of v)R.axis>T.axis&&E.applyAxisAngle(S(R.axis),M.get(R.key));return E},b=[...v].reverse();for(let T=0;T<4;T++)for(const E of b){const R=w(),C=_(E),I=R.clone().addScaledVector(C,-R.dot(C)),P=m.clone().addScaledVector(C,-m.dot(C));if(I.lengthSq()<1e-6||P.lengthSq()<1e-6)continue;I.normalize(),P.normalize();const A=Math.atan2(C.dot(new D().crossVectors(I,P)),I.dot(P)),N=M.get(E.key),U=nl(E.key,y((N+A-E.restOffset)/E.sign));M.set(E.key,U*E.sign+E.restOffset),s[E.key]=U}}solveKeyPoint(t,e,n,s,r){const o=this.bones.get(e),a=this.bones.get(n),l=this.restQuats.get(e);if(!o||!a||!l||!o.parent)return;const c=Sl.filter(E=>E.boneName===e&&!E.twist),h=c.find(E=>E.key===t);if(!h)return;const u=To.setFromMatrixPosition(o.matrixWorld),d=il.setFromMatrixPosition(a.matrixWorld),f=Ei.subVectors(s,u),p=Eo.subVectors(d,u);if(f.lengthSq()<1e-8||p.lengthSq()<1e-8)return;const x=new jt;o.getWorldQuaternion(x);const g=p.clone().applyQuaternion(x.invert()).normalize(),m=new jt;o.parent.getWorldQuaternion(m);const y=m.multiply(l),S=f.clone().applyQuaternion(y.invert()).normalize(),v=E=>{let R=(E+Math.PI)%(2*Math.PI);return R<0&&(R+=2*Math.PI),R-Math.PI},M=E=>E==="x"?new D(1,0,0):E==="y"?new D(0,1,0):new D(0,0,1),w=[...c].sort((E,R)=>E.axis.localeCompare(R.axis)),_=new Map;for(const E of w)_.set(E.key,(r[E.key]??0)*E.sign+E.restOffset);const b=()=>{const E=g.clone();for(const R of w)E.applyAxisAngle(M(R.axis),_.get(R.key));return E},T=M(h.axis);for(const E of w)E.axis>h.axis&&T.applyAxisAngle(M(E.axis),_.get(E.key));for(let E=0;E<4;E++){const R=b(),C=R.clone().addScaledVector(T,-R.dot(T)),I=S.clone().addScaledVector(T,-S.dot(T));if(C.lengthSq()<1e-6||I.lengthSq()<1e-6)break;C.normalize(),I.normalize();const P=Math.atan2(T.dot(new D().crossVectors(C,I)),C.dot(I)),A=_.get(t),N=nl(t,v((A+P-h.restOffset)/h.sign));_.set(t,N*h.sign+h.restOffset),r[t]=N}}}const Qm={bust:1.05,waist:1,hips:1.05,thigh:1,softnessScale:1};function le(i,t,e){return i<t?t:i>e?e:i}function Ce(i,t,e){const n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)}function de(i,t,e){const n=(i-t)/e;return Math.exp(-.5*n*n)}function He(i,t){let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function kw(i,t,e,n){const o=.805+i*.65,a=Math.sin(t),l=Math.cos(t),c=He(t,0),h=He(t,Math.PI),u=He(t,Math.PI*.5),d=He(t,-Math.PI*.5),f=de(i,.19,.13),p=de(i,.45,.125),x=de(i,.72,.14),g=de(i,.89,.07),m=Ce(.86,1,i),y=Ce(0,.12,i),S=Ce(0,.085,i);let v=.116+.062*e.hips*f-.025*(2-e.waist)*p+.026*x+.044*g;v=v*(1-.65*m)*(.19+.81*y);let M=.09+.026*e.hips*f-.016*(2-e.waist)*p+.02*x;M=M*(1-.48*m)*(.44+.56*S);const w=.013*de(i,.38,.15)-.011*de(i,.76,.15)-.008*de(i,.15,.12),_=.9+.07*p+.08*(1-y),b=Math.sign(a)*Math.pow(Math.abs(a),_),T=Math.sign(l)*Math.pow(Math.abs(l),_);let E=v*b,R=M*T+w;const C=He(t,.44),I=He(t,-.44),P=de(i,.665,.068)*(1+.25*Ce(.73,.61,i)),A=Math.exp(-.5*(C/.31)**2)+Math.exp(-.5*(I/.31)**2),N=A*P,U=.048*e.bust*N;R+=U*Math.max(0,l),E+=U*.2*a;const O=de(i,.575,.022)*A;R-=.006*e.bust*O;const z=He(t,Math.PI-.46),V=He(t,-Math.PI+.46),H=de(i,.175,.095),at=(Math.exp(-.5*(z/.36)**2)+Math.exp(-.5*(V/.36)**2))*H,W=.052*e.hips*at;R-=W*Math.max(0,-l),E+=W*.16*a;const j=de(i,.15,.11)*Math.exp(-.5*(h/.11)**2);R+=.017*e.hips*j;const ht=de(i,.105,.042)*Math.exp(-.5*(c/.34)**2);R+=.014*(.7+.3*e.hips)*ht;const Et=1-Ce(.01,.095,i),dt=He(t,.3),ct=He(t,-.3),It=Et*(Math.exp(-.5*(dt/.28)**2)+Math.exp(-.5*(ct/.28)**2)),At=Et*(Math.exp(-.5*(c/.12)**2)+.7*Math.exp(-.5*(h/.14)**2)),kt=-.008*It+.006*At,Qt=He(t,.68),Xt=He(t,-.68),ne=de(i,.095,.032)*(Math.exp(-.5*(Qt/.22)**2)+Math.exp(-.5*(Xt/.22)**2));R-=.006*ne;const tt=de(i,.29,.105)*Math.exp(-.5*(c/.52)**2);R+=.014*e.waist*tt;const ot=de(i,.35,.018)*Math.exp(-.5*(c/.08)**2);R-=.004*ot;const ft=Ce(.2,.3,i)*(1-Ce(.84,.96,i))*Math.exp(-.5*(h/.14)**2);R+=.012*ft;const St=de(i,.67,.09)*Math.exp(-.5*(c/.13)**2);R-=.009*St;const yt=He(t,.55),$=He(t,-.55),pt=de(i,.895,.022)*(Math.exp(-.5*(yt/.38)**2)+Math.exp(-.5*($/.38)**2));R+=.005*pt;const gt=de(i,.35,.13)*(Math.exp(-.5*(u/.42)**2)+Math.exp(-.5*(d/.42)**2));n.set(E,o+kt,R);const k=Ce(.015,.06,i)*(1-Ce(.91,.98,i)),Lt=le(1-.82*ft-.72*St-.75*pt-.68*m,.12,1);let Pt=.007+.025*N*e.bust+.025*at*e.hips+.014*tt*e.waist+.012*gt*e.waist+.01*ht+.009*It;Pt=le(Pt*Lt*e.softnessScale,.002,.038);let zt=(.22+.74*N+.72*at+.5*tt+.42*gt+.34*ht+.32*It)*Lt*k;return zt=le(zt,0,1),{thickness:Pt,softness:zt}}function zw(i,t,e){const r=1.445+i*.29000000000000004,o=Math.sin(t),a=Math.cos(t),l=He(t,0),c=Ce(.24,.42,i),h=Ce(.76,1,i),u=Math.sqrt(Math.max(.01,1-h*h)),d=.052-.004*de(i,.14,.1),f=.054-.004*de(i,.14,.1),p=(.076+.006*de(i,.66,.14)-.016*de(i,.34,.08))*u,x=(.094+.008*de(i,.62,.16))*u,g=d*(1-c)+p*c,m=f*(1-c)+x*c,y=.016*de(i,.39,.055)*Math.exp(-.5*(l/.45)**2),S=.013*de(i,.57,.048)*Math.exp(-.5*(l/.18)**2),v=.005*de(i,.67,.03)*Math.exp(-.5*(l/.55)**2),M=-.004*de(i,.62,.025)*(Math.exp(-.5*(He(t,.3)/.16)**2)+Math.exp(-.5*(He(t,-.3)/.16)**2)),w=.01*c-.004*(1-c),_=g*o,b=m*a+w+y+S+v+M;return e.set(_,r,b),{thickness:.003,softness:.04*(1-h)*Ce(.02,.15,i)}}function ip(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=He(e,0),l=He(e,Math.PI),c=He(e,-i*Math.PI*.5),h=i*(.094*(.65+.35*n.hips)),u=.48,d=.91;if(t<=d){const S=.875-t/d*.79,v=h-i*.012*(t/d),M=-.006*(1-t/d)-.008*de(t,.68,.12),w=le(t/u,0,1),_=le((t-u)/(d-u),0,1),b=t>u;let T;if(!b)T=(.084*(1-w)+.052*w)*n.thigh;else{const W=.013*de(_,.34,.22);T=(.052*(1-_)+.033*_)*(.7+.3*n.thigh)+W}const E=b?0:de(w,.44,.28)*Math.exp(-.5*(a/.72)**2),R=b?0:de(w,.32,.26)*Math.exp(-.5*(l/.72)**2),C=b?0:de(w,.18,.22)*Math.exp(-.5*(c/.65)**2),I=b?de(_,.33,.2)*Math.exp(-.5*(l/.68)**2):0,P=de(t,u,.038)*Math.exp(-.5*(a/.45)**2),A=T*.95+.006*C,N=T*1.04+.008*E+.01*R+.012*I+.005*P,U=v+A*r,O=M+N*o;s.set(U,S,O);const z=Ce(.02,.1,t),V=b?Math.exp(-.5*(a/.4)**2):0,H=1-Ce(.84,.91,t);let q,at;return b?(q=le((.005+.01*I)*(1-.65*V)*n.softnessScale,.002,.016),at=le((.16+.42*I)*(1-.72*V)*H,0,.65)):(q=le((.012+.012*R+.011*C+.008*E)*(1-.45*w)*n.softnessScale,.003,.028),at=le((.4+.42*R+.36*C+.28*E)*(1-.42*w)*z,0,1)),{thickness:q,softness:at,isShin:b,localT:b?_:w}}const f=(t-d)/(1-d),p=h-i*.012,x=.085*(1-f*.94),g=.065*Ce(.15,.95,f),m=.034*(1-.25*f),y=(.036+.048*Math.sin(f*Math.PI*.85))*(1-.22*Ce(.75,1,f));return s.set(p+m*r,x,-.004+g+y*o),{thickness:.002,softness:0,isShin:!0,localT:1}}function sp(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=He(e,Math.PI),l=i*.168,c=1.355,h=-.012,u=.46,d=.86,p=t*.56,x=.21,g=l+i*p*x,m=c-p*Math.sqrt(1-x*x),y=h+.012*Ce(u,1,t),S=t>u,v=le(t/u,0,1),M=le((t-u)/(d-u),0,1);let w,_;if(t<=u){const P=.011*de(v,.14,.16),A=(.044*(1-v)+.034*v)*(.82+.18*n.thigh)+P;w=A*.96,_=A*1.04}else if(t<=d){const P=.004*de(M,.25,.2),A=(.034*(1-M)+.023*M)*(.85+.15*n.thigh)+P;w=A*.92,_=A*1.08}else{const P=(t-d)/(1-d),A=Math.sqrt(Math.max(.05,1-Math.pow(Ce(.55,1,P),2)));w=.015*A,_=(.033+.008*de(P,.35,.22))*A}const b=w*r,T=_*o;s.set(g+b,m,y+T);const E=S?0:Math.exp(-.5*(a/.85)**2),R=Ce(.04,.14,t)*(1-Ce(.76,.86,t));let C=.003,I=0;return S?t<=d&&(C=le(.005*(1-.5*M)*n.softnessScale,.002,.009),I=le(.18*(1-.65*M)*R,0,.35)):(C=le((.008+.006*E)*n.softnessScale,.003,.016),I=le((.28+.26*E)*R,0,.65)),{thickness:C,softness:I,isForearm:S,localT:S?Math.min(1,M):v}}function Vw(i,t){const e=new Float32Array(i.length);for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=i[r]-i[s],l=i[r+1]-i[s+1],c=i[r+2]-i[s+2],h=i[o]-i[s],u=i[o+1]-i[s+1],d=i[o+2]-i[s+2],f=l*d-c*u,p=c*h-a*d,x=a*u-l*h;e[s]+=f,e[s+1]+=p,e[s+2]+=x,e[r]+=f,e[r+1]+=p,e[r+2]+=x,e[o]+=f,e[o+1]+=p,e[o+2]+=x}for(let n=0;n<e.length;n+=3){const s=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=s,e[n+1]/=s,e[n+2]/=s}return e}function Hw(i,t){const e=i.length/3,n=new Set,s=Array.from({length:e},()=>[]),r=(d,f)=>{const p=d<f?d:f,x=d<f?f:d,g=p*e+x;n.has(g)||(n.add(g),s[p].push(x),s[x].push(p))};for(let d=0;d<t.length;d+=3){const f=t[d],p=t[d+1],x=t[d+2];r(f,p),r(p,x),r(x,f)}const o=new Uint32Array(n.size*2),a=new Float32Array(n.size);let l=0;for(const d of n){const f=Math.floor(d/e),p=d-f*e;o[l*2]=f,o[l*2+1]=p;const x=i[p*3]-i[f*3],g=i[p*3+1]-i[f*3+1],m=i[p*3+2]-i[f*3+2];a[l]=Math.hypot(x,g,m),l++}const c=new Uint32Array(e+1);let h=0;for(let d=0;d<e;d++)c[d]=h,h+=s[d].length;c[e]=h;const u=new Uint32Array(h);for(let d=0;d<e;d++){const f=c[d],p=s[d];for(let x=0;x<p.length;x++)u[f+x]=p[x]}return{edges:o,edgeRestLengths:a,neighborOffsets:c,neighbors:u}}function rp(i=Qm){const t=[],e=[],n=[],s=[],r=[],o=[],a=new D,l=(g,m,y,S)=>{const v=t.length/3;for(let P=0;P<=g;P++){const A=P/g;for(let N=0;N<m;N++){const U=N/m*Math.PI*2,O=S(A,U,a);t.push(a.x,a.y,a.z),e.push(O.thickness),n.push(O.softness),s.push(O.region),r.push(O.axialT)}}for(let P=0;P<g;P++){const A=v+P*m,N=v+(P+1)*m;for(let U=0;U<m;U++){const O=(U+1)%m,z=A+U,V=A+O,H=N+O,q=N+U;y?o.push(z,H,V,z,q,H):o.push(z,V,H,z,H,q)}}let M=0,w=0,_=0;for(let P=0;P<m;P++){const A=(v+P)*3;M+=t[A],w+=t[A+1],_+=t[A+2]}const b=t.length/3;t.push(M/m,w/m,_/m),e.push(.004),n.push(0),s.push(s[v]),r.push(0);for(let P=0;P<m;P++){const A=(P+1)%m;y?o.push(b,v+P,v+A):o.push(b,v+A,v+P)}let T=0,E=0,R=0;const C=v+g*m;for(let P=0;P<m;P++){const A=(C+P)*3;T+=t[A],E+=t[A+1],R+=t[A+2]}const I=t.length/3;t.push(T/m,E/m,R/m),e.push(.002),n.push(0),s.push(s[C]),r.push(1);for(let P=0;P<m;P++){const A=(P+1)%m;y?o.push(I,C+A,C+P):o.push(I,C+P,C+A)}};l(84,92,!1,(g,m,y)=>{const{thickness:S,softness:v}=kw(g,m,i,y);return{thickness:S,softness:v,region:0,axialT:g}}),l(30,36,!1,(g,m,y)=>{const{thickness:S,softness:v}=zw(g,m,y);return{thickness:S,softness:v,region:1,axialT:g}}),l(54,40,!0,(g,m,y)=>{const S=ip(1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isShin?3:2,axialT:S.localT}}),l(54,40,!0,(g,m,y)=>{const S=ip(-1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isShin?5:4,axialT:S.localT}}),l(44,32,!0,(g,m,y)=>{const S=sp(1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isForearm?7:6,axialT:S.localT}}),l(44,32,!0,(g,m,y)=>{const S=sp(-1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isForearm?9:8,axialT:S.localT}});const c=new Float32Array(t),h=new Uint32Array(o),u=Vw(c,h),{edges:d,edgeRestLengths:f,neighborOffsets:p,neighbors:x}=Hw(c,h);return{restPositions:c,restNormals:u,indices:h,thickness:new Float32Array(e),softness:new Float32Array(n),region:new Uint8Array(s),axialT:new Float32Array(r),edges:d,edgeRestLengths:f,neighborOffsets:p,neighbors:x}}const Oe=new D,pn=new D,Ao=new jt,Ai=new jt,Ze=new D(1,0,0),Ri=new D(0,0,1);class Gw{parts=[];mesh;data;params;posedPositions;posedNormals;pose={};poseDirty=!0;versionCounter=0;constructor(t={}){this.params={...Qm,...t},this.data=rp(this.params);const e=this.data.restPositions.length;this.posedPositions=new Float32Array(e),this.posedNormals=new Float32Array(e),this.mesh={positions:new Float32Array(e),normals:new Float32Array(e),indices:this.data.indices};const n=[["torso",.56,.135*this.params.hips,.125*this.params.bust],["upperArmL",.26,.044,.034],["forearmL",.24,.034,.023],["upperArmR",.26,.044,.034],["forearmR",.24,.034,.023],["thighL",.42,.084*this.params.thigh,.052*this.params.thigh],["shinL",.37,.052,.033],["thighR",.42,.084*this.params.thigh,.052*this.params.thigh],["shinR",.37,.052,.033]];for(const[s,r,o,a]of n)this.parts.push({name:s,matrix:new Wt,length:r,radiusA:o,radiusB:a});this.update()}get surfaceVersion(){return this.versionCounter}rebuild(t){this.params={...this.params,...t};const e=rp(this.params);this.data.restPositions.set(e.restPositions),this.data.restNormals.set(e.restNormals),this.data.thickness.set(e.thickness),this.data.softness.set(e.softness),this.data.edgeRestLengths.set(e.edgeRestLengths),this.parts[0].radiusA=.135*this.params.hips,this.parts[0].radiusB=.125*this.params.bust,this.parts[5].radiusA=.084*this.params.thigh,this.parts[5].radiusB=.052*this.params.thigh,this.parts[7].radiusA=.084*this.params.thigh,this.parts[7].radiusB=.052*this.params.thigh,this.poseDirty=!0,this.update()}setPose(t){for(const e of Object.keys(t))this.pose[e]!==t[e]&&(this.pose[e]=t[e],this.poseDirty=!0)}updatePartsOnly(){this.computePartMatrices()}update(){if(!this.poseDirty)return;this.poseDirty=!1,this.versionCounter++;const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),h=le(this.pose.elbowL??0,0,2.4),u=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),p=.094*(.65+.35*this.params.hips),x=.92,g=.875,m=.455,y=.168,S=1.355,v=-.012,M=.258,w=.21,_=M*w,b=S-M*Math.sqrt(1-w*w),T=new jt().setFromAxisAngle(Ze,t),E=new jt().setFromAxisAngle(Ze,e).multiply(new jt().setFromAxisAngle(Ri,s)),R=new jt().setFromAxisAngle(Ze,n).multiply(new jt().setFromAxisAngle(Ri,-r)),C=new jt().setFromAxisAngle(Ze,o),I=new jt().setFromAxisAngle(Ze,a),P=new jt().setFromAxisAngle(Ri,l).multiply(new jt().setFromAxisAngle(Ze,-c)),A=new jt().setFromAxisAngle(Ri,-u).multiply(new jt().setFromAxisAngle(Ze,-d)),N=new jt().setFromAxisAngle(Ze,-h),U=new jt().setFromAxisAngle(Ze,-f),O=this.data.restPositions,z=this.data.restNormals,V=this.data.region,H=O.length/3,q=(at,W,j,ht,Et,dt)=>{at.x-=j,at.y-=ht,at.z-=Et,at.applyQuaternion(dt),at.x+=j,at.y+=ht,at.z+=Et,W.applyQuaternion(dt)};for(let at=0;at<H;at++){const W=at*3;Oe.set(O[W],O[W+1],O[W+2]),pn.set(z[W],z[W+1],z[W+2]);const j=V[at];if(j===0){if(Math.abs(t)>1e-5&&Oe.y>x){const ht=Ce(x,1.32,Oe.y);Ai.copy(Ao).slerp(T,ht),q(Oe,pn,0,x,0,Ai)}}else if(j===1)Math.abs(t)>1e-5&&q(Oe,pn,0,x,0,T);else if(j===2||j===3){if(j===3&&Math.abs(o)>1e-5&&q(Oe,pn,p-.006,m,-.004,C),Math.abs(e)>1e-5||Math.abs(s)>1e-5){const ht=j===3?1:Ce(g,g-.1,Oe.y);Ai.copy(Ao).slerp(E,ht),q(Oe,pn,p,g,-.006,Ai)}}else if(j===4||j===5){if(j===5&&Math.abs(a)>1e-5&&q(Oe,pn,-p+.006,m,-.004,I),Math.abs(n)>1e-5||Math.abs(r)>1e-5){const ht=j===5?1:Ce(g,g-.1,Oe.y);Ai.copy(Ao).slerp(R,ht),q(Oe,pn,-p,g,-.006,Ai)}}else if(j===6||j===7){if(j===7&&Math.abs(h)>1e-5&&q(Oe,pn,y+_,b,v,N),Math.abs(l)>1e-5||Math.abs(c)>1e-5){const ht=j===7?1:Ce(S,S-.06,Oe.y);Ai.copy(Ao).slerp(P,ht),q(Oe,pn,y,S,v,Ai)}Math.abs(t)>1e-5&&q(Oe,pn,0,x,0,T)}else if(j===8||j===9){if(j===9&&Math.abs(f)>1e-5&&q(Oe,pn,-y-_,b,v,U),Math.abs(u)>1e-5||Math.abs(d)>1e-5){const ht=j===9?1:Ce(S,S-.06,Oe.y);Ai.copy(Ao).slerp(A,ht),q(Oe,pn,-y,S,v,Ai)}Math.abs(t)>1e-5&&q(Oe,pn,0,x,0,T)}pn.normalize(),this.posedPositions[W]=Oe.x,this.posedPositions[W+1]=Oe.y,this.posedPositions[W+2]=Oe.z,this.posedNormals[W]=pn.x,this.posedNormals[W+1]=pn.y,this.posedNormals[W+2]=pn.z}this.mesh.positions.set(this.posedPositions),this.mesh.normals.set(this.posedNormals),this.computePartMatrices()}computePartMatrices(){const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),h=le(this.pose.elbowL??0,0,2.4),u=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),p=.094*(.65+.35*this.params.hips),x=.92,g=.168,m=1.355,y=-.012,S=new jt().setFromAxisAngle(Ze,Math.PI),v=new D(1,1,1),M=new jt().setFromAxisAngle(Ze,t);this.parts[0].matrix.compose(new D(0,.86,0),M,v);const w=new jt().setFromAxisAngle(Ri,.21).multiply(S),_=new jt().setFromAxisAngle(Ri,l).multiply(new jt().setFromAxisAngle(Ze,-c)),b=M.clone().multiply(_).multiply(w),T=new D(g,m-x,y).applyQuaternion(M);T.y+=x,this.parts[1].matrix.compose(T,b,v);const E=new D(0,.26,0).applyQuaternion(b).add(T),R=b.clone().multiply(new jt().setFromAxisAngle(Ze,h));this.parts[2].matrix.compose(E,R,v);const C=new jt().setFromAxisAngle(Ri,-.21).multiply(S),I=new jt().setFromAxisAngle(Ri,-u).multiply(new jt().setFromAxisAngle(Ze,-d)),P=M.clone().multiply(I).multiply(C),A=new D(-g,m-x,y).applyQuaternion(M);A.y+=x,this.parts[3].matrix.compose(A,P,v);const N=new D(0,.26,0).applyQuaternion(P).add(A),U=P.clone().multiply(new jt().setFromAxisAngle(Ze,f));this.parts[4].matrix.compose(N,U,v);const O=new jt().setFromAxisAngle(Ze,e).multiply(new jt().setFromAxisAngle(Ri,s)).multiply(S),z=new D(p,.875,-.006);this.parts[5].matrix.compose(z,O,v);const V=new D(0,.42,0).applyQuaternion(O).add(z),H=O.clone().multiply(new jt().setFromAxisAngle(Ze,-o));this.parts[6].matrix.compose(V,H,v);const q=new jt().setFromAxisAngle(Ze,n).multiply(new jt().setFromAxisAngle(Ri,-r)).multiply(S),at=new D(-p,.875,-.006);this.parts[7].matrix.compose(at,q,v);const W=new D(0,.42,0).applyQuaternion(q).add(at),j=q.clone().multiply(new jt().setFromAxisAngle(Ze,-a));this.parts[8].matrix.compose(W,j,v)}}function Hn(i,t,e){return i<t?t:i>e?e:i}function Ww(i,t,e){const n=Hn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Xw(i){const t=i.geometry,e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getIndex(),r=t.getAttribute("skinIndex"),o=t.getAttribute("skinWeight"),a=e.count,l=e.array,c=n.array,h=r.array,u=o.array,d=s?s.array:Array.from({length:a},(ot,ft)=>ft),f=new Map,p=new Uint32Array(a),x=[],g=[],m=[],y=[];for(let ot=0;ot<a;ot++){const ft=ot*3,St=l[ft],yt=l[ft+1],$=l[ft+2],pt=`${Math.round(St*1e5)}_${Math.round(yt*1e5)}_${Math.round($*1e5)}`;let gt=f.get(pt);if(gt===void 0){gt=x.length/3,f.set(pt,gt),x.push(St,yt,$),g.push(c[ft],c[ft+1],c[ft+2]);const k=ot*4;m.push(h[k],h[k+1],h[k+2],h[k+3]),y.push(u[k],u[k+1],u[k+2],u[k+3])}else{const k=gt*3;g[k]+=c[ft],g[k+1]+=c[ft+1],g[k+2]+=c[ft+2]}p[ot]=gt}const S=x.length/3;for(let ot=0;ot<S;ot++){const ft=ot*3,St=Math.hypot(g[ft],g[ft+1],g[ft+2])||1;g[ft]/=St,g[ft+1]/=St,g[ft+2]/=St}const v=Math.floor(d.length/3),M=[...x],w=[...g],_=[...m],b=[...y],T=new Map,E=[],R=.55,C=(ot,ft,St,yt)=>{const $=[],pt=(Pt,zt)=>{if(zt<=1e-6)return;const ut=$.find(Kt=>Kt.bone===Pt);ut?ut.w+=zt:$.push({bone:Pt,w:zt})};for(let Pt=0;Pt<4;Pt++)pt(_[ot*4+Pt],b[ot*4+Pt]*.5),pt(_[ft*4+Pt],b[ft*4+Pt]*.5);$.sort((Pt,zt)=>zt.w-Pt.w);const gt=$.slice(0,4);let k=0;for(const Pt of gt)k+=Pt.w;const Lt=k>1e-6?1/k:1;for(let Pt=0;Pt<4;Pt++)St.push(gt[Pt]?.bone??0),yt.push(gt[Pt]?gt[Pt].w*Lt:0)},I=(ot,ft)=>{const St=ot<ft?ot:ft,yt=ot<ft?ft:ot,$=`${St}_${yt}`,pt=T.get($);if(pt!==void 0)return pt;const gt=St*3,k=yt*3,Lt=M[gt],Pt=M[gt+1],zt=M[gt+2],ut=M[k],Kt=M[k+1],Mt=M[k+2],Ct=w[gt],B=w[gt+1],L=w[gt+2],Y=w[k],mt=w[k+1],lt=w[k+2],xt=.5*(Lt+ut),vt=.5*(Pt+Kt),et=.5*(zt+Mt),rt=(xt-Lt)*Ct+(vt-Pt)*B+(et-zt)*L,bt=(xt-ut)*Y+(vt-Kt)*mt+(et-Mt)*lt,G=xt-rt*Ct,it=vt-rt*B,nt=et-rt*L,Rt=xt-bt*Y,Tt=vt-bt*mt,_t=et-bt*lt,qt=.5*(G+Rt),re=.5*(it+Tt),wt=.5*(nt+_t),Yt=xt+R*(qt-xt),ie=vt+R*(re-vt),Ft=et+R*(wt-et);let pe=Ct+Y,Pe=B+mt,Nn=L+lt;const us=Math.hypot(pe,Pe,Nn)||1;pe/=us,Pe/=us,Nn/=us;const ds=M.length/3;return M.push(Yt,ie,Ft),w.push(pe,Pe,Nn),C(St,yt,_,b),T.set($,ds),ds};for(let ot=0;ot<v;ot++){const ft=p[d[ot*3]],St=p[d[ot*3+1]],yt=p[d[ot*3+2]];if(ft===St||St===yt||yt===ft)continue;const $=I(ft,St),pt=I(St,yt),gt=I(yt,ft);E.push(ft,$,gt),E.push($,St,pt),E.push(gt,pt,yt),E.push($,pt,gt)}const P=M.length/3,A=new Float32Array(M),N=new Float32Array(w),U=new Uint32Array(E),O=new Uint16Array(_),z=new Float32Array(b),V=new Set,H=Array.from({length:P},()=>[]),q=(ot,ft)=>{const St=ot<ft?ot:ft,yt=ot<ft?ft:ot,$=St*P+yt;V.has($)||(V.add($),H[St].push(yt),H[yt].push(St))};for(let ot=0;ot<U.length;ot+=3)q(U[ot],U[ot+1]),q(U[ot+1],U[ot+2]),q(U[ot+2],U[ot]);const at=new Uint32Array(V.size*2),W=new Float32Array(V.size);let j=0;for(const ot of V){const ft=Math.floor(ot/P),St=ot-ft*P;at[j*2]=ft,at[j*2+1]=St,W[j]=Math.hypot(A[St*3]-A[ft*3],A[St*3+1]-A[ft*3+1],A[St*3+2]-A[ft*3+2]),j++}const ht=new Uint32Array(P+1);let Et=0;for(let ot=0;ot<P;ot++)ht[ot]=Et,Et+=H[ot].length;ht[P]=Et;const dt=new Uint32Array(Et);for(let ot=0;ot<P;ot++){const ft=ht[ot],St=H[ot];for(let yt=0;yt<St.length;yt++)dt[ft+yt]=St[yt]}const ct=new Float32Array(P),It=new Float32Array(P),At=new Uint8Array(P),kt=new Float32Array(P),Qt=i.skeleton.bones;for(let ot=0;ot<P;ot++){const ft=ot*3,St=ot*4,yt=A[ft],$=A[ft+1],pt=N[ft],gt=N[ft+2];let k=-1,Lt="";for(let Mt=0;Mt<4;Mt++){const Ct=z[St+Mt];Ct>k&&(k=Ct,Lt=Qt[O[St+Mt]]?.name??"")}const Pt=gt>.35&&Math.abs(yt)<.032&&$>.92&&$<1.45,zt=gt<-.55&&Math.abs(yt)<.022&&$>1.1&&$<1.38;let ut=.004,Kt=0;if(Lt.includes("Bust")){const Mt=Hn(-gt,0,1);ut=.016+.018*Mt,Kt=.72+.28*Mt}else if(Lt.includes("Neck")||Lt.includes("Head")||Lt.includes("Hand")||Lt.includes("Foot")||Lt.includes("Toes")||Lt.includes("Shoulder"))ut=.002,Kt=0;else if(Lt.includes("UpperChest")||Lt.includes("Chest")){const Mt=Hn(-gt,0,1)*Ww(.02,.09,Math.abs(yt));ut=.007+.024*Mt,Kt=.25+.72*Mt}else if(Lt.includes("Spine")){const Mt=Hn(-gt,0,1),Ct=Math.abs(pt);ut=.008+.015*Mt+.012*Ct,Kt=.35+.5*Mt+.35*Ct}else if(Lt.includes("Hips")){const Mt=Hn(gt,0,1),Ct=Hn(-gt,0,1);ut=.009+.024*Mt+.014*Ct,Kt=.38+.58*Mt+.36*Ct}else if(Lt.includes("UpperLeg")){const Mt=Hn(gt,0,1),Ct=Hn(-Math.sign(yt)*pt,0,1);ut=.009+.015*Mt+.012*Ct,Kt=.38+.45*Mt+.36*Ct}else if(Lt.includes("LowerLeg")){const Mt=Hn(gt,0,1),Ct=Hn(-gt,0,1);ut=.004+.011*Mt*(1-.65*Ct),Kt=.14+.45*Mt*(1-.7*Ct)}else if(Lt.includes("UpperArm")){const Mt=Hn(gt,0,1);ut=.006+.009*Mt,Kt=.24+.34*Mt}else Lt.includes("LowerArm")&&(ut=.004,Kt=.14);Pt?(ut=Math.min(ut,.003),Kt*=.15):zt&&(ut=Math.min(ut,.0045),Kt*=.25),ct[ot]=Hn(ut,.002,.036),It[ot]=Hn(Kt,0,1),At[ot]=0}const Xt={restPositions:A,restNormals:N,indices:U,thickness:ct,softness:It,region:At,axialT:kt,edges:at,edgeRestLengths:W,neighborOffsets:ht,neighbors:dt},ne=new Wt;return{data:Xt,skinToWorld:(ot,ft)=>{i.updateWorldMatrix(!0,!1),i.skeleton.update();const St=i.skeleton.boneMatrices;if(!St)return;const yt=i.bindMatrix.elements;ne.multiplyMatrices(i.matrixWorld,i.bindMatrixInverse);const $=ne.elements,pt=i.bindMode===El;for(let gt=0;gt<P;gt++){const k=gt*3,Lt=gt*4,Pt=A[k],zt=A[k+1],ut=A[k+2],Kt=yt[0]*Pt+yt[4]*zt+yt[8]*ut+yt[12],Mt=yt[1]*Pt+yt[5]*zt+yt[9]*ut+yt[13],Ct=yt[2]*Pt+yt[6]*zt+yt[10]*ut+yt[14],B=N[k],L=N[k+1],Y=N[k+2],mt=yt[0]*B+yt[4]*L+yt[8]*Y,lt=yt[1]*B+yt[5]*L+yt[9]*Y,xt=yt[2]*B+yt[6]*L+yt[10]*Y;let vt=0,et=0,rt=0,bt=0,G=0,it=0;for(let Rt=0;Rt<4;Rt++){const Tt=z[Lt+Rt];if(Tt===0)continue;const _t=O[Lt+Rt]*16;vt+=Tt*(St[_t]*Kt+St[_t+4]*Mt+St[_t+8]*Ct+St[_t+12]),et+=Tt*(St[_t+1]*Kt+St[_t+5]*Mt+St[_t+9]*Ct+St[_t+13]),rt+=Tt*(St[_t+2]*Kt+St[_t+6]*Mt+St[_t+10]*Ct+St[_t+14]),bt+=Tt*(St[_t]*mt+St[_t+4]*lt+St[_t+8]*xt),G+=Tt*(St[_t+1]*mt+St[_t+5]*lt+St[_t+9]*xt),it+=Tt*(St[_t+2]*mt+St[_t+6]*lt+St[_t+10]*xt)}if(pt)ot[k]=vt,ot[k+1]=et,ot[k+2]=rt;else{ot[k]=$[0]*vt+$[4]*et+$[8]*rt+$[12],ot[k+1]=$[1]*vt+$[5]*et+$[9]*rt+$[13],ot[k+2]=$[2]*vt+$[6]*et+$[10]*rt+$[14];const Rt=$[0]*bt+$[4]*G+$[8]*it,Tt=$[1]*bt+$[5]*G+$[9]*it,_t=$[2]*bt+$[6]*G+$[10]*it;bt=Rt,G=Tt,it=_t}const nt=Math.hypot(bt,G,it)||1;ft[k]=bt/nt,ft[k+1]=G/nt,ft[k+2]=it/nt}},baseVertCount:S,baseTriCount:v}}function De(i,t){return i.radiusA+(i.radiusB-i.radiusA)*t}function $u(i,t){return i<t?`${i}|${t}`:`${t}|${i}`}const qw=new Set(["head|torso","torso|upperArmL","torso|upperArmR","torso|thighL","torso|thighR","forearmL|upperArmL","forearmR|upperArmR","shinL|thighL","shinR|thighR"].map(i=>{const[t,e]=i.split("|");return $u(t,e)})),$w=new Set(["forearmL|forearmR","thighL|thighR","shinL|shinR","forearmL|thighL","forearmL|thighR","forearmR|thighL","forearmR|thighR","forearmL|shinL","forearmL|shinR","forearmR|shinL","forearmR|shinR","shinL|thighR","shinR|thighL","forearmL|upperArmR","forearmR|upperArmL"].map(i=>{const[t,e]=i.split("|");return $u(t,e)}));function tg(i,t){const e=$u(i,t);return qw.has(e)?"ignore":$w.has(e)?"touch":"collide"}const Yw=new D,Kw=new D,Jw=new D;function Qo(i,t,e){t.setFromMatrixPosition(i.matrix),e.set(0,i.length,0).applyMatrix4(i.matrix)}function eg(i,t,e,n,s,r,o){const a=Yw.subVectors(t,i),l=Kw.subVectors(n,e),c=Jw.subVectors(i,e),h=a.dot(a),u=l.dot(l),d=l.dot(c),f=1e-9;let p,x;if(h<=f&&u<=f)p=0,x=0;else if(h<=f)p=0,x=Fe.clamp(d/u,0,1);else{const g=a.dot(c);if(u<=f)x=0,p=Fe.clamp(-g/h,0,1);else{const m=a.dot(l),y=h*u-m*m;p=y>f?Fe.clamp((m*d-g*u)/y,0,1):0,x=(m*p+d)/u,x<0?(x=0,p=Fe.clamp(-g/h,0,1)):x>1&&(x=1,p=Fe.clamp((m-g)/h,0,1))}}return s.copy(i).addScaledVector(a,p),r.copy(e).addScaledVector(l,x),o[0]=p,o[1]=x,s.distanceToSquared(r)}function ng(i,t={}){const e=t.radiusScale??.92,n=t.touchAllowance??.02,s=t.collideAllowance??.006,r=[],o=new D,a=new D,l=new D,c=new D,h=new D,u=new D,d=[0,0];for(let f=0;f<i.length;f++)for(let p=f+1;p<i.length;p++){const x=i[f],g=i[p],m=tg(x.name,g.name);if(m==="ignore")continue;Qo(x,o,a),Qo(g,l,c);const y=Math.sqrt(eg(o,a,l,c,h,u,d)),S=De(x,d[0])*e,v=De(g,d[1])*e,M=S+v-y,w=m==="touch"?n:s;M>w&&r.push({a:x.name,b:g.name,mode:m,depth:M-w,rawDepth:M,pointA:h.clone(),pointB:u.clone()})}return r.sort((f,p)=>p.depth-f.depth),r}class Zw{mesh;body;geometry=new ze;affected;accumNorm;constructor(t,e){this.body=t;const n=t.positions.length/3;this.affected=new Uint8Array(n),this.accumNorm=new Float32Array(t.positions.length),this.geometry.setAttribute("position",new he(t.positions,3).setUsage(ai)),this.geometry.setAttribute("normal",new he(t.normals,3).setUsage(ai)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}applyIndentation(t){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const x of t){const g=x.contactDepths(),m=x.positions(),y=x.radius*3.4;for(let S=0;S<g.length;S++){if(g[S]<=1e-5)continue;const v=m[S*3],M=m[S*3+1],w=m[S*3+2];v<e&&(e=v),M<n&&(n=M),w<s&&(s=w),v>r&&(r=v),M>o&&(o=M),w>a&&(a=w),y>l&&(l=y),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const h=this.body.positions,u=this.body.normals,d=h.length/3;this.affected.fill(0);let f=!1;for(let x=0;x<d;x++){const g=x*3,m=h[g],y=h[g+1],S=h[g+2];if(m<e||m>r||y<n||y>o||S<s||S>a)continue;let v=0,M=0;for(const _ of t){const b=_.contactDepths(),T=_.positions(),E=_.radius*1.75,R=_.radius*3.4,C=E*E,I=R*R;for(let P=0;P<b.length;P++){const A=b[P];if(A<=1e-5)continue;const N=P*3,U=m-T[N],O=y-T[N+1],z=S-T[N+2],V=U*U+O*O+z*z;if(!(V>=I))if(V<C){const H=1-V/C,q=A*H*H;q>v&&(v=q)}else{const H=(Math.sqrt(V)-E)/(R-E),q=Math.sin(H*Math.PI),at=A*.22*q*q;at>M&&(M=at)}}}const w=v>0?-v+M*.35:M;Math.abs(w)>1e-6&&(h[g]=m+u[g]*w,h[g+1]=y+u[g+1]*w,h[g+2]=S+u[g+2]*w,this.affected[x]=1,f=!0)}if(!f)return;const p=this.body.indices;this.accumNorm.fill(0);for(let x=0;x<p.length;x+=3){const g=p[x],m=p[x+1],y=p[x+2];if(!this.affected[g]&&!this.affected[m]&&!this.affected[y])continue;const S=g*3,v=m*3,M=y*3,w=h[v]-h[S],_=h[v+1]-h[S+1],b=h[v+2]-h[S+2],T=h[M]-h[S],E=h[M+1]-h[S+1],R=h[M+2]-h[S+2],C=_*R-b*E,I=b*T-w*R,P=w*E-_*T;this.affected[g]&&(this.accumNorm[S]+=C,this.accumNorm[S+1]+=I,this.accumNorm[S+2]+=P),this.affected[m]&&(this.accumNorm[v]+=C,this.accumNorm[v+1]+=I,this.accumNorm[v+2]+=P),this.affected[y]&&(this.accumNorm[M]+=C,this.accumNorm[M+1]+=I,this.accumNorm[M+2]+=P)}for(let x=0;x<d;x++){if(!this.affected[x])continue;const g=x*3,m=this.accumNorm[g],y=this.accumNorm[g+1],S=this.accumNorm[g+2],v=Math.hypot(m,y,S);v>1e-8&&(u[g]=m/v,u[g+1]=y/v,u[g+2]=S/v)}}update(){this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0}}class jw{mesh;cloth;geometry=new ze;constructor(t,e){this.cloth=t,this.geometry.setAttribute("position",new he(t.pos,3).setUsage(ai)),this.geometry.setAttribute("normal",new he(t.norm,3).setUsage(ai)),this.geometry.setAttribute("uv",new he(t.uvs,2)),this.geometry.setAttribute("aStrain",new he(t.strain,1).setUsage(ai)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}update(){this.cloth.recomputeNormals(),this.cloth.computeStrain(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aStrain.needsUpdate=!0}dispose(){this.geometry.dispose()}}function Qw(){const i=new US({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});return i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.setSize(window.innerWidth,window.innerHeight),i.shadowMap.enabled=!0,i.shadowMap.type=Jp,i.toneMapping=fu,i}async function t1(i){const t=i.getContext(),e=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;let n="WebGL";const s=t.getExtension("WEBGL_debug_renderer_info");if(s){const l=t.getParameter(s.UNMASKED_RENDERER_WEBGL);typeof l=="string"&&l.length>0&&(n=l)}let r=!1,o="unavailable";const a=navigator;if(a.gpu)try{let l=null;for(const c of[{powerPreference:"high-performance"},void 0,{powerPreference:"low-power"}])if(l=await a.gpu.requestAdapter(c),l)break;if(l){r=!0;const c=l.info;o=c?.description||c?.device||c?.vendor||"WebGPU High-Performance Adapter"}}catch{r=!1}return{webglRenderer:n,webgl2:e,webgpuAvailable:r,webgpuAdapter:o}}const Ro=8;class ig{mesh;particleCount;radius;geometry=new ze;positions;normals;colors;tangent=new D;normal=new D;binormal=new D;previousTangent=new D;rotation=new jt;constructor(t,e,n){this.particleCount=t,this.radius=e;const s=Ro+1;this.positions=new Float32Array(t*s*3),this.normals=new Float32Array(t*s*3),this.colors=new Float32Array(t*s*3).fill(1);const r=new Float32Array(t*s*2),o=[];for(let a=0;a<t;a++)for(let l=0;l<s;l++)r[(a*s+l)*2]=l/Ro,r[(a*s+l)*2+1]=a;for(let a=0;a+1<t;a++)for(let l=0;l<Ro;l++){const c=a*s+l,h=c+1,u=c+s,d=u+1;o.push(c,h,u,h,d,u)}this.geometry.setAttribute("position",new he(this.positions,3).setUsage(ai)),this.geometry.setAttribute("normal",new he(this.normals,3).setUsage(ai)),this.geometry.setAttribute("color",new he(this.colors,3).setUsage(ai)),this.geometry.setAttribute("uv",new he(r,2)),this.geometry.setIndex(o),this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}update(t,e,n=.08){const s=Ro+1,r=this.particleCount;for(let o=0;o<r;o++){const a=Math.max(o-1,0)*3,l=Math.min(o+1,r-1)*3;if(this.tangent.set(t[l]-t[a],t[l+1]-t[a+1],t[l+2]-t[a+2]),this.tangent.lengthSq()<1e-10){const x=o>0?(o-1)*3:o*3,g=o+1<r?(o+1)*3:o*3;this.tangent.set(t[g]-t[x],t[g+1]-t[x+1],t[g+2]-t[x+2])}this.tangent.lengthSq()<1e-10?this.tangent.copy(o>0?this.previousTangent:this.tangent.set(0,1,0)):this.tangent.normalize(),o===0?(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)).normalize()):(this.rotation.setFromUnitVectors(this.previousTangent,this.tangent),this.normal.applyQuaternion(this.rotation),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)),this.normal.lengthSq()<1e-10&&(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent))),this.normal.normalize()),this.previousTangent.copy(this.tangent),this.binormal.crossVectors(this.tangent,this.normal);const c=t[o*3],h=t[o*3+1],u=t[o*3+2];let d=1,f=1,p=1;if(e){const x=o>0?e[o-1]:e[0]??0,g=o<e.length?e[o]:e[e.length-1]??0,m=Math.min(1,Math.max(0,.5*(x+g)/n));if(m<.5){const y=m*2;d=.2*(1-y)+.3*y,f=.5*(1-y)+.95*y,p=1*(1-y)+.25*y}else{const y=(m-.5)*2;d=.3*(1-y)+1*y,f=.95*(1-y)+.2*y,p=.25*(1-y)+.1*y}}for(let x=0;x<s;x++){const g=x/Ro*Math.PI*2,m=Math.cos(g),y=Math.sin(g),S=m*this.normal.x+y*this.binormal.x,v=m*this.normal.y+y*this.binormal.y,M=m*this.normal.z+y*this.binormal.z,w=(o*s+x)*3;this.normals[w]=S,this.normals[w+1]=v,this.normals[w+2]=M,this.positions[w]=c+S*this.radius,this.positions[w+1]=h+v*this.radius,this.positions[w+2]=u+M*this.radius,this.colors[w]=d,this.colors[w+1]=f,this.colors[w+2]=p}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose()}}const e1={clay:0,softness:1,crease:2};class sg{mesh;sim;data;geometry=new ze;tissueAttr;vertCount;modeUniform={value:0};constructor(t,e){this.sim=t,this.data=e,this.vertCount=t.renderMesh.positions.length/3,this.tissueAttr=new Float32Array(this.vertCount*4),this.geometry.setAttribute("position",new he(t.renderMesh.positions,3).setUsage(ai)),this.geometry.setAttribute("normal",new he(t.renderMesh.normals,3).setUsage(ai)),this.geometry.setAttribute("aTissue",new he(this.tissueAttr,4).setUsage(ai)),this.geometry.setIndex(new he(t.renderMesh.indices,1));const n=new Vi({color:16777215,roughness:.52,metalness:.02}),s=this.modeUniform;n.onBeforeCompile=r=>{r.uniforms.uTissueMode=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
}`)},n.customProgramCacheKey=()=>"silkcord-soft-tissue-gpu-v1",this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.packAttributes()}setMode(t){this.modeUniform.value=e1[t]}update(){this.packAttributes(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aTissue.needsUpdate=!0}packAttributes(){const t=this.tissueAttr,e=this.sim.compression,n=this.sim.bulge,s=this.sim.creep,r=this.data.softness,o=this.vertCount;for(let a=0;a<o;a++){const l=a*4;t[l]=e[a],t[l+1]=n[a],t[l+2]=s[a],t[l+3]=r[a]}}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}function n1(i){const t=Fe.clamp(i,5,200);return{stretchCompliance:32e-6*Math.pow(20/t,.55),bendCompliance:.03,friction:.55,thickness:7e-4+t*11e-6,restScale:.99-t*18e-5}}const Zc=.01,Ms={thickness:.0025,stretchCompliance:1e-5,bendCompliance:.02,friction:.65,substeps:8,iterations:3,damping:.9,gravity:-9.81};class i1{vertexCount;thickness;pos;prevPos;vel;invMass;norm;indices;uvs;strain;strainCount;calmVel;clearance;anchorRelease;foldWeight;hasFoldWeights;foldPair;foldParts=[];foldActivation;rsHit={distance:0,nx:0,ny:1,nz:0};collider;options;edgeA;edgeB;edgeRest;lambdaStretch;triRestMax;bendA;bendB;bendRest;lambdaBend;anchorPart;anchorLocal;anchorParts=[];bindCompliance;bindDeadzone;calmLocal;calmBlend;calmSpeed;bindEnabled;calmReady=!1;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n){this.collider=t;const s=n.preset==="stockings"?n1(n.denier??80):null;this.thickness=n.thickness??s?.thickness??Ms.thickness,this.options={thickness:this.thickness,stretchCompliance:n.stretchCompliance??s?.stretchCompliance??Ms.stretchCompliance,bendCompliance:n.bendCompliance??s?.bendCompliance??Ms.bendCompliance,friction:n.friction??s?.friction??Ms.friction,substeps:n.substeps??Ms.substeps,iterations:n.iterations??Ms.iterations,damping:n.damping??Ms.damping,gravity:n.gravity??Ms.gravity};const r=[];if(n.preset==="stockings")for(const v of["L","R"]){const M=e.find(C=>C.name===`thigh${v}`),w=e.find(C=>C.name===`shin${v}`);if(!M||!w)throw new Error("Stockings require thigh/shin BodyParts");const _=28,b=16,T=64,E=new Float32Array(T+1);{let C=0;const I=A=>1+2.2*Math.exp(-(((A-.5)/.1)**2));let P=I(0);E[0]=0;for(let A=1;A<=T;A++){const N=A/T,U=I(N);C+=(P+U)/2*(1/T),E[A]=C,P=U}for(let A=0;A<=T;A++)E[A]/=C}const R=C=>{const I=Math.min(Math.max(C,0),1)*T,P=Math.min(Math.floor(I),T-1),A=I-P;return E[P]*(1-A)+E[P+1]*A};r.push({cols:_,rows:b,point:(C,I,P)=>{const A=R(C/b),N=A<.5?M:w,U=A<.5?.16+A/.5*.8:.02+(A-.5)/.5*.9,O=I/_*Math.PI*2,z=De(N,U);P.set(z*Math.cos(O),U*N.length,z*Math.sin(O)).applyMatrix4(N.matrix)},restScale:()=>s.restScale,partAt:C=>R(C/b)<.5?M:w,conform:!0,allowanceAt:C=>.0012*Math.exp(-(((C-7.5)/1.3)**2)),foldWeightAt:C=>Math.exp(-(((C-9)/2.2)**2)),foldParts:[M,w]})}else{const v=e.find(E=>E.name==="torso");if(!v)throw new Error("Cloth requires torso BodyPart");const M=n.preset==="corset_band",w=M?36:40,_=M?9:11,b=M?.12:-.58,T=M?.62:.08;r.push({cols:w,rows:_,point:(E,R,C)=>{const I=E/_,P=b+(T-b)*I,A=De(v,Fe.clamp(P,0,1)),N=M?A*1.26:A*(1.35+(1-I)*.45),U=M?A*.94:A*(1+(1-I)*.45);C.set(N*Math.cos(R/w*Math.PI*2),P*v.length,U*Math.sin(R/w*Math.PI*2)).applyMatrix4(v.matrix)},restScale:E=>!M&&E>=_-1?.94:.985,partAt:()=>v})}const o=r.reduce((v,M)=>v+M.cols*(M.rows+1),0);this.vertexCount=o,this.anchorPart=new Int32Array(o).fill(-1),this.anchorLocal=new Float32Array(o*3),this.calmLocal=new Float32Array(o*3),this.calmBlend=n.calmBlend??.04,this.calmSpeed=n.calmSpeed??.02,this.bindCompliance=n.bindCompliance??5e-6,this.bindDeadzone=n.bindDeadzone??.004;const a=n.bindAnchors??n.preset==="stockings";this.bindEnabled=a,this.pos=new Float32Array(o*3),this.prevPos=new Float32Array(o*3),this.vel=new Float32Array(o*3),this.invMass=new Float32Array(o).fill(1/.005),this.norm=new Float32Array(o*3),this.uvs=new Float32Array(o*2),this.strain=new Float32Array(o),this.strainCount=new Int32Array(o),this.calmVel=new Float32Array(o*3),this.clearance=new Float32Array(o),this.anchorRelease=new Uint8Array(o),this.foldWeight=new Float32Array(o),this.hasFoldWeights=r.some(v=>v.foldWeightAt!==void 0),this.foldPair=new Int8Array(o).fill(-1);for(const v of r)v.foldParts&&this.foldParts.push(v.foldParts);this.foldActivation=new Float32Array(this.foldParts.length),this.cActive=new Uint8Array(o),this.cPx=new Float32Array(o),this.cPy=new Float32Array(o),this.cPz=new Float32Array(o),this.cNx=new Float32Array(o),this.cNy=new Float32Array(o),this.cNz=new Float32Array(o),this.cVx=new Float32Array(o),this.cVy=new Float32Array(o),this.cVz=new Float32Array(o),this.collider.beginStep();const l=new D,c=this.thickness+.002,h=.0025;{let v=0;const M=new Wt,w=new D;for(const _ of r)for(let b=0;b<=_.rows;b++)for(let T=0;T<_.cols;T++){_.point(b,T,l);let E=0,R=!1,C=0,I=_.conform?h:0;if(this.collider.query(l.x,l.y,l.z,this.thickness,.06,this.hit))if(C=this.hit.nx,_.conform){if(_.allowanceAt){const N=Math.min(Math.max((this.hit.nz-.1)/.6,0),1);I+=_.allowanceAt(b)*N}const A=this.thickness+5e-4+I-(this.hit.distance+this.thickness);l.x+=this.hit.nx*A,l.y+=this.hit.ny*A,l.z+=this.hit.nz*A,R=!0}else{const A=c-(this.hit.distance+this.thickness);A>0&&(l.x+=this.hit.nx*A,l.y+=this.hit.ny*A,l.z+=this.hit.nz*A)}if(R&&n.renderSurface&&n.renderSurface.query(l.x,l.y,l.z,.03,this.rsHit)&&this.rsHit.nx*this.hit.nx+this.rsHit.ny*this.hit.ny+this.rsHit.nz*this.hit.nz>.3&&this.rsHit.distance<.0012){const U=Math.min(.0012-this.rsHit.distance,.004);l.x+=this.rsHit.nx*U,l.y+=this.rsHit.ny*U,l.z+=this.rsHit.nz*U,E=U+5e-4}const P=v++;this.clearance[P]=I+E,this.foldWeight[P]=_.foldWeightAt?_.foldWeightAt(b)*Math.pow(Math.abs(C),2.5):0,this.foldPair[P]=_.foldParts?this.foldParts.indexOf(_.foldParts):-1,this.pos[P*3]=l.x,this.pos[P*3+1]=l.y,this.pos[P*3+2]=l.z,this.prevPos[P*3]=l.x,this.prevPos[P*3+1]=l.y,this.prevPos[P*3+2]=l.z,this.uvs[P*2]=T/_.cols,this.uvs[P*2+1]=b/_.rows;{const A=_.partAt(b);let N=this.anchorParts.indexOf(A);N<0&&(N=this.anchorParts.length,this.anchorParts.push(A)),this.anchorPart[P]=N,w.copy(l).applyMatrix4(M.copy(A.matrix).invert()),this.anchorLocal[P*3]=w.x,this.anchorLocal[P*3+1]=w.y,this.anchorLocal[P*3+2]=w.z}}}const u=[],d=[],f=[],p=[],x=[],g=[],m=[],y=(v,M,w,_)=>{d.push(v),f.push(M),p.push(w),x.push(_)};{let v=0;r.forEach((M,w)=>{const{cols:_,rows:b}=M;for(let T=0;T<=b;T++)for(let E=0;E<_;E++){const R=(E+1)%_,C=v+T*_+E,I=v+T*_+R;y(C,I,T,w);const P=(E+2)%_;if(g.push(C),m.push(v+T*_+P),T<b){const A=v+(T+1)*_+E,N=v+(T+1)*_+R;u.push(C,I,N,C,N,A),y(C,A,T,w),y(C,N,T,w),y(I,A,T,w),T+2<=b&&(g.push(C),m.push(v+(T+2)*_+E))}}v+=_*(b+1)})}this.indices=new Uint32Array(u),this.triRestMax=new Float32Array(u.length/3);for(let v=0;v<u.length;v+=3){let M=0;for(let w=0;w<3;w++){const _=u[v+w]*3,b=u[v+(w+1)%3]*3,T=Math.hypot(this.pos[b]-this.pos[_],this.pos[b+1]-this.pos[_+1],this.pos[b+2]-this.pos[_+2]);T>M&&(M=T)}this.triRestMax[v/3]=M}this.edgeA=new Int32Array(d),this.edgeB=new Int32Array(f),this.edgeRest=new Float32Array(d.length),this.lambdaStretch=new Float32Array(d.length);for(let v=0;v<d.length;v++){const M=d[v]*3,w=f[v]*3,_=Math.hypot(this.pos[w]-this.pos[M],this.pos[w+1]-this.pos[M+1],this.pos[w+2]-this.pos[M+2]);this.edgeRest[v]=_*r[x[v]].restScale(p[v])}this.bendA=new Int32Array(g),this.bendB=new Int32Array(m),this.bendRest=new Float32Array(g.length),this.lambdaBend=new Float32Array(g.length);for(let v=0;v<g.length;v++){const M=g[v]*3,w=m[v]*3;this.bendRest[v]=Math.hypot(this.pos[w]-this.pos[M],this.pos[w+1]-this.pos[M+1],this.pos[w+2]-this.pos[M+2])}const S=n.calmSteps??60;if(S>0){for(let _=0;_<S;_++)this.step(1/60);const v=new Wt,M=new D,w=new D;for(let _=0;_<o;_++){const b=this.anchorPart[_];if(b<0)continue;const T=this.anchorParts[b];w.set(this.pos[_*3],this.pos[_*3+1],this.pos[_*3+2]),M.copy(w).applyMatrix4(v.copy(T.matrix).invert()),this.calmLocal[_*3]=M.x,this.calmLocal[_*3+1]=M.y,this.calmLocal[_*3+2]=M.z,this.anchorLocal[_*3]=M.x,this.anchorLocal[_*3+1]=M.y,this.anchorLocal[_*3+2]=M.z}this.prevPos.set(this.pos),this.vel.fill(0)}else this.calmLocal.set(this.anchorLocal);this.calmReady=!0,this.recomputeNormals()}step(t=1/60){const{substeps:e,iterations:n,gravity:s,stretchCompliance:r,bendCompliance:o,friction:a,damping:l,thickness:c}=this.options;this.collider.beginStep();for(let g=0;g<this.foldParts.length;g++){const[m,y]=this.foldParts[g],S=m.matrix.elements,v=y.matrix.elements,M=S[4]*v[4]+S[5]*v[5]+S[6]*v[6],w=Math.acos(Math.min(Math.max(M,-1),1));this.foldActivation[g]=Math.min(Math.max((w-.6)/1,0),1)}const h=this.vertexCount,u=t/e,d=u*u,f=r/d,p=o/d,x=Math.pow(l,1/e);for(let g=0;g<e;g++){for(let M=0;M<h;M++){if(this.invMass[M]===0)continue;const w=M*3;this.prevPos[w]=this.pos[w],this.prevPos[w+1]=this.pos[w+1],this.prevPos[w+2]=this.pos[w+2],this.vel[w+1]+=s*u,this.pos[w]+=this.vel[w]*u,this.pos[w+1]+=this.vel[w+1]*u,this.pos[w+2]+=this.vel[w+2]*u}this.lambdaStretch.fill(0),this.lambdaBend.fill(0);const m=this.edgeA.length,y=this.bendA.length;for(let M=0;M<n;M++){const w=(g+M&1)===0;for(let _=0;_<m;_++){const b=w?_:m-1-_;this.solveDist(this.edgeA[b],this.edgeB[b],this.edgeRest[b],f,this.lambdaStretch,b)}for(let _=0;_<y;_++){const b=w?_:y-1-_;this.solveDist(this.bendA[b],this.bendB[b],this.bendRest[b],p,this.lambdaBend,b)}}if(this.bindEnabled){this.anchorRelease.fill(0);for(let M=0;M<this.edgeA.length;M++){const w=this.edgeA[M],_=this.edgeB[M],b=w*3,T=_*3;Math.hypot(this.pos[T]-this.pos[b],this.pos[T+1]-this.pos[b+1],this.pos[T+2]-this.pos[b+2])>this.edgeRest[M]*1.8&&(this.anchorRelease[w]=1,this.anchorRelease[_]=1)}}if(this.bindEnabled){const M=this.bindCompliance/d;for(let w=0;w<h;w++){if(this.anchorRelease[w])continue;const _=this.anchorPart[w];if(_<0)continue;const b=this.invMass[w];if(b===0)continue;const T=w*3,E=this.anchorParts[_].matrix.elements;let R=this.anchorLocal[T];const C=this.anchorLocal[T+1];let I=this.anchorLocal[T+2];if(this.foldWeight[w]>.02&&this.foldPair[w]>=0){const H=Zc*this.foldWeight[w]*this.foldActivation[this.foldPair[w]],q=Math.hypot(R,I);if(H>0&&q>1e-6){const at=(q+H)/q;R*=at,I*=at}}const P=E[0]*R+E[4]*C+E[8]*I+E[12],A=E[1]*R+E[5]*C+E[9]*I+E[13],N=E[2]*R+E[6]*C+E[10]*I+E[14],U=this.pos[T]-P,O=this.pos[T+1]-A,z=this.pos[T+2]-N,V=Math.hypot(U,O,z);if(V>this.bindDeadzone){const H=b/(b+M)*((V-this.bindDeadzone)/V);this.pos[T]-=U*H,this.pos[T+1]-=O*H,this.pos[T+2]-=z*H}}}const S=g===0||g===Math.floor(e/2);for(let M=0;M<h;M++){if(this.invMass[M]===0)continue;const _=M*3,b=this.pos[_],T=this.pos[_+1],E=this.pos[_+2];let R,C,I,P,A,N,U;if(S)if(this.collider.query(b,T,E,c+this.clearance[M],.008,this.hit))this.cActive[M]=1,this.cPx[M]=b-this.hit.nx*this.hit.distance,this.cPy[M]=T-this.hit.ny*this.hit.distance,this.cPz[M]=E-this.hit.nz*this.hit.distance,this.cNx[M]=this.hit.nx,this.cNy[M]=this.hit.ny,this.cNz[M]=this.hit.nz,this.cVx[M]=this.hit.vx,this.cVy[M]=this.hit.vy,this.cVz[M]=this.hit.vz,R=this.hit.distance,C=this.hit.nx,I=this.hit.ny,P=this.hit.nz,A=this.hit.vx,N=this.hit.vy,U=this.hit.vz;else{this.cActive[M]=0;continue}else{if(!this.cActive[M])continue;C=this.cNx[M],I=this.cNy[M],P=this.cNz[M],R=(b-this.cPx[M])*C+(T-this.cPy[M])*I+(E-this.cPz[M])*P,A=this.cVx[M],N=this.cVy[M],U=this.cVz[M],R<-.0025&&this.collider.query(b,T,E,c+this.clearance[M],.008,this.hit)&&(this.cPx[M]=b-this.hit.nx*this.hit.distance,this.cPy[M]=T-this.hit.ny*this.hit.distance,this.cPz[M]=E-this.hit.nz*this.hit.distance,this.cNx[M]=this.hit.nx,this.cNy[M]=this.hit.ny,this.cNz[M]=this.hit.nz,this.cVx[M]=this.hit.vx,this.cVy[M]=this.hit.vy,this.cVz[M]=this.hit.vz,R=this.hit.distance,C=this.hit.nx,I=this.hit.ny,P=this.hit.nz,A=this.hit.vx,N=this.hit.vy,U=this.hit.vz)}if(R>=.001)continue;const O=R<0?-R:0,z=b+C*O,V=T+I*O,H=E+P*O,q=z-this.prevPos[_]-A/e,at=V-this.prevPos[_+1]-N/e,W=H-this.prevPos[_+2]-U/e,j=q*C+at*I+W*P,ht=q-j*C,Et=at-j*I,dt=W-j*P,ct=Math.hypot(ht,Et,dt),It=a*(O+4e-4);if(ct>1e-9&&It>0){const At=ct<=It?1:It/ct;this.pos[_]=z-ht*At,this.pos[_+1]=V-Et*At,this.pos[_+2]=H-dt*At}else this.pos[_]=z,this.pos[_+1]=V,this.pos[_+2]=H}for(let M=0;M<m;M++){const w=this.edgeA[M],_=this.edgeB[M],b=this.edgeRest[M],T=w*3,E=_*3,R=this.pos[E]-this.pos[T],C=this.pos[E+1]-this.pos[T+1],I=this.pos[E+2]-this.pos[T+2],P=Math.hypot(R,C,I);if(P<b*1.25||P<.03)continue;const A=c+(this.clearance[w]+this.clearance[_])/2;for(const N of[.25,.5,.75]){const U=this.pos[T]+R*N,O=this.pos[T+1]+C*N,z=this.pos[T+2]+I*N;if(!this.collider.query(U,O,z,A,.05,this.hit)||this.hit.distance>=-.003)continue;const V=-this.hit.distance/((1-N)*(1-N)+N*N);if(this.invMass[w]>0){const H=V*(1-N);this.pos[T]+=this.hit.nx*H,this.pos[T+1]+=this.hit.ny*H,this.pos[T+2]+=this.hit.nz*H,this.prevPos[T]+=this.hit.nx*H,this.prevPos[T+1]+=this.hit.ny*H,this.prevPos[T+2]+=this.hit.nz*H}if(this.invMass[_]>0){const H=V*N;this.pos[E]+=this.hit.nx*H,this.pos[E+1]+=this.hit.ny*H,this.pos[E+2]+=this.hit.nz*H,this.prevPos[E]+=this.hit.nx*H,this.prevPos[E+1]+=this.hit.ny*H,this.prevPos[E+2]+=this.hit.nz*H}}}{const M=this.indices,w=M.length/3;for(let _=0;_<w;_++){const b=M[_*3],T=M[_*3+1],E=M[_*3+2],R=b*3,C=T*3,I=E*3;let P=0;const A=this.pos[C]-this.pos[R],N=this.pos[C+1]-this.pos[R+1],U=this.pos[C+2]-this.pos[R+2];P=Math.hypot(A,N,U);const O=this.pos[I]-this.pos[C],z=this.pos[I+1]-this.pos[C+1],V=this.pos[I+2]-this.pos[C+2],H=Math.hypot(O,z,V);H>P&&(P=H);const q=this.pos[R]-this.pos[I],at=this.pos[R+1]-this.pos[I+1],W=this.pos[R+2]-this.pos[I+2],j=Math.hypot(q,at,W);if(j>P&&(P=j),P<this.triRestMax[_]*1.25||P<.03)continue;const ht=(this.pos[R]+this.pos[C]+this.pos[I])/3,Et=(this.pos[R+1]+this.pos[C+1]+this.pos[I+1])/3,dt=(this.pos[R+2]+this.pos[C+2]+this.pos[I+2])/3,ct=c+(this.clearance[b]+this.clearance[T]+this.clearance[E])/3;if(!this.collider.query(ht,Et,dt,ct,.05,this.hit)||this.hit.distance>=-.003)continue;const It=-this.hit.distance;for(const At of[b,T,E]){if(this.invMass[At]===0)continue;const kt=At*3;this.pos[kt]+=this.hit.nx*It,this.pos[kt+1]+=this.hit.ny*It,this.pos[kt+2]+=this.hit.nz*It,this.prevPos[kt]+=this.hit.nx*It,this.prevPos[kt+1]+=this.hit.ny*It,this.prevPos[kt+2]+=this.hit.nz*It}}}if(this.hasFoldWeights){const M=Zc;for(let w=0;w<h;w++){const _=this.foldWeight[w];if(_<.02||this.invMass[w]===0)continue;const b=this.foldPair[w]>=0?this.foldActivation[this.foldPair[w]]:0,T=M*_*b;if(T<5e-4)continue;const E=w*3,R=c+this.clearance[w]+T;if(!this.collider.query(this.pos[E],this.pos[E+1],this.pos[E+2],R,.02,this.hit)||this.hit.distance>=0)continue;const C=-this.hit.distance;this.pos[E]+=this.hit.nx*C,this.pos[E+1]+=this.hit.ny*C,this.pos[E+2]+=this.hit.nz*C,this.prevPos[E]+=this.hit.nx*C,this.prevPos[E+1]+=this.hit.ny*C,this.prevPos[E+2]+=this.hit.nz*C}}const v=1/u;for(let M=0;M<h;M++){if(this.invMass[M]===0)continue;const w=M*3;this.vel[w]=(this.pos[w]-this.prevPos[w])*v*x,this.vel[w+1]=(this.pos[w+1]-this.prevPos[w+1])*v*x,this.vel[w+2]=(this.pos[w+2]-this.prevPos[w+2])*v*x}}if(this.calmReady&&this.calmBlend>0){const g=this.calmSpeed*10;for(let m=0;m<h;m++){const y=this.anchorPart[m];if(y<0)continue;const S=m*3;this.calmVel[S]+=(this.vel[S]-this.calmVel[S])*.12,this.calmVel[S+1]+=(this.vel[S+1]-this.calmVel[S+1])*.12,this.calmVel[S+2]+=(this.vel[S+2]-this.calmVel[S+2])*.12;const M=1-Math.hypot(this.calmVel[S],this.calmVel[S+1],this.calmVel[S+2])/g;if(M<=0)continue;const w=this.calmBlend*(M>1?1:M),_=this.anchorParts[y].matrix.elements;let b=this.calmLocal[S];const T=this.calmLocal[S+1];let E=this.calmLocal[S+2];if(this.foldWeight[m]>.02&&this.foldPair[m]>=0){const P=Zc*this.foldWeight[m]*this.foldActivation[this.foldPair[m]],A=Math.hypot(b,E);if(P>0&&A>1e-6){const N=(A+P)/A;b*=N,E*=N}}const R=_[0]*b+_[4]*T+_[8]*E+_[12],C=_[1]*b+_[5]*T+_[9]*E+_[13],I=_[2]*b+_[6]*T+_[10]*E+_[14];this.pos[S]+=(R-this.pos[S])*w,this.pos[S+1]+=(C-this.pos[S+1])*w,this.pos[S+2]+=(I-this.pos[S+2])*w,this.prevPos[S]+=(R-this.prevPos[S])*w,this.prevPos[S+1]+=(C-this.prevPos[S+1])*w,this.prevPos[S+2]+=(I-this.prevPos[S+2])*w}}this.collider.endStep()}calmDistance(){const t=this.vertexCount;let e=0,n=0;for(let s=0;s<t;s++){const r=this.anchorPart[s];if(r<0)continue;const o=s*3,a=this.anchorParts[r].matrix.elements,l=this.calmLocal[o],c=this.calmLocal[o+1],h=this.calmLocal[o+2],u=a[0]*l+a[4]*c+a[8]*h+a[12],d=a[1]*l+a[5]*c+a[9]*h+a[13],f=a[2]*l+a[6]*c+a[10]*h+a[14];e+=Math.hypot(this.pos[o]-u,this.pos[o+1]-d,this.pos[o+2]-f),n++}return n>0?e/n:0}computeStrain(){const t=this.vertexCount;this.strain.fill(0),this.strainCount.fill(0);const e=this.edgeA.length;for(let n=0;n<e;n++){const s=this.edgeA[n],r=this.edgeB[n],o=this.pos[s*3],a=this.pos[s*3+1],l=this.pos[s*3+2],h=Math.hypot(this.pos[r*3]-o,this.pos[r*3+1]-a,this.pos[r*3+2]-l)/this.edgeRest[n]-1;this.strain[s]+=h,this.strain[r]+=h,this.strainCount[s]++,this.strainCount[r]++}for(let n=0;n<t;n++)this.strainCount[n]>0&&(this.strain[n]/=this.strainCount[n])}recomputeNormals(){this.norm.fill(0);const t=this.indices,e=this.pos;for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=e[r]-e[s],l=e[r+1]-e[s+1],c=e[r+2]-e[s+2],h=e[o]-e[s],u=e[o+1]-e[s+1],d=e[o+2]-e[s+2],f=l*d-c*u,p=c*h-a*d,x=a*u-l*h;this.norm[s]+=f,this.norm[s+1]+=p,this.norm[s+2]+=x,this.norm[r]+=f,this.norm[r+1]+=p,this.norm[r+2]+=x,this.norm[o]+=f,this.norm[o+1]+=p,this.norm[o+2]+=x}for(let n=0;n<this.vertexCount;n++){const s=n*3,r=Math.hypot(this.norm[s],this.norm[s+1],this.norm[s+2])||1;this.norm[s]/=r,this.norm[s+1]/=r,this.norm[s+2]/=r}}solveDist(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const h=t*3,u=e*3,d=this.pos[u]-this.pos[h],f=this.pos[u+1]-this.pos[h+1],p=this.pos[u+2]-this.pos[h+2],x=Math.hypot(d,f,p);if(x<1e-9)return;const m=(-(x-n)-s*r[o])/(c+s);r[o]+=m;const y=m/x;a>0&&(this.pos[h]-=d*y*a,this.pos[h+1]-=f*y*a,this.pos[h+2]-=p*y*a),l>0&&(this.pos[u]+=d*y*l,this.pos[u+1]+=f*y*l,this.pos[u+2]+=p*y*l)}}const op=new D,s1={point:new D,distance:0,faceIndex:0},ap=new D,lp=new D,cp=new D,Pi=new D;class r1{bvh;positions;normals;indices;constructor(t,e,n){this.positions=new Float32Array(t),this.normals=new Float32Array(e),this.indices=new Uint32Array(n);const s=new ze;s.setAttribute("position",new he(this.positions,3)),s.setIndex(new he(this.indices,1)),this.bvh=new Kr(s)}query(t,e,n,s,r){op.set(t,e,n);const o=this.bvh.closestPointToPoint(op,s1,0,s);if(!o)return!1;const a=o.faceIndex*3,l=this.indices[a]*3,c=this.indices[a+1]*3,h=this.indices[a+2]*3;ap.set(this.positions[l],this.positions[l+1],this.positions[l+2]),lp.set(this.positions[c],this.positions[c+1],this.positions[c+2]),cp.set(this.positions[h],this.positions[h+1],this.positions[h+2]),We.getBarycoord(o.point,ap,lp,cp,Pi);let u=this.normals[l]*Pi.x+this.normals[c]*Pi.y+this.normals[h]*Pi.z,d=this.normals[l+1]*Pi.x+this.normals[c+1]*Pi.y+this.normals[h+1]*Pi.z,f=this.normals[l+2]*Pi.x+this.normals[c+2]*Pi.y+this.normals[h+2]*Pi.z;const p=Math.hypot(u,d,f)||1;return u/=p,d/=p,f/=p,r.distance=(t-o.point.x)*u+(e-o.point.y)*d+(n-o.point.z)*f,r.nx=u,r.ny=d,r.nz=f,!0}}function o1(i,t,e=2){const n=t.pos,s=t.invMass,r=t.vertexCount;if(!(r===0||i.length===0))for(let o=0;o<e;o++)for(const a of i){const l=a.positions(),c=a.invMasses(),h=a.particleCount,u=a.radius+t.thickness,d=u*u;let f=1/0,p=1/0,x=1/0,g=-1/0,m=-1/0,y=-1/0;for(let S=0;S<h;S++){const v=l[S*3],M=l[S*3+1],w=l[S*3+2];v<f&&(f=v),M<p&&(p=M),w<x&&(x=w),v>g&&(g=v),M>m&&(m=M),w>y&&(y=w)}f-=u,p-=u,x-=u,g+=u,m+=u,y+=u;for(let S=0;S<r;S++){const v=s[S];if(v===0)continue;const M=S*3,w=n[M],_=n[M+1],b=n[M+2];if(!(w<f||w>g||_<p||_>m||b<x||b>y))for(let T=0;T<h;T++){const E=c[T],R=v+E;if(R===0)continue;const C=T*3,I=l[C]-w,P=l[C+1]-_,A=l[C+2]-b,N=I*I+P*P+A*A;if(N>=d||N<1e-12)continue;const U=Math.sqrt(N),O=(u-U)/(U*R);n[M]-=I*O*v,n[M+1]-=P*O*v,n[M+2]-=A*O*v,E>0&&(l[C]+=I*O*E,l[C+1]+=P*O*E,l[C+2]+=A*O*E)}}}}const a1={stiffness:1,damping:.22,gravityScale:.45,bulgeStrength:.75,creepRate:1,creepRecoverySec:4.5,substeps:3},rl=new D,ol=new D,al=new D,ll=new D,cl=new D,hl=new D,Un=new D,hp=new D,l1={point:new D,distance:0,faceIndex:0};class rg{renderMesh;config;compression;bulge;creep;data;vertCount;restPos;restNorm;pos;prevPos;prevStepPos;vel;norm;extForce;tmpBulge;activeVerts;bvhGeom;bvh;constructor(t,e,n,s={}){this.data=t,this.config={...a1,...s},this.vertCount=t.restPositions.length/3,this.restPos=new Float32Array(e),this.restNorm=new Float32Array(n),this.pos=new Float32Array(e),this.prevPos=new Float32Array(e),this.prevStepPos=new Float32Array(e),this.vel=new Float32Array(this.vertCount*3),this.norm=new Float32Array(n),this.extForce=new Float32Array(this.vertCount*3),this.compression=new Float32Array(this.vertCount),this.bulge=new Float32Array(this.vertCount),this.creep=new Float32Array(this.vertCount),this.tmpBulge=new Float32Array(this.vertCount);const r=[];for(let o=0;o<this.vertCount;o++)t.softness[o]>.01&&r.push(o);this.activeVerts=new Uint32Array(r),this.renderMesh={positions:this.pos,normals:this.norm,indices:t.indices},this.bvhGeom=new ze,this.bvhGeom.setAttribute("position",new he(this.pos,3)),this.bvhGeom.setIndex(new he(t.indices,1)),this.bvh=new Kr(this.bvhGeom,{indirect:!1})}setRestSurface(t,e){this.restPos.set(t),this.restNorm.set(e)}reset(){this.pos.set(this.restPos),this.prevPos.set(this.restPos),this.prevStepPos.set(this.restPos),this.norm.set(this.restNorm),this.vel.fill(0),this.extForce.fill(0),this.compression.fill(0),this.bulge.fill(0),this.creep.fill(0),this.bvh.refit()}applyImpulse(t,e,n){const s=this.data.softness,r=this.data.thickness;for(let o=0;o<this.activeVerts.length;o++){const a=this.activeVerts[o],l=s[a]*Math.min(1.5,r[a]/.018),c=a*3;this.vel[c]+=t*l,this.vel[c+1]+=e*l,this.vel[c+2]+=n*l}}applyDrag(t,e,n,s,r,o,a=.075,l=420){const c=a*a,h=s-t,u=r-e,d=o-n,f=this.data.softness;for(let p=0;p<this.activeVerts.length;p++){const x=this.activeVerts[p],g=x*3,m=this.pos[g]-t,y=this.pos[g+1]-e,S=this.pos[g+2]-n,v=m*m+y*y+S*S;if(v>=c)continue;const M=Math.sqrt(v)/a,w=(1-M)*(1-M)*(1-M)*(1+3*M),_=l*w*(.25+.75*f[x]);this.extForce[g]+=h*_,this.extForce[g+1]+=u*_,this.extForce[g+2]+=d*_}}applyPoke(t,e,n,s,r,o,a=.045,l=14){const c=a*a,h=this.data.softness;for(let u=0;u<this.activeVerts.length;u++){const d=this.activeVerts[u],f=d*3,p=this.pos[f]-t,x=this.pos[f+1]-e,g=this.pos[f+2]-n,m=p*p+x*x+g*g;if(m>=c)continue;const y=Math.sqrt(m)/a,S=(1-y)*(1-y),v=l*S*(.3+.7*h[d]);this.extForce[f]-=s*v,this.extForce[f+1]-=r*v,this.extForce[f+2]-=o*v}}applyRopeContacts(t){if(t.length===0)return;let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const u of t){const d=u.contactDepths(),f=u.positions(),p=u.radius*2.4;for(let x=0;x<d.length;x++){if(d[x]<=1e-5)continue;const g=f[x*3],m=f[x*3+1],y=f[x*3+2];g<e&&(e=g),m<n&&(n=m),y<s&&(s=y),g>r&&(r=g),m>o&&(o=m),y>a&&(a=y),p>l&&(l=p),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const h=this.data.softness;for(let u=0;u<this.activeVerts.length;u++){const d=this.activeVerts[u],f=d*3,p=this.restPos[f],x=this.restPos[f+1],g=this.restPos[f+2];if(p<e||p>r||x<n||x>o||g<s||g>a)continue;let m=0;for(const y of t){const S=y.contactDepths(),v=y.positions(),M=y.radius*2.1,w=M*M;for(let _=0;_<S.length;_++){const b=S[_];if(b<=1e-5)continue;const T=_*3,E=p-v[T],R=x-v[T+1],C=g-v[T+2],I=E*E+R*R+C*C;if(I>=w)continue;const P=1-I/w,A=b*P*P;A>m&&(m=A)}}if(m>1e-5){const y=m*2400*(.35+.65*h[d]);this.extForce[f]-=this.restNorm[f]*y,this.extForce[f+1]-=this.restNorm[f+1]*y,this.extForce[f+2]-=this.restNorm[f+2]*y}}}step(t){if(t<=0)return;this.prevStepPos.set(this.pos);const e=Math.max(1,this.config.substeps),n=t/e,s=n*n,r=this.data.softness,o=this.data.thickness,a=this.data.edges,l=this.data.edgeRestLengths,c=this.data.neighborOffsets,h=this.data.neighbors,u=Math.exp(-this.config.damping*9.5*n),d=-9.81*.14*this.config.gravityScale,f=Math.max(.1,this.config.stiffness);for(let m=0;m<this.vertCount;m++)if(r[m]<=.01){const y=m*3;this.pos[y]=this.restPos[y],this.pos[y+1]=this.restPos[y+1],this.pos[y+2]=this.restPos[y+2],this.vel[y]=0,this.vel[y+1]=0,this.vel[y+2]=0}for(let m=0;m<e;m++){for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3;this.prevPos[T]=this.pos[T],this.prevPos[T+1]=this.pos[T+1],this.prevPos[T+2]=this.pos[T+2];const E=r[b]*r[b]*Math.min(1.5,o[b]/.02),R=(this.vel[T]+this.extForce[T]*n)*u,C=(this.vel[T+1]+(d*E+this.extForce[T+1])*n)*u,I=(this.vel[T+2]+this.extForce[T+2]*n)*u;this.pos[T]+=R*n,this.pos[T+1]+=C*n,this.pos[T+2]+=I*n}this.tmpBulge.fill(0);const y=this.config.bulgeStrength;if(y>0)for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=(this.pos[T]-this.restPos[T])*this.restNorm[T]+(this.pos[T+1]-this.restPos[T+1])*this.restNorm[T+1]+(this.pos[T+2]-this.restPos[T+2])*this.restNorm[T+2],R=Math.max(0,-E-this.creep[b]);if(R<=1e-4)continue;const C=c[b],I=c[b+1],P=I-C;if(P>0){const A=R*y*.55/P;for(let N=C;N<I;N++){const U=h[N];r[U]>.05&&(this.tmpBulge[U]+=A*r[U])}}}for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=this.restNorm[T],R=this.restNorm[T+1],C=this.restNorm[T+2],P=Math.min(this.tmpBulge[b],o[b]*.35)-this.creep[b],A=this.restPos[T]+E*P,N=this.restPos[T+1]+R*P,U=this.restPos[T+2]+C*P,O=this.pos[T]-A,z=this.pos[T+1]-N,V=this.pos[T+2]-U,H=O*E+z*R+V*C,q=O-H*E,at=z-H*R,W=V-H*C,j=r[b]*(.45+.55*Math.min(1.4,o[b]/.02)),ht=.0016*j*j/f,Et=.001*j*j/f,dt=1/(1+ht/s),ct=1/(1+Et/s);this.pos[T]-=H*E*dt+q*ct,this.pos[T+1]-=H*R*dt+at*ct,this.pos[T+2]-=H*C*dt+W*ct}const v=45e-5/f/s,M=l.length;for(let _=0;_<M;_++){const b=a[_*2],T=a[_*2+1],E=r[b],R=r[T],C=E+R;if(C<=1e-4)continue;const I=b*3,P=T*3,A=this.pos[P]-this.pos[I],N=this.pos[P+1]-this.pos[I+1],U=this.pos[P+2]-this.pos[I+2],O=Math.hypot(A,N,U);if(O<1e-7)continue;const z=(O-l[_])/(O*(C+v)),V=E*z,H=R*z;this.pos[I]+=A*V,this.pos[I+1]+=N*V,this.pos[I+2]+=U*V,this.pos[P]-=A*H,this.pos[P+1]-=N*H,this.pos[P+2]-=U*H}for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=this.restNorm[T],R=this.restNorm[T+1],C=this.restNorm[T+2],I=this.pos[T]-this.restPos[T],P=this.pos[T+1]-this.restPos[T+1],A=this.pos[T+2]-this.restPos[T+2],N=I*E+P*R+A*C,U=o[b]*.85;if(N<-U){const O=-U-N;this.pos[T]+=E*O,this.pos[T+1]+=R*O,this.pos[T+2]+=C*O}}const w=1/n;for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=this.pos[T]-this.restPos[T],R=this.pos[T+1]-this.restPos[T+1],C=this.pos[T+2]-this.restPos[T+2],I=Math.hypot(E,R,C),P=Math.max(.012,o[b]*2.2);if(I>P){const A=P/I;this.pos[T]=this.restPos[T]+E*A,this.pos[T+1]=this.restPos[T+1]+R*A,this.pos[T+2]=this.restPos[T+2]+C*A}this.vel[T]=(this.pos[T]-this.prevPos[T])*w,this.vel[T+1]=(this.pos[T+1]-this.prevPos[T+1])*w,this.vel[T+2]=(this.pos[T+2]-this.prevPos[T+2])*w}}this.extForce.fill(0);const p=this.config.creepRate,x=1-Math.exp(-t*2.2*p),g=Math.exp(-t/Math.max(.3,this.config.creepRecoverySec));for(let m=0;m<this.vertCount;m++){const y=m*3,S=(this.pos[y]-this.restPos[y])*this.restNorm[y]+(this.pos[y+1]-this.restPos[y+1])*this.restNorm[y+1]+(this.pos[y+2]-this.restPos[y+2])*this.restNorm[y+2],v=S<0?-S:0;if(this.compression[m]=v,this.bulge[m]=S>0?S:0,p>0&&r[m]>.05){const w=Math.max(0,v-this.creep[m])>.001?Math.min(o[m]*.42,v*.52):0;w>this.creep[m]?this.creep[m]+=(w-this.creep[m])*x:(this.creep[m]*=g,this.creep[m]<1e-6&&(this.creep[m]=0))}else this.creep[m]=0}this.recomputeNormals(),this.bvh.refit()}commitExternalUpdate(t=!0){this.prevStepPos.set(this.pos),this.recomputeNormals(),t&&this.bvh.refit()}raycast(t){const e=this.bvh.raycastFirst(t,xi);if(!e||e.faceIndex==null)return null;const n=e.faceIndex*3,s=this.data.indices[n],r=this.data.indices[n+1],o=this.data.indices[n+2],a=s*3,l=r*3,c=o*3;rl.set(this.pos[a],this.pos[a+1],this.pos[a+2]),ol.set(this.pos[l],this.pos[l+1],this.pos[l+2]),al.set(this.pos[c],this.pos[c+1],this.pos[c+2]),We.getBarycoord(e.point,rl,ol,al,Un);const h=this.norm[a]*Un.x+this.norm[l]*Un.y+this.norm[c]*Un.z,u=this.norm[a+1]*Un.x+this.norm[l+1]*Un.y+this.norm[c+1]*Un.z,d=this.norm[a+2]*Un.x+this.norm[l+2]*Un.y+this.norm[c+2]*Un.z,f=new D(h,u,d).normalize();return{point:e.point.clone(),normal:f,distance:e.distance}}stats(){let t=0,e=0,n=0,s=0,r=0;for(let o=0;o<this.vertCount;o++){const a=o*3,l=Math.hypot(this.pos[a]-this.restPos[a],this.pos[a+1]-this.restPos[a+1],this.pos[a+2]-this.restPos[a+2]);l>t&&(t=l),this.compression[o]>e&&(e=this.compression[o]),this.bulge[o]>n&&(n=this.bulge[o]),this.creep[o]>s&&(s=this.creep[o]),r+=this.vel[a]*this.vel[a]+this.vel[a+1]*this.vel[a+1]+this.vel[a+2]*this.vel[a+2]}return{maxDisplacementMm:t*1e3,maxCompressionMm:e*1e3,maxBulgeMm:n*1e3,maxCreepMm:s*1e3,rmsVelocity:Math.sqrt(r/Math.max(1,this.activeVerts.length))}}beginStep(){}endStep(){}query(t,e,n,s,r,o){hp.set(t,e,n);const a=this.bvh.closestPointToPoint(hp,l1,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.data.indices[l],h=this.data.indices[l+1],u=this.data.indices[l+2],d=c*3,f=h*3,p=u*3;rl.set(this.pos[d],this.pos[d+1],this.pos[d+2]),ol.set(this.pos[f],this.pos[f+1],this.pos[f+2]),al.set(this.pos[p],this.pos[p+1],this.pos[p+2]),We.getBarycoord(a.point,rl,ol,al,Un);const x=Un.x,g=Un.y,m=Un.z;ll.set(this.norm[d],this.norm[d+1],this.norm[d+2]),cl.set(this.norm[f],this.norm[f+1],this.norm[f+2]),hl.set(this.norm[p],this.norm[p+1],this.norm[p+2]);let y=ll.x*x+cl.x*g+hl.x*m,S=ll.y*x+cl.y*g+hl.y*m,v=ll.z*x+cl.z*g+hl.z*m;const M=Math.hypot(y,S,v)||1;y/=M,S/=M,v/=M;const w=t-a.point.x,_=e-a.point.y,b=n-a.point.z,T=w*y+_*S+b*v-s;if(T>=r)return!1;o.distance=T,o.nx=y,o.ny=S,o.nz=v;const E=this.prevStepPos[d]*x+this.prevStepPos[f]*g+this.prevStepPos[p]*m,R=this.prevStepPos[d+1]*x+this.prevStepPos[f+1]*g+this.prevStepPos[p+1]*m,C=this.prevStepPos[d+2]*x+this.prevStepPos[f+2]*g+this.prevStepPos[p+2]*m;o.vx=a.point.x-E,o.vy=a.point.y-R,o.vz=a.point.z-C;const I=this.data.softness,P=this.data.thickness;return o.softness=.25+1.55*(I[c]*x+I[h]*g+I[u]*m),o.maxIndent=(P[c]*x+P[h]*g+P[u]*m)*.5,!0}recomputeNormals(){const t=this.pos,e=this.norm,n=this.data.indices;e.fill(0);for(let s=0;s<n.length;s+=3){const r=n[s]*3,o=n[s+1]*3,a=n[s+2]*3,l=t[o]-t[r],c=t[o+1]-t[r+1],h=t[o+2]-t[r+2],u=t[a]-t[r],d=t[a+1]-t[r+1],f=t[a+2]-t[r+2],p=c*f-h*d,x=h*u-l*f,g=l*d-c*u;e[r]+=p,e[r+1]+=x,e[r+2]+=g,e[o]+=p,e[o+1]+=x,e[o+2]+=g,e[a]+=p,e[a+1]+=x,e[a+2]+=g}for(let s=0;s<e.length;s+=3){const r=Math.hypot(e[s],e[s+1],e[s+2]);r>1e-8&&(e[s]/=r,e[s+1]/=r,e[s+2]/=r)}}}const up=1,dp=4,Ci=8,c1=64,qs=128,fp=1,jc=1024,h1=`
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
`;class jl{vertCount;adapterName;device;integratePipeline;couplePipeline;bindGroup;uniformBuf;restDataBuf;posBuf;velBuf;posScratchBuf;metricsBuf;ropeContactBuf;nbrDataBuf;readPosBuf;readMetricsBuf;uniformData=new ArrayBuffer(144);uniformU32=new Uint32Array(this.uniformData);uniformF32=new Float32Array(this.uniformData);restDataPacked;posInitPacked;ropePacked=new Float32Array(jc*4);readbackPending=!1;destroyed=!1;failed=!1;failReason="";pendingImpulse=null;latestPosVec4=null;latestMetricsVec4=null;hasFreshData=!1;get isHealthy(){return!this.destroyed&&!this.failed}get errorReason(){return this.failReason}constructor(t,e,n,s,r){this.device=t,this.adapterName=e,this.vertCount=n.restPositions.length/3;const o=this.vertCount*4*4;this.restDataPacked=new Float32Array(this.vertCount*8),this.posInitPacked=new Float32Array(this.vertCount*4),this.packRest(n,s,r);for(let f=0;f<this.vertCount;f++)this.posInitPacked[f*4]=s[f*3],this.posInitPacked[f*4+1]=s[f*3+1],this.posInitPacked[f*4+2]=s[f*3+2],this.posInitPacked[f*4+3]=0;const a=new Uint32Array(n.neighborOffsets.length+n.neighbors.length);a.set(n.neighborOffsets,0),a.set(n.neighbors,n.neighborOffsets.length),this.uniformBuf=t.createBuffer({size:144,usage:c1|Ci}),this.restDataBuf=t.createBuffer({size:o*2,usage:qs|Ci}),this.posBuf=t.createBuffer({size:o,usage:qs|dp|Ci}),this.velBuf=t.createBuffer({size:o,usage:qs|Ci}),this.posScratchBuf=t.createBuffer({size:o,usage:qs|Ci}),this.metricsBuf=t.createBuffer({size:o,usage:qs|dp|Ci}),this.ropeContactBuf=t.createBuffer({size:jc*4*4,usage:qs|Ci}),this.nbrDataBuf=t.createBuffer({size:Math.max(4,a.byteLength),usage:qs|Ci}),this.readPosBuf=t.createBuffer({size:o,usage:up|Ci}),this.readMetricsBuf=t.createBuffer({size:o,usage:up|Ci}),t.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked),t.queue.writeBuffer(this.posBuf,0,this.posInitPacked),t.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),t.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),t.queue.writeBuffer(this.nbrDataBuf,0,a);const l=t.createShaderModule({code:h1});l.getCompilationInfo?.().then(f=>{const p=f.messages.filter(x=>x.type==="error");p.length>0&&(this.failed=!0,this.failReason=`WGSL compile error L${p[0].lineNum}: ${p[0].message}`,console.error(`[SoftTissueGpuAccelerator] WGSL compilation failed on ${e}:`,f.messages.map(x=>`${x.type} L${x.lineNum}:${x.linePos} ${x.message}`).join(`
`)))}).catch(()=>{}),t.pushErrorScope?.("validation");const c=t,h=c.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:"uniform"}},{binding:1,visibility:4,buffer:{type:"read-only-storage"}},{binding:2,visibility:4,buffer:{type:"storage"}},{binding:3,visibility:4,buffer:{type:"storage"}},{binding:4,visibility:4,buffer:{type:"storage"}},{binding:5,visibility:4,buffer:{type:"storage"}},{binding:6,visibility:4,buffer:{type:"read-only-storage"}},{binding:7,visibility:4,buffer:{type:"read-only-storage"}}]}),u=c.createPipelineLayout({bindGroupLayouts:[h]});this.integratePipeline=t.createComputePipeline({layout:u,compute:{module:l,entryPoint:"pass_integrate"}}),this.couplePipeline=t.createComputePipeline({layout:u,compute:{module:l,entryPoint:"pass_couple"}}),t.popErrorScope?.().then(f=>{f&&!this.failReason.startsWith("WGSL compile")&&(this.failed=!0,this.failReason=f.message,console.error("[SoftTissueGpuAccelerator] pipeline validation error:",f.message))}).catch(()=>{}),this.bindGroup=t.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuf}},{binding:1,resource:{buffer:this.restDataBuf}},{binding:2,resource:{buffer:this.posBuf}},{binding:3,resource:{buffer:this.velBuf}},{binding:4,resource:{buffer:this.posScratchBuf}},{binding:5,resource:{buffer:this.metricsBuf}},{binding:6,resource:{buffer:this.ropeContactBuf}},{binding:7,resource:{buffer:this.nbrDataBuf}}]}),t.addEventListener?.("uncapturederror",f=>{this.failed=!0,this.failReason.startsWith("WGSL compile")||(this.failReason=f?.error?.message??"WebGPU uncapturederror"),console.error("[SoftTissueGpuAccelerator] WebGPU error, falling back to CPU:",this.failReason)})}static async create(t,e,n){const s=typeof navigator<"u"?navigator:null;if(!s?.gpu)return null;try{let r=null;for(const c of[{powerPreference:"high-performance"},void 0,{powerPreference:"low-power"}])if(r=await s.gpu.requestAdapter(c),r)break;if(!r)return null;const o=await r.requestDevice(),a=r.info,l=a?.description||a?.device||a?.vendor||"WebGPU GPU";return new jl(o,l,t,e,n)}catch{return null}}packRest(t,e,n){const s=this.vertCount;for(let r=0;r<s;r++){const o=r*3,a=r*8;this.restDataPacked[a]=e[o],this.restDataPacked[a+1]=e[o+1],this.restDataPacked[a+2]=e[o+2],this.restDataPacked[a+3]=t.thickness[r],this.restDataPacked[a+4]=n[o],this.restDataPacked[a+5]=n[o+1],this.restDataPacked[a+6]=n[o+2],this.restDataPacked[a+7]=t.softness[r]}}syncRestSurface(t,e,n){this.destroyed||(this.packRest(t,e,n),this.device.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked))}reset(t){if(!this.destroyed){for(let e=0;e<this.vertCount;e++){const n=e*3,s=e*4;this.posInitPacked[s]=t[n],this.posInitPacked[s+1]=t[n+1],this.posInitPacked[s+2]=t[n+2],this.posInitPacked[s+3]=0}this.device.queue.writeBuffer(this.posBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),this.pendingImpulse=null}}queueImpulse(t,e,n){this.pendingImpulse=[t,e,n]}dispatchStep(t,e,n,s=[]){if(this.destroyed)return;let r=0,o=1/0,a=1/0,l=1/0,c=-1/0,h=-1/0,u=-1/0,d=.012;for(const S of s){const v=S.contactDepths(),M=S.positions(),w=S.radius*2.2;w>d&&(d=w);for(let _=0;_<v.length&&r<jc;_++){const b=v[_];if(b<=1e-5)continue;const T=M[_*3],E=M[_*3+1],R=M[_*3+2],C=r*4;this.ropePacked[C]=T,this.ropePacked[C+1]=E,this.ropePacked[C+2]=R,this.ropePacked[C+3]=b,T<o&&(o=T),E<a&&(a=E),R<l&&(l=R),T>c&&(c=T),E>h&&(h=E),R>u&&(u=R),r++}}r>0&&(o-=d,a-=d,l-=d,c+=d,h+=d,u+=d,this.device.queue.writeBuffer(this.ropeContactBuf,0,this.ropePacked.subarray(0,r*4))),this.uniformU32[0]=this.vertCount,this.uniformU32[1]=Math.max(1,e.substeps),this.uniformU32[2]=n.mode,this.uniformU32[3]=this.pendingImpulse?1:0,this.uniformU32[4]=r,this.uniformU32[5]=this.vertCount+1,this.uniformU32[6]=0,this.uniformU32[7]=0,this.uniformF32[8]=t,this.uniformF32[9]=e.stiffness,this.uniformF32[10]=e.damping,this.uniformF32[11]=e.gravityScale,this.uniformF32[12]=e.bulgeStrength,this.uniformF32[13]=e.creepRate,this.uniformF32[14]=e.creepRecoverySec,this.uniformF32[15]=n.radius,this.uniformF32[16]=n.anchorX,this.uniformF32[17]=n.anchorY,this.uniformF32[18]=n.anchorZ,this.uniformF32[19]=n.strength,this.uniformF32[20]=n.targetX,this.uniformF32[21]=n.targetY,this.uniformF32[22]=n.targetZ,this.uniformF32[23]=d,this.pendingImpulse?(this.uniformF32[24]=this.pendingImpulse[0],this.uniformF32[25]=this.pendingImpulse[1],this.uniformF32[26]=this.pendingImpulse[2],this.uniformF32[27]=0,this.pendingImpulse=null):(this.uniformF32[24]=0,this.uniformF32[25]=0,this.uniformF32[26]=0,this.uniformF32[27]=0),this.uniformF32[28]=r>0?o:0,this.uniformF32[29]=r>0?a:0,this.uniformF32[30]=r>0?l:0,this.uniformF32[31]=0,this.uniformF32[32]=r>0?c:0,this.uniformF32[33]=r>0?h:0,this.uniformF32[34]=r>0?u:0,this.uniformF32[35]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformData);const f=Math.ceil(this.vertCount/64),p=this.device.createCommandEncoder(),x=p.beginComputePass();x.setPipeline(this.integratePipeline),x.setBindGroup(0,this.bindGroup),x.dispatchWorkgroups(f),x.end();const g=p.beginComputePass();g.setPipeline(this.couplePipeline),g.setBindGroup(0,this.bindGroup),g.dispatchWorkgroups(f),g.end();const m=!this.readbackPending,y=this.vertCount*4*4;m&&(p.copyBufferToBuffer(this.posBuf,0,this.readPosBuf,0,y),p.copyBufferToBuffer(this.metricsBuf,0,this.readMetricsBuf,0,y)),this.device.queue.submit([p.finish()]),m&&(this.readbackPending=!0,Promise.all([this.readPosBuf.mapAsync(fp),this.readMetricsBuf.mapAsync(fp)]).then(()=>{if(this.destroyed)return;const S=new Float32Array(this.readPosBuf.getMappedRange()),v=new Float32Array(this.readMetricsBuf.getMappedRange());this.latestPosVec4||(this.latestPosVec4=new Float32Array(S.length)),this.latestMetricsVec4||(this.latestMetricsVec4=new Float32Array(v.length)),this.latestPosVec4.set(S),this.latestMetricsVec4.set(v),this.readPosBuf.unmap(),this.readMetricsBuf.unmap(),this.hasFreshData=!0,this.readbackPending=!1}).catch(S=>{this.failed=!0,this.failReason=S instanceof Error?S.message:String(S),console.error("[SoftTissueGpuAccelerator] Readback failed, falling back to CPU:",this.failReason),this.readbackPending=!1}))}consumeLatest(t,e,n,s){if(!this.hasFreshData||!this.latestPosVec4||!this.latestMetricsVec4)return!1;this.hasFreshData=!1;const r=this.latestPosVec4,o=this.latestMetricsVec4,a=this.vertCount,l=r[1],c=r[Math.floor(a/2)*4+1];if(!Number.isFinite(l)||!Number.isFinite(c)||Math.abs(l)<1e-4&&Math.abs(c)<1e-4)return!1;for(let h=0;h<a;h++){const u=h*3,d=h*4;t[u]=r[d],t[u+1]=r[d+1],t[u+2]=r[d+2],e[h]=o[d],n[h]=o[d+1],s[h]=o[d+2]}return!0}dispose(){this.destroyed=!0,this.uniformBuf.destroy(),this.restDataBuf.destroy(),this.posBuf.destroy(),this.velBuf.destroy(),this.posScratchBuf.destroy(),this.metricsBuf.destroy(),this.ropeContactBuf.destroy(),this.nbrDataBuf.destroy(),this.readPosBuf.destroy(),this.readMetricsBuf.destroy(),this.device.destroy()}}function u1(i,t,e,n){for(const s of Object.keys(t)){const r=i[s]??0,o=t[s]-r,a=e*(n?.[s]??1);i[s]=Math.abs(o)<=a?t[s]:r+Math.sign(o)*a}}function d1(){const i=new Set,t=new Map,e=new Map,n=.0015,s=.05;return{scales(r){const o={};for(const a of Object.keys(r))o[a]=i.has(a)?s:1;return o},observe(r,o,a){for(const l of Object.keys(a)){const c=a[l],h=t.get(l);(h===void 0||Math.abs(c-h)>1e-4)&&(i.delete(l),e.set(l,0),t.set(l,c));const u=(o[l]??0)-(r[l]??0),d=c-(r[l]??0);if(Math.abs(u)>n&&(Math.abs(d)<1e-9||Math.sign(u)===-Math.sign(d)))i.add(l),e.set(l,0);else if(i.has(l))if(Math.abs(u)<=n){const p=(e.get(l)??0)+1;e.set(l,p),p>=3&&i.delete(l)}else e.set(l,0)}}}}const pp=new D,mp=new D,f1=new D;function Ol(i,t,e){return Qo(i,pp,mp),e.copy(pp).lerp(mp,t)}function kl(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function og(i,t){const e=Ol(kl(i,t.partA),t.atA,f1),n=Ol(kl(i,t.partB),t.atB,new D);return e.distanceTo(n)}function p1(i,t){return og(i,t)-t.maxDistance}function Js(i,t,e,n,s,r,o=1){const a={id:t,partA:e,atA:n,partB:s,atB:r,maxDistance:0};return a.maxDistance=og(i,a)*o,a}const Qi={id:"double-column-wrists",partA:"forearmL",atA:.85,partB:"forearmR",atB:.85},ts={id:"double-column-ankles",partA:"shinL",atA:.85,partB:"shinR",atB:.85};function m1(i,t=1){return[Qi,ts,{id:"hogtie-connector-l",partA:"forearmL",atA:.85,partB:"shinL",atB:.9},{id:"hogtie-connector-r",partA:"forearmR",atA:.85,partB:"shinR",atB:.9}].map(n=>Js(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function g1(i,t=1){return[Qi,{id:"tk-chest-l",partA:"forearmL",atA:.5,partB:"torso",atB:.8},{id:"tk-chest-r",partA:"forearmR",atA:.5,partB:"torso",atB:.8}].map(n=>Js(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function _1(i,t=1){return[ts,{id:"ebi-connector-l",partA:"shinL",atA:.9,partB:"torso",atB:.75},{id:"ebi-connector-r",partA:"shinR",atA:.9,partB:"torso",atB:.75}].map(n=>Js(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function x1(i){return{id:`futomomo-${i}`,partA:`shin${i}`,atA:.9,partB:`thigh${i}`,atB:.1}}const gp=new D,_p=new D,xp=new D,yp=new D,y1=new D,v1=new D,vp=new D,Mp=new D,Qc=[0,0];function bl(i,t){const e=[],n=i.parts;if(t.ties)for(const s of t.ties)Ol(kl(n,s.partA),s.atA,vp),Ol(kl(n,s.partB),s.atB,Mp),e.push({key:`tie:${s.id}`,value:vp.distanceTo(Mp)-s.maxDistance});if(t.selfCollision!==!1){const s=t.selfCollision??{},r=s.radiusScale??.92,o=s.touchAllowance??.02,a=s.collideAllowance??.006;for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++){const h=n[l],u=n[c],d=tg(h.name,u.name);if(d==="ignore")continue;Qo(h,gp,_p),Qo(u,xp,yp);const f=Math.sqrt(eg(gp,_p,xp,yp,y1,v1,Qc)),p=De(h,Qc[0])*r,x=De(u,Qc[1])*r,g=d==="touch"?o:a;e.push({key:`sc:${h.name}|${u.name}`,value:p+x-f-g})}}return e}function M1(i,t={}){let e={value:0,key:null};for(const n of bl(i,t))n.value>e.value&&(e={value:n.value,key:n.key});return e}function Sp(i,t,e={}){const n=e.iterations??10,s=e.gain??.8,r=e.tolerance??.0015,o=e.fdStep??.01,a=e.maxStepPerKey??.1,l=Object.keys(t),c=()=>{i.setPose(t),i.updatePartsOnly()};c();let h=bl(i,e),u=Math.max(0,...h.map(x=>x.value)),d=null,f=Number.POSITIVE_INFINITY,p=0;for(;u>r&&p<n;){p++;const x=h.filter(m=>m.value>r);if(x.length===0)break;if(!d||u>.7*f){d=new Map;for(const m of l){const y=t[m];t[m]=y+o,c();const S=bl(i,e);t[m]=y;for(const v of x){const M=S.find(_=>_.key===v.key);if(!M)continue;let w=d.get(v.key);w||(w=new Float64Array(l.length),d.set(v.key,w)),w[l.indexOf(m)]=(M.value-v.value)/o}}c()}f=u;const g=new Float64Array(l.length);for(const m of x){const y=d.get(m.key);if(!y)continue;let S=0;for(let M=0;M<l.length;M++)S+=y[M]*y[M];if(S<1e-9)continue;const v=-s*m.value/(S+1e-6);for(let M=0;M<l.length;M++)g[M]+=y[M]*v}for(let m=0;m<l.length;m++){const y=Fe.clamp(g[m],-a,a);t[l[m]]+=y;const S=e.limits?.[l[m]];S&&(t[l[m]]=Fe.clamp(t[l[m]],S.min,S.max))}c(),h=bl(i,e),u=Math.max(0,...h.map(m=>m.value))}return{maxViolation:u,iterationsUsed:p,converged:u<=r}}const S1=[{id:"light",maxPa:1960},{id:"comfort",maxPa:3920},{id:"above-comfort",maxPa:5880},{id:"discomfort",maxPa:9800},{id:"high",maxPa:Number.POSITIVE_INFINITY}];function bp(i){for(const t of S1)if(i<=t.maxPa)return t.id;return"high"}const wp={ok:0,note:1,warn:2};function b1(i){const t=[],e=(s,r,o={})=>t.push({code:s,severity:r,values:o});if(i.ropes.length===0)return e("no-ropes","note"),{findings:t,overall:"note"};for(const s of i.ropes){const r=bp(s.peakPressurePa);e("pressure",r==="light"||r==="comfort"?"ok":r==="above-comfort"?"note":"warn",{peakKpa:Math.round(s.peakPressurePa/100)/10,band:r}),s.knot?s.knot.state==="locked"?e("knot-locked","ok",{kind:s.knot.kind,latched:s.knot.latchedLocking,locking:s.knot.lockingPairs}):s.knot.state==="friction-held"?e("knot-friction","note",{kind:s.knot.kind,maxSlipMm:s.knot.maxSlipMm}):e("knot-slipping","warn",{kind:s.knot.kind,maxSlipMm:s.knot.maxSlipMm}):e("knot-none","note");const a=s.maxDepthMm<=4.5?"ok":s.maxDepthMm<=8?"note":"warn";e("penetration",a,{maxMm:Math.round(s.maxDepthMm*10)/10})}if(i.pressureZone&&i.pressureZone.peakPa>0){const s=bp(i.pressureZone.peakPa);e("pressure-zone",s==="light"||s==="comfort"?"ok":s==="above-comfort"?"note":"warn",{part:i.pressureZone.part,peakKpa:Math.round(i.pressureZone.peakPa/100)/10,doseKpaS:Math.round(i.pressureZone.dosePaS/100)/10})}if(i.ties.length>0){const s=i.ties.reduce((o,a)=>a.violationMm>o.violationMm?a:o),r=s.violationMm<=2?"ok":s.violationMm<=10?"note":"warn";e("tie",r,{id:s.id,worstMm:Math.round(s.violationMm*10)/10,count:i.ties.length})}if(i.selfCollision){const s=i.selfCollision.depthMm<=4?"ok":"warn";e("self-collision",s,{a:i.selfCollision.a,b:i.selfCollision.b,depthMm:Math.round(i.selfCollision.depthMm*10)/10})}const n=t.reduce((s,r)=>wp[r.severity]>wp[s]?r.severity:s,"ok");return{findings:t,overall:n}}const zo=16,ws=24,Lr=zo*ws,w1=zo,T1=ws;class E1{grids=new Map;record(t,e,n,s,r){if(!(s>0)||!(r>0))return;let o=this.grids.get(t);o||(o={peak:new Float32Array(Lr),dose:new Float32Array(Lr)},this.grids.set(t,o));const a=Math.min(zo-1,Math.max(0,Math.floor(e*zo))),l=(n/(Math.PI*2)%1+1)%1,c=Math.floor(l*ws)%ws,h=a*ws+c;s>o.peak[h]&&(o.peak[h]=s),o.dose[h]+=s*r}zoneAt(t,e,n){const s=Math.floor(e/ws),r=e%ws;return{part:t,t:(s+.5)/zo,thetaDeg:(r+.5)/ws*360,peakPa:n.peak[e],dosePaS:n.dose[e]}}worst(){let t=null;for(const[e,n]of this.grids)for(let s=0;s<Lr;s++)n.peak[s]>0&&(t===null||n.peak[s]>t.peakPa)&&(t=this.zoneAt(e,s,n));return t}topZones(t=5){const e=[];for(const[n,s]of this.grids)for(let r=0;r<Lr;r++)s.peak[r]>0&&e.push(this.zoneAt(n,r,s));return e.sort((n,s)=>s.peakPa-n.peakPa||s.dosePaS-n.dosePaS),e.slice(0,t)}partPeak(t){const e=this.grids.get(t);if(!e)return 0;let n=0;for(let s=0;s<Lr;s++)e.peak[s]>n&&(n=e.peak[s]);return n}reset(){this.grids.clear()}gridFor(t){return this.grids.get(t)??null}maxDose(){let t=0;for(const e of this.grids.values())for(let n=0;n<Lr;n++)e.dose[n]>t&&(t=e.dose[n]);return t}}const A1=9800,R1=.0045,No=w1,mi=T1;function P1(i){const t=Math.min(1,Math.max(0,i));if(t<.5){const n=t*2;return[.2*(1-n)+.3*n,.5*(1-n)+.95*n,1*(1-n)+.25*n]}const e=(t-.5)*2;return[.3*(1-e)+1*e,.95*(1-e)+.2*e,.25*(1-e)+.1*e]}function C1(i,t,e,n){const s=t==="peak"?A1:Math.max(1,e);for(let r=0;r<No*mi;r++){const o=i?t==="peak"?i.peak[r]:i.dose[r]:0,a=r*4;if(!(o>0)){n[a]=0,n[a+1]=0,n[a+2]=0,n[a+3]=0;continue}const l=Math.min(1,o/s),[c,h,u]=P1(l);n[a]=c,n[a+1]=h,n[a+2]=u,n[a+3]=.25+.65*l}}class L1{object=new ri;material=new qn({vertexColors:!0,transparent:!0,depthWrite:!1});overlays=new Map;constructor(){this.object.frustumCulled=!1,this.object.visible=!1}syncParts(t){const e=new Set(t.map(n=>n.name));for(const[n,s]of this.overlays)e.has(n)||(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n));for(const n of t){const s=this.overlays.get(n.name);if(s&&s.part===n)continue;s&&(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n.name));const r=No*mi,o=new Float32Array(r*3),a=new Float32Array(r*4);for(let u=0;u<No;u++){const d=(u+.5)/No,f=De(n,d)+R1;for(let p=0;p<mi;p++){const x=(p+.5)/mi*Math.PI*2,g=(u*mi+p)*3;o[g]=f*Math.cos(x),o[g+1]=d*n.length,o[g+2]=f*Math.sin(x)}}const l=[];for(let u=0;u<No-1;u++)for(let d=0;d<mi;d++){const f=(d+1)%mi,p=u*mi+d,x=u*mi+f,g=(u+1)*mi+d,m=(u+1)*mi+f;l.push(p,g,m,p,m,x)}const c=new ze;c.setAttribute("position",new he(o,3)),c.setAttribute("color",new he(a,4).setUsage(ai)),c.setIndex(l);const h=new Ue(c,this.material);h.matrixAutoUpdate=!1,h.frustumCulled=!1,h.renderOrder=5,this.object.add(h),this.overlays.set(n.name,{part:n,mesh:h,colors:a})}}update(t,e){const n=t.maxDose();for(const s of this.overlays.values()){C1(t.gridFor(s.part.name),e,n,s.colors);const r=s.mesh.geometry.getAttribute("color");r.needsUpdate=!0}}updateMatrices(){for(const t of this.overlays.values())t.mesh.matrix.copy(t.part.matrix),t.mesh.matrixWorldNeedsUpdate=!0}setVisible(t){this.object.visible=t}dispose(){for(const t of this.overlays.values())t.mesh.geometry.dispose();this.overlays.clear(),this.material.dispose()}}function I1(i,t,e={}){const n=e.stepDeg??2,s=e.maxDeg??90,r=e.tolerance??.002,o=n*Math.PI/180,a=Math.max(1,Math.round(s/n)),l={...t},c={},h=(u,d)=>{for(let f=1;f<=a;f++){const p={...l,[u]:l[u]+d*o*f};i.setPose(p),i.updatePartsOnly();const x=M1(i,e);if(x.value>r)return{degrees:(f-1)*n,blocker:x.key,capped:!1}}return{degrees:a*n,blocker:null,capped:!0}};for(const u of Object.keys(l))c[u]={plus:h(u,1),minus:h(u,-1)};return i.setPose(l),i.updatePartsOnly(),c}const Ir={shoulderL:-.05,shoulderR:-.05},D1={shoulderL:0,shoulderR:0,shoulderL_fwd:-.65,shoulderR_fwd:-.65,shoulderL_rot:.3,shoulderR_rot:.3,elbowL:2.4,elbowR:2.4},ag={crisscross:{},helix:{},figure8_wrists:{fixedPart:"forearmL",pose:{shoulderL:-.2,shoulderR:-.2,shoulderL_fwd:.5,shoulderR_fwd:.5,shoulderL_rot:.5,shoulderR_rot:.5,elbowL:2,elbowR:2},turns:3,from:.65,to:.92},figure8_thighs:{fixedPart:"thighL",pose:{hipL:-.12,hipR:-.12},turns:3,from:.25,to:.75},figure8_shins:{fixedPart:"shinL",pose:{hipL:-.3,hipR:-.3,kneeL:2.2,kneeR:2.2},turns:3,from:.6,to:.92},torso_harness:{fixedPart:"torso",pose:{...Ir},turns:3,from:.15,to:.85},arms_torso:{fixedPart:"torso",pose:{...Ir},turns:3,from:.2,to:.8},futomomo:{allowedParts:["thighL","thighR"],poseFor:i=>{const t=i.endsWith("R")?"R":"L";return{[`hip${t}`]:-.15,[`knee${t}`]:2.6}},turns:3,from:.45,to:.75},shinju:{fixedPart:"torso",pose:{...Ir},turns:2,from:.15,to:.85},takatekote:{fixedPart:"torso",pose:{...D1},turns:2,from:.45,to:.95},hishi:{fixedPart:"torso",pose:{...Ir},turns:3,from:.1,to:.9},mermaid:{fixedPart:"thighL",pose:{...Ir},turns:4,from:.1,to:.9},ebi:{fixedPart:"torso",pose:{...Ir,hipL:-2.05,hipR:-2.05,kneeL:1.7,kneeR:1.7,spine:.8},turns:2,from:.15,to:.85}};function lg(i,t){return i.poseFor?i.poseFor(t):i.pose??{}}class N1{caches;constructor(t){this.caches=t.map(e=>{const n={part:e,invMatrix:new Wt,prevMatrix:new Wt().copy(e.matrix),m00:1,m01:0,m02:0,m10:0,m11:1,m12:0,m20:0,m21:0,m22:1,i00:1,i01:0,i02:0,i03:0,i10:0,i11:1,i12:0,i13:0,i20:0,i21:0,i22:1,i23:0,p00:1,p01:0,p02:0,p03:0,p10:0,p11:1,p12:0,p13:0,p20:0,p21:0,p22:1,p23:0};return this.syncCache(n,e.matrix),this.syncPrevCache(n,e.matrix),n})}beginStep(){for(const t of this.caches)this.syncCache(t,t.part.matrix)}endStep(){for(const t of this.caches)t.prevMatrix.copy(t.part.matrix),this.syncPrevCache(t,t.prevMatrix)}query(t,e,n,s,r,o){let a=r,l=null,c=0,h=0,u=0,d=0,f=0,p=0;for(let _=0;_<this.caches.length;_++){const b=this.caches[_],T=b.i00*t+b.i01*e+b.i02*n+b.i03,E=b.i10*t+b.i11*e+b.i12*n+b.i13,R=b.i20*t+b.i21*e+b.i22*n+b.i23,C=b.part.length,I=E<0?0:E>C?C:E,P=C>1e-6?I/C:0,A=De(b.part,P),N=T,U=E-I,O=R,z=Math.hypot(N,U,O),V=z-(A+s);if(V<a)if(a=V,l=b,c=T,h=E,u=R,z>1e-8){const H=1/z;d=N*H,f=U*H,p=O*H}else d=1,f=0,p=0}if(l===null)return!1;const x=l,g=x.m00*d+x.m01*f+x.m02*p,m=x.m10*d+x.m11*f+x.m12*p,y=x.m20*d+x.m21*f+x.m22*p,S=Math.hypot(g,m,y)||1;o.distance=a,o.nx=g/S,o.ny=m/S,o.nz=y/S;const v=x.p00*c+x.p01*h+x.p02*u+x.p03,M=x.p10*c+x.p11*h+x.p12*u+x.p13,w=x.p20*c+x.p21*h+x.p22*u+x.p23;return o.vx=t-v,o.vy=e-M,o.vz=n-w,!0}syncCache(t,e){const n=e.elements;t.m00=n[0],t.m01=n[4],t.m02=n[8],t.m10=n[1],t.m11=n[5],t.m12=n[9],t.m20=n[2],t.m21=n[6],t.m22=n[10],t.invMatrix.copy(e).invert();const s=t.invMatrix.elements;t.i00=s[0],t.i01=s[4],t.i02=s[8],t.i03=s[12],t.i10=s[1],t.i11=s[5],t.i12=s[9],t.i13=s[13],t.i20=s[2],t.i21=s[6],t.i22=s[10],t.i23=s[14]}syncPrevCache(t,e){const n=e.elements;t.p00=n[0],t.p01=n[4],t.p02=n[8],t.p03=n[12],t.p10=n[1],t.p11=n[5],t.p12=n[9],t.p13=n[13],t.p20=n[2],t.p21=n[6],t.p22=n[10],t.p23=n[14]}}const Zi=(i,t,e)=>new D(i*Math.cos(e),t,i*Math.sin(e));function cg(i,t,e,n,s,r,o){const a=n,l=r[r.length-1],c=Math.atan2(l.z,l.x),h=l.y,u=(t.to-t.from)*i.length/Math.max(1,t.turns),d=_=>De(i,Fe.clamp(_/i.length,0,1))+a,f=_=>d(_)-t.interference,p=[],x=[],g=_=>(p.push(_),p.length-1);if(e==="lark"){const _=p.length,b=s/Math.max(.01,d(h));let T=c,E=h;const R=Math.floor(Math.PI*2*.92/b);for(let O=0;O<=R;O++)T=c+O*b,E=h+u*.3*(O/R),g(Zi(f(E),E,T));const C=_+Math.floor(R/2);let I=-1;const P=6;for(let O=1;O<=P;O++){const z=O/P;T+=b*.8;const V=E-u*.22*z,H=f(V)+(d(V)+.2*a-f(V))*Math.sin(z*Math.PI/2),q=g(Zi(H,V,T));O===Math.floor(P/2)&&(I=q),E=V}const A=7;let N=-1;for(let O=1;O<=A;O++){const z=O/A;T+=b*.8;const V=E+u*.1*z,H=d(V)+.2*a+(f(V)+.3*a-d(V)-.2*a)*z,q=g(Zi(H,V,T));O===Math.floor(A/2)&&(N=q),E=V}const U=p[_+1].clone();x.push({coreLocal:I,otherPos:U,otherIsBase:!1,phi:Math.PI,locking:!0}),x.push({coreLocal:I+2,otherPos:l.clone(),otherIsBase:!0,phi:Math.PI/2,locking:!0}),x.push({coreLocal:N,otherPos:p[C].clone(),otherIsBase:!1,phi:Math.PI/2,locking:!1})}else{const _=e==="hitch2"?2:1;let b=c,T=h;for(let E=0;E<_;E++){const R=b+.18,C=h-u+(R-c)*(u/(Math.PI*2)),I=f(C),P=2*a*.92,A=3,N=E===0?l.clone():p[p.length-1].clone();for(let H=1;H<=A;H++){const q=H/A,at=b+(R-b)*q,W=Fe.lerp(Math.hypot(N.x,N.z),I,q),j=Fe.lerp(N.y,C+P,q);g(Zi(W,j,at))}const U=.55;let O=-1,z=-1;for(let H=U;H<Math.PI*2-1e-6;H+=U){const q=I+P*Math.sin(H),at=C+P*Math.cos(H),W=g(Zi(q,at,R));Math.abs(H-Math.PI*1.5)<U/2+.01&&(O=W),Math.abs(H-Math.PI)<U/2+.01&&(z=W)}g(Zi(I,C+P,R));const V=Zi(I,C,R);O>=0&&x.push({coreLocal:O,otherPos:V,otherIsBase:!0,phi:Math.PI,locking:!0}),z>=0&&x.push({coreLocal:z,otherPos:V,otherIsBase:!0,phi:Math.PI/2,locking:!0}),b=R+.37,T=C+P}for(let E=1;E<=4;E++)b+=.06,T+=s*.8,g(Zi(f(T)+.4*a,T,b))}const m=p.map(_=>{const b=Math.hypot(_.x,_.z),T=d(_.y),E=T+(b-T)*1.2+a*.3,R=Math.atan2(_.z,_.x);return Zi(E,h+(_.y-h)*1.06,R)}),y=r.length,S=[...r,...p],v=(_,b,T)=>{let E=-1,R=1/0;for(let C=b;C<=T;C++){const I=S[C].distanceToSquared(_);I<R&&(R=I,E=C)}return E},M=[];for(const _ of x){const b=y+_.coreLocal,T=_.otherIsBase?v(_.otherPos,Math.max(0,y-90),y-1):v(_.otherPos,y,y+p.length-1);T>=0&&T!==b&&M.push({a:b,b:T,phi:_.phi,locking:_.locking})}const w=M.filter(_=>_.locking).reduce((_,b)=>_+b.phi,0);return{tight:S,rest:[...o,...m],meta:{kind:e,pairs:M,coreStart:y,coreEnd:y+p.length-1,lockingPhi:w}}}function Tp(i,t,e){if(e<=i[0])return t[0];for(let n=1;n<i.length;n++)if(e<=i[n]){const s=i[n]-i[n-1],r=s>1e-9?(e-i[n-1])/s:0;return t[n-1]+(t[n]-t[n-1])*r}return t[t.length-1]}function Ep(i,t,e,n,s=-t.interference){const r=t.turns*Math.PI*2,o=[],a=Math.round(t.turns),l=x=>x!==void 0&&Math.abs(t.turns-a)<1e-6&&a>=1&&x.length===a,c=l(t.turnPos),h=s<0&&l(t.turnTight),u=[0];for(let x=0;x<a;x++)u.push(x+.5);u.push(t.turns);const d=c?[t.from,...t.turnPos,t.to]:null,f=h?[t.turnTight[0],...t.turnTight,t.turnTight[a-1]]:null;let p=0;for(;p<=r;){const x=p/(Math.PI*2),g=d?Tp(u,d,x):t.from+(t.to-t.from)*(p/r),m=De(i,g)+e,y=f?s*Fe.clamp(Tp(u,f,x),0,3):s,S=m+y;o.push(S*Math.cos(p),g*i.length,S*Math.sin(p)),p+=n/Math.max(.005,m-t.interference)}return new Float32Array(o)}function ul(i,t){const e=new Float32Array(t.length),n=new D;for(let s=0;s<t.length;s+=3)n.set(t[s],t[s+1],t[s+2]).applyMatrix4(i.matrix),e[s]=n.x,e[s+1]=n.y,e[s+2]=n.z;return e}function Jn(i,t,e){if(i.length<2)return new Float32Array(0);const n=new Float64Array(i.length);for(let c=1;c<i.length;c++)n[c]=n[c-1]+i[c].distanceTo(i[c-1]);const s=n[i.length-1],r=e??Math.max(2,Math.round(s/t)),o=new Float32Array((r+1)*3);let a=0;const l=new D;for(let c=0;c<=r;c++){const h=c/r*s;for(;a+1<i.length-1&&n[a+1]<h;)a++;const u=n[a+1]-n[a],d=u>1e-9?(h-n[a])/u:0;l.lerpVectors(i[a],i[a+1],d),o[c*3]=l.x,o[c*3+1]=l.y,o[c*3+2]=l.z}return o}function F1(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,h=(f,p)=>{const x=Math.max(24,Math.round(r*.28/n));for(let g=0;g<=x;g++){if(!f&&g===0)continue;const m=g/x,y=f?t.from+(t.to-t.from)*m:t.to+(t.from-t.to)*m,S=c*(f?m*o:o*(1+m)),v=De(i,y)+e+p,M=v+s,w=Math.max(.005,v-t.interference),_=y*i.length,b=Math.cos(S),T=Math.sin(S);a.push(new D(M*b,_,M*T).applyMatrix4(i.matrix)),l.push(new D(w*b,_,w*T).applyMatrix4(i.matrix))}};h(!0,0),h(!1,e*.4);const u=Jn(a,n),d=u.length/3-1;return{restingWorld:u,tightWorld:Jn(l,n,d),startPart:i,endPart:i,parts:[i]}}function th(i,t,e,n,s,r){const o=Math.max(1,e.turns),a=e.from,l=e.to;new D(0,a*i.length,0).applyMatrix4(i.matrix),new D(0,a*t.length,0).applyMatrix4(t.matrix);const c=new D().setFromMatrixColumn(i.matrix,1).normalize(),h=new D().setFromMatrixColumn(t.matrix,1).normalize(),u=c.clone().add(h).normalize();u.lengthSq()<1e-6&&u.copy(c);const d=[],f=[],x=o*48;for(let y=0;y<=x;y++){const S=y/x,v=S*o%1,M=a+(l-a)*S,w=new D(0,M*i.length,0).applyMatrix4(i.matrix),_=new D(0,M*t.length,0).applyMatrix4(t.matrix),b=_.clone().sub(w),T=b.length();T>1e-6?b.divideScalar(T):b.set(1,0,0);const E=new D().crossVectors(b,u).normalize(),R=De(i,M)+n,C=De(t,M)+n,I=Math.max(.005,R-e.interference),P=Math.max(.005,C-e.interference),A=new D,N=new D;if(v<.35){const U=Math.PI*.5+v/.35*Math.PI,O=Math.cos(U),z=Math.sin(U);A.copy(w).addScaledVector(b,(R+r)*O).addScaledVector(E,(R+r)*z),N.copy(w).addScaledVector(b,I*O).addScaledVector(E,I*z)}else if(v<.5){const U=(v-.35)/.15,O=w.clone().addScaledVector(E,-(R+r)),z=_.clone().addScaledVector(E,C+r);A.lerpVectors(O,z,U);const V=w.clone().addScaledVector(E,-I),H=_.clone().addScaledVector(E,P);N.lerpVectors(V,H,U)}else if(v<.85){const U=Math.PI*.5-(v-.5)/.35*Math.PI,O=Math.cos(U),z=Math.sin(U);A.copy(_).addScaledVector(b,(C+r)*O).addScaledVector(E,(C+r)*z),N.copy(_).addScaledVector(b,P*O).addScaledVector(E,P*z)}else{const U=(v-.85)/.15,O=_.clone().addScaledVector(E,-(C+r)),z=w.clone().addScaledVector(E,R+r);A.lerpVectors(O,z,U);const V=_.clone().addScaledVector(E,-P),H=w.clone().addScaledVector(E,I);N.lerpVectors(V,H,U)}d.push(A),f.push(N)}const g=Jn(d,s),m=g.length/3-1;return{restingWorld:g,tightWorld:Jn(f,s,m),startPart:i,endPart:t,parts:[i,t]}}function U1(i,t,e,n,s){const r=Math.max(2,t.turns),o=[],a=[],l=(u,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let p=0;p<=f;p++){if(!u&&p===0)continue;const x=p/f,g=u?t.from+(t.to-t.from)*x:t.to+(t.from-t.to)*x,m=(u?x:1+x)*r*Math.PI*2,y=De(i,g)+e+d,S=y*1.32,v=y*.92,M=g*i.length,w=Math.cos(m),_=Math.sin(m);o.push(new D((S+s)*w,M,(v+s)*_).applyMatrix4(i.matrix)),a.push(new D(Math.max(.01,S-t.interference)*w,M,Math.max(.01,v-t.interference)*_).applyMatrix4(i.matrix))}};l(!0,0),l(!1,e*.4);const c=Jn(o,n),h=c.length/3-1;return{restingWorld:c,tightWorld:Jn(a,n,h),startPart:i,endPart:i,parts:[i]}}function B1(i,t,e,n,s,r,o){const a=Math.max(2,n.turns),l=[],c=[],h=i.matrix.clone().invert(),u=new D(0,t.length*.5,0).applyMatrix4(t.matrix).applyMatrix4(h),d=new D(0,e.length*.5,0).applyMatrix4(e.matrix).applyMatrix4(h),f=Math.max(.16,.5*Math.abs(u.x-d.x)+t.radiusA+s),p=.5*(u.z+d.z)*.4,x=(y,S)=>{const v=Math.max(64,Math.round(a*.95/r));for(let M=0;M<=v;M++){if(!y&&M===0)continue;const w=M/v,_=y?n.from+(n.to-n.from)*w:n.to+(n.from-n.to)*w,b=(y?w:1+w)*a*Math.PI*2,T=f+S,E=De(i,_)*.95+s+S,R=_*i.length,C=Math.cos(b),I=Math.sin(b);l.push(new D((T+o)*C,R,p+(E+o)*I).applyMatrix4(i.matrix)),c.push(new D(Math.max(.02,T-n.interference)*C,R,p+Math.max(.02,E-n.interference)*I).applyMatrix4(i.matrix))}};x(!0,0),x(!1,s*.4);const g=Jn(l,r),m=g.length/3-1;return{restingWorld:g,tightWorld:Jn(c,r,m),startPart:i,endPart:i,parts:[i,t,e]}}function su(i,t,e,n,s,r,o,a,l,c){const h=i.matrix.clone().invert(),u=new D(0,0,0).applyMatrix4(t.matrix).applyMatrix4(h),d=new D(0,t.length,0).applyMatrix4(t.matrix).applyMatrix4(h),f=Math.max(.25,s)*Math.PI*2,p=[],x=[],g=Math.max(32,Math.round(Math.max(.25,s)*.5/o));for(let m=0;m<=g;m++){const y=m/g,S=e+(n-e)*y,v=y*f,M=S*i.length,w=Fe.clamp((M-u.y)/(d.y-u.y||1e-6),0,1),_=u.x+(d.x-u.x)*w,b=u.z+(d.z-u.z)*w,T=Math.hypot(_,b),E=T>1e-6?_/T:1,R=T>1e-6?b/T:0,C=_/2,I=b/2,P=Math.max(De(i,S),De(t,w)),A=v/(Math.PI*2)%1,N=O=>{const z=Math.max(.01,O),V=2*T+2*Math.PI*z;let H=A*V,q=0,at=0;if(H<T)q=-T/2+H,at=z;else if(H<T+Math.PI*z){const W=Math.PI/2-(H-T)/z;q=T/2+z*Math.cos(W),at=z*Math.sin(W)}else if(H<2*T+Math.PI*z)H-=T+Math.PI*z,q=T/2-H,at=-z;else{H-=2*T+Math.PI*z;const W=-Math.PI/2-H/z;q=-T/2+z*Math.cos(W),at=z*Math.sin(W)}return new D(C+E*q-R*at,M,I+R*q+E*at).applyMatrix4(i.matrix)},U=P+r+c;p.push(N(U+a)),x.push(N(U-l))}return{resting:p,tight:x}}function Yu(i,t,e,n,s,r){const o=Jn(i,e),a=o.length/3-1;return{restingWorld:o,tightWorld:Jn(t,e,a),startPart:n,endPart:s,parts:r}}function O1(i,t,e,n,s,r){const o=su(i,t,e.from,e.to,e.turns,n,s,r,e.interference,0);return Yu(o.resting,o.tight,s,i,i,[i,t])}function k1(i,t,e,n,s){const r=u=>i.find(d=>d.name===u),o=Math.max(1,t.turns),a=su(r("thighL"),r("thighR"),.12,.92,o/2,e,n,s,t.interference,0),l=su(r("shinL"),r("shinR"),.08,.92,o/2,e,n,s,t.interference,e*.4),c=[...a.resting,...l.resting.slice(1)],h=[...a.tight,...l.tight.slice(1)];return Yu(c,h,n,r("thighL"),r("shinL"),[r("thighL"),r("thighR"),r("shinL"),r("shinR")])}function eh(i,t,e,n,s,r=1,o=.6,a=.4){const l=Math.max(1,t.turns),c=t.to-t.from,h=[t.from+c*o,t.to],u=[t.from,t.from+c*a],d=[],f=[],p=(S,v)=>{const M=De(i,S)+e+v;return{rx:M*1.32,rz:M*.92}},x=(S,v)=>{const M=Math.max(32,Math.round(l*.7/n));for(let w=0;w<=M;w++){if(w===0&&d.length>0)continue;const _=w/M,b=S[1]+(S[0]-S[1])*_,T=r*Math.PI/2+_*l*Math.PI*2,{rx:E,rz:R}=p(b,v),C=b*i.length,I=Math.cos(T),P=Math.sin(T);d.push(new D((E+s)*I,C,(R+s)*P).applyMatrix4(i.matrix)),f.push(new D(Math.max(.01,E-t.interference)*I,C,Math.max(.01,R-t.interference)*P).applyMatrix4(i.matrix))}},g=(S,v,M)=>{const w=Math.max(6,Math.round(Math.abs(v-S)*i.length/n));for(let _=1;_<=w;_++){const b=S+(v-S)*(_/w),{rz:T}=p(b,M),E=b*i.length;d.push(new D(0,E,r*(T+s)).applyMatrix4(i.matrix)),f.push(new D(0,E,r*Math.max(.01,T-t.interference)).applyMatrix4(i.matrix))}};x(h,0),g(h[0],u[1],e*.4),x(u,e*.4),g(u[0],h[0],e*.8);const m=Jn(d,n),y=m.length/3-1;return{restingWorld:m,tightWorld:Jn(f,n,y),startPart:i,endPart:i,parts:[i]}}function z1(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,h=(u,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let p=0;p<=f;p++){if(!u&&p===0)continue;const x=p/f,g=u?t.from+(t.to-t.from)*x:t.to+(t.from-t.to)*x,m=c*(u?x*o:o*(1-x)),y=De(i,g)+e+d,S=y*1.32,v=y*.92,M=g*i.length,w=Math.cos(m),_=Math.sin(m);a.push(new D((S+s)*w,M,(v+s)*_).applyMatrix4(i.matrix)),l.push(new D(Math.max(.01,S-t.interference)*w,M,Math.max(.01,v-t.interference)*_).applyMatrix4(i.matrix))}};return h(!0,0),h(!1,e*.4),Yu(a,l,n,i,i,[i])}function hg(i,t,e,n,s=2e-4){const r=h=>{const u=i.find(d=>d.name===h);if(!u)throw new Error(`unknown body part "${h}"`);return u},o=t.pattern??"helix";if(o==="figure8_wrists")return th(r("forearmL"),r("forearmR"),t,e,n,s);if(o==="figure8_thighs")return th(r("thighL"),r("thighR"),t,e,n,s);if(o==="figure8_shins")return th(r("shinL"),r("shinR"),t,e,n,s);if(o==="futomomo"){const h=r(t.part),u=t.part.endsWith("R")?"R":"L";return O1(h,r(`shin${u}`),t,e,n,s)}if(o==="shinju")return eh(r("torso"),t,e,n,s);if(o==="takatekote")return eh(r("torso"),t,e,n,s,-1,.5,.42);if(o==="ebi")return eh(r("torso"),t,e,n,s);if(o==="hishi")return z1(r("torso"),t,e,n,s);if(o==="mermaid")return k1(i,t,e,n,s);if(o==="torso_harness")return U1(r("torso"),t,e,n,s);if(o==="arms_torso")return B1(r("torso"),r("upperArmL"),r("upperArmR"),t,e,n,s);const a=r(t.part);if(o==="crisscross")return F1(a,t,e,n,s);const l=Ep(a,t,e,n,s),c=Ep(a,t,e,n,-t.interference);if(t.knot&&t.knot!=="none"){const h=f=>{const p=[];for(let x=0;x<f.length;x+=3)p.push(new D(f[x],f[x+1],f[x+2]));return p},u=f=>{const p=new Float32Array(f.length*3);return f.forEach((x,g)=>{p[g*3]=x.x,p[g*3+1]=x.y,p[g*3+2]=x.z}),p},d=cg(a,t,t.knot,e,n,h(c),h(l));return{restingWorld:ul(a,u(d.rest)),tightWorld:ul(a,u(d.tight)),startPart:a,endPart:a,parts:[a],knot:d.meta}}return{restingWorld:ul(a,l),tightWorld:ul(a,c),startPart:a,endPart:a,parts:[a]}}const Pn={radius:.005,segmentLength:.01,friction:.5,stretchCompliance:1e-6,bendCompliance:.005,skinCompliance:0,maxIndent:.004,tightness:.92,cinchDuration:.6,particleMass:.002,substeps:10,iterations:4,damping:.92,gravity:-9.81,pinEnds:!0,bindCompliance:2e-6,bindDeadzone:.003},Ap=2e-4;class ug{radius;particleCount;collider;options;pos;prevPos;vel;forces;invMass;restLen;bendRestLen;baseRestLen;baseBendRestLen;lambdaStretch;lambdaBend;depths;tensions;sortOrder;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;cSoft;cMaxInd;aActive;aPx;aPy;aPz;lambdaStep;lambdaPrev;lambdaSub;contactForce;pressures;edgePress;cinchElapsed=0;targetTightness;currentTightness=1;pinned=[];bindParts;bPart;bLocal;bTarget;hasBind=!1;knotMeta;kA;kB;kLock;kLatched;kAnchor;kStick;kLambda;kSlip;knotSlipEvents=0;kPart=null;kLocal;kGuide;kGuideActive=!1;guideElapsed=0;knotSettle=0;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n,s=Pn){this.collider=Array.isArray(t)?new N1(t):t;const r=Array.isArray(e)?e:Array.isArray(t)?t:[e];this.radius=s.radius,this.options={radius:s.radius,segmentLength:s.segmentLength,friction:s.friction,stretchCompliance:s.stretchCompliance??Pn.stretchCompliance,bendCompliance:s.bendCompliance??Pn.bendCompliance,skinCompliance:s.skinCompliance??Pn.skinCompliance,maxIndent:s.maxIndent??Pn.maxIndent,tightness:s.tightness??Pn.tightness,cinchDuration:s.cinchDuration??Pn.cinchDuration,particleMass:s.particleMass,substeps:s.substeps??Pn.substeps,iterations:s.iterations??Pn.iterations,damping:s.damping??Pn.damping,gravity:s.gravity??Pn.gravity,pinEnds:s.pinEnds??Pn.pinEnds,bindAnchors:s.bindAnchors??!1,bindCompliance:s.bindCompliance??Pn.bindCompliance,bindDeadzone:s.bindDeadzone??Pn.bindDeadzone,knotFriction:s.knotFriction??(s.friction??Pn.friction)*1.25,preGenerated:s.preGenerated};const o=s.preGenerated??hg(r,n,s.radius,s.segmentLength,Ap),a=o.restingWorld.length/3;this.particleCount=a,this.pos=new Float32Array(a*3),this.prevPos=new Float32Array(a*3),this.vel=new Float32Array(a*3),this.forces=new Float32Array(a*3),this.invMass=new Float32Array(a),this.restLen=new Float32Array(Math.max(0,a-1)),this.bendRestLen=new Float32Array(Math.max(0,a-2)),this.baseRestLen=new Float32Array(Math.max(0,a-1)),this.baseBendRestLen=new Float32Array(Math.max(0,a-2)),this.lambdaStretch=new Float32Array(Math.max(0,a-1)),this.lambdaBend=new Float32Array(Math.max(0,a-2)),this.depths=new Float32Array(a),this.tensions=new Float32Array(Math.max(0,a-1)),this.sortOrder=new Int32Array(a);for(let p=0;p<a;p++)this.sortOrder[p]=p;this.cActive=new Uint8Array(a),this.cPx=new Float32Array(a),this.cPy=new Float32Array(a),this.cPz=new Float32Array(a),this.cNx=new Float32Array(a),this.cNy=new Float32Array(a),this.cNz=new Float32Array(a),this.cVx=new Float32Array(a),this.cVy=new Float32Array(a),this.cVz=new Float32Array(a),this.cSoft=new Float32Array(a),this.cMaxInd=new Float32Array(a),this.aActive=new Uint8Array(a),this.aPx=new Float32Array(a),this.aPy=new Float32Array(a),this.aPz=new Float32Array(a),this.lambdaStep=new Float32Array(a),this.lambdaPrev=new Float32Array(a),this.lambdaSub=new Float32Array(a),this.contactForce=new Float32Array(a),this.pressures=new Float32Array(a),this.edgePress=new Float32Array(Math.max(0,a-1)),this.bindParts=o.parts.length>0?o.parts:r,this.bPart=new Int32Array(a).fill(-1),this.bLocal=new Float32Array(a*3),this.bTarget=new Float32Array(a*3),this.knotMeta=o.knot;const l=o.knot?.pairs.length??0;this.kA=new Int32Array(l),this.kB=new Int32Array(l),this.kLock=new Uint8Array(l),this.kLatched=new Uint8Array(l),this.kAnchor=new Float32Array(l*3),this.kStick=new Int32Array(l),this.kLambda=new Float32Array(l),this.kSlip=new Float32Array(l),this.kLocal=new Float32Array(a*3),this.kGuide=new Float32Array(a*3),o.knot&&o.knot.pairs.forEach((p,x)=>{this.kA[x]=p.a,this.kB[x]=p.b,this.kLock[x]=p.locking?1:0}),this.targetTightness=this.options.tightness;const c=1/this.options.particleMass;this.invMass.fill(c),this.options.pinEnds&&(a>0&&(this.invMass[0]=0),a>1&&(this.invMass[a-1]=0)),this.collider.beginStep();const h={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0},u=new Float32Array(a*3);for(let p=0;p<a;p++){let x=o.restingWorld[p*3],g=o.restingWorld[p*3+1],m=o.restingWorld[p*3+2];if(s.preGenerated||o.knot&&p>=o.knot.coreStart&&p<=o.knot.coreEnd){u[p*3]=o.tightWorld[p*3],u[p*3+1]=o.tightWorld[p*3+1],u[p*3+2]=o.tightWorld[p*3+2],this.pos[p*3]=x,this.pos[p*3+1]=g,this.pos[p*3+2]=m,this.prevPos[p*3]=x,this.prevPos[p*3+1]=g,this.prevPos[p*3+2]=m;continue}const S=n.pattern==="helix"||n.pattern==="crisscross"||n.pattern==="torso_harness"?.06:.015;if(this.collider.query(x,g,m,s.radius,S,h)){const v=Ap-h.distance;x+=h.nx*v,g+=h.ny*v,m+=h.nz*v;const M=-n.interference-h.distance;u[p*3]=x+h.nx*(M-v),u[p*3+1]=g+h.ny*(M-v),u[p*3+2]=m+h.nz*(M-v)}else u[p*3]=o.tightWorld[p*3],u[p*3+1]=o.tightWorld[p*3+1],u[p*3+2]=o.tightWorld[p*3+2];this.pos[p*3]=x,this.pos[p*3+1]=g,this.pos[p*3+2]=m,this.prevPos[p*3]=x,this.prevPos[p*3+1]=g,this.prevPos[p*3+2]=m}for(let p=0;p+1<a;p++){const x=Math.hypot(u[(p+1)*3]-u[p*3],u[(p+1)*3+1]-u[p*3+1],u[(p+1)*3+2]-u[p*3+2]);this.baseRestLen[p]=x,this.restLen[p]=x}for(let p=0;p+2<a;p++){const x=Math.hypot(u[(p+2)*3]-u[p*3],u[(p+2)*3+1]-u[p*3+1],u[(p+2)*3+2]-u[p*3+2]);this.baseBendRestLen[p]=x,this.bendRestLen[p]=x}const d=o.startPart.matrix.clone().invert(),f=o.endPart.matrix.clone().invert();if(this.options.pinEnds&&a>0){const p=new D(this.pos[0],this.pos[1],this.pos[2]);this.pinned.push({index:0,part:o.startPart,local:p.clone().applyMatrix4(d),prevWorld:p.clone(),targetWorld:p.clone()})}if(this.options.pinEnds&&a>1){const p=(a-1)*3,x=new D(this.pos[p],this.pos[p+1],this.pos[p+2]);this.pinned.push({index:a-1,part:o.endPart,local:x.clone().applyMatrix4(f),prevWorld:x.clone(),targetWorld:x.clone()})}if(this.options.bindAnchors){const p=new D,x=new Wt;for(let g=0;g<a;g++){p.set(u[g*3],u[g*3+1],u[g*3+2]);let m=.02,y=-1,S=0;for(let M=0;M<this.bindParts.length;M++){const w=this.bindParts[M],_=w.matrix.elements;let b=_[4],T=_[5],E=_[6];const R=Math.hypot(b,T,E)||1;b/=R,T/=R,E/=R;const C=p.x-_[12],I=p.y-_[13],P=p.z-_[14];let A=(C*b+I*T+P*E)/w.length;A=Math.max(0,Math.min(1,A));const N=_[12]+b*A*w.length,U=_[13]+T*A*w.length,O=_[14]+E*A*w.length,V=Math.hypot(p.x-N,p.y-U,p.z-O)-De(w,A),H=Math.abs(V);H<m&&(m=H,y=M,S=V)}const v=o.knot&&g>=o.knot.coreStart&&g<=o.knot.coreEnd;if(y>=0&&!(v&&S<-.5*this.options.radius)){x.copy(this.bindParts[y].matrix).invert();const M=p.clone().applyMatrix4(x);this.bPart[g]=y,this.bLocal[g*3]=M.x,this.bLocal[g*3+1]=M.y,this.bLocal[g*3+2]=M.z,this.hasBind=!0}}}if(o.knot){this.kPart=o.endPart;const p=new Wt().copy(o.endPart.matrix).invert(),x=new D;for(let g=o.knot.coreStart;g<=o.knot.coreEnd;g++)x.set(u[g*3],u[g*3+1],u[g*3+2]).applyMatrix4(p),this.kLocal[g*3]=x.x,this.kLocal[g*3+1]=x.y,this.kLocal[g*3+2]=x.z}}step(t=1/60){const e=this.particleCount;if(e===0)return;const{substeps:n,iterations:s,gravity:r,stretchCompliance:o,bendCompliance:a,skinCompliance:l,maxIndent:c,cinchDuration:h,friction:u,damping:d,radius:f,bindCompliance:p,bindDeadzone:x}=this.options;if(h>0&&this.cinchElapsed<h){this.cinchElapsed=Math.min(h,this.cinchElapsed+t);const _=this.cinchElapsed/h,b=_*_*(3-2*_),T=1+(this.targetTightness-1)*b;this.applyTightnessScale(T)}else this.currentTightness!==this.targetTightness&&this.applyTightnessScale(this.targetTightness);this.lambdaStep.fill(0),this.knotSlipEvents=0;const g=t/n,m=g*g,y=o/m,S=a/m,v=Math.pow(d,1/n),M=f*2,w=M*M;this.collider.beginStep();for(const _ of this.pinned){const b=_.index*3;_.prevWorld.set(this.pos[b],this.pos[b+1],this.pos[b+2]),_.targetWorld.copy(_.local).applyMatrix4(_.part.matrix)}if(this.kGuideActive=!1,this.kPart&&this.knotMeta){const _=Math.max(this.options.cinchDuration,.3),b=this.guideElapsed<_;this.guideElapsed=Math.min(_,this.guideElapsed+t),this.kGuideActive=this.guideElapsed<_,b&&!this.kGuideActive&&(this.knotSettle=20)}if(this.knotSettle>0&&this.knotSettle--,this.kGuideActive&&this.kPart&&this.knotMeta){const _=new D;for(let b=this.knotMeta.coreStart;b<=this.knotMeta.coreEnd;b++)_.set(this.kLocal[b*3],this.kLocal[b*3+1],this.kLocal[b*3+2]).applyMatrix4(this.kPart.matrix),this.kGuide[b*3]=_.x,this.kGuide[b*3+1]=_.y,this.kGuide[b*3+2]=_.z}if(this.hasBind)for(let _=0;_<e;_++){const b=this.bPart[_];if(b<0)continue;const T=this.bindParts[b].matrix.elements,E=this.bLocal[_*3],R=this.bLocal[_*3+1],C=this.bLocal[_*3+2];this.bTarget[_*3]=T[0]*E+T[4]*R+T[8]*C+T[12],this.bTarget[_*3+1]=T[1]*E+T[5]*R+T[9]*C+T[13],this.bTarget[_*3+2]=T[2]*E+T[6]*R+T[10]*C+T[14]}for(let _=0;_<n;_++){const b=(_+1)/n;if(this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let A=this.knotMeta.coreStart;A<=this.knotMeta.coreEnd;A++){const N=A*3;this.kGuide[N]=this.pos[N],this.kGuide[N+1]=this.pos[N+1],this.kGuide[N+2]=this.pos[N+2]}for(const A of this.pinned){const N=A.index*3;this.prevPos[N]=this.pos[N],this.prevPos[N+1]=this.pos[N+1],this.prevPos[N+2]=this.pos[N+2],this.pos[N]=A.prevWorld.x+(A.targetWorld.x-A.prevWorld.x)*b,this.pos[N+1]=A.prevWorld.y+(A.targetWorld.y-A.prevWorld.y)*b,this.pos[N+2]=A.prevWorld.z+(A.targetWorld.z-A.prevWorld.z)*b}for(let A=0;A<e;A++){if(this.invMass[A]===0)continue;const N=A*3;this.prevPos[N]=this.pos[N],this.prevPos[N+1]=this.pos[N+1],this.prevPos[N+2]=this.pos[N+2],this.vel[N+1]+=r*g;const U=this.invMass[A];this.vel[N]+=this.forces[N]*U*g,this.vel[N+1]+=this.forces[N+1]*U*g,this.vel[N+2]+=this.forces[N+2]*U*g,this.pos[N]+=this.vel[N]*g,this.pos[N+1]+=this.vel[N+1]*g,this.pos[N+2]+=this.vel[N+2]*g}this.lambdaStretch.fill(0),this.lambdaBend.fill(0),this.lambdaSub.fill(0);const T=e-1,E=e-2;for(let A=0;A<s;A++){const N=(_+A&1)===0;for(let U=0;U<T;U++){const O=N?U:T-1-U;this.solveDistance(O,O+1,this.restLen[O],y,this.lambdaStretch,O)}for(let U=0;U<E;U++){const O=N?U:E-1-U;this.solveDistance(O,O+2,this.bendRestLen[O],S,this.lambdaBend,O)}}const R=u*.8,C=this.sortOrder;for(let A=1;A<e;A++){const N=C[A],U=this.pos[N*3];let O=A-1;for(;O>=0&&this.pos[C[O]*3]>U;)C[O+1]=C[O],O--;C[O+1]=N}for(let A=0;A<e;A++){const N=C[A],U=N*3,O=this.invMass[N],z=this.pos[U];for(let V=A+1;V<e;V++){const H=C[V],q=H*3,at=this.pos[q]-z;if(at>=M)break;if(Math.abs(N-H)<3)continue;const W=this.invMass[H],j=O+W;if(j===0)continue;const ht=this.pos[q+1]-this.pos[U+1],Et=this.pos[q+2]-this.pos[U+2],dt=at*at+ht*ht+Et*Et;if(dt>=w||dt<1e-12)continue;const ct=Math.sqrt(dt),It=M-ct,At=1/ct,kt=at*At,Qt=ht*At,Xt=Et*At,ne=It/j;if(O>0&&(this.pos[U]-=kt*ne*O,this.pos[U+1]-=Qt*ne*O,this.pos[U+2]-=Xt*ne*O),W>0&&(this.pos[q]+=kt*ne*W,this.pos[q+1]+=Qt*ne*W,this.pos[q+2]+=Xt*ne*W),R>0){const tt=this.pos[q]-this.prevPos[q]-(this.pos[U]-this.prevPos[U]),ot=this.pos[q+1]-this.prevPos[q+1]-(this.pos[U+1]-this.prevPos[U+1]),ft=this.pos[q+2]-this.prevPos[q+2]-(this.pos[U+2]-this.prevPos[U+2]),St=tt*kt+ot*Qt+ft*Xt,yt=tt-St*kt,$=ot-St*Qt,pt=ft-St*Xt,gt=Math.hypot(yt,$,pt);if(gt>1e-9){const k=R*It,Pt=(gt<=k?1:k/gt)/j;O>0&&(this.pos[U]+=yt*Pt*O,this.pos[U+1]+=$*Pt*O,this.pos[U+2]+=pt*Pt*O),W>0&&(this.pos[q]-=yt*Pt*W,this.pos[q+1]-=$*Pt*W,this.pos[q+2]-=pt*Pt*W)}}}}const I=_===0||_===Math.floor(n/2);if(I)for(let A=0;A+1<e;A++){const N=this.invMass[A],U=this.invMass[A+1],O=N+U;if(O===0)continue;const z=A*3,V=(A+1)*3,H=.5*(this.pos[z]+this.pos[V]),q=.5*(this.pos[z+1]+this.pos[V+1]),at=.5*(this.pos[z+2]+this.pos[V+2]);if(!this.collider.query(H,q,at,f,0,this.hit))continue;const W=-this.hit.distance,j=this.hit.maxIndent??c,ht=l*(this.hit.softness??1),Et=Math.max(0,W-j),dt=.5*O,ct=ht>0?W/(1+ht/(dt*m)):W,It=Math.max(Et,ct);this.lambdaStep[A]+=It/O,this.lambdaStep[A+1]+=It/O,this.lambdaSub[A]+=It/O,this.lambdaSub[A+1]+=It/O;const At=N/O,kt=U/O;N>0&&(this.pos[z]+=this.hit.nx*It*At,this.pos[z+1]+=this.hit.ny*It*At,this.pos[z+2]+=this.hit.nz*It*At),U>0&&(this.pos[V]+=this.hit.nx*It*kt,this.pos[V+1]+=this.hit.ny*It*kt,this.pos[V+2]+=this.hit.nz*It*kt)}this.depths.fill(0);for(let A=0;A<e;A++){const N=this.invMass[A];if(N===0)continue;const U=A*3,O=this.pos[U],z=this.pos[U+1],V=this.pos[U+2];let H,q,at,W,j,ht,Et,dt,ct;if(I)if(this.collider.query(O,z,V,f,.008,this.hit)){if(this.cActive[A]=1,this.cPx[A]=O-this.hit.nx*this.hit.distance,this.cPy[A]=z-this.hit.ny*this.hit.distance,this.cPz[A]=V-this.hit.nz*this.hit.distance,this.cNx[A]=this.hit.nx,this.cNy[A]=this.hit.ny,this.cNz[A]=this.hit.nz,this.cVx[A]=this.hit.vx,this.cVy[A]=this.hit.vy,this.cVz[A]=this.hit.vz,this.cSoft[A]=this.hit.softness??1,this.cMaxInd[A]=this.hit.maxIndent??c,!this.aActive[A])this.aActive[A]=1,this.aPx[A]=this.cPx[A],this.aPy[A]=this.cPy[A],this.aPz[A]=this.cPz[A];else{_===0&&(this.aPx[A]+=this.hit.vx,this.aPy[A]+=this.hit.vy,this.aPz[A]+=this.hit.vz);const yt=(this.aPx[A]-this.cPx[A])*this.hit.nx+(this.aPy[A]-this.cPy[A])*this.hit.ny+(this.aPz[A]-this.cPz[A])*this.hit.nz;this.aPx[A]-=this.hit.nx*yt,this.aPy[A]-=this.hit.ny*yt,this.aPz[A]-=this.hit.nz*yt}if(this.hasBind&&this.hit.distance<-2*f&&this.ejectDeep(A,O,z,V)){this.cActive[A]=0,this.aActive[A]=0;continue}H=this.hit.distance,q=this.hit.nx,at=this.hit.ny,W=this.hit.nz,j=this.hit.vx,ht=this.hit.vy,Et=this.hit.vz,dt=this.cSoft[A],ct=this.cMaxInd[A]}else{this.cActive[A]=0,this.aActive[A]=0;continue}else{if(!this.cActive[A])continue;q=this.cNx[A],at=this.cNy[A],W=this.cNz[A],H=(O-this.cPx[A])*q+(z-this.cPy[A])*at+(V-this.cPz[A])*W,j=this.cVx[A],ht=this.cVy[A],Et=this.cVz[A],dt=this.cSoft[A],ct=this.cMaxInd[A]}if(H>=0)continue;const It=-H,At=l*dt,kt=Math.max(0,It-ct),Qt=At>0?It/(1+At/(N*m)):It,Xt=Math.max(kt,Qt);this.lambdaStep[A]+=Xt/N,this.lambdaSub[A]+=Xt/N;const ne=O+q*Xt,tt=z+at*Xt,ot=V+W*Xt,ft=Math.max(0,It-Xt);this.depths[A]=ft;const St=At>0?ft*N*m/At:0;if(this.aActive[A]){const yt=ne-this.aPx[A],$=tt-this.aPy[A],pt=ot-this.aPz[A],gt=yt*q+$*at+pt*W,k=yt-gt*q,Lt=$-gt*at,Pt=pt-gt*W,zt=Math.hypot(k,Lt,Pt),ut=u*(this.lambdaSub[A]+this.lambdaPrev[A]/n)*N;if(zt>1e-9&&ut>0&&zt<=ut)this.pos[U]=ne-k,this.pos[U+1]=tt-Lt,this.pos[U+2]=ot-Pt;else if(ut>0){const Kt=j/n,Mt=ht/n,Ct=Et/n,B=ne-this.prevPos[U]-Kt,L=tt-this.prevPos[U+1]-Mt,Y=ot-this.prevPos[U+2]-Ct,mt=B*q+L*at+Y*W,lt=B-mt*q,xt=L-mt*at,vt=Y-mt*W,et=Math.hypot(lt,xt,vt);let rt=ne,bt=tt,G=ot;if(et>1e-9){const nt=Math.min(1,ut/et);rt-=lt*nt,bt-=xt*nt,G-=vt*nt}this.pos[U]=rt,this.pos[U+1]=bt,this.pos[U+2]=G;const it=(rt-this.cPx[A])*q+(bt-this.cPy[A])*at+(G-this.cPz[A])*W;this.aPx[A]=rt-q*it,this.aPy[A]=bt-at*it,this.aPz[A]=G-W*it}else this.pos[U]=ne,this.pos[U+1]=tt,this.pos[U+2]=ot}else{const yt=Math.max(Xt,St),$=j/n,pt=ht/n,gt=Et/n,k=ne-this.prevPos[U]-$,Lt=tt-this.prevPos[U+1]-pt,Pt=ot-this.prevPos[U+2]-gt,zt=k*q+Lt*at+Pt*W,ut=k-zt*q,Kt=Lt-zt*at,Mt=Pt-zt*W,Ct=Math.hypot(ut,Kt,Mt),B=u*yt;if(Ct>1e-9&&B>0){const L=Ct<=B?1:B/Ct;this.pos[U]=ne-ut*L,this.pos[U+1]=tt-Kt*L,this.pos[U+2]=ot-Mt*L}else this.pos[U]=ne,this.pos[U+1]=tt,this.pos[U+2]=ot}}if(this.hasBind){const A=p/m;for(let N=0;N<e;N++){if(this.bPart[N]<0)continue;const U=this.invMass[N];if(U===0)continue;const O=N*3,z=this.pos[O]-this.bTarget[O],V=this.pos[O+1]-this.bTarget[O+1],H=this.pos[O+2]-this.bTarget[O+2],q=Math.hypot(z,V,H);if(q<=x)continue;const at=(q-x)/q*(U/(U+A));this.pos[O]-=z*at,this.pos[O+1]-=V*at,this.pos[O+2]-=H*at}}if(this.kGuideActive&&this.knotMeta){const A=1e-6/m;for(let N=this.knotMeta.coreStart;N<=this.knotMeta.coreEnd;N++){const U=this.invMass[N];if(U===0)continue;const O=N*3,z=U/(U+A);this.pos[O]-=(this.pos[O]-this.kGuide[O])*z,this.pos[O+1]-=(this.pos[O+1]-this.kGuide[O+1])*z,this.pos[O+2]-=(this.pos[O+2]-this.kGuide[O+2])*z}}if(this.knotMeta&&this.solveKnotPairs(),this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let N=this.knotMeta.coreStart;N<=this.knotMeta.coreEnd;N++){if(this.invMass[N]===0)continue;const U=N*3,O=this.pos[U]-this.kGuide[U],z=this.pos[U+1]-this.kGuide[U+1],V=this.pos[U+2]-this.kGuide[U+2],H=Math.hypot(O,z,V);if(H>3e-4){const q=3e-4/H;this.pos[U]=this.kGuide[U]+O*q,this.pos[U+1]=this.kGuide[U+1]+z*q,this.pos[U+2]=this.kGuide[U+2]+V*q}}const P=1/g;for(let A=0;A<e;A++){if(this.invMass[A]===0)continue;const N=A*3;this.vel[N]=(this.pos[N]-this.prevPos[N])*P*v,this.vel[N+1]=(this.pos[N+1]-this.prevPos[N+1])*P*v,this.vel[N+2]=(this.pos[N+2]-this.prevPos[N+2])*P*v}}for(let _=0;_+1<e;_++){const b=_*3,T=(_+1)*3,E=Math.hypot(this.pos[T]-this.pos[b],this.pos[T+1]-this.pos[b+1],this.pos[T+2]-this.pos[b+2]),R=this.restLen[_];this.tensions[_]=R>1e-9?Math.max(0,(E-R)/R):0}this.lambdaPrev.set(this.lambdaStep);{const _=n/(t*t),b=2*this.options.radius,T=this.particleCount;for(let E=0;E<T;E++){const R=this.lambdaPrev[E]*_;this.contactForce[E]=R;const C=E>0?this.restLen[E-1]:0,I=E<T-1?this.restLen[E]:0,A=(C>0&&I>0?.5*(C+I):C+I)*b;this.pressures[E]=A>1e-12?R/A:0}for(let E=0;E+1<T;E++)this.edgePress[E]=.5*(this.pressures[E]+this.pressures[E+1])}this.collider.endStep()}ejectDeep(t,e,n,s){let r=0,o=0,a=0,l=0,c=!1;for(const u of this.bindParts){const d=u.matrix.elements;let f=d[4],p=d[5],x=d[6];const g=Math.hypot(f,p,x)||1;f/=g,p/=g,x/=g;const m=e-d[12],y=n-d[13],S=s-d[14];let v=(m*f+y*p+S*x)/u.length;v=Math.max(0,Math.min(1,v));const M=d[12]+f*v*u.length,w=d[13]+p*v*u.length,_=d[14]+x*v*u.length,b=e-M,T=n-w,E=s-_,R=Math.hypot(b,T,E);if(R<1e-6)continue;const C=De(u,v),I=C-R;if(I>r){r=I;const P=(C+this.radius)/R;o=M+b*P,a=w+T*P,l=_+E*P,c=!0}}if(!c)return!1;const h=t*3;return this.pos[h]=o,this.pos[h+1]=a,this.pos[h+2]=l,!0}update(t=1/60){this.step(t)}positions(){return this.pos}invMasses(){return this.invMass}contactDepths(){return this.depths}edgeTensions(){return this.tensions}contactForces(){return this.contactForce}contactPressures(){return this.pressures}pressureSamples(){const t=[],e=new Wt,n=new D;for(let s=0;s<this.particleCount;s++){const r=this.pressures[s];if(!(r>0))continue;const o=this.bPart[s];if(o<0)continue;const a=this.bindParts[o];n.set(this.pos[s*3],this.pos[s*3+1],this.pos[s*3+2]).applyMatrix4(e.copy(a.matrix).invert()),t.push({part:a.name,t:Fe.clamp(n.y/a.length,0,1),theta:Math.atan2(n.z,n.x),pressurePa:r})}return t}edgePressures(){return this.edgePress}peakPressure(){let t=0;for(let e=0;e<this.pressures.length;e++)this.pressures[e]>t&&(t=this.pressures[e]);return t}maxStretch(){let t=0;for(let e=0;e<this.tensions.length;e++)this.tensions[e]>t&&(t=this.tensions[e]);return t}restLength(t){return this.restLen[t]}isPinned(t){return this.invMass[t]===0}solveKnotPairs(){const{pos:t,prevPos:e,invMass:n,radius:s}=this,r=this.knotMeta,o=this.options.knotFriction,a=o*Math.min(6,Math.exp(o*r.lockingPhi)),l=s*2,c=this.kA.length;for(let h=0;h<c;h++){const u=this.kA[h],d=this.kB[h],f=n[u],p=n[d],x=f+p;if(x===0)continue;const g=u*3,m=d*3;let y=t[m]-t[g],S=t[m+1]-t[g+1],v=t[m+2]-t[g+2],M=Math.hypot(y,S,v);if(M<1e-9)continue;let w=0;if(M>l+.02){this.kLatched[h]===1&&(this.kLatched[h]=0,this.knotSlipEvents++),this.kStick[h]=0;continue}if(M!==l){w=M<l?l-M:.002;const q=(M-l)/M*(M<l?.9:.5);if(t[g]+=y*q*(f/x),t[g+1]+=S*q*(f/x),t[g+2]+=v*q*(f/x),t[m]-=y*q*(p/x),t[m+1]-=S*q*(p/x),t[m+2]-=v*q*(p/x),this.kLambda[h]=Math.max(this.kLambda[h]*.95,w),y=t[m]-t[g],S=t[m+1]-t[g+1],v=t[m+2]-t[g+2],M=Math.hypot(y,S,v),M<1e-9)continue}const _=y/M,b=S/M,T=v/M,E=y*_+S*b+v*T,R=y-E*_,C=S-E*b,I=v-E*T;if(this.kLatched[h]===1){const q=R-this.kAnchor[h*3],at=C-this.kAnchor[h*3+1],W=I-this.kAnchor[h*3+2],j=Math.hypot(q,at,W),Et=.002+(this.kLock[h]===1?a:o)*this.kLambda[h];j<=Et?(t[g]+=q*(f/x),t[g+1]+=at*(f/x),t[g+2]+=W*(f/x),t[m]-=q*(p/x),t[m+1]-=at*(p/x),t[m+2]-=W*(p/x)):(this.kLatched[h]=0,this.kStick[h]=0,this.kSlip[h]+=Math.min(.05,j-Et),this.knotSlipEvents++);continue}const P=t[m]-e[m]-(t[g]-e[g]),A=t[m+1]-e[m+1]-(t[g+1]-e[g+1]),N=t[m+2]-e[m+2]-(t[g+2]-e[g+2]),U=P*_+A*b+N*T,O=P-U*_,z=A-U*b,V=N-U*T,H=Math.hypot(O,z,V);if(H>1e-9&&w>0){const q=o*w,at=H<=q?1:q/H,W=at/x;t[g]+=O*W*f,t[g+1]+=z*W*f,t[g+2]+=V*W*f,t[m]-=O*W*p,t[m+1]-=z*W*p,t[m+2]-=V*W*p,at>=1?(this.kStick[h]++,this.kStick[h]>=24&&(this.kLatched[h]=1,this.kAnchor[h*3]=R,this.kAnchor[h*3+1]=C,this.kAnchor[h*3+2]=I)):(this.kStick[h]=0,this.kSlip[h]+=H-q)}else this.kStick[h]=0}}knotReport(){const t=this.knotMeta;if(!t)return null;let e=0,n=0,s=0;for(let o=0;o<this.kA.length;o++)this.kLock[o]===1&&(e++,this.kLatched[o]===1&&n++),this.kSlip[o]>s&&(s=this.kSlip[o]);const r=this.knotSlipEvents>0?"slipping":e>0&&n===e?"locked":"friction-held";return{kind:t.kind,pairs:this.kA.length,lockingPairs:e,latchedLocking:n,maxSlipMm:Math.round(s*1e4)/10,coreStart:t.coreStart,coreEnd:t.coreEnd,state:r}}setParticleForce(t,e,n,s){const r=t*3;this.forces[r]=e,this.forces[r+1]=n,this.forces[r+2]=s}clearParticleForces(){this.forces.fill(0)}setFriction(t){this.options.friction=t}setSkinCompliance(t){this.options.skinCompliance=t}setTightness(t){this.targetTightness=t,this.cinchElapsed>=this.options.cinchDuration&&this.applyTightnessScale(t)}applyTightnessScale(t){this.currentTightness=t;for(let e=0;e<this.restLen.length;e++)this.restLen[e]=this.baseRestLen[e]*t;for(let e=0;e<this.bendRestLen.length;e++)this.bendRestLen[e]=this.baseBendRestLen[e]*t}dispose(){}solveDistance(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const h=t*3,u=e*3,d=this.pos[u]-this.pos[h],f=this.pos[u+1]-this.pos[h+1],p=this.pos[u+2]-this.pos[h+2],x=Math.hypot(d,f,p);if(x<1e-9)return;const m=(-(x-n)-s*r[o])/(c+s);r[o]+=m;const y=m/x;a>0&&(this.pos[h]-=d*y*a,this.pos[h+1]-=f*y*a,this.pos[h+2]-=p*y*a),l>0&&(this.pos[u]+=d*y*l,this.pos[u+1]+=f*y*l,this.pos[u+2]+=p*y*l)}}class Oi{constructor(t,e,n,s,r="div"){this.parent=t,this.object=e,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),Oi.nextNameID=Oi.nextNameID||0,this.$name.id=`lil-gui-name-${++Oi.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(t){return this._name=t,this.$name.textContent=t,this}onChange(t){return this._onChange=t,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(t=!0){return this.disable(!t)}disable(t=!0){return t===this._disabled?this:(this._disabled=t,this.domElement.classList.toggle("lil-disabled",t),this.$disable.toggleAttribute("disabled",t),this)}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(t){const e=this.parent.add(this.object,this.property,t);return e.name(this._name),this.destroy(),e}min(t){return this}max(t){return this}step(t){return this}decimals(t){return this}listen(t=!0){return this._listening=t,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const t=this.save();t!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=t}getValue(){return this.object[this.property]}setValue(t){return this.getValue()!==t&&(this.object[this.property]=t,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(t){return this.setValue(t),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class V1 extends Oi{constructor(t,e,n){super(t,e,n,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function ru(i){let t,e;return(t=i.match(/(#|0x)?([a-f0-9]{6})/i))?e=t[2]:(t=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?e=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(e=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),e?"#"+e:!1}const H1={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:ru,toHexString:ru},ta={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},G1={isPrimitive:!1,match:i=>Array.isArray(i)||ArrayBuffer.isView(i),fromHexString(i,t,e=1){const n=ta.fromHexString(i);t[0]=(n>>16&255)/255*e,t[1]=(n>>8&255)/255*e,t[2]=(n&255)/255*e},toHexString([i,t,e],n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return ta.toHexString(s)}},W1={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,t,e=1){const n=ta.fromHexString(i);t.r=(n>>16&255)/255*e,t.g=(n>>8&255)/255*e,t.b=(n&255)/255*e},toHexString({r:i,g:t,b:e},n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return ta.toHexString(s)}},X1=[H1,ta,G1,W1];function q1(i){return X1.find(t=>t.match(i))}class $1 extends Oi{constructor(t,e,n,s){super(t,e,n,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=q1(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=ru(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(t){if(this._format.isPrimitive){const e=this._format.fromHexString(t);this.setValue(e)}else this._format.fromHexString(t,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(t){return this._setValueFromHexString(t),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class nh extends Oi{constructor(t,e,n){super(t,e,n,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Y1 extends Oi{constructor(t,e,n,s,r,o){super(t,e,n,"lil-number"),this._initInput(),this.min(s),this.max(r);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(t){return this._decimals=t,this.updateDisplay(),this}min(t){return this._min=t,this._onUpdateMinMax(),this}max(t){return this._max=t,this._onUpdateMinMax(),this}step(t,e=!0){return this._step=t,this._stepExplicit=e,this}updateDisplay(){const t=this.getValue();if(this._hasSlider){let e=(t-this._min)/(this._max-this._min);e=Math.max(0,Math.min(e,1)),this.$fill.style.width=e*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?t:t.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},n=y=>{const S=parseFloat(this.$input.value);isNaN(S)||(this._snapClampSetValue(S+y),this.$input.value=this.getValue())},s=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y)*-1))},r=y=>{this._inputFocused&&(y.preventDefault(),n(this._step*this._normalizeMouseWheel(y)))};let o=!1,a,l,c,h,u;const d=5,f=y=>{a=y.clientX,l=c=y.clientY,o=!0,h=this.getValue(),u=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",x)},p=y=>{if(o){const S=y.clientX-a,v=y.clientY-l;Math.abs(v)>d?(y.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(S)>d&&x()}if(!o){const S=y.clientY-c;u-=S*this._step*this._arrowKeyMultiplier(y),h+u>this._max?u=this._max-h:h+u<this._min&&(u=this._min-h),this._snapClampSetValue(h+u)}c=y.clientY},x=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",x)},g=()=>{this._inputFocused=!0},m=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",e),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",m)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const t=(m,y,S,v,M)=>(m-y)/(S-y)*(M-v)+v,e=m=>{const y=this.$slider.getBoundingClientRect();let S=t(m,y.left,y.right,this._min,this._max);this._snapClampSetValue(S)},n=m=>{this._setDraggingStyle(!0),e(m.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=m=>{e(m.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,a,l;const c=m=>{m.preventDefault(),this._setDraggingStyle(!0),e(m.touches[0].clientX),o=!1},h=m=>{m.touches.length>1||(this._hasScrollBar?(a=m.touches[0].clientX,l=m.touches[0].clientY,o=!0):c(m),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d))},u=m=>{if(o){const y=m.touches[0].clientX-a,S=m.touches[0].clientY-l;Math.abs(y)>Math.abs(S)?c(m):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d))}else m.preventDefault(),e(m.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),p=400;let x;const g=m=>{if(Math.abs(m.deltaX)<Math.abs(m.deltaY)&&this._hasScrollBar)return;m.preventDefault();const S=this._normalizeMouseWheel(m)*this._step;this._snapClampSetValue(this.getValue()+S),this.$input.value=this.getValue(),clearTimeout(x),x=setTimeout(f,p)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(t,e="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",t),document.body.classList.toggle("lil-dragging",t),document.body.classList.toggle(`lil-${e}`,t)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(t){let{deltaX:e,deltaY:n}=t;return Math.floor(t.deltaY)!==t.deltaY&&t.wheelDelta&&(e=0,n=-t.wheelDelta/120,n*=this._stepExplicit?1:10),e+-n}_arrowKeyMultiplier(t){let e=this._stepExplicit?1:10;return t.shiftKey?e*=10:t.altKey&&(e/=10),e}_snap(t){let e=0;return this._hasMin?e=this._min:this._hasMax&&(e=this._max),t-=e,t=Math.round(t/this._step)*this._step,t+=e,t=parseFloat(t.toPrecision(15)),t}_clamp(t){return t<this._min&&(t=this._min),t>this._max&&(t=this._max),t}_snapClampSetValue(t){this.setValue(this._clamp(this._snap(t)))}get _hasScrollBar(){const t=this.parent.root.$children;return t.scrollHeight>t.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class K1 extends Oi{constructor(t,e,n,s){super(t,e,n,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(t){return this._values=Array.isArray(t)?t:Object.values(t),this._names=Array.isArray(t)?t:Object.keys(t),this.$select.replaceChildren(),this._names.forEach(e=>{const n=document.createElement("option");n.textContent=e,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const t=this.getValue(),e=this._values.indexOf(t);return this.$select.selectedIndex=e,this.$display.textContent=e===-1?t:this._names[e],this}}class J1 extends Oi{constructor(t,e,n){super(t,e,n,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var Z1=`.lil-gui {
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
}`;function j1(i){const t=document.createElement("style");t.innerHTML=i;const e=document.querySelector("head link[rel=stylesheet], head style");e?document.head.insertBefore(t,e):document.head.appendChild(t)}let Rp=!1;class Ku{constructor({parent:t,autoPlace:e=t===void 0,container:n,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=t,this.root=t?t.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),l&&this.domElement.classList.add("lil-allow-touch-styles"),!Rp&&a&&(j1(Z1),Rp=!0),n?n.appendChild(this.domElement):e&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(t,e,n,s,r){if(Object(n)===n)return new K1(this,t,e,n);const o=t[e];switch(typeof o){case"number":return new Y1(this,t,e,n,s,r);case"boolean":return new V1(this,t,e);case"string":return new J1(this,t,e);case"function":return new nh(this,t,e)}console.error(`gui.add failed
	property:`,e,`
	object:`,t,`
	value:`,o)}addColor(t,e,n=1){return new $1(this,t,e,n)}addFolder(t){const e=new Ku({parent:this,title:t});return this.root._closeFolders&&e.close(),e}load(t,e=!0){return t.controllers&&this.controllers.forEach(n=>{n instanceof nh||n._name in t.controllers&&n.load(t.controllers[n._name])}),e&&t.folders&&this.folders.forEach(n=>{n._title in t.folders&&n.load(t.folders[n._title])}),this}save(t=!0){const e={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof nh)){if(n._name in e.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);e.controllers[n._name]=n.save()}}),t&&this.folders.forEach(n=>{if(n._title in e.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);e.folders[n._title]=n.save()}),e}open(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(t){this._closed!==t&&(this._closed=t,this._callOnOpenClose(this))}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const e=this.$children.clientHeight;this.$children.style.height=e+"px",this.domElement.classList.add("lil-transition");const n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const s=t?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!t),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(t){return this._title=t,this.$title.textContent=t,this}reset(t=!0){return(t?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(t){return this._onChange=t,this}_callOnChange(t){this.parent&&this.parent._callOnChange(t),this._onChange!==void 0&&this._onChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(t){this.parent&&this.parent._callOnFinishChange(t),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onOpenClose(t){return this._onOpenClose=t,this}_callOnOpenClose(t){this.parent&&this.parent._callOnOpenClose(t),this._onOpenClose!==void 0&&this._onOpenClose.call(this,t)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(t=>t.destroy())}controllersRecursive(){let t=Array.from(this.controllers);return this.folders.forEach(e=>{t=t.concat(e.controllersRecursive())}),t}foldersRecursive(){let t=Array.from(this.folders);return this.folders.forEach(e=>{t=t.concat(e.foldersRecursive())}),t}}const dg="3d-tie-sim-lang",Ae={zh:{htmlLang:"zh-CN",pageTitle:"3D 绳索物理仿真器",appTitle:"3D 绳索物理仿真",appSubtitle:"XPBD 软体皮肤接触与张力模拟",quickDemosTitle:"快速展示预设",presets:{forearmCrisscross:"左前臂交叉绑",wristsFigure8:"双腕 8 字绑",thighsFigure8:"双腿 8 字绑",torsoHelix:"躯干螺旋绑",futomomoPreset:"太股缚",shinjuPreset:"真珠缚",takatekotePreset:"高手小手缚",hishiPreset:"龟甲缚",mermaidPreset:"人鱼缚",ebiPreset:"海老缚",hogtiePreset:"驷马缚（组合）"},resetCamera:"重置视角",controlsHint:"拖拽关节调姿势 · 空白处左键旋转 · 右键平移 · 滚轮缩放",tensionLegendTitle:"绳索张力热力图（应变）",tensionLow:"0% 松弛",tensionMid:"4% 中等",tensionHigh:"8%+ 高张力",pressureLegendTitle:"绳索压力热力图（接触压力）",pressureLow:"0 kPa 低压",pressureMid:"≈4.9 kPa 中等",pressureHigh:"9.8 kPa+ 高压",collisionWarningTitle:"肢体穿透警告",knotTitle:"绳结状态",knotStates:{locked:"已锁定","friction-held":"摩擦保持",slipping:"正在滑脱"},romTitle:"剩余活动范围",reportTitle:"验证报告",report:{overallOk:"总体：通过",overallNote:"总体：有注意事项",overallWarn:"总体：有警告",pressure:"峰值压力 {peak} kPa（{band}）",pressureZone:"历史压力峰值区 {part}：{peak} kPa（累积剂量 {dose} kPa·s）",knotLocked:"绳结 {kind}：已锁定（{latched}/{locking}）",knotFriction:"绳结 {kind}：仅摩擦保持，最大滑移 {slip} mm",knotSlipping:"绳结 {kind}：正在滑脱，最大滑移 {slip} mm",knotNone:"无收尾绳结：仅靠摩擦与绑附保持",penetration:"最大压入深度 {mm} mm",tie:"连接约束：最差残余 {mm} mm（共 {count} 条）",selfCollision:"自碰撞：{a} ↔ {b} · {mm} mm",noRopes:"当前没有绳索",pressureBands:{light:"轻压带",comfort:"舒适带","above-comfort":"超出舒适带",discomfort:"不适带",high:"过高"}},romNone:"当前无约束限制（90° 内）",guiTitle:"仿真参数控制",folders:{wrap:"缠绕设置（需重建绳索）",cloth:"布料模拟（Cloth）",physics:"物理参数（实时生效）",pose:"人体姿态调整",softTissue:"软组织实验体（代码生成躯干）",perTurn:"逐圈调节（仅单部位螺旋）",pathEdit:"路径编辑（自定义绑法）",nodeInspector:"当前节点",spanInspector:"当前段（跨部位）"},labels:{pattern:"缠绕模式",knot:"收尾绳结",part:"目标部位",turns:"缠绕圈数",from:"起始位置",to:"结束位置",interference:"预紧过盈量",crossFlip:"交叉方向翻转",turnPos:"第 %d 圈位置",turnTight:"第 %d 圈松紧",enablePerTurn:"启用逐圈调节",resetPerTurn:"重置为等距等紧",disablePerTurn:"关闭逐圈调节",ropeRadius:"绳索半径",rebuild:"重建绳索",addRope:"追加一条绳索 (多部位叠加)",clearRopes:"清空所有绳索",tightness:"收紧倍率",friction:"摩擦系数",skinSoftness:"皮肤柔软度",showTension:"显示张力热力图",showPressure:"显示压力热力图",pressureMapMode:"历史压力图（上身）",clothPreset:"布料服装",clothDenier:"丝袜丹尼尔 (D)",clothSheen:"应变光泽/变薄",demoCorset:"演示：束腰布带 + 绳索耦合",measureRom:"测量剩余活动范围",validateReport:"生成验证报告",raiseArm:"预设：抬起左臂",wristsFront:"预设：双手前伸",resetPose:"重置默认姿态",showJointHandles:"显示关节拖拽控件",bodyMode:"躯体来源",tissueTool:"鼠标交互工具",tissueView:"表面可视化",tissueRadius:"作用半径 (m)",tissueStiffness:"软组织弹性刚度",tissueDamping:"阻尼（越低越晃）",tissueBulge:"挤压溢出隆起",tissueCreep:"粘弹性残余勒痕",torsoBust:"体型：胸部丰满度",torsoWaist:"体型：腰围倍率",torsoHips:"体型：臀围倍率",torsoThigh:"体型：大腿围倍率",jiggleImpulse:"一键晃动测试（施加脉冲）",resetTissue:"重置软组织与残痕",gpuCompute:"启用 GPU 加速（WebGPU 计算）",gpuStatus:"当前 GPU 后端",targetFps:"目标帧率 / 物理频率",fpsReadout:"实时帧率",pathEditorOn:"路径编辑模式",pathAddMode:"加点模式",newPath:"新建路径",customPath:"自定义绑法库",buildCustom:"添加到场景",decomposeCopy:"当前预设转编辑副本",deleteCustom:"删除所选绑法",exportPath:"导出所选 (.json)",importPath:"导入绑法 (.json)",pathName:"保存名称",saveToLibrary:"保存编辑结果到库",nodePart:"部位",nodeT:"轴向位置 t",nodeTheta:"环绕角 θ (°)",nodeLift:"抬升 lift",nodeTight:"收紧倍率",deleteNode:"删除节点",insertMidpoint:"段中点插点",addTurn:"本段加一圈",reverseSegment:"反转本段绕向",spanSlack:"跨越段松弛",spanTie:"注册连接带",spanCinch:"连接带收紧",pathUndo:"撤销",pathRedo:"重做"},tooltips:{pattern:"选择绳索的缠绕几何路径",knot:"在绳尾拼接模板绳结（仅单部位螺旋缠绕）：云雀结较弱、双半结最牢",part:"单部位缠绕模式下绑定的身体部位",turns:"沿目标部位缠绕的圈数",from:"沿骨骼轴向的起始比例 (0~0.9)",to:"沿骨骼轴向的结束比例 (0.1~1.0)",interference:"绳索初始半径缩减量（米），越大勒得越紧",crossFlip:"镜像交叉缚/龟甲缚的对角走向，翻转交叉处谁在上（仅交叉缚与龟甲缚）",perTurn:"逐圈设置螺旋每圈的轴向位置与松紧倍率（1=全局过盈量）；改圈数/起止后点重置。需重建绳索",ropeRadius:"绳索横截面半径（米）",tightness:"实时缩放绳索静止长度（<1 更紧，>1 更松）",friction:"绳索与皮肤表面的静/动摩擦系数",skinSoftness:"皮肤法向柔顺度，越大勒痕越深",showTension:"按每段绳索应变率显示蓝-绿-红张力热力图",showPressure:"按每段绳索对身体的接触压力显示蓝-绿-红压力热力图（红色 = 9.8 kPa 以上）",showJointHandles:"在 3D 人物关节上显示可拖拽控件，用鼠标直接拖动调整姿势",pathEditor:"手动编辑绳索路径：拖动橙色节点改走向，加点模式下点击身体落点；编辑中的绳暂停模拟",decomposeCopy:"把当前预设（螺旋/交叉/龟甲/真珠等单部位绑法）反解为可编辑的路径副本并存入库"},pathEditor:{hint:`正在编辑：{name}（已暂停模拟）
拖动橙色节点改路径；加点模式下点击身体落点；长按节点后滚轮微调 t，Alt+滚轮调 θ`,newPathName:"自定义路径",copySuffix:"副本"},patterns:{crisscross:"交叉缠绕 (Crisscross)",helix:"螺旋缠绕 (Helix)",figure8_wrists:"双腕 8 字绑 (Figure-8 Wrists)",figure8_thighs:"双腿 8 字绑 (Figure-8 Thighs)",figure8_shins:"双踝 8 字绑 (Figure-8 Ankles)",torso_harness:"躯干交叉束缚 (Torso Harness)",arms_torso:"双臂+躯干连绑 (Arms & Torso)",futomomo:"太股缚 (Futomomo)",shinju:"真珠缚 (Shinju)",takatekote:"高手小手缚 (TK)",hishi:"龟甲缚 (Hishi)",mermaid:"人鱼缚 (Mermaid)",ebi:"海老缚（虾缚）"},knots:{none:"无结（仅重叠收尾）",lark:"云雀结 (Lark’s Head)",hitch:"半结锁 (Half Hitch)",hitch2:"双半结锁 (Two Half Hitches)"},parts:{torso:"躯干",upperArmL:"左上臂",forearmL:"左前臂",upperArmR:"右上臂",forearmR:"右前臂",thighL:"左大腿",shinL:"左小腿",thighR:"右大腿",shinR:"右小腿"},clothPresets:{none:"无布料（纯白模）",corset_band:"束腰/裹胸布带 (Corset)",skirt_wrap:"裹身短裙 (Skirt Wrap)",stockings:"丝袜（紧身）"},pressureMapModes:{off:"关",peak:"峰值",dose:"剂量"},bodyModes:{vrm_soft:"VRM 1:1 细分软组织版（推荐）",vrm:"VRM 原版白模",procedural:"代码生成参数化人台（可调体型）"},tissueTools:{drag:"拖拽皮肤（拉扯+回弹）",poke:"按压皮肤（凹陷+溢出+残痕）",off:"关闭（仅旋转视角）"},tissueViews:{clay:"白模 + 勒痕着暗/微红",softness:"皮下软度/厚度热图",crease:"压痕(红) / 溢出隆起(青)"},targetFpsModes:{60:"60 FPS（标准省电）",120:"120 FPS（高刷丝滑）"},poseKeys:{shoulderL:"左肩外展",shoulderL_fwd:"左肩前屈",elbowL:"左肘弯曲",shoulderL_rot:"左肩旋转（+内旋）",elbowL_rot:"左前臂旋转（+旋前）",shoulderR:"右肩外展",shoulderR_fwd:"右肩前屈",elbowR:"右肘弯曲",shoulderR_rot:"右肩旋转（+内旋）",elbowR_rot:"右前臂旋转（+旋前）",hipL:"左髋屈曲",hipL_abd:"左髋外展（+）/内收",kneeL:"左膝弯曲",hipL_rot:"左髋旋转（+内旋）",hipR:"右髋屈曲",hipR_abd:"右髋外展（+）/内收",kneeR:"右膝弯曲",hipR_rot:"右髋旋转（+内旋）",spine:"脊柱前倾"},jointHandles:{spine:"胸部 · 拖动调整脊柱前倾",shoulderL:"左肘 · 只调左肩外展（蓝点）",shoulderL_fwd:"左肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowL:"左腕 · 拖动弯曲左肘",shoulderR:"右肘 · 只调右肩外展（蓝点）",shoulderR_fwd:"右肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowR:"右腕 · 拖动弯曲右肘",hipL:"左膝 · 只调左髋屈曲（蓝点）",hipL_abd:"左髋外展 · 只调外展/内收（蓝点，膝旁）",kneeL:"左踝 · 拖动弯曲左膝",hipR:"右膝 · 只调右髋屈曲（蓝点）",hipR_abd:"右髋外展 · 只调外展/内收（蓝点，膝旁）",kneeR:"右踝 · 拖动弯曲右膝",shoulderL_rot:"左肩旋转 · 绕上臂轴拖动（紫点）",shoulderR_rot:"右肩旋转 · 绕上臂轴拖动（紫点）",elbowL_rot:"左前臂旋转 · 绕前臂轴拖动（紫点）",elbowR_rot:"右前臂旋转 · 绕前臂轴拖动（紫点）",hipL_rot:"左髋旋转 · 绕大腿轴拖动（紫点）",hipR_rot:"右髋旋转 · 绕大腿轴拖动（紫点）"}},en:{htmlLang:"en",pageTitle:"3D Tie Simulator",appTitle:"3D Tie Physics Simulator",appSubtitle:"XPBD Soft-Skin Contact & Tension",quickDemosTitle:"Showcase Presets",presets:{forearmCrisscross:"Forearm Crisscross",wristsFigure8:"Figure-8 Wrists",thighsFigure8:"Figure-8 Thighs",torsoHelix:"Torso Helix",futomomoPreset:"Futomomo",shinjuPreset:"Shinju",takatekotePreset:"Takatekote (TK)",hishiPreset:"Hishi",mermaidPreset:"Mermaid Tie",ebiPreset:"Ebi (Shrimp)",hogtiePreset:"Hogtie (Combo)"},resetCamera:"Reset View",controlsHint:"Drag joints to pose · Orbit: Left-drag · Pan: Right-drag · Zoom: Scroll",tensionLegendTitle:"Rope Tension Heatmap (Strain)",tensionLow:"0% Slack",tensionMid:"4% Medium",tensionHigh:"8%+ High",pressureLegendTitle:"Rope Pressure Heatmap (Contact Pressure)",pressureLow:"0 kPa Low",pressureMid:"≈4.9 kPa Medium",pressureHigh:"9.8 kPa+ High",collisionWarningTitle:"Limb Penetration Warning",knotTitle:"Knot Status",knotStates:{locked:"Locked","friction-held":"Friction-held",slipping:"Slipping"},romTitle:"Remaining Range of Motion",reportTitle:"Validation Report",report:{overallOk:"Overall: Pass",overallNote:"Overall: Notes",overallWarn:"Overall: Warnings",pressure:"Peak pressure {peak} kPa ({band})",pressureZone:"Historical peak zone {part}: {peak} kPa (dose {dose} kPa·s)",knotLocked:"Knot {kind}: locked ({latched}/{locking})",knotFriction:"Knot {kind}: friction-held only, max slip {slip} mm",knotSlipping:"Knot {kind}: slipping, max slip {slip} mm",knotNone:"No finishing knot: held by friction and binding only",penetration:"Max indentation {mm} mm",tie:"Connector ties: worst residual {mm} mm ({count} ties)",selfCollision:"Self-collision: {a} ↔ {b} · {mm} mm",noRopes:"No ropes in the scene",pressureBands:{light:"light",comfort:"comfort band","above-comfort":"above comfort",discomfort:"discomfort band",high:"high"}},romNone:"No constraint limits movement (within 90°)",guiTitle:"XPBD Tie Simulator",folders:{wrap:"Wrap (requires rebuild)",cloth:"Cloth Simulation",physics:"Physics (live)",pose:"Pose",softTissue:"Soft Tissue Lab (Procedural Torso)",perTurn:"Per-turn tuning (single-part helix only)",pathEdit:"Path Editor (Custom Bindings)",nodeInspector:"Selected Node",spanInspector:"Selected Span (cross-part)"},labels:{pattern:"Pattern",knot:"Finishing Knot",part:"Body Part",turns:"Turns",from:"Start (from)",to:"End (to)",interference:"Interference (m)",crossFlip:"Flip crossing direction",turnPos:"Turn %d position",turnTight:"Turn %d tightness",enablePerTurn:"Enable per-turn tuning",resetPerTurn:"Reset to even spacing",disablePerTurn:"Disable per-turn tuning",ropeRadius:"Rope Radius (m)",rebuild:"Rebuild Rope",addRope:"Add Rope (Multi-Part)",clearRopes:"Clear All Ropes",tightness:"Tightness Scale",friction:"Friction",skinSoftness:"Skin Softness",showTension:"Tension Heatmap",showPressure:"Pressure Heatmap",pressureMapMode:"Pressure Map (on body)",clothPreset:"Garment",clothDenier:"Stocking Denier (D)",clothSheen:"Strain Sheen/Thinning",demoCorset:"Demo: Cinched Corset + Rope",measureRom:"Measure Remaining ROM",validateReport:"Build Validation Report",raiseArm:"Demo: Raise Left Arm",wristsFront:"Demo: Wrists Front",resetPose:"Reset Pose",showJointHandles:"Show Joint Handles",bodyMode:"Body Source",tissueTool:"Surface Tool",tissueView:"Surface Shading",tissueRadius:"Tool Radius (m)",tissueStiffness:"Tissue Stiffness",tissueDamping:"Tissue Damping",tissueBulge:"Volume Bulge",tissueCreep:"Viscoelastic Creep",torsoBust:"Shape: Bust",torsoWaist:"Shape: Waist",torsoHips:"Shape: Hips",torsoThigh:"Shape: Thighs",jiggleImpulse:"Jiggle Test Impulse",resetTissue:"Reset Tissue & Creases",gpuCompute:"GPU Compute (WebGPU)",gpuStatus:"Active GPU Backend",targetFps:"Target Frame Rate",fpsReadout:"Live FPS",pathEditorOn:"Path Edit Mode",pathAddMode:"Add-Point Mode",newPath:"New Path",customPath:"Custom Binding Library",buildCustom:"Add to Scene",decomposeCopy:"Edit a Copy of Current Preset",deleteCustom:"Delete Selected Binding",exportPath:"Export Selected (.json)",importPath:"Import Binding (.json)",pathName:"Save Name",saveToLibrary:"Save Edited Path to Library",nodePart:"Part",nodeT:"Axial position t",nodeTheta:"Wrap angle θ (°)",nodeLift:"Lift",nodeTight:"Tightness ×",deleteNode:"Delete Node",insertMidpoint:"Insert Midpoint",addTurn:"Add a Turn Here",reverseSegment:"Reverse Segment Winding",spanSlack:"Span slack",spanTie:"Register Tie",spanCinch:"Tie cinch",pathUndo:"Undo",pathRedo:"Redo"},tooltips:{pattern:"Geometric wrapping pattern around the body",knot:"Template knot spliced onto the rope tail (single-part helix only): lark’s head is weaker, two half hitches lock hardest",part:"Target body segment for single-part patterns",turns:"Number of turns along the segment",from:"Normalized start position along segment (0–0.9)",to:"Normalized end position along segment (0.1–1.0)",interference:"Radial pre-tension offset in meters",crossFlip:"Mirror the diagonals of crisscross / hishi, flipping which strand crosses on top (those two patterns only)",perTurn:"Per-turn axial position and tightness multiplier for the helix (1 = global interference). Reset after changing turns or span. Requires rebuild",ropeRadius:"Cross-sectional rope radius in meters",tightness:"Live rest-length multiplier (<1 tighter, >1 looser)",friction:"Surface friction between rope and skin",skinSoftness:"Skin compliance; higher values produce deeper indentation",showTension:"Color rope segments by strain (blue → green → red)",showPressure:"Color rope segments by contact pressure on the body (red = 9.8 kPa and above)",showJointHandles:"Show draggable 3D joint handles on the character for direct posing",pathEditor:"Edit a rope path by hand: drag the orange nodes, or click the body in add-point mode. The rope being edited is paused",decomposeCopy:"Decompose the current preset (single-part patterns: helix, crisscross, hishi, shinju…) into an editable path copy and save it to the library"},pathEditor:{hint:`Editing: {name} (simulation paused)
Drag the orange nodes to reshape; in add-point mode, click the body to drop a point; long-press a node, then wheel = t, Alt+wheel = θ`,newPathName:"Custom path",copySuffix:"copy"},patterns:{crisscross:"Crisscross",helix:"Helix",figure8_wrists:"Figure-8 Wrists",figure8_thighs:"Figure-8 Thighs",figure8_shins:"Figure-8 Ankles",torso_harness:"Torso Harness",arms_torso:"Arms & Torso",futomomo:"Futomomo",shinju:"Shinju",takatekote:"Takatekote (TK)",hishi:"Hishi (Tortoiseshell)",mermaid:"Mermaid Tie",ebi:"Ebi (Shrimp Tie)"},knots:{none:"None (overlap only)",lark:"Lark’s Head",hitch:"Half Hitch",hitch2:"Two Half Hitches"},parts:{torso:"Torso",upperArmL:"Left Upper Arm",forearmL:"Left Forearm",upperArmR:"Right Upper Arm",forearmR:"Right Forearm",thighL:"Left Thigh",shinL:"Left Shin",thighR:"Right Thigh",shinR:"Right Shin"},clothPresets:{none:"None (Base Mesh Only)",corset_band:"Corset Band",skirt_wrap:"Skirt Wrap",stockings:"Stockings (tight)"},pressureMapModes:{off:"Off",peak:"Peak",dose:"Dose"},bodyModes:{vrm_soft:"VRM 1:1 Subdivided Soft-Tissue (Recommended)",vrm:"VRM Original Base Mesh",procedural:"Procedural Parametric Mannequin"},tissueTools:{drag:"Drag Skin (Shear + Bounce)",poke:"Poke Skin (Indent + Bulge + Creep)",off:"Off (Orbit Only)"},tissueViews:{clay:"Clay + Crease AO / Tint",softness:"Subcutaneous Softness Map",crease:"Compression (Red) / Bulge (Cyan)"},targetFpsModes:{60:"60 FPS (Standard)",120:"120 FPS (High Refresh)"},poseKeys:{shoulderL:"L Shoulder Abduct",shoulderL_fwd:"L Shoulder Forward",elbowL:"L Elbow Bend",shoulderL_rot:"L Shoulder Rotation (+internal)",elbowL_rot:"L Forearm Rotation (+pronation)",shoulderR:"R Shoulder Abduct",shoulderR_fwd:"R Shoulder Forward",elbowR:"R Elbow Bend",shoulderR_rot:"R Shoulder Rotation (+internal)",elbowR_rot:"R Forearm Rotation (+pronation)",hipL:"L Hip Flex",hipL_abd:"L Hip Abduct (+)/Adduct",kneeL:"L Knee Bend",hipL_rot:"L Hip Rotation (+internal)",hipR:"R Hip Flex",hipR_abd:"R Hip Abduct (+)/Adduct",kneeR:"R Knee Bend",hipR_rot:"R Hip Rotation (+internal)",spine:"Spine Bend"},jointHandles:{spine:"Chest · Drag to bend spine",shoulderL:"L Elbow · L shoulder abduction only (blue)",shoulderL_fwd:"L Shoulder Flexion only (blue, beside elbow)",elbowL:"L Wrist · Drag to bend L elbow",shoulderR:"R Elbow · R shoulder abduction only (blue)",shoulderR_fwd:"R Shoulder Flexion only (blue, beside elbow)",elbowR:"R Wrist · Drag to bend R elbow",hipL:"L Knee · L hip flexion only (blue)",hipL_abd:"L Hip Abduction only (blue, beside knee)",kneeL:"L Ankle · Drag to bend L knee",hipR:"R Knee · R hip flexion only (blue)",hipR_abd:"R Hip Abduction only (blue, beside knee)",kneeR:"R Ankle · Drag to bend R knee",shoulderL_rot:"L Shoulder Rotation · Drag around the upper arm (violet)",shoulderR_rot:"R Shoulder Rotation · Drag around the upper arm (violet)",elbowL_rot:"L Forearm Rotation · Drag around the forearm (violet)",elbowR_rot:"R Forearm Rotation · Drag around the forearm (violet)",hipL_rot:"L Hip Rotation · Drag around the thigh (violet)",hipR_rot:"R Hip Rotation · Drag around the thigh (violet)"}}};function Q1(){try{const i=window.localStorage.getItem(dg);if(i==="zh"||i==="en")return i}catch{}return"zh"}function tT(i){try{window.localStorage.setItem(dg,i)}catch{}}const eT={slack:1.05,tie:!1,cinch:1},Pp=1200;function Ql(i,t){return i.spans?.[t]??eT}function ou(i,t,e,n,s,r){const o=Math.max(.005,De(i,t)+n+s),a=t*i.length;return i.name==="torso"?r.set(o*1.32*Math.cos(e),a,o*.92*Math.sin(e)):r.set(o*Math.cos(e),a,o*Math.sin(e)),r}function au(i,t,e){const n=Fe.clamp(t.y/i.length,0,1);let s,r;if(i.name==="torso"){const a=t.x/1.32,l=t.z/.92;s=Math.atan2(l,a),r=Math.hypot(a,l)}else s=Math.atan2(t.z,t.x),r=Math.hypot(t.x,t.z);const o=Math.max(0,(r-De(i,n)-e)/e);return{t:n,theta:s,lift:o}}function Vo(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function Ys(i,t,e,n,s,r,o){const a=Vo(i,t.part),l=t.lift*e+(s?-n*(t.tight??1):r);return ou(a,t.t,t.theta,e,l,o),o.applyMatrix4(a.matrix)}function lu(i,t,e,n,s){const r=[],o=[];let a=[],l=[],c=null;const h=(u,d,f)=>{f&&r.length>0||(r.push(u),o.push(d))};for(let u=0;u<t.nodes.length-1;u++){const d=t.nodes[u],f=t.nodes[u+1],p=u===0;if(d.part===f.part){const x=Vo(i,d.part),g=[],m=[];let y=0,S=0;for(;;){const v=d.t+(f.t-d.t)*y,M=d.theta+(f.theta-d.theta)*y,w=d.lift+(f.lift-d.lift)*y,_=(d.tight??1)+((f.tight??1)-(d.tight??1))*y,b=s+w*e,T=w*e-t.interference*_;if(g.push(ou(x,v,M,e,b,new D)),m.push(ou(x,v,M,e,T,new D)),y>=1)break;const E=De(x,v)+e,R=(f.t-d.t)*x.length,C=(f.theta-d.theta)*E*(x.name==="torso"?1.1:1),I=Math.hypot(R,C),P=I>1e-9?n/I:1;if(y=Math.min(1,y+Math.max(.002,P)),++S>4e3)break}for(let v=0;v<g.length;v++)h(g[v].clone().applyMatrix4(x.matrix),m[v].clone().applyMatrix4(x.matrix),!p&&v===0);l=g,a=m,c=x}else{const x=Ql(t,u),g=Ys(i,d,e,t.interference,!1,s,new D),m=Ys(i,f,e,t.interference,!1,s,new D),y=Ys(i,d,e,t.interference,!0,s,new D),S=Ys(i,f,e,t.interference,!0,s,new D),v=Cp(g,m,x.slack,n),M=Cp(y,S,1+(x.slack-1)*.35,n),w=Math.floor(Math.min(v.length,M.length)/3);for(let _=0;_<w;_++){const b=new D().fromArray(v,_*3),T=new D().fromArray(M,_*3);h(b,T,!p&&_===0)}l=[],a=[],c=null}}return{resting:r,tight:o,tailLocalTight:a,tailLocalRest:l,tailPart:c}}function Cp(i,t,e,n){const s=i.distanceTo(t);if(s<1e-6)return new Float32Array([i.x,i.y,i.z,t.x,t.y,t.z]);const r=s*Math.max(1,e);let o=(r-s)*.6;const a=[],l=c=>{const h=i.clone().add(t).multiplyScalar(.5);h.y-=c;const u=[],d=40;for(let f=0;f<=d;f++){const p=f/d,x=new D().copy(i).multiplyScalar((1-p)*(1-p)).addScaledVector(h,2*(1-p)*p).addScaledVector(t,p*p);u.push(x)}return u};for(let c=0;c<5;c++){a.length=0,a.push(...l(o));let h=0;for(let u=1;u<a.length;u++)h+=a[u].distanceTo(a[u-1]);if(Math.abs(h-r)<.002||h<1e-9)break;o*=r/h}return Jn(a,n)}function nT(i,t,e,n,s=2e-4){if(t.nodes.length<2)throw new Error("RopePath needs at least 2 nodes");let r=lu(i,t,e,n,s);if(r.resting.length>Pp){const f=n*(r.resting.length/Pp);r=lu(i,t,e,f,s)}{const f=[];for(let p=0;p<r.tight.length;p++)(p===0||p===r.tight.length-1||r.tight[p].distanceTo(r.tight[f[f.length-1]])>1e-6)&&f.push(p);f.length<r.tight.length&&(r={...r,resting:f.map(p=>r.resting[p]),tight:f.map(p=>r.tight[p])})}const o=f=>{const p=new Float32Array(f.length*3);return f.forEach((x,g)=>{p[g*3]=x.x,p[g*3+1]=x.y,p[g*3+2]=x.z}),p},a=[];for(const f of t.nodes){const p=Vo(i,f.part);a.includes(p)||a.push(p)}const l=Vo(i,t.nodes[0].part),c=Vo(i,t.nodes[t.nodes.length-1].part);let h,u=r.resting,d=r.tight;if(t.knot&&t.knot!=="none"&&r.tailPart&&r.tailLocalTight.length>4){const f=r.tailPart.matrix.clone().invert(),p=d.map(w=>w.clone().applyMatrix4(f)),x=u.map(w=>w.clone().applyMatrix4(f)),g=t.nodes[t.nodes.length-1],m=t.nodes[t.nodes.length-2],y=Math.abs(g.theta-m.theta);Math.abs(g.t-m.t)*r.tailPart.length;const S={from:Math.min(m.t,g.t),to:Math.max(m.t,g.t),turns:Math.max(1,y/(Math.PI*2)),interference:t.interference},v=cg(r.tailPart,S,t.knot,e,n,p,x),M=r.tailPart.matrix;d=v.tight.map(w=>w.clone().applyMatrix4(M)),u=v.rest.map(w=>w.clone().applyMatrix4(M)),h=v.meta}return{restingWorld:o(u),tightWorld:o(d),startPart:l,endPart:c,parts:a,knot:h}}function iT(i,t,e,n=.01){const s=lu(i,t,e,n,2e-4),r=new Float32Array(s.tight.length*3);return s.tight.forEach((o,a)=>{r[a*3]=o.x,r[a*3+1]=o.y,r[a*3+2]=o.z}),r}function Lp(i,t){const e=[];return i.version!==1&&e.push(`unsupported version ${i.version}`),(!Array.isArray(i.nodes)||i.nodes.length<2)&&e.push("needs at least 2 nodes"),i.nodes?.forEach((n,s)=>{n.part||e.push(`node ${s}: missing part`),n.t>=0&&n.t<=1||e.push(`node ${s}: t ${n.t} outside [0,1]`),n.lift>=0||e.push(`node ${s}: negative lift`),Number.isFinite(n.theta)||e.push(`node ${s}: theta not finite`)}),i.interference>=0||e.push("negative interference"),e}function sT(i){for(const t of i.nodes)t.t=Fe.clamp(t.t,0,1),t.lift=Math.max(0,t.lift)}function Rs(i){return JSON.parse(JSON.stringify(i))}function rT(i,t,e,n){const s=t.pattern??"helix";if(s==="futomomo"||s==="mermaid"||s.startsWith("figure8"))throw new Error(`pattern "${s}" cannot be decomposed into a single-chain path`);const r=hg(i,t,e,n),o=r.startPart,a=o.matrix.clone().invert(),l=2e-4,c=[];for(let x=0;x<r.restingWorld.length;x+=3)c.push(new D(r.restingWorld[x],r.restingWorld[x+1],r.restingWorld[x+2]).applyMatrix4(a));const h=[];let u=0,d=0;c.forEach((x,g)=>{const m=au(o,x,e);if(g===0)d=m.theta;else{let S=m.theta-u;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;d+=S}u=m.theta;const y=Math.max(0,m.lift-l/e);h.push({part:o.name,t:m.t,theta:d,lift:y,tight:1})});let f=.0015,p=h;for(let x=0;x<8&&(p=oT(h,c,f),!(p.length<=40));x++)f*=1.6;return{version:1,name:"",nodes:p,knot:t.knot&&t.knot!=="none"?t.knot:"none",interference:t.interference}}function oT(i,t,e){if(t.length<=2)return i;const n=new Uint8Array(t.length);n[0]=1,n[t.length-1]=1;const s=[[0,t.length-1]],r=new D,o=new D;for(;s.length>0;){const[l,c]=s.pop();r.subVectors(t[c],t[l]);const h=r.length();let u=0,d=-1;for(let f=l+1;f<c;f++){o.subVectors(t[f],t[l]);const p=h>1e-9?o.cross(r).length()/h:o.length();o.subVectors(t[f],t[l]),p>u&&(u=p,d=f)}d>=0&&u>e&&(n[d]=1,s.push([l,d],[d,c]))}const a=[];for(let l=0;l<i.length;l++)n[l]&&a.push(i[l]);return a}const Ip=["crisscross","helix","figure8_wrists","figure8_thighs","figure8_shins","torso_harness","arms_torso","futomomo","shinju","takatekote","hishi","mermaid","ebi"],Dp=["none","corset_band","skirt_wrap","stockings"],aT=[20,40,80,120],Np=["off","peak","dose"],Fp=["none","lark","hitch","hitch2"],Up=["vrm_soft","vrm","procedural"],Bp=["drag","poke","off"],Op=["clay","softness","crease"],kp=["60","120"];function ji(i,t,e){const n={};for(const s of t)n[e[s]??s]=s;i.options(n)}function lT(i,t,e,n="zh"){const s=new Ku({title:Ae[n].guiTitle}),r=[],o=s.addFolder(Ae[n].folders.softTissue),a=o.add(i,"bodyMode",Up).onChange(e.onBodyModeChange),l=o.add(i,"gpuCompute").onChange(e.onTissueParamChange),c=o.add(i,"targetFps",kp).onChange(e.onTissueParamChange),h=o.add(i,"gpuStatus").disable(),u=o.add(i,"fpsReadout").disable(),d=o.add(i,"tissueTool",Bp).onChange(e.onTissueParamChange),f=o.add(i,"tissueView",Op).onChange(e.onTissueParamChange),p=o.add(i,"tissueRadius",.025,.14,.005).onChange(e.onTissueParamChange),x=o.add(i,"tissueStiffness",.25,2,.05).onChange(e.onTissueParamChange),g=o.add(i,"tissueDamping",.05,.8,.02).onChange(e.onTissueParamChange),m=o.add(i,"tissueBulge",0,1.5,.05).onChange(e.onTissueParamChange),y=o.add(i,"tissueCreep",0,2,.05).onChange(e.onTissueParamChange),S=o.add(i,"torsoBust",.5,1.6,.05).onChange(e.onTorsoShapeChange),v=o.add(i,"torsoWaist",.75,1.35,.05).onChange(e.onTorsoShapeChange),M=o.add(i,"torsoHips",.75,1.35,.05).onChange(e.onTorsoShapeChange),w=o.add(i,"torsoThigh",.75,1.35,.05).onChange(e.onTorsoShapeChange),_=o.add({jiggleImpulse:e.onJiggleImpulse},"jiggleImpulse"),b=o.add({resetTissue:e.onResetTissue},"resetTissue"),T=s.addFolder(Ae[n].folders.wrap),E=T.add(i,"pattern",Ip);E.onChange(()=>e.onPatternChange());const R=T.add(i,"knot",Fp);R.onChange(()=>e.onRebuild());const C=T.add(i,"part",t),I=T.add(i,"turns",1,8,1);I.onChange(()=>H());const P=T.add(i,"from",0,.9,.01),A=T.add(i,"to",.1,1,.01),N=T.add(i,"interference",0,.006,5e-4),U=T.add(i,"crossFlip").onChange(()=>e.onRebuild()),O=T.addFolder(Ae[n].folders.perTurn),z=[],V=Ot=>{const Z=Math.max(1,Math.round(i.turns)),Me=i.turnTight;i.turnPos=Array.from({length:Z},(Ve,En)=>i.from+(i.to-i.from)*((En+.5)/Z)),i.turnTight=Array.from({length:Z},(Ve,En)=>Ot&&Me[En]!==void 0?Me[En]:1)};function H(){for(const En of z)En.destroy();z.length=0;const Ot=Ae[Ns],Z=Math.round(i.turns);if(i.turnPos.length!==Z||i.turnTight.length!==Z||Z<1)return;const Me=i.turnPos,Ve=i.turnTight;for(let En=0;En<Z;En++)z.push(O.add(Me,String(En),.02,.98,.005).name(Ot.labels.turnPos.replace("%d",String(En+1))),O.add(Ve,String(En),0,2,.05).name(Ot.labels.turnTight.replace("%d",String(En+1))))}const q=O.add({enablePerTurn(){V(!1),H(),e.onRebuild()}},"enablePerTurn"),at=O.add({resetPerTurn(){V(!0),H(),e.onRebuild()}},"resetPerTurn"),W=O.add({disablePerTurn(){i.turnPos=[],i.turnTight=[],H(),e.onRebuild()}},"disablePerTurn"),j=T.add(i,"ropeRadius",.002,.012,.001),ht=T.add({rebuild:e.onRebuild},"rebuild"),Et=T.add({addRope:e.onAddRope},"addRope"),dt=T.add({clearRopes:e.onClearRopes},"clearRopes"),ct=T.add({measureRom:e.onMeasureRom},"measureRom"),It=T.add({validateReport:e.onValidate},"validateReport"),At=s.addFolder(Ae[n].folders.cloth),kt=At.add(i,"clothPreset",Dp).onChange(e.onClothChange),Qt=At.add(i,"clothDenier",aT).onChange(e.onClothChange),Xt=At.add(i,"clothSheen",0,1,.05).onChange(e.onDisplayChange),ne=At.add({demoCorset:e.onDemoCorset},"demoCorset"),tt=s.addFolder(Ae[n].folders.physics),ot=tt.add(i,"tightness",.7,1.05,.005).onChange(e.onSimParamChange),ft=tt.add(i,"friction",0,1.2,.05).onChange(e.onSimParamChange),St=tt.add(i,"skinSoftness",0,3,.1).onChange(e.onSimParamChange),yt=tt.add(i,"showTension").onChange(e.onDisplayChange),$=tt.add(i,"showPressure").onChange(e.onDisplayChange),pt=tt.add(i,"pressureMapMode",Np).onChange(e.onDisplayChange),gt=s.addFolder(Ae[n].folders.pose),k=gt.add(i,"showJointHandles").onChange(e.onDisplayChange);r.push(k);const Lt=[];for(const Ot of Object.keys(i.pose)){const Z=Jr[Ot]??{min:-1.6,max:1.6},Me=gt.add(i.pose,Ot,Z.min,Z.max,.01);Lt.push({key:Ot,ctrl:Me}),r.push(Me)}const Pt=gt.add({raiseArm(){i.pose.shoulderL=.6,i.pose.shoulderL_fwd=.5,i.pose.elbowL=1;for(const Ot of Lt)Ot.ctrl.updateDisplay()}},"raiseArm"),zt=gt.add({wristsFront(){for(const Ot of Object.keys(i.pose))i.pose[Ot]=0;i.pose.shoulderL=.05,i.pose.shoulderL_fwd=.75,i.pose.elbowL=1.15,i.pose.shoulderR=.05,i.pose.shoulderR_fwd=.75,i.pose.elbowR=1.15;for(const Ot of Lt)Ot.ctrl.updateDisplay()}},"wristsFront"),ut=gt.add({reset(){for(const Ot of Object.keys(i.pose))i.pose[Ot]=0;i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45;for(const Ot of Lt)Ot.ctrl.updateDisplay()}},"reset"),Kt="silkcord.customPaths.v1";let Mt=(()=>{try{const Ot=localStorage.getItem(Kt);if(!Ot)return[];const Z=JSON.parse(Ot);return Array.isArray(Z)?Z.filter(Me=>Lp(Me).length===0):[]}catch{return[]}})();const Ct=()=>{try{localStorage.setItem(Kt,JSON.stringify(Mt))}catch{}},B=s.addFolder(Ae[n].folders.pathEdit),L=B.add(i,"pathEditorOn").onChange(Ot=>e.onTogglePathEditor(Ot)),Y=B.add(i,"pathAddMode").onChange(Ot=>e.onPathAddMode(Ot)),mt=B.add({newPath:e.onNewCustomPath},"newPath"),lt=B.add({decomposeCopy:e.onDecomposeCopy},"decomposeCopy");let xt;const vt=()=>{const Ot=Mt.map(Me=>Me.name);Ot.includes(i.customPathName)||(i.customPathName=Ot[0]??"");const Z={};for(const Me of Ot)Z[Me]=Me;xt.options(Ot.length>0?Z:{"":""}),xt.updateDisplay()};xt=B.add(i,"customPathName",[""]);const et=()=>Mt.find(Ot=>Ot.name===i.customPathName),rt=B.add({buildCustom(){const Ot=et();Ot&&e.onBuildCustomPath(Rs(Ot))}},"buildCustom"),bt=B.add({deleteCustom(){Mt=Mt.filter(Ot=>Ot.name!==i.customPathName),Ct(),vt()}},"deleteCustom"),G=B.add({exportPath(){const Ot=et();if(!Ot)return;const Z=URL.createObjectURL(new Blob([JSON.stringify(Ot,null,1)],{type:"application/json"})),Me=document.createElement("a");Me.href=Z,Me.download=`${Ot.name}.ropepath.json`,Me.click(),URL.revokeObjectURL(Z)}},"exportPath"),it=document.createElement("input");it.type="file",it.accept=".json,application/json",it.style.display="none",document.body.appendChild(it);const nt=Ot=>{const Z=Rs(Ot),Me=Mt.findIndex(Ve=>Ve.name===Z.name);Me>=0?Mt[Me]=Z:Mt.push(Z),i.customPathName=Z.name,Ct(),vt()};it.addEventListener("change",async()=>{const Ot=it.files?.[0];if(it.value="",!!Ot)try{const Z=JSON.parse(await Ot.text());Lp(Z).length===0&&nt(Z)}catch{}});const Rt=B.add({importPath(){it.click()}},"importPath"),Tt=B.add(i,"pathNameField"),_t=B.add({saveToLibrary:e.onPathSaveRequest},"saveToLibrary"),qt=B.add({pathUndo:e.onPathUndo},"pathUndo"),re=B.add({pathRedo:e.onPathRedo},"pathRedo");vt();const wt=B.addFolder(Ae[n].folders.nodeInspector),Yt=wt.add(i,"nodePartLabel").disable(),ie=wt.add(i,"nodeT",0,1,.005).onChange(()=>e.onPathNodeEdit({t:i.nodeT})),Ft=wt.add(i,"nodeThetaDeg",-2880,2880,1).onChange(()=>e.onPathNodeEdit({theta:i.nodeThetaDeg*Math.PI/180})),pe=wt.add(i,"nodeLift",0,3,.05).onChange(()=>e.onPathNodeEdit({lift:i.nodeLift})),Pe=wt.add(i,"nodeTight",0,2,.05).onChange(()=>e.onPathNodeEdit({tight:i.nodeTight})),Nn=wt.add({deleteNode:e.onPathDeleteNode},"deleteNode"),us=wt.add({insertMidpoint:e.onPathInsertMidpoint},"insertMidpoint"),ds=wt.add({addTurn:e.onPathAddTurn},"addTurn"),nc=wt.add({reverseSegment:e.onPathReverseSegment},"reverseSegment"),Ds=B.addFolder(Ae[n].folders.spanInspector),ro=Ds.add(i,"spanSlack",1,1.3,.01).onChange(()=>e.onPathSpanEdit({slack:i.spanSlack})),Si=Ds.add(i,"spanTie").onChange(()=>e.onPathSpanEdit({tie:i.spanTie})),ir=Ds.add(i,"spanCinch",.7,1,.01).onChange(()=>e.onPathSpanEdit({cinch:i.spanCinch})),oo=[L,Y,xt,Tt,Yt,ie,Ft,pe,Pe,ro,Si,ir];r.push(...oo),r.push(E,R,C,I,P,A,N,U,q,at,W,j,kt,Qt,Xt,ot,ft,St,yt,$,pt,a,l,c,h,u,d,f,p,x,g,m,y,S,v,M,w);let Ns=n,Fs=null,ao=!1;const sr=Ot=>{Ns=Ot;const Z=Ae[Ot];s.title(Z.guiTitle),T.title(Z.folders.wrap),At.title(Z.folders.cloth),tt.title(Z.folders.physics),gt.title(Z.folders.pose),o.title(Z.folders.softTissue),a.name(Z.labels.bodyMode),l.name(Z.labels.gpuCompute),c.name(Z.labels.targetFps),h.name(Z.labels.gpuStatus),u.name(Z.labels.fpsReadout),d.name(Z.labels.tissueTool),f.name(Z.labels.tissueView),p.name(Z.labels.tissueRadius),x.name(Z.labels.tissueStiffness),g.name(Z.labels.tissueDamping),m.name(Z.labels.tissueBulge),y.name(Z.labels.tissueCreep),S.name(Z.labels.torsoBust),v.name(Z.labels.torsoWaist),M.name(Z.labels.torsoHips),w.name(Z.labels.torsoThigh),_.name(Z.labels.jiggleImpulse),b.name(Z.labels.resetTissue),E.name(Z.labels.pattern),R.name(Z.labels.knot),C.name(Z.labels.part),I.name(Z.labels.turns),P.name(Z.labels.from),A.name(Z.labels.to),N.name(Z.labels.interference),U.name(Z.labels.crossFlip),O.title(Z.folders.perTurn),q.name(Z.labels.enablePerTurn),at.name(Z.labels.resetPerTurn),W.name(Z.labels.disablePerTurn),j.name(Z.labels.ropeRadius),ht.name(Z.labels.rebuild),Et.name(Z.labels.addRope),dt.name(Z.labels.clearRopes),ct.name(Z.labels.measureRom),It.name(Z.labels.validateReport),kt.name(Z.labels.clothPreset),Qt.name(Z.labels.clothDenier),Xt.name(Z.labels.clothSheen),ne.name(Z.labels.demoCorset),ot.name(Z.labels.tightness),ft.name(Z.labels.friction),St.name(Z.labels.skinSoftness),yt.name(Z.labels.showTension),$.name(Z.labels.showPressure),pt.name(Z.labels.pressureMapMode),ji(pt,Np,Z.pressureMapModes),Pt.name(Z.labels.raiseArm),zt.name(Z.labels.wristsFront),ut.name(Z.labels.resetPose),k.name(Z.labels.showJointHandles),B.title(Z.folders.pathEdit),wt.title(Z.folders.nodeInspector),Ds.title(Z.folders.spanInspector),L.name(Z.labels.pathEditorOn),Y.name(Z.labels.pathAddMode),mt.name(Z.labels.newPath),lt.name(Z.labels.decomposeCopy),xt.name(Z.labels.customPath),rt.name(Z.labels.buildCustom),bt.name(Z.labels.deleteCustom),G.name(Z.labels.exportPath),Rt.name(Z.labels.importPath),Tt.name(Z.labels.pathName),_t.name(Z.labels.saveToLibrary),qt.name(Z.labels.pathUndo),re.name(Z.labels.pathRedo),Yt.name(Z.labels.nodePart),ie.name(Z.labels.nodeT),Ft.name(Z.labels.nodeTheta),pe.name(Z.labels.nodeLift),Pe.name(Z.labels.nodeTight),Nn.name(Z.labels.deleteNode),us.name(Z.labels.insertMidpoint),ds.name(Z.labels.addTurn),nc.name(Z.labels.reverseSegment),ro.name(Z.labels.spanSlack),Si.name(Z.labels.spanTie),ir.name(Z.labels.spanCinch),L.domElement.title=Z.tooltips.pathEditor,lt.domElement.title=Z.tooltips.decomposeCopy,ji(E,Ip,Z.patterns),ji(R,Fp,Z.knots),ji(C,[...Fs??t],Z.parts),ao?C.disable():C.enable(),ji(kt,Dp,Z.clothPresets),ji(a,Up,Z.bodyModes),ji(d,Bp,Z.tissueTools),ji(f,Op,Z.tissueViews),ji(c,kp,Z.targetFpsModes);for(const Me of Lt)Me.ctrl.name(Z.poseKeys[Me.key]??Me.key);E.domElement.title=Z.tooltips.pattern,R.domElement.title=Z.tooltips.knot,C.domElement.title=Z.tooltips.part,I.domElement.title=Z.tooltips.turns,P.domElement.title=Z.tooltips.from,A.domElement.title=Z.tooltips.to,N.domElement.title=Z.tooltips.interference,U.domElement.title=Z.tooltips.crossFlip,O.domElement.title=Z.tooltips.perTurn,j.domElement.title=Z.tooltips.ropeRadius,ot.domElement.title=Z.tooltips.tightness,ft.domElement.title=Z.tooltips.friction,St.domElement.title=Z.tooltips.skinSoftness,yt.domElement.title=Z.tooltips.showTension,$.domElement.title=Z.tooltips.showPressure,k.domElement.title=Z.tooltips.showJointHandles,H()};return sr(n),{gui:s,setLang:sr,updateDisplay:()=>{for(const Ot of r)Ot.updateDisplay();for(const Ot of z)Ot.updateDisplay()},updateGpuStatusDisplay:()=>{h.updateDisplay(),u.updateDisplay()},setPartConstraints:(Ot,Z)=>{Fs=Ot,ao=Z,sr(Ns)},setTorsoShapeEnabled:Ot=>{for(const Z of[S,v,M,w])Ot?Z.enable():Z.disable()},addCustomPath:Ot=>{nt(Ot)},setEditorSelection:(Ot,Z)=>{const Me=Ae[Ns];if(Z&&Ot.nodeIndex>=0&&Ot.nodeIndex<Z.nodes.length){const Ve=Z.nodes[Ot.nodeIndex];i.nodePartLabel=Me.parts[Ve.part]??Ve.part,i.nodeT=Ve.t,i.nodeThetaDeg=Ve.theta*180/Math.PI,i.nodeLift=Ve.lift,i.nodeTight=Ve.tight??1}if(Z&&Ot.segmentIndex>=0&&Ot.segmentIndex<Z.nodes.length-1){const Ve=Ql(Z,Ot.segmentIndex);i.spanSlack=Ve.slack,i.spanTie=Ve.tie,i.spanCinch=Ve.cinch}!i.pathNameField&&Z&&(i.pathNameField=Z.name);for(const Ve of oo)Ve.updateDisplay()}}}const cT={futomomoPreset:"futomomo",shinjuPreset:"shinju",takatekotePreset:"takatekote",hishiPreset:"hishi",mermaidPreset:"mermaid",ebiPreset:"ebi"},zp=["forearmCrisscross","wristsFigure8","thighsFigure8","torsoHelix","futomomoPreset","shinjuPreset","takatekotePreset","hishiPreset","mermaidPreset","ebiPreset","hogtiePreset"];function hT(i,t){for(const n of Object.keys(i.pose))i.pose[n]=0;const e=cT[t];if(e){const n=ag[e];i.pattern=e,i.part=n.fixedPart??n.allowedParts?.[0]??i.part,n.turns!==void 0&&(i.turns=n.turns),n.from!==void 0&&(i.from=n.from),n.to!==void 0&&(i.to=n.to),Object.assign(i.pose,lg(n,i.part));return}switch(t){case"hogtiePreset":i.pose.shoulderL=-.05,i.pose.shoulderR=-.05,i.pose.shoulderL_fwd=-.5,i.pose.shoulderR_fwd=-.5,i.pose.shoulderL_rot=.3,i.pose.shoulderR_rot=.3,i.pose.elbowL=2,i.pose.elbowR=2,i.pose.hipL=.25,i.pose.hipR=.25,i.pose.kneeL=2,i.pose.kneeR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"forearmCrisscross":i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45,i.pattern="crisscross",i.part="forearmL",i.turns=3,i.from=.2,i.to=.8;break;case"wristsFigure8":i.pose.shoulderL=-.2,i.pose.shoulderL_fwd=.5,i.pose.shoulderL_rot=.5,i.pose.elbowL=2,i.pose.shoulderR=-.2,i.pose.shoulderR_fwd=.5,i.pose.shoulderR_rot=.5,i.pose.elbowR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"thighsFigure8":i.pose.hipL=-.12,i.pose.hipR=-.12,i.pattern="figure8_thighs",i.part="thighL",i.turns=3,i.from=.25,i.to=.75;break;case"torsoHelix":i.pose.shoulderL=.45,i.pose.shoulderR=.45,i.pattern="helix",i.part="torso",i.turns=4,i.from=.15,i.to=.85;break}}function uT(i,t,e){let n=i,s="forearmCrisscross",r=t?"tension":null,o=null;const a=document.createElement("div");a.className="hud-top-left";const l=document.createElement("div");l.className="hud-card";const c=document.createElement("div");c.className="hud-header";const h=document.createElement("div"),u=document.createElement("h1");u.className="hud-title";const d=document.createElement("p");d.className="hud-subtitle",h.append(u,d);const f=document.createElement("div");f.className="lang-switch";const p=document.createElement("button");p.type="button",p.className="lang-btn",p.textContent="中文",p.addEventListener("click",()=>e.onLangChange("zh"));const x=document.createElement("button");x.type="button",x.className="lang-btn",x.textContent="EN",x.addEventListener("click",()=>e.onLangChange("en")),f.append(p,x),c.append(h,f);const g=document.createElement("p");g.className="hud-section-label",g.style.marginTop="10px";const m=document.createElement("div");m.className="preset-grid";const y=new Map;for(const ct of zp){const It=document.createElement("button");It.type="button",It.className="preset-btn",It.addEventListener("click",()=>e.onSelectPreset(ct)),m.appendChild(It),y.set(ct,It)}l.append(c,g,m),a.appendChild(l);const S=document.createElement("div");S.className="hud-bottom-left";const v=document.createElement("div");v.className="tension-legend";const M=document.createElement("div");M.className="hud-section-label",M.style.marginBottom="2px";const w=document.createElement("div");w.className="tension-bar";const _=document.createElement("div");_.className="tension-ticks";const b=document.createElement("span"),T=document.createElement("span"),E=document.createElement("span");_.append(b,T,E),v.append(M,w,_);const R=document.createElement("div");R.className="hud-toolbar";const C=document.createElement("span");C.className="hud-controls-hint";const I=document.createElement("button");I.type="button",I.className="hud-action-btn",I.addEventListener("click",e.onResetCamera),R.append(C,I);const P=document.createElement("div");P.className="hidden",P.style.cssText="background:rgba(160,30,30,0.88);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let A=null;const N=document.createElement("div");N.className="hidden",N.style.cssText="color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let U=null;const O=document.createElement("div");O.className="hidden",O.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let z=null;const V=document.createElement("div");V.className="hidden",V.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let H=null;const q=document.createElement("div");q.className="hidden",q.style.cssText="background:rgba(146,64,14,0.92);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;",S.append(P,N,O,V,q,v,R),document.body.append(a,S);function at(){H?(q.classList.remove("hidden"),q.textContent=H):(q.classList.add("hidden"),q.textContent="")}function W(){z&&z.length>0?(V.classList.remove("hidden"),V.textContent=`${Ae[n].reportTitle}
${z.join(`
`)}`):V.classList.add("hidden")}function j(){U&&U.length>0?(O.classList.remove("hidden"),O.textContent=`${Ae[n].romTitle}
${U.join(`
`)}`):O.classList.add("hidden")}function ht(){const ct=Ae[n];if(A){N.classList.remove("hidden");const It=A.state==="locked"?"rgba(24,110,52,0.88)":A.state==="slipping"?"rgba(160,30,30,0.88)":"rgba(150,105,20,0.88)";N.style.background=It;const At=ct.knots[A.kind]??A.kind,kt=ct.knotStates[A.state]??A.state;N.textContent=`🪢 ${ct.knotTitle}: ${At} · ${kt} (${A.latchedLocking}/${A.lockingPairs})`+(A.maxSlipMm>.05?` · max slip ${A.maxSlipMm.toFixed(1)} mm`:"")}else N.classList.add("hidden")}function Et(){const ct=Ae[n];if(o){P.classList.remove("hidden");const It=At=>ct.parts[At]??At;P.textContent=`⚠ ${ct.collisionWarningTitle}: ${It(o.a)} ↔ ${It(o.b)} · ${o.depthMm.toFixed(0)} mm`}else P.classList.add("hidden")}function dt(){const ct=Ae[n];document.documentElement.lang=ct.htmlLang,document.title=ct.pageTitle,u.textContent=ct.appTitle,d.textContent=ct.appSubtitle,p.classList.toggle("active",n==="zh"),x.classList.toggle("active",n==="en"),g.textContent=ct.quickDemosTitle;for(const It of zp){const At=y.get(It);At.textContent=ct.presets[It],At.classList.toggle("active",s===It)}v.classList.toggle("hidden",r===null),r==="pressure"?(M.textContent=ct.pressureLegendTitle,b.textContent=ct.pressureLow,T.textContent=ct.pressureMid,E.textContent=ct.pressureHigh):(M.textContent=ct.tensionLegendTitle,b.textContent=ct.tensionLow,T.textContent=ct.tensionMid,E.textContent=ct.tensionHigh),C.textContent=ct.controlsHint,I.textContent=ct.resetCamera,Et(),ht(),j(),W()}return dt(),{setLang(ct){ct!==n&&(n=ct,dt())},setActivePreset(ct){s=ct,dt()},setTensionVisible(ct){r=ct?"tension":r==="tension"?null:r,dt()},setPressureVisible(ct){r=ct?"pressure":r==="pressure"?null:r,dt()},setCollisionWarning(ct){o=ct,Et()},setKnotStatus(ct){A=ct,ht()},setRomReport(ct){U=ct,j()},setValidationReport(ct){z=ct,W()},setEditorHint(ct){H=ct,at()},destroy(){a.remove(),S.remove()}}}const dT=[{id:"spine",controlBone:"J_Bip_C_Spine",endBone:"J_Bip_C_UpperChest"},{id:"shoulderL",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm"},{id:"shoulderL_fwd",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_LowerArm",offset:[0,0,.095]},{id:"elbowL",controlBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand"},{id:"shoulderR",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm"},{id:"shoulderR_fwd",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_LowerArm",offset:[0,0,.095]},{id:"elbowR",controlBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand"},{id:"hipL",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg"},{id:"hipL_abd",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",baseBone:"J_Bip_L_LowerLeg",offset:[.095,0,0]},{id:"kneeL",controlBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot"},{id:"hipR",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg"},{id:"hipR_abd",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",baseBone:"J_Bip_R_LowerLeg",offset:[.095,0,0]},{id:"kneeR",controlBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot"}],fT=3718648,pT=10980346,mT=16498468,gT=16347926,_T=[{id:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",baseBone:"J_Bip_L_LowerArm",partName:"upperArmL",offset:[0,.075,0]},{id:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",baseBone:"J_Bip_R_LowerArm",partName:"upperArmR",offset:[0,.075,0]},{id:"elbowL_rot",boneName:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_Hand",partName:"forearmL",offset:[0,0,.095]},{id:"elbowR_rot",boneName:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_Hand",partName:"forearmR",offset:[0,0,.095]},{id:"hipL_rot",boneName:"J_Bip_L_UpperLeg",baseBone:"J_Bip_L_LowerLeg",partName:"thighL",offset:[0,0,.105]},{id:"hipR_rot",boneName:"J_Bip_R_UpperLeg",baseBone:"J_Bip_R_LowerLeg",partName:"thighR",offset:[0,0,.105]}];function xT(i){const{scene:t,camera:e,domElement:n,orbitControls:s,body:r,pose:o,onPoseChange:a}=i;let l=i.initialLang,c=!0,h=null,u=null,d=null,f=null,p=0,x=0,g=!1;const m=450,y=new ri;y.name="JointControlHandles",t.add(y);const S=new js(.042,12,12),v=new js(.017,16,16),M=new Lu(.022,.028,24),w=new qn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),_=[],b=[],T=new Map,E=[...dT.map(tt=>({spec:tt,baseColor:fT})),..._T.map(tt=>({spec:{id:tt.id,controlBone:tt.boneName,endBone:tt.baseBone},twist:tt,baseColor:pT}))];for(const{spec:tt,twist:ot,baseColor:ft}of E){const St=new ri,yt=new qn({color:ft,transparent:!0,opacity:.78,depthTest:!1,depthWrite:!1}),$=new qn({color:16777215,transparent:!0,opacity:.65,side:Wn,depthTest:!1,depthWrite:!1}),pt=new Ue(S,w);pt.renderOrder=997;const gt=new Ue(v,yt);gt.renderOrder=999;const k=new Ue(M,$);k.renderOrder=998,St.add(pt,k,gt),y.add(St);const Lt={spec:tt,twist:ot,baseColor:ft,group:St,hitMesh:pt,dotMesh:gt,ringMesh:k,dotMat:yt,ringMat:$};_.push(Lt),b.push(pt),T.set(pt,Lt)}const R=document.createElement("div");R.className="joint-tooltip",R.style.display="none",document.body.appendChild(R);const C=new Bu,I=new Zt,P=new Gn,A=new D,N=new D,U=new D,O=new jt,z=new D;let V=null;const H=tt=>((tt+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function q(tt,ot){return z.copy(ot).sub(tt.axisOrigin),Math.atan2(z.dot(tt.v),z.dot(tt.u))}function at(tt){const ot=tt.twist,ft=Uw(ot.id),St=r.parts.find(ut=>ut.name===ot.partName);if(!ft||!St)return;const yt=r.getBoneWorldPosition(ot.boneName,new D),$=new D(0,1,0).transformDirection(St.matrix).normalize(),pt=tt.group.position,gt=pt.clone().sub(yt);gt.addScaledVector($,-gt.dot($)),gt.lengthSq()<1e-8&&gt.set(1,0,0),gt.normalize();const k=new D().crossVectors($,gt).normalize(),Lt={x:new D(1,0,0),y:new D(0,1,0),z:new D(0,0,1)}[ft.axis];r.getBoneWorldQuaternion(ot.boneName,O);const Pt=Lt.clone().applyQuaternion(O),zt=Math.sign(Pt.dot($))||1;V={axisOrigin:yt,axisDir:$,u:gt,v:k,startAngle:0,startValue:o[ot.id]??0,signFactor:zt/ft.sign},V.startAngle=q(V,pt),P.setFromNormalAndCoplanarPoint($,yt)}function W(tt,ot){const ft=n.getBoundingClientRect();I.x=(tt-ft.left)/ft.width*2-1,I.y=-((ot-ft.top)/ft.height)*2+1}function j(tt,ot,ft){const St=Ae[l].jointHandles;R.textContent=St[tt.spec.id]??tt.spec.id,R.style.left=`${ot+14}px`,R.style.top=`${ft+14}px`,R.style.display="block"}function ht(){R.style.display="none"}const Et=new D;function dt(tt){const ot=Ae[l].jointHandles,ft=(o[tt.spec.id]??0)*180/Math.PI;R.textContent=`${ot[tt.spec.id]??tt.spec.id} · ${ft.toFixed(0)}°`,Et.copy(tt.group.position).project(e);const St=n.getBoundingClientRect();R.style.left=`${St.left+(Et.x+1)/2*St.width+14}px`,R.style.top=`${St.top+(1-Et.y)/2*St.height+14}px`,R.style.display="block"}function ct(){for(const tt of _)tt===u||tt===d?(tt.dotMat.color.setHex(gT),tt.dotMat.opacity=1,tt.ringMat.opacity=.95,tt.group.scale.setScalar(1.32)):tt===h?(tt.dotMat.color.setHex(mT),tt.dotMat.opacity=.95,tt.ringMat.opacity=.9,tt.group.scale.setScalar(1.25)):(tt.dotMat.color.setHex(tt.baseColor),tt.dotMat.opacity=.78,tt.ringMat.opacity=.65,tt.group.scale.setScalar(1))}function It(tt,ot){if(!c)return null;W(tt,ot),C.setFromCamera(I,e);const ft=C.intersectObjects(b,!1);if(ft.length===0)return null;for(const St of ft){const yt=T.get(St.object);if(yt&&!yt.twist)return yt}return T.get(ft[0].object)??null}const At=tt=>{if(tt.button!==0||!c)return;const ot=It(tt.clientX,tt.clientY);if(!ot){d&&(d=null,ct(),ht());return}tt.stopImmediatePropagation(),d&&d!==ot&&(d=null),u=ot,h=ot,s.enabled=!1,n.style.cursor="grabbing",p=tt.clientX,x=tt.clientY,g=!1,f&&clearTimeout(f),f=setTimeout(()=>{u===ot&&!g&&(d=ot,ct(),dt(ot))},m),ot.twist?at(ot):(V=null,e.getWorldDirection(N),P.setFromNormalAndCoplanarPoint(N,ot.group.position)),ct(),j(ot,tt.clientX,tt.clientY)},kt=tt=>{if(u){if(Math.hypot(tt.clientX-p,tt.clientY-x)>5&&(g=!0),W(tt.clientX,tt.clientY),C.setFromCamera(I,e),C.ray.intersectPlane(P,A))if(u.twist&&V){const ft=H(q(V,A)-V.startAngle),St=Jr[u.twist.id]??{min:-1.6,max:1.6};o[u.twist.id]=Fe.clamp(V.startValue+ft*V.signFactor,St.min,St.max),a()}else r.getBoneWorldPosition(u.spec.endBone,U),z.copy(A).sub(u.group.position).add(U),r.solveKeyPoint(u.spec.id,u.spec.controlBone,u.spec.endBone,z,o),a();j(u,tt.clientX,tt.clientY);return}if(!c||tt.target!==n){h&&(h=null,n.style.cursor="",ht(),ct());return}const ot=It(tt.clientX,tt.clientY);ot!==h&&(h=ot,ct()),ot?(n.style.cursor="grab",j(ot,tt.clientX,tt.clientY)):(n.style.cursor="",ht())},Qt=()=>{f&&(clearTimeout(f),f=null),u&&(u=null,V=null,s.enabled=!0,n.style.cursor=h?"grab":"",d?dt(d):h||ht(),ct())},Xt=tt=>{const ot=u??d;if(!ot||!c)return;tt.preventDefault(),tt.stopImmediatePropagation();const ft=ot.spec.id,St=Jr[ft]??{min:-1.6,max:1.6},yt=(tt.deltaY>0?-1:1)*(tt.shiftKey?.004:.02);o[ft]=Fe.clamp((o[ft]??0)+yt,St.min,St.max),a(),dt(ot)},ne=tt=>{tt.key==="Escape"&&d&&(d=null,ct(),ht())};return n.addEventListener("pointerdown",At,!0),n.addEventListener("wheel",Xt,{capture:!0,passive:!1}),window.addEventListener("pointermove",kt),window.addEventListener("pointerup",Qt),window.addEventListener("pointercancel",Qt),window.addEventListener("keydown",ne),{setVisible(tt){c=tt,y.visible=tt,tt||(u&&Qt(),d=null,h=null,n.style.cursor="",ht(),ct())},setLang(tt){l=tt},update(){if(c)for(const tt of _)tt.twist?(r.getBoneWorldPosition(tt.twist.baseBone,U),r.getBoneWorldQuaternion(tt.twist.boneName,O),z.set(...tt.twist.offset).applyQuaternion(O),tt.group.position.copy(U).add(z)):tt.spec.offset&&tt.spec.baseBone?(r.getBoneWorldPosition(tt.spec.baseBone,U),r.getBoneWorldQuaternion(tt.spec.controlBone,O),z.set(...tt.spec.offset).applyQuaternion(O),tt.group.position.copy(U).add(z)):(r.getBoneWorldPosition(tt.spec.endBone,U),tt.group.position.copy(U)),tt.ringMesh.quaternion.copy(e.quaternion)},dispose(){f&&clearTimeout(f),n.removeEventListener("pointerdown",At,!0),n.removeEventListener("wheel",Xt,{capture:!0}),window.removeEventListener("pointermove",kt),window.removeEventListener("pointerup",Qt),window.removeEventListener("pointercancel",Qt),window.removeEventListener("keydown",ne),t.remove(y),R.remove(),S.dispose(),v.dispose(),M.dispose(),w.dispose();for(const tt of _)tt.dotMat.dispose(),tt.ringMat.dispose()}}}const Vp=16096779,yT=16498468,vT=15680580,MT=450,ST=50;function bT(i){const{scene:t,camera:e,domElement:n,orbitControls:s}=i;let r=null,o=!1,a=!1,l=-1,c=-1,h=[],u=[];const d=new ri;d.name="PathEditorHandles",d.visible=!1,t.add(d);const f=new js(.04,10,10),p=new js(.014,14,14),x=new qn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1});let g=[];const m=new Map,y=new ze,S=new Cu({color:16096779,transparent:!0,opacity:.95,depthTest:!1}),v=new ql(y,S);v.renderOrder=990,v.frustumCulled=!1,d.add(v);const M=new Bu,w=new Zt,_=new D,b=new D,T=new Wt,E=$=>(($+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function R(){i.onSelectionChange({nodeIndex:l,segmentIndex:c})}function C(){return JSON.stringify(r)}function I(){r&&(h.push(C()),h.length>ST&&h.shift(),u=[])}function P(){r&&(sT(r),A(),i.onCommit(Rs(r)))}function A(){for(const $ of g)d.remove($.group),$.dotMat.dispose();g=[],m.clear(),r&&(r.nodes.forEach(($,pt)=>{const gt=new ri,k=new qn({color:Vp,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),Lt=new Ue(f,x);Lt.renderOrder=996;const Pt=new Ue(p,k);Pt.renderOrder=998,gt.add(Lt,Pt),d.add(gt),g.push({group:gt,hitMesh:Lt,dotMat:k}),m.set(Lt,pt)}),N())}function N(){g.forEach(($,pt)=>{pt===l||pt===V?($.dotMat.color.setHex(vT),$.group.scale.setScalar(1.35)):pt===z?($.dotMat.color.setHex(yT),$.group.scale.setScalar(1.2)):($.dotMat.color.setHex(Vp),$.group.scale.setScalar(1))})}function U(){if(!r||r.nodes.length<2){y.setAttribute("position",new he(new Float32Array(0),3));return}const $=iT(i.getParts(),r,i.getRopeRadius());y.setAttribute("position",new he($,3))}function O(){if(!r)return;const $=i.getParts(),pt=i.getRopeRadius();r.nodes.forEach((gt,k)=>{const Lt=g[k];Lt&&(Ys($,gt,pt,r.interference,!0,2e-4,_),Lt.group.position.copy(_))})}let z=-1,V=-1,H=-1,q=null,at=0,W=0,j=!1,ht=0,Et=!1,dt=null;function ct($){const pt=n.getBoundingClientRect();w.x=($.clientX-pt.left)/pt.width*2-1,w.y=-(($.clientY-pt.top)/pt.height)*2+1,M.setFromCamera(w,e)}function It($){ct($);const pt=M.intersectObjects(g.map(gt=>gt.hitMesh),!1);return pt.length===0?-1:m.get(pt[0].object)??-1}function At($,pt){const gt=_.set(0,0,0).applyMatrix4($.matrix),k=b.set(0,1,0).transformDirection($.matrix).normalize(),Lt=M.ray.origin,Pt=M.ray.direction,zt=new D().subVectors(Lt,gt),ut=Pt.dot(k),Kt=k.dot(zt),Mt=Pt.clone().addScaledVector(k,-ut),Ct=zt.clone().addScaledVector(k,-Kt),B=Mt.dot(Mt),L=2*Ct.dot(Mt),Y=Ct.dot(Ct)-pt*pt;let mt;const lt=L*L-4*B*Y;if(B<1e-10)return null;if(lt>=0){const rt=Math.sqrt(lt),bt=(-L-rt)/(2*B),G=(-L+rt)/(2*B);if(mt=bt>0?bt:G,mt<=0)return null}else if(mt=-L/(2*B),mt<=0)return null;const xt=Lt.clone().addScaledVector(Pt,mt),vt=xt.clone().sub(gt),et=vt.dot(k);return vt.addScaledVector(k,-et),vt.lengthSq()>1e-12&&(vt.normalize().multiplyScalar(pt),xt.copy(gt).addScaledVector(k,et).add(vt)),T.copy($.matrix).invert(),xt.applyMatrix4(T)}function kt($){if(!r||V<0)return;const pt=r.nodes[V],gt=i.getParts(),k=gt.find(Kt=>Kt.name===pt.part);if(!k)return;ct($),Ys(gt,pt,i.getRopeRadius(),r.interference,!0,2e-4,_),T.copy(k.matrix).invert();const Lt=_.clone().applyMatrix4(T),Pt=Math.hypot(Lt.x,Lt.z),zt=At(k,Math.max(.01,Pt));if(!zt)return;const ut=au(k,zt,i.getRopeRadius());pt.t=ut.t,pt.theta+=E(ut.theta-ht),ht=ut.theta,Et=!0,U(),O()}function Qt($){if(!r)return;ct($);const pt=i.getRaycastTargets(),gt=M.intersectObjects(pt,!0);if(gt.length===0)return;const k=gt[0].point,Lt=i.getParts();let Pt=null,zt=null,ut=1/0;for(const L of Lt){T.copy(L.matrix).invert();const Y=k.clone().applyMatrix4(T),mt=au(L,Y,i.getRopeRadius()),lt=mt.lift*i.getRopeRadius();lt<ut&&(ut=lt,Pt=L,zt=mt)}if(!Pt||!zt)return;I();const Kt=c>=0?c+1:r.nodes.length,Mt=r.nodes[Kt-1];let Ct=zt.theta;Mt&&(Ct=Mt.theta+E(Ct-Mt.theta));const B={part:Pt.name,t:zt.t,theta:Ct,lift:0,tight:1};r.nodes.splice(Kt,0,B),l=Kt,c=Kt-1,R(),P()}const Xt=$=>{if($.button!==0||!o||!r)return;const pt=It($);if(pt>=0){$.stopImmediatePropagation(),H>=0&&H!==pt&&(H=-1),l=pt,c=pt-1>=0?pt-1:0,R(),V=pt,s.enabled=!1,n.style.cursor="grabbing",at=$.clientX,W=$.clientY,j=!1,Et=!1,I();const gt=r.nodes[pt],k=i.getParts().find(Lt=>Lt.name===gt.part);if(k){T.copy(k.matrix).invert(),Ys(i.getParts(),gt,i.getRopeRadius(),r.interference,!0,2e-4,_);const Lt=_.clone().applyMatrix4(T);ht=Math.atan2(Lt.z,Lt.x),k.name==="torso"&&(ht=Math.atan2(Lt.z/.92,Lt.x/1.32))}q&&clearTimeout(q),q=setTimeout(()=>{V===pt&&!j&&(H=pt)},MT),N();return}if(a){Qt($);return}(l>=0||H>=0)&&(l=-1,c=-1,H=-1,R(),N())},ne=$=>{if(!o||!r)return;if(V>=0){Math.hypot($.clientX-at,$.clientY-W)>5&&(j=!0),kt($);return}if($.target!==n){z>=0&&(z=-1,n.style.cursor="",N());return}const pt=It($);pt!==z&&(z=pt,n.style.cursor=pt>=0?"grab":"",N())},tt=()=>{q&&(clearTimeout(q),q=null),!(V<0)&&(V=-1,s.enabled=!0,n.style.cursor="",Et?P():h.pop(),Et=!1,N())},ot=()=>{dt&&clearTimeout(dt),dt=setTimeout(()=>{dt=null,P()},250)},ft=$=>{const pt=V>=0?V:H;if(!o||!r||pt<0)return;$.preventDefault(),$.stopImmediatePropagation(),dt===null&&I();const gt=r.nodes[pt],k=$.deltaY>0?-1:1;$.altKey?gt.theta+=k*($.shiftKey?.002:.017):gt.t=Fe.clamp(gt.t+k*($.shiftKey?.001:.005),0,1),U(),O(),ot()},St=$=>{if(!o||!r)return;const pt=$.ctrlKey||$.metaKey;pt&&$.key.toLowerCase()==="z"?($.preventDefault(),$.shiftKey?yt.redo():yt.undo()):pt&&$.key.toLowerCase()==="y"?($.preventDefault(),yt.redo()):$.key==="Delete"||$.key==="Backspace"?l>=0&&($.preventDefault(),yt.deleteSelectedNode()):$.key==="Escape"&&(H=-1,l=-1,c=-1,R(),N())};n.addEventListener("pointerdown",Xt,!0),n.addEventListener("wheel",ft,{capture:!0,passive:!1}),window.addEventListener("pointermove",ne),window.addEventListener("pointerup",tt),window.addEventListener("pointercancel",tt),window.addEventListener("keydown",St);const yt={setPath($){r=$?Rs($):null,l=-1,c=-1,h=[],u=[],H=-1,V=-1,A(),U(),O(),R()},getPath:()=>r?Rs(r):null,setVisible($){o=$,d.visible=$,!$&&V>=0&&tt()},setAddMode($){a=$},update(){!o||!r||(O(),U())},undo(){!r||h.length===0||(u.push(C()),r=JSON.parse(h.pop()),l=Math.min(l,r.nodes.length-1),P(),R())},redo(){!r||u.length===0||(h.push(C()),r=JSON.parse(u.pop()),l=Math.min(l,r.nodes.length-1),P(),R())},deleteSelectedNode(){!r||l<0||r.nodes.length<=2||(I(),r.nodes.splice(l,1),r.spans={},l=Math.min(l,r.nodes.length-1),c=Math.max(0,l-1),P(),R())},insertMidpoint(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],pt=r.nodes[c+1];I(),r.nodes.splice(c+1,0,{part:($.part===pt.part,$.part),t:($.t+pt.t)/2,theta:($.theta+pt.theta)/2,lift:($.lift+pt.lift)/2,tight:(($.tight??1)+(pt.tight??1))/2}),l=c+1,P(),R()},addTurn(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],pt=r.nodes[c+1];if($.part!==pt.part)return;I();const gt=pt.theta-$.theta,k=gt!==0?Math.sign(gt):1,Lt={part:$.part,t:($.t+pt.t)/2,theta:$.theta+gt/2+Math.PI*2*k,lift:($.lift+pt.lift)/2,tight:(($.tight??1)+(pt.tight??1))/2};r.nodes.splice(c+1,0,Lt);for(let Pt=c+2;Pt<r.nodes.length;Pt++)r.nodes[Pt].theta+=Math.PI*2*k;l=c+1,P(),R()},reverseSegment(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],pt=r.nodes[c+1];if($.part!==pt.part)return;I();const gt=pt.theta-$.theta;pt.theta=$.theta-gt;for(let k=c+2;k<r.nodes.length;k++)r.nodes[k].theta-=2*gt;P()},setSelectedNode($){!r||l<0||(I(),Object.assign(r.nodes[l],$),P())},setSelectedSpan($){!r||c<0||(I(),r.spans=r.spans??{},r.spans[c]={...Ql(r,c),...$},P())},getSelection:()=>({nodeIndex:l,segmentIndex:c}),dispose(){q&&clearTimeout(q),dt&&clearTimeout(dt),n.removeEventListener("pointerdown",Xt,!0),n.removeEventListener("wheel",ft,{capture:!0}),window.removeEventListener("pointermove",ne),window.removeEventListener("pointerup",tt),window.removeEventListener("pointercancel",tt),window.removeEventListener("keydown",St),t.remove(d),f.dispose(),p.dispose(),x.dispose(),y.dispose(),S.dispose();for(const $ of g)$.dotMat.dispose()}};return yt}function wT(i){const{scene:t,camera:e,domElement:n,orbitControls:s,sim:r}=i;let o=r,a="drag",l=!1,c=.068,h=!1;const u=new D,d=new D,f=new D(0,0,1),p=new Gn,x=new Bu,g=new Zt,m=new D,y=new Ue(new js(.012,16,12),new qn({color:16743252,transparent:!0,opacity:.75,depthTest:!1}));y.visible=!1,y.renderOrder=10,t.add(y);const S=_=>{const b=n.getBoundingClientRect();g.x=(_.clientX-b.left)/b.width*2-1,g.y=-((_.clientY-b.top)/b.height)*2+1,x.setFromCamera(g,e)},v=_=>{if(!l||a==="off"||_.button!==0||!s.enabled)return;S(_);const b=o.raycast(x.ray);b&&(h=!0,s.enabled=!1,u.copy(b.point),d.copy(b.point),f.copy(b.normal),e.getWorldDirection(m),p.setFromNormalAndCoplanarPoint(m.negate(),b.point),y.position.copy(b.point),y.material.color.setHex(a==="drag"?5558783:16739156),y.visible=!0,n.setPointerCapture(_.pointerId))},M=_=>{if(h){if(S(_),a==="drag")x.ray.intersectPlane(p,d),y.position.copy(d);else if(a==="poke"){const b=o.raycast(x.ray);b&&(u.copy(b.point),f.copy(b.normal),y.position.copy(b.point))}}},w=_=>{h&&(h=!1,s.enabled=!0,y.visible=!1,_&&n.hasPointerCapture(_.pointerId)&&n.releasePointerCapture(_.pointerId))};return n.addEventListener("pointerdown",v),n.addEventListener("pointermove",M),n.addEventListener("pointerup",w),n.addEventListener("pointercancel",w),{setMode(_){a=_,a==="off"&&w()},setRadius(_){c=_},setEnabled(_){l=_,l||w()},setSim(_){o=_,w()},applyActiveForce(){!h||!l||(a==="drag"?o.applyDrag(u.x,u.y,u.z,d.x,d.y,d.z,c,480):a==="poke"&&o.applyPoke(u.x,u.y,u.z,f.x,f.y,f.z,c*.72,18))},getGpuToolState(){return!h||!l||a==="off"?{mode:0,anchorX:0,anchorY:0,anchorZ:0,targetX:0,targetY:0,targetZ:0,radius:c,strength:0}:a==="drag"?{mode:1,anchorX:u.x,anchorY:u.y,anchorZ:u.z,targetX:d.x,targetY:d.y,targetZ:d.z,radius:c,strength:480}:{mode:2,anchorX:u.x,anchorY:u.y,anchorZ:u.z,targetX:f.x,targetY:f.y,targetZ:f.z,radius:c*.72,strength:18}},dispose(){w(),n.removeEventListener("pointerdown",v),n.removeEventListener("pointermove",M),n.removeEventListener("pointerup",w),n.removeEventListener("pointercancel",w),t.remove(y),y.geometry.dispose(),y.material.dispose()}}}const TT=1/60,ET=2,_e=await qu.load("/silkcord/public/models/fem_vroid.vrm"),Is=Qw();document.body.appendChild(Is.domElement);const zl=await t1(Is),Ke=new N0;Ke.background=new ee(2106411);const ls=new On(45,window.innerWidth/window.innerHeight,.05,50);ls.position.set(.9,1.2,2.2);const Cs=new OS(ls,Is.domElement);Cs.target.set(0,.95,0);Cs.update();Ke.add(new S_(16185599,3883084,1.05));const hs=new Nu(16775149,2.05);hs.position.set(2.2,4,3);hs.castShadow=!0;hs.shadow.mapSize.set(2048,2048);hs.shadow.camera.left=-2;hs.shadow.camera.right=2;hs.shadow.camera.top=2.5;hs.shadow.camera.bottom=-.5;hs.shadow.bias=-4e-4;Ke.add(hs);const fg=new Nu(12375807,.85);fg.position.set(-2.4,2.2,-2.5);Ke.add(fg);const Ju=new Ue(new ia(12,12),new Vi({color:2896186,roughness:.95}));Ju.rotation.x=-Math.PI/2;Ju.receiveShadow=!0;Ke.add(Ju);const Vl=new Zw(_e.mesh,new Vi({color:15131099,roughness:.55,metalness:.02}));Ke.add(_e.root);Ke.add(Vl.mesh);const kn=Xw(_e.skinMesh),nn=new Float32Array(kn.data.restPositions.length),In=new Float32Array(kn.data.restNormals.length);kn.skinToWorld(nn,In);const Zn=new rg(kn.data,nn,In),$n=await jl.create(kn.data,nn,In),tc=new sg(Zn,kn.data);Ke.add(tc.mesh);const Le=new Gw,cs=new rg(Le.data,Le.posedPositions,Le.posedNormals),Zr=await jl.create(Le.data,Le.posedPositions,Le.posedNormals),ra=new sg(cs,Le.data);ra.mesh.visible=!1;Ke.add(ra.mesh);const jr=wT({scene:Ke,camera:ls,domElement:Is.domElement,orbitControls:Cs,sim:Zn});function cu(){return Q.bodyMode==="procedural"?cs:Zn}function hu(){return Q.bodyMode==="procedural"?Zr:$n}function Hl(){return Q.bodyMode==="vrm_soft"?Zn:Q.bodyMode==="procedural"?cs:_e.collider}function tr(){return Q.bodyMode==="procedural"?Le.parts:_e.parts}const Zu=new Vi({color:11569754,roughness:.85,vertexColors:!0}),ei=new Vi({color:7111324,roughness:.88,metalness:.02,side:Wn}),pg={value:.7};ei.onBeforeCompile=i=>{i.uniforms.uClothSheen=pg,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      roughnessFactor = mix(roughnessFactor, 0.22, clamp(vStrain / 0.25, 0.0, 1.0) * uClothSheen);`)};ei.customProgramCacheKey=()=>"cloth-sheen-v1";const Q={pose:{shoulderL:.15,shoulderL_fwd:.25,elbowL:.45,shoulderL_rot:0,elbowL_rot:0,shoulderR:0,shoulderR_fwd:0,elbowR:0,shoulderR_rot:0,elbowR_rot:0,hipL:0,hipL_abd:0,kneeL:0,hipL_rot:0,hipR:0,hipR_abd:0,kneeR:0,hipR_rot:0,spine:0},pattern:"crisscross",knot:"none",part:"forearmL",turns:3,from:.2,to:.8,interference:.002,turnPos:[],turnTight:[],crossFlip:!1,ropeRadius:.005,clothPreset:"none",clothDenier:40,clothSheen:.7,tightness:.9,friction:.75,skinSoftness:.7,showTension:!1,showPressure:!1,pressureMapMode:"off",showJointHandles:!0,bodyMode:"vrm_soft",tissueTool:"drag",tissueView:"clay",tissueRadius:.068,tissueStiffness:1,tissueDamping:.22,tissueBulge:.75,tissueCreep:1,torsoBust:1.05,torsoWaist:1,torsoHips:1.05,torsoThigh:1,gpuCompute:$n!==null,gpuStatus:$n?`WebGPU Compute · ${$n.adapterName}`:`${zl.webgl2?"WebGL2":"WebGL"} GPU Shader · ${zl.webglRenderer}`,targetFps:$n?"120":"60",fpsReadout:"-- fps",pathEditorOn:!1,pathAddMode:!1,customPathName:"",pathNameField:"",nodePartLabel:"",nodeT:0,nodeThetaDeg:0,nodeLift:0,nodeTight:1,spanSlack:1.05,spanTie:!1,spanCinch:1},cn=[],Gl=new E1,Qr=new L1;Ke.add(Qr.object);Qr.syncParts(_e.parts);let je=[],mn=null,ec=!1,Hp=0,Hr=null,$s=null,wl=0,Bn=null;function uu(){if($s&&(Ke.remove($s.mesh),$s.dispose(),$s=null),Hr=null,Q.clothPreset==="none")return;let i;if(Q.clothPreset==="stockings"){const t=Hl().renderMesh;t&&(i=new r1(t.positions,t.normals,t.indices))}Hr=new i1(Hl(),tr(),{preset:Q.clothPreset,denier:Q.clothDenier,renderSurface:i}),Q.clothPreset==="stockings"?(ei.color.setHex(2038295),ei.roughness=.55,ei.transparent=!0,ei.opacity=Fe.clamp(.35+Q.clothDenier*.0045,0,.95)):(ei.color.setHex(7111324),ei.roughness=.88,ei.transparent=!1,ei.opacity=1),ei.needsUpdate=!0,$s=new jw(Hr,ei),Ke.add($s.mesh)}function mg(){for(const t of[Zn,cs])t.config.stiffness=Q.tissueStiffness,t.config.damping=Q.tissueDamping,t.config.bulgeStrength=Q.tissueBulge,t.config.creepRate=Q.tissueCreep;jr.setMode(Q.tissueTool),jr.setRadius(Q.tissueRadius),tc.setMode(Q.tissueView),ra.setMode(Q.tissueView);const i=hu();Q.gpuCompute&&(Bn=null),Bn&&i?.errorReason.startsWith("WGSL compile")&&(Bn=i.errorReason),Q.gpuCompute&&!i&&(Q.gpuCompute=!1,Bn="WebGPU unavailable for this body mode"),Q.gpuStatus=Bn?`CPU Fallback (${Bn})`:Q.gpuCompute&&i?`WebGPU Compute · ${i.adapterName}`:`${zl.webgl2?"WebGL2":"WebGL"} GPU Shader · ${zl.webglRenderer}`,vn.updateDisplay()}function du(){const i=Q.bodyMode,t=i==="vrm_soft",e=i==="vrm",n=i==="procedural";_e.root.visible=!n,Vl.mesh.visible=e,tc.mesh.visible=t,ra.mesh.visible=n;const s=t||n;jr.setSim(cu()),jr.setEnabled(s),er.setVisible(!n&&Q.showJointHandles&&!ec),Qr.syncParts(tr()),t?(kn.skinToWorld(nn,In),Zn.setRestSurface(nn,In),Zn.reset(),$n?.syncRestSurface(kn.data,nn,In),$n?.reset(nn)):n&&(cs.reset(),Zr?.reset(Le.posedPositions)),wl=0,mg(),vn.setTorsoShapeEnabled(n),uu(),Ur()}function AT(){for(const{rope:i}of cn)i.setTightness(Q.tightness),i.setFriction(Q.friction),i.setSkinCompliance(Q.skinSoftness*1e-4)}function RT(){Zu.color.setHex(Q.showTension||Q.showPressure?16777215:11569754),Ge.setTensionVisible(Q.showTension),Ge.setPressureVisible(Q.showPressure||Q.pressureMapMode!=="off"),Qr.setVisible(Q.pressureMapMode!=="off"),pg.value=Q.clothSheen,er.setVisible(Q.bodyMode==="vrm"&&Q.showJointHandles&&!ec)}function gg(){for(const{rope:i,tube:t}of cn)i.dispose(),t.dispose(),Ke.remove(t.mesh);cn.length=0,je=[],Gl.reset(),mn&&(mn=null,Tl(!1))}function ju(){if(Q.bodyMode!=="procedural"&&Wl(!1),Q.turnPos.length>0||Q.turnTight.length>0){const r=Math.max(1,Math.round(Q.turns));if(Q.turnPos.length!==r&&(Q.turnPos=Array.from({length:r},(o,a)=>Q.from+(Q.to-Q.from)*((a+.5)/r))),Q.turnTight.length!==r){const o=Q.turnTight;Q.turnTight=Array.from({length:r},(a,l)=>o[l]??1)}}const i=Q.pattern==="torso_harness"||Q.pattern==="arms_torso",t=new ug(Hl(),tr(),Q,{radius:Q.ropeRadius,segmentLength:i?.015:.01,friction:Q.friction,skinCompliance:Q.skinSoftness*1e-4,tightness:Q.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0}),e=new ig(t.particleCount,t.radius,Zu);if(Ke.add(e.mesh),cn.push({rope:t,tube:e}),Q.pattern==="figure8_wrists"&&!je.some(r=>r.id===Qi.id)&&je.push(Js(_e.parts,Qi.id,Qi.partA,Qi.atA,Qi.partB,Qi.atB,1)),Q.pattern==="futomomo"){const r=x1(Q.part.endsWith("R")?"R":"L");je.some(o=>o.id===r.id)||je.push(Js(_e.parts,r.id,r.partA,r.atA,r.partB,r.atB,.9))}Q.pattern==="figure8_shins"&&!je.some(r=>r.id===ts.id)&&je.push(Js(_e.parts,ts.id,ts.partA,ts.atA,ts.partB,ts.atB,1));const n=r=>{for(const o of r)je.some(a=>a.id===o.id)||je.push(o)};Q.pattern==="takatekote"&&n(g1(_e.parts,1)),Q.pattern==="ebi"&&n(_1(_e.parts,.7));const s=r=>je.some(o=>o.id===r);if(s(Qi.id)&&s(ts.id)&&!s("hogtie-connector-l"))for(const r of m1(_e.parts,.9))s(r.id)||je.push(r)}function Ur(){gg(),ju()}function Ho(i,t){if(t&&(t.rope.dispose(),t.tube.dispose(),Ke.remove(t.tube.mesh),t.tieIds)){const l=t.tieIds;je=je.filter(c=>!l.includes(c.id))}const e=nT(tr(),i,Q.ropeRadius,.01),n=new ug(Hl(),tr(),{part:i.nodes[0].part,pattern:"helix",turns:1,from:0,to:1,interference:i.interference,knot:i.knot??"none"},{radius:Q.ropeRadius,segmentLength:.01,friction:Q.friction,skinCompliance:Q.skinSoftness*1e-4,tightness:Q.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0,preGenerated:e}),s=new ig(n.particleCount,n.radius,Zu);Ke.add(s.mesh);const r=t?t.tieIds?.[0]?.split(":")[1]??String(++Hp):String(++Hp),o=[];for(let l=0;l<i.nodes.length-1;l++){const c=i.nodes[l],h=i.nodes[l+1];if(c.part===h.part)continue;const u=Ql(i,l);if(!u.tie)continue;const d=`pathspan:${r}:${l}`;je.push(Js(_e.parts,d,c.part,c.t,h.part,h.t,u.cinch)),o.push(d)}if(t)return t.rope=n,t.tube=s,t.path=Rs(i),t.tieIds=o,t.peakEma=void 0,s.mesh.visible=!t.editing,t;const a={rope:n,tube:s,path:Rs(i),tieIds:o};return cn.push(a),a}function _g(){const i=Q.part;return{version:1,name:Ae[Ks].pathEditor.newPathName,interference:Q.interference??.002,knot:"none",nodes:[{part:i,t:Q.from,theta:0,lift:0,tight:1},{part:i,t:(Q.from+Q.to)/2,theta:Math.PI*2,lift:0,tight:1},{part:i,t:Q.to,theta:Math.PI*4,lift:0,tight:1}]}}function xg(i){return Ae[Ks].pathEditor.hint.replace("{name}",i)}function Tl(i){ec=i,Q.pathEditorOn=i,i?(mn=[...cn].reverse().find(t=>t.path)??null,mn||(mn=Ho(_g())),mn.editing=!0,mn.tube.mesh.visible=!1,gn.setPath(mn.path),gn.setAddMode(Q.pathAddMode),gn.setVisible(!0),er.setVisible(!1),Ge.setEditorHint(xg(mn.path.name))):(mn&&(mn.editing=!1,mn.tube.mesh.visible=!0),mn=null,gn.setVisible(!1),gn.setPath(null),er.setVisible(Q.bodyMode==="vrm"&&Q.showJointHandles),Ge.setEditorHint(null)),vn.updateDisplay()}const oa=Q1();let Ks=oa;function Wl(i){const t=ag[Q.pattern];if(t.fixedPart?Q.part=t.fixedPart:t.allowedParts&&!t.allowedParts.includes(Q.part)&&(Q.part=t.allowedParts[0]),vn.setPartConstraints(t.fixedPart?[t.fixedPart]:t.allowedParts??null,!!t.fixedPart),i&&(t.turns!==void 0&&(Q.turns=t.turns),t.from!==void 0&&(Q.from=t.from),t.to!==void 0&&(Q.to=t.to),t.pose||t.poseFor)){for(const e of Object.keys(Q.pose))Q.pose[e]=0;Object.assign(Q.pose,lg(t,Q.part)),Object.assign(ii,Q.pose),_e.setPose(ii),_e.update(),Q.bodyMode==="vrm_soft"&&(kn.skinToWorld(nn,In),Zn.setRestSurface(nn,In),Zn.reset(),$n?.syncRestSurface(kn.data,nn,In),$n?.reset(nn))}vn.updateDisplay()}const vn=lT(Q,_e.parts.map(i=>i.name),{onPatternChange:()=>{Ge.setActivePreset(null),Wl(!0),Ur()},onRebuild:()=>{Ge.setActivePreset(null),Ur()},onAddRope:()=>{Ge.setActivePreset(null),ju()},onNewCustomPath:()=>{Ge.setActivePreset(null),Ho(_g()),Tl(!0)},onBuildCustomPath:i=>{Ge.setActivePreset(null),Ho(Rs(i))},onDecomposeCopy:()=>{Ge.setActivePreset(null);try{const i=rT(tr(),Q,Q.ropeRadius,.01);i.name=`${Ae[Ks].patterns[Q.pattern]??Q.pattern} ${Ae[Ks].pathEditor.copySuffix}`,vn.addCustomPath(i),Ho(i),Tl(!0)}catch{}},onTogglePathEditor:i=>Tl(i),onPathAddMode:i=>gn.setAddMode(i),onPathUndo:()=>gn.undo(),onPathRedo:()=>gn.redo(),onPathDeleteNode:()=>gn.deleteSelectedNode(),onPathInsertMidpoint:()=>gn.insertMidpoint(),onPathAddTurn:()=>gn.addTurn(),onPathReverseSegment:()=>gn.reverseSegment(),onPathNodeEdit:i=>gn.setSelectedNode(i),onPathSpanEdit:i=>gn.setSelectedSpan(i),onPathSaveRequest:()=>{const i=gn.getPath();i&&(Q.pathNameField.trim()&&(i.name=Q.pathNameField.trim()),vn.addCustomPath(i))},onClearRopes:()=>{Ge.setActivePreset(null),gg()},onClothChange:()=>{Ge.setActivePreset(null),uu()},onMeasureRom:()=>{const i=I1(_e,ii,{ties:je}),t=n=>n.capped?"≥90°":`${n.degrees}°${n.blocker?` ⛔ ${n.blocker.replace(/^tie:/,"")}`:""}`,e=[];for(const[n,s]of Object.entries(i))s.plus.capped&&s.minus.capped||e.push(`${n}: +${t(s.plus)} / −${t(s.minus)}`);Ge.setRomReport(e.length>0?e.slice(0,10):[Ae[Ks].romNone])},onValidate:()=>{const i=Ae[Ks],t=ng(_e.parts),e=b1({ropes:cn.map(o=>{const a=o.rope.contactDepths();let l=0;for(let c=0;c<a.length;c++)l=Math.max(l,a[c]);return{peakPressurePa:o.peakEma??0,maxDepthMm:l*1e3,knot:o.rope.knotReport()}}),ties:je.map(o=>({id:o.id,violationMm:p1(_e.parts,o)*1e3})),selfCollision:t.length>0?{a:t[0].a,b:t[0].b,depthMm:t[0].depth*1e3}:null,pressureZone:Gl.worst()}),n=(o,a)=>Object.entries(a).reduce((l,[c,h])=>l.replace(`{${c}}`,String(h)),o),s=o=>{const a=o.severity==="ok"?"✓":o.severity==="note"?"•":"⚠",l=o.values;switch(o.code){case"pressure":return`${a} ${n(i.report.pressure,{peak:l.peakKpa,band:i.report.pressureBands[String(l.band)]??String(l.band)})}`;case"pressure-zone":return`${a} ${n(i.report.pressureZone,{part:i.parts[String(l.part)]??String(l.part),peak:l.peakKpa,dose:l.doseKpaS})}`;case"knot-locked":return`${a} ${n(i.report.knotLocked,{kind:i.knots[String(l.kind)]??String(l.kind),latched:l.latched,locking:l.locking})}`;case"knot-friction":return`${a} ${n(i.report.knotFriction,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-slipping":return`${a} ${n(i.report.knotSlipping,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-none":return`${a} ${i.report.knotNone}`;case"penetration":return`${a} ${n(i.report.penetration,{mm:l.maxMm})}`;case"tie":return`${a} ${n(i.report.tie,{mm:l.worstMm,count:l.count})}`;case"self-collision":return`${a} ${n(i.report.selfCollision,{a:i.parts[String(l.a)]??String(l.a),b:i.parts[String(l.b)]??String(l.b),mm:l.depthMm})}`;case"no-ropes":return`${a} ${i.report.noRopes}`;default:return a}},r=e.overall==="ok"?i.report.overallOk:e.overall==="note"?i.report.overallNote:i.report.overallWarn;Ge.setValidationReport([r,...e.findings.map(s)])},onDemoCorset:()=>{Ge.setActivePreset(null),Q.clothPreset="corset_band",Q.pattern="torso_harness",Q.part="torso",Q.turns=3,Q.from=.15,Q.to=.58,Q.tightness=.9,uu(),Ur(),vn.updateDisplay()},onSimParamChange:AT,onDisplayChange:RT,onBodyModeChange:du,onTissueParamChange:mg,onTorsoShapeChange:()=>{Le.rebuild({bust:Q.torsoBust,waist:Q.torsoWaist,hips:Q.torsoHips,thigh:Q.torsoThigh}),cs.setRestSurface(Le.posedPositions,Le.posedNormals),cs.reset(),Zr?.syncRestSurface(Le.data,Le.posedPositions,Le.posedNormals),Zr?.reset(Le.posedPositions),Q.bodyMode==="procedural"&&Ur()},onJiggleImpulse:()=>{Q.bodyMode==="vrm"&&(Q.bodyMode="vrm_soft",du());const i=hu();Q.gpuCompute&&i&&i.isHealthy?i.queueImpulse(.45,-.32,.38):cu().applyImpulse(.45,-.32,.38)},onResetTissue:()=>{cu().reset();const i=Q.bodyMode==="procedural"?Le.posedPositions:nn;hu()?.reset(i)}},oa),Ge=uT(oa,Q.showTension,{onLangChange:i=>{Ks=i,tT(i),Ge.setLang(i),vn.setLang(i),er.setLang(i),ec&&mn?.path&&Ge.setEditorHint(xg(mn.path.name))},onSelectPreset:i=>{hT(Q,i),Wl(!1),Object.assign(ii,Q.pose),_e.setPose(ii),_e.update(),Q.bodyMode==="vrm_soft"&&(kn.skinToWorld(nn,In),Zn.setRestSurface(nn,In),Zn.reset(),$n?.syncRestSurface(kn.data,nn,In),$n?.reset(nn)),Ur(),i==="hogtiePreset"&&(Q.pattern="figure8_shins",Q.part="shinL",ju(),Q.pattern="figure8_wrists",Q.part="forearmL",Wl(!1)),vn.updateDisplay(),Ge.setActivePreset(i)},onResetCamera:()=>{ls.position.set(.9,1.2,2.2),Cs.target.set(0,.95,0),Cs.update()}}),er=xT({scene:Ke,camera:ls,domElement:Is.domElement,orbitControls:Cs,body:_e,pose:Q.pose,initialLang:oa,onPoseChange:()=>{Ge.setActivePreset(null),vn.updateDisplay()}}),gn=bT({scene:Ke,camera:ls,domElement:Is.domElement,orbitControls:Cs,getParts:()=>tr(),getRaycastTargets:()=>[_e.root],getRopeRadius:()=>Q.ropeRadius,onCommit:i=>{mn&&Ho(i,mn)},onSelectionChange:i=>{vn.setEditorSelection(i,gn.getPath())},initialLang:oa});_e.setPose(Q.pose);_e.update();du();er.setVisible(Q.bodyMode!=="procedural"&&Q.showJointHandles);window.addEventListener("resize",()=>{ls.aspect=window.innerWidth/window.innerHeight,ls.updateProjectionMatrix(),Is.setSize(window.innerWidth,window.innerHeight)});const PT=new k_,ii={...Q.pose},Gp=d1();let Po={...Q.pose},Wp="",Xp=-1e3,dl=0,CT=0,qp=-1,$p=-1,ih=0,fl=0,sh=performance.now();const ti={pose:0,tissue:0,clothRope:0,render:0};let Yp=!1;function Kp(i,t,e){if(i.config.substeps=Q.targetFps==="120"?2:3,Q.gpuCompute&&t&&t.isHealthy)if(ih++,t.dispatchStep(e,i.config,jr.getGpuToolState(),cn.map(n=>n.rope)),t.consumeLatest(i.renderMesh.positions,i.compression,i.bulge,i.creep)){wl=0;const n=cn.length>0?ih%2===0:ih%6===0;i.commitExternalUpdate(n)}else++wl>120&&(Bn="GPU readback stalled",Q.gpuCompute=!1,Q.targetFps="60",Q.gpuStatus=`CPU Fallback (${Bn})`,wl=0,vn.updateDisplay());else Q.gpuCompute&&t&&!t.isHealthy?(Bn=t.errorReason||"WebGPU error",Q.gpuCompute=!1,Q.targetFps="60",Q.gpuStatus=`CPU Fallback (${Bn})`,vn.updateDisplay()):Bn&&t?.errorReason.startsWith("WGSL compile")&&Bn!==t.errorReason&&(Bn=t.errorReason,Q.gpuStatus=`CPU Fallback (${Bn})`,vn.updateDisplay()),jr.applyActiveForce(),i.applyRopeContacts(cn.map(n=>n.rope)),i.step(e)}function yg(){const i=performance.now(),t=Q.targetFps==="120"?1/120:TT,e=Q.targetFps==="120"?3:4;dl+=Math.min(PT.getDelta(),.05);let n=0,s=0,r=0;for(;dl>=t&&n<e;){const l=je.map(u=>u.id).join(",")+"|"+Object.values(Q.pose).map(u=>u.toFixed(4)).join(",");l!==Wp&&performance.now()-Xp>80&&(Po={...Q.pose},Sp(_e,Po,{ties:je,iterations:30,tolerance:8e-4,limits:Jr}),Wp=l,Xp=performance.now()),u1(ii,Po,ET*t,Gp.scales(Po));const c={...ii};if(Sp(_e,ii,{ties:je,iterations:5,limits:Jr}),Gp.observe(c,ii,Po),Q.bodyMode==="procedural"){Le.setPose(ii),Le.update();const u=Le.surfaceVersion;u!==qp&&(cs.setRestSurface(Le.posedPositions,Le.posedNormals),Zr?.syncRestSurface(Le.data,Le.posedPositions,Le.posedNormals),qp=u);const d=performance.now();Kp(cs,Zr,t),s+=performance.now()-d}else if(Q.bodyMode==="vrm_soft"){_e.setPose(ii),_e.updatePartsOnly();const u=_e.poseVersion;u!==$p&&(kn.skinToWorld(nn,In),Zn.setRestSurface(nn,In),$n?.syncRestSurface(kn.data,nn,In),$p=u);const d=performance.now();Kp(Zn,$n,t),s+=performance.now()-d}else _e.setPose(ii),_e.update();const h=performance.now();for(const u of cn)u.editing||u.rope.step(t);Hr&&(Hr.step(t),cn.length>0&&o1(cn.map(u=>u.rope),Hr,2)),r+=performance.now()-h,dl-=t,n++}n===e&&(dl=0);const o=performance.now();ti.tissue+=s,ti.clothRope+=r,ti.pose+=Math.max(0,o-i-s-r),fl++;const a=performance.now();if(a-sh>=500){const l=Math.round(fl*1e3/(a-sh)),c=1/Math.max(1,fl);Q.fpsReadout=`${l} fps (${Q.targetFps} Hz) 姿态${(ti.pose*c).toFixed(1)} 组织${(ti.tissue*c).toFixed(1)} 布绳${(ti.clothRope*c).toFixed(1)} 渲染${(ti.render*c).toFixed(1)}ms`,ti.pose=ti.tissue=ti.clothRope=ti.render=0,!Yp&&Q.targetFps==="120"&&l<45&&a>4e3&&(Yp=!0,Q.targetFps="60",vn.updateDisplay()),vn.updateGpuStatusDisplay(),fl=0,sh=a}if(Q.bodyMode==="procedural"?ra.update():Q.bodyMode==="vrm_soft"?tc.update():(Vl.applyIndentation(cn.map(l=>l.rope)),Vl.update()),++CT%6===0){const c=ng(_e.parts).filter(h=>h.depth>.004)[0];Ge.setCollisionWarning(c?{a:c.a,b:c.b,depthMm:c.depth*1e3}:null),Ge.setKnotStatus(cn.map(h=>h.rope.knotReport()).find(h=>h)??null);for(const h of cn){const u=Array.from(h.rope.contactPressures()).sort((p,x)=>x-p),d=u.slice(0,Math.min(3,u.length)),f=d.length>0?d.reduce((p,x)=>p+x,0)/d.length:0;h.peakEma=h.peakEma===void 0?f:Math.max(h.peakEma*.9,f)}for(const h of cn){if(h.editing)continue;const u=Math.max(500,2*(h.peakEma??0));for(const d of h.rope.pressureSamples())Gl.record(d.part,d.t,d.theta,Math.min(d.pressurePa,u),.1)}Q.pressureMapMode!=="off"&&Qr.update(Gl,Q.pressureMapMode)}$s?.update();for(const{rope:l,tube:c}of cn)Q.showPressure?c.update(l.positions(),l.edgePressures(),9800):Q.showTension?c.update(l.positions(),l.edgeTensions()):c.update(l.positions(),null);Cs.update(),er.update(),gn.update(),Qr.updateMatrices(),Is.render(Ke,ls),ti.render+=performance.now()-o,requestAnimationFrame(yg)}yg();
