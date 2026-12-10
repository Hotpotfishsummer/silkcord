(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mu="174",yp=0,Qu=1,Mp=2,Gd=1,Sp=2,Vi=3,xi=0,kn=1,pn=2,Ts=0,wr=1,th=2,eh=3,nh=4,bp=5,Gs=100,Tp=101,Ep=102,wp=103,Ap=104,Rp=200,Cp=201,Lp=202,Pp=203,cl=204,ll=205,Ip=206,Dp=207,Np=208,Up=209,Fp=210,kp=211,Op=212,Bp=213,zp=214,ul=0,hl=1,dl=2,Nr=3,fl=4,pl=5,ml=6,gl=7,Wd=0,Vp=1,Hp=2,Es=0,Gp=1,Wp=2,Xp=3,Yp=4,qp=5,jp=6,Kp=7,ih="attached",$p="detached",Xd=300,Ur=301,Fr=302,vl=303,xl=304,tc=306,_n=1e3,Nn=1001,za=1002,xn=1003,Yd=1004,po=1005,Un=1006,Aa=1007,Ji=1008,ss=1009,qd=1010,jd=1011,Po=1012,gu=1013,Cs=1014,pi=1015,Ho=1016,vu=1017,xu=1018,kr=1020,Kd=35902,$d=1021,Zd=1022,Tn=1023,Jd=1024,Qd=1025,Ar=1026,Or=1027,_u=1028,yu=1029,tf=1030,Mu=1031,Su=1033,Ra=33776,Ca=33777,La=33778,Pa=33779,_l=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,Tl=37492,El=37496,wl=37808,Al=37809,Rl=37810,Cl=37811,Ll=37812,Pl=37813,Il=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,kl=37819,Ol=37820,Bl=37821,Ia=36492,zl=36494,Vl=36495,ef=36283,Hl=36284,Gl=36285,Wl=36286,Io=2300,Do=2301,pc=2302,sh=2400,rh=2401,oh=2402,Zp=2500,Jp=0,nf=1,Xl=2,Qp=3200,t0=3201,sf=0,e0=1,Zi="",tn="srgb",On="srgb-linear",Va="linear",Oe="srgb",nr=7680,ah=519,n0=512,i0=513,s0=514,rf=515,r0=516,o0=517,a0=518,c0=519,Yl=35044,of=35048,ch="300 es",Qi=2e3,Ha=2001;class qr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lh=1234567;const yo=Math.PI/180,Br=180/Math.PI;function gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function bu(i,t){return(i%t+t)%t}function l0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function u0(i,t,e){return i!==t?(e-i)/(t-i):0}function Mo(i,t,e){return(1-e)*i+e*t}function h0(i,t,e,n){return Mo(i,t,1-Math.exp(-e*n))}function d0(i,t=1){return t-Math.abs(bu(i,t*2)-t)}function f0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function p0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function m0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function g0(i,t){return i+Math.random()*(t-i)}function v0(i){return i*(.5-Math.random())}function x0(i){i!==void 0&&(lh=i);let t=lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(i){return i*yo}function y0(i){return i*Br}function M0(i){return(i&i-1)===0&&i!==0}function S0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function b0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function T0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:yo,RAD2DEG:Br,generateUUID:gi,clamp:ye,euclideanModulo:bu,mapLinear:l0,inverseLerp:u0,lerp:Mo,damp:h0,pingpong:d0,smoothstep:f0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:v0,seededRandom:x0,degToRad:_0,radToDeg:y0,isPowerOfTwo:M0,ceilPowerOfTwo:S0,floorPowerOfTwo:b0,setQuaternionFromProperEuler:T0,normalize:Fe,denormalize:ui};class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,s,r,o,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],T=s[4],M=s[7],L=s[2],R=s[5],N=s[8];return r[0]=o*v+a*b+c*L,r[3]=o*m+a*T+c*R,r[6]=o*p+a*M+c*N,r[1]=l*v+u*b+h*L,r[4]=l*m+u*T+h*R,r[7]=l*p+u*M+h*N,r[2]=d*v+f*b+g*L,r[5]=d*m+f*T+g*R,r[8]=d*p+f*M+g*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mc.makeScale(t,e)),this}rotate(t){return this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mc=new xe;function af(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){const i=No("canvas");return i.style.display="block",i}const uh={};function Vs(i){i in uh||(uh[i]=!0,console.warn(i))}function w0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function A0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function R0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const hh=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){const i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const Ce=C0();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ir;class L0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=No("canvas")),ir.width=t.width,ir.height=t.height;const n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ir}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=No("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let P0=0;class Tu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?L0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let I0=0;class an extends qr{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Nn,s=Nn,r=Un,o=Ji,a=Tn,c=ss,l=an.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=gi(),this.name="",this.source=new Tu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Xd;an.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,M=(f+1)/2,L=(p+1)/2,R=(u+d)/4,N=(h+v)/4,F=(g+m)/4;return T>M&&T>L?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=N/n):M>L?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=F/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=F/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class D0 extends qr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ls extends D0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class cf extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class N0 extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*v,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const L=Math.sqrt(T),R=Math.atan2(L,p*b);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}const M=a*b;if(c=c*m+d*M,l=l*m+f*M,u=u*m+g*M,h=h*m+v*M,m===1-a){const L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vc=new U,fh=new yi;class rs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),$o.subVectors(this.max,io),sr.subVectors(t.a,io),rr.subVectors(t.b,io),or.subVectors(t.c,io),as.subVectors(rr,sr),cs.subVectors(or,rr),Ns.subVectors(sr,or);let e=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Ns.z,Ns.y,as.z,0,-as.x,cs.z,0,-cs.x,Ns.z,0,-Ns.x,-as.y,as.x,0,-cs.y,cs.x,0,-Ns.y,Ns.x,0];return!xc(e,sr,rr,or,$o)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,sr,rr,or,$o))?!1:(Zo.crossVectors(as,cs),e=[Zo.x,Zo.y,Zo.z],xc(e,sr,rr,or,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new U,new U,new U,new U,new U,new U,new U,new U],oi=new U,Ko=new rs,sr=new U,rr=new U,or=new U,as=new U,cs=new U,Ns=new U,io=new U,$o=new U,Zo=new U,Us=new U;function xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);const a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=t.dot(Us),l=e.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const U0=new rs,so=new U,_c=new U;class Ii{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):U0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);const e=so.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(_c)),this.expandByPoint(so.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new U,yc=new U,Jo=new U,ls=new U,Mc=new U,Qo=new U,Sc=new U;class Go{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(yc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Jo),a=ls.dot(this.direction),c=-ls.dot(Jo),l=ls.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yc).addScaledVector(Jo,d),f}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);const n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){Mc.subVectors(e,t),Qo.subVectors(n,t),Sc.crossVectors(Mc,Qo);let o=this.direction.dot(Sc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);const c=a*this.direction.dot(Qo.crossVectors(ls,Qo));if(c<0)return null;const l=a*this.direction.dot(Mc.cross(ls));if(l<0||c+l>o)return null;const u=-a*ls.dot(Sc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,r,o,a,c,l,u,h,d,f,g,v,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,k0)}lookAt(t,e,n){const s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),us.crossVectors(n,Xn),us.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),us.crossVectors(n,Xn)),us.normalize(),ta.crossVectors(Xn,us),s[0]=us.x,s[4]=ta.x,s[8]=Xn.x,s[1]=us.y,s[5]=ta.y,s[9]=Xn.y,s[2]=us.z,s[6]=ta.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],T=n[7],M=n[11],L=n[15],R=s[0],N=s[4],F=s[8],E=s[12],x=s[1],w=s[5],O=s[9],W=s[13],Y=s[2],Q=s[6],K=s[10],H=s[14],X=s[3],pt=s[7],mt=s[11],dt=s[15];return r[0]=o*R+a*x+c*Y+l*X,r[4]=o*N+a*w+c*Q+l*pt,r[8]=o*F+a*O+c*K+l*mt,r[12]=o*E+a*W+c*H+l*dt,r[1]=u*R+h*x+d*Y+f*X,r[5]=u*N+h*w+d*Q+f*pt,r[9]=u*F+h*O+d*K+f*mt,r[13]=u*E+h*W+d*H+f*dt,r[2]=g*R+v*x+m*Y+p*X,r[6]=g*N+v*w+m*Q+p*pt,r[10]=g*F+v*O+m*K+p*mt,r[14]=g*E+v*W+m*H+p*dt,r[3]=b*R+T*x+M*Y+L*X,r[7]=b*N+T*w+M*Q+L*pt,r[11]=b*F+T*O+M*K+L*mt,r[15]=b*E+T*W+M*H+L*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*d+s*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,T=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,M=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,L=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,R=e*b+n*T+s*M+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/R;return t[0]=b*N,t[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*N,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*N,t[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*N,t[4]=T*N,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*N,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*N,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*f+e*c*f)*N,t[8]=M*N,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*p-e*h*p)*N,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*N,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*f-e*a*f)*N,t[12]=L*N,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*m+e*h*m)*N,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*N,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*d+e*a*d)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,b=c*l,T=c*u,M=c*h,L=n.x,R=n.y,N=n.z;return s[0]=(1-(v+p))*L,s[1]=(f+M)*L,s[2]=(g-T)*L,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(d+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+T)*N,s[9]=(m-b)*N,s[10]=(1-(d+v))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ar.set(s[0],s[1],s[2]).length();const o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const l=1/r,u=1/o,h=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,e.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qi){const c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Qi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ha)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qi){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*l,f=(n+s)*u;let g,v;if(a===Qi)g=(o+r)*h,v=-2*h;else if(a===Ha)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ar=new U,ai=new pe,F0=new U(0,0,0),k0=new U(1,1,1),us=new U,ta=new U,Xn=new U,ph=new pe,mh=new yi;class Li{constructor(t=0,e=0,n=0,s=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Eu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O0=0;const gh=new U,cr=new yi,ki=new pe,ea=new U,ro=new U,B0=new U,z0=new yi,vh=new U(1,0,0),xh=new U(0,1,0),_h=new U(0,0,1),yh={type:"added"},V0={type:"removed"},lr={type:"childadded",child:null},bc={type:"childremoved",child:null};class qe extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new U,e=new Li,n=new yi,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new xe}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ro,ea,this.up):ki.lookAt(ea,ro,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(ki),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}qe.DEFAULT_UP=new U(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new U,Oi=new U,Tc=new U,Bi=new U,ur=new U,hr=new U,Mh=new U,Ec=new U,wc=new U,Ac=new U,Rc=new Ne,Cc=new Ne,Lc=new Ne;class Hn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Oi.subVectors(n,e),Tc.subVectors(t,e);const o=ci.dot(ci),a=ci.dot(Oi),c=ci.dot(Tc),l=Oi.dot(Oi),u=Oi.dot(Tc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rc.setScalar(0),Cc.setScalar(0),Lc.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Oi.subVectors(t,e),ci.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ci.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ur.subVectors(s,n),hr.subVectors(r,n),Ec.subVectors(t,n);const c=ur.dot(Ec),l=hr.dot(Ec);if(c<=0&&l<=0)return e.copy(n);wc.subVectors(t,s);const u=ur.dot(wc),h=hr.dot(wc);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ur,o);Ac.subVectors(t,r);const f=ur.dot(Ac),g=hr.dot(Ac);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hr,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Mh.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Mh,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(ur,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},na={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=bu(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Ce.fromWorkingColorSpace(Sn.copy(this),t),Math.round(ye(Sn.r*255,0,255))*65536+Math.round(ye(Sn.g*255,0,255))*256+Math.round(ye(Sn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Sn.copy(this),e);const n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=tn){Ce.fromWorkingColorSpace(Sn.copy(this),t);const e=Sn.r,n=Sn.g,s=Sn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(na);const n=Mo(hs.h,na.h,e),s=Mo(hs.s,na.s,e),r=Mo(hs.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new ce;ce.NAMES=lf;let H0=0;class wi extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=wr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ll,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==Gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xs extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rn=new U,ia=new qt;let G0=0;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}}class uf extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hf extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ke extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let W0=0;const Zn=new pe,Ic=new qe,dr=new U,Yn=new rs,oo=new rs,dn=new U;class mn extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?hf:uf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Yn.min,oo.min),Yn.expandByPoint(dn),dn.addVectors(Yn.max,oo.max),Yn.expandByPoint(dn)):(Yn.expandByPoint(oo.min),Yn.expandByPoint(oo.max))}Yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(t,l),dn.add(dr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new U,c[F]=new U;const l=new U,u=new U,h=new U,d=new qt,f=new qt,g=new qt,v=new U,m=new U;function p(F,E,x){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,x),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,x),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(w),a[F].add(v),a[E].add(v),a[x].add(v),c[F].add(m),c[E].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,E=b.length;F<E;++F){const x=b[F],w=x.start,O=x.count;for(let W=w,Y=w+O;W<Y;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const T=new U,M=new U,L=new U,R=new U;function N(F){L.fromBufferAttribute(s,F),R.copy(L);const E=a[F];T.copy(E),T.sub(L.multiplyScalar(L.dot(E))).normalize(),M.crossVectors(R,E);const w=M.dot(c[F])<0?-1:1;o.setXYZW(F,T.x,T.y,T.z,w)}for(let F=0,E=b.length;F<E;++F){const x=b[F],w=x.start,O=x.count;for(let W=w,Y=w+O;W<Y;W+=3)N(t.getX(W+0)),N(t.getX(W+1)),N(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new We(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new mn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new pe,Fs=new Go,sa=new Ii,bh=new U,ra=new U,oa=new U,aa=new U,Dc=new U,ca=new U,Th=new U,la=new U;class ge extends qe{constructor(t=new mn,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Dc.fromBufferAttribute(h,t),o?ca.addScaledVector(Dc,u):ca.addScaledVector(Dc.sub(e),u))}e.add(ca)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(sa.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(sa,bh)===null||Fs.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,L=T;M<L;M+=3){const R=a.getX(M),N=a.getX(M+1),F=a.getX(M+2);s=ua(this,p,t,n,l,u,h,R,N,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=ua(this,o,t,n,l,u,h,b,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,L=T;M<L;M+=3){const R=M,N=M+1,F=M+2;s=ua(this,p,t,n,l,u,h,R,N,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,T=m+1,M=m+2;s=ua(this,o,t,n,l,u,h,b,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function X0(i,t,e,n,s,r,o,a){let c;if(t.side===kn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:i}}function ua(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ra),i.getVertexPosition(c,oa),i.getVertexPosition(l,aa);const u=X0(i,t,e,n,ra,oa,aa,Th);if(u){const h=new U;Hn.getBarycoord(Th,ra,oa,aa,h),s&&(u.uv=Hn.getInterpolatedAttribute(s,a,c,l,h,new qt)),r&&(u.uv1=Hn.getInterpolatedAttribute(r,a,c,l,h,new qt)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};Hn.getNormal(ra,oa,aa,d.normal),u.face=d,u.barycoord=h}return u}class jr extends mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function g(v,m,p,b,T,M,L,R,N,F,E){const x=M/N,w=L/F,O=M/2,W=L/2,Y=R/2,Q=N+1,K=F+1;let H=0,X=0;const pt=new U;for(let mt=0;mt<K;mt++){const dt=mt*w-W;for(let kt=0;kt<Q;kt++){const Ot=kt*x-O;pt[v]=Ot*b,pt[m]=dt*T,pt[p]=Y,l.push(pt.x,pt.y,pt.z),pt[v]=0,pt[m]=0,pt[p]=R>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(kt/N),h.push(1-mt/F),H+=1}}for(let mt=0;mt<F;mt++)for(let dt=0;dt<N;dt++){const kt=d+dt+Q*mt,Ot=d+dt+Q*(mt+1),lt=d+(dt+1)+Q*(mt+1),rt=d+(dt+1)+Q*mt;c.push(kt,Ot,rt),c.push(Ot,lt,rt),X+=6}a.addGroup(f,X,E),f+=X,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){const t={};for(let e=0;e<i.length;e++){const n=zr(i[e]);for(const s in n)t[s]=n[s]}return t}function Y0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function df(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const q0={clone:zr,merge:Ln};var j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ff extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new U,Eh=new qt,wh=new qt;class Vn extends ff{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,wh),e.subVectors(wh,Eh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fr=-90,pr=1;class $0 extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(fr,pr,t,e);s.layers=this.layers,this.add(s);const r=new Vn(fr,pr,t,e);r.layers=this.layers,this.add(r);const o=new Vn(fr,pr,t,e);o.layers=this.layers,this.add(o);const a=new Vn(fr,pr,t,e);a.layers=this.layers,this.add(a);const c=new Vn(fr,pr,t,e);c.layers=this.layers,this.add(c);const l=new Vn(fr,pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class pf extends an{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ur,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Z0 extends Ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Ts});r.uniforms.tEquirect.value=e;const o=new ge(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Un),new $0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ei extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J0={type:"move"};class Nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class wu extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Q0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new U;class Au{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Au(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ah=new U,Rh=new Ne,Ch=new Ne,tm=new U,Lh=new pe,ha=new U,Uc=new Ii,Ph=new pe,Fc=new Go;class em extends ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rs),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ha),this.boundingSphere.expandByPoint(ha)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(s),t.ray.intersectsSphere(Uc)!==!1&&(Ph.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(Ph),!(this.boundingBox!==null&&Fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Rh.fromBufferAttribute(s.attributes.skinIndex,t),Ch.fromBufferAttribute(s.attributes.skinWeight,t),Ah.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Ch.getComponent(r);if(o!==0){const a=Rh.getComponent(r);Lh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(tm.copy(Ah).applyMatrix4(Lh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class mf extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Kr extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=xn,u=xn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ih=new pe,nm=new pe;class Ru{constructor(t=[],e=[]){this.uuid=gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:nm;Ih.multiplyMatrices(a,e[r]),Ih.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ru(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Kr(e,t,t,Tn,pi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new mf),this.bones.push(o),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class ql extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const mr=new pe,Dh=new pe,da=[],Nh=new rs,im=new pe,ao=new ge,co=new Ii;class sm extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,im)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Nh.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(Nh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),co.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),t.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Dh.multiplyMatrices(n,mr),ao.matrixWorld=Dh,ao.raycast(t,da);for(let o=0,a=da.length;o<a;o++){const c=da[o];c.instanceId=r,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,_u,pi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const kc=new U,rm=new U,om=new xe;class Ki{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=kc.subVectors(n,e).cross(rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||om.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new Ii,fa=new U;class Cu{constructor(t=new Ki,e=new Ki,n=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],b=s[13],T=s[14],M=s[15];if(n[0].setComponents(c-r,d-l,m-f,M-p).normalize(),n[1].setComponents(c+r,d+l,m+f,M+p).normalize(),n[2].setComponents(c+o,d+u,m+g,M+b).normalize(),n[3].setComponents(c-o,d-u,m-g,M-b).normalize(),n[4].setComponents(c-a,d-h,m-v,M-T).normalize(),e===Qi)n[5].setComponents(c+a,d+h,m+v,M+T).normalize();else if(e===Ha)n[5].setComponents(a,h,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gf extends wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ga=new U,Wa=new U,Uh=new pe,lo=new Go,pa=new Ii,Oc=new U,Fh=new U;class Lu extends qe{constructor(t=new mn,e=new gf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Uh.copy(s).invert(),lo.copy(t.ray).applyMatrix4(Uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=u.getX(v),b=u.getX(v+1),T=ma(this,t,lo,c,p,b,v);T&&e.push(T)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=ma(this,t,lo,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=ma(this,t,lo,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=ma(this,t,lo,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ma(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ga,Wa,Oc,Fh)>n)return;Oc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Oc);if(!(l<t.near||l>t.far))return{distance:l,point:Fh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const kh=new U,Oh=new U;class am extends Lu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kh.fromBufferAttribute(e,s),Oh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Oh);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cm extends Lu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class vf extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bh=new pe,jl=new Go,ga=new Ii,va=new U;class lm extends qe{constructor(t=new mn,e=new vf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Bh.copy(s).invert(),jl.copy(t.ray).applyMatrix4(Bh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);va.fromBufferAttribute(h,m),zh(va,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)va.fromBufferAttribute(h,g),zh(va,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zh(i,t,e,n,s,r,o){const a=jl.distanceSqToPoint(i);if(a<e){const c=new U;jl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ps extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pu extends an{constructor(t,e,n,s,r,o,a,c,l,u=Ar){if(u!==Ar&&u!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ar&&(n=Cs),n===void 0&&u===Or&&(n=kr),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],o=[],a=new U,c=new pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Iu extends Di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new qt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class um extends Iu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Du(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const xa=new U,Bc=new Du,zc=new Du,Vc=new Du;class Kl extends Di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),l=xa);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Bc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),zc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),Vc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),zc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Vc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Bc.calc(c),zc.calc(c),Vc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function hm(i,t){const e=1-i;return e*e*t}function dm(i,t){return 2*(1-i)*i*t}function fm(i,t){return i*i*t}function So(i,t,e,n){return hm(i,t)+dm(i,e)+fm(i,n)}function pm(i,t){const e=1-i;return e*e*e*t}function mm(i,t){const e=1-i;return 3*e*e*i*t}function gm(i,t){return 3*(1-i)*i*i*t}function vm(i,t){return i*i*i*t}function bo(i,t,e,n,s){return pm(i,t)+mm(i,e)+gm(i,n)+vm(i,s)}class xf extends Di{constructor(t=new qt,e=new qt,n=new qt,s=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new qt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xm extends Di{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y),bo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _f extends Di{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _m extends Di{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends Di{constructor(t=new qt,e=new qt,n=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new qt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends Di{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y),So(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sf extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Vh(a,c.x,l.x,u.x,h.x),Vh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new qt().fromArray(s))}return this}}var $l=Object.freeze({__proto__:null,ArcCurve:um,CatmullRomCurve3:Kl,CubicBezierCurve:xf,CubicBezierCurve3:xm,EllipseCurve:Iu,LineCurve:_f,LineCurve3:_m,QuadraticBezierCurve:yf,QuadraticBezierCurve3:Mf,SplineCurve:Sf});class ym extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $l[s.type]().fromJSON(s))}return this}}class Mm extends ym{constructor(t){super(),this.type="Path",this.currentPoint=new qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _f(this.currentPoint.clone(),new qt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new yf(this.currentPoint.clone(),new qt(t,e),new qt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new xf(this.currentPoint.clone(),new qt(t,e),new qt(n,s),new qt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Iu(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ec extends mn{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new U,d=new qt,f=new U,g=new U,v=new U;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let b=0;b<=e;b++){const T=n+b*u*s,M=Math.sin(T),L=Math.cos(T);for(let R=0;R<=t.length-1;R++){h.x=t[R].x*M,h.y=t[R].y,h.z=t[R].x*L,o.push(h.x,h.y,h.z),d.x=b/e,d.y=R/(t.length-1),a.push(d.x,d.y);const N=c[3*R+0]*M,F=c[3*R+1],E=c[3*R+0]*L;l.push(N,F,E)}}for(let b=0;b<e;b++)for(let T=0;T<t.length-1;T++){const M=T+b*t.length,L=M,R=M+t.length,N=M+t.length+1,F=M+1;r.push(L,R,F),r.push(N,F,R)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.points,t.segments,t.phiStart,t.phiLength)}}class Nu extends ec{constructor(t=1,e=1,n=4,s=8){const r=new Mm;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Nu(t.radius,t.length,t.capSegments,t.radialSegments)}}class Uu extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,u=new qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class nc extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const b=p*d-o;for(let T=0;T<l;T++){const M=T*h-r;g.push(M,-b,0),v.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const T=b+l*p,M=b+l*(p+1),L=b+1+l*(p+1),R=b+1+l*p;f.push(T,M,R),f.push(M,L,R)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fu extends mn{constructor(t=new Mf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new qt;let u=new U;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),b(),p()}function m(T){u=t.getPointAt(T/e,u);const M=o.normals[T],L=o.binormals[T];for(let R=0;R<=s;R++){const N=R/s*Math.PI*2,F=Math.sin(N),E=-Math.cos(N);c.x=E*M.x+F*L.x,c.y=E*M.y+F*L.y,c.z=E*M.z+F*L.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=e;T++)for(let M=1;M<=s;M++){const L=(s+1)*(T-1)+(M-1),R=(s+1)*T+(M-1),N=(s+1)*T+M,F=(s+1)*(T-1)+M;g.push(L,R,F),g.push(R,N,F)}}function b(){for(let T=0;T<=e;T++)for(let M=0;M<=s;M++)l.x=T/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Fu(new $l[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ts extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ri extends ts{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Sm extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bm extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function _a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Em(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Hh(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function bf(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class Wo{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wm extends Wo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case oh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,c=2*n-e;break;case oh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let L=0;L!==a;++L)r[L]=p*o[u+L]+b*o[l+L]+T*o[c+L]+M*o[h+L];return r}}class Am extends Wo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}}class Rm extends Wo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ni{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Am(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Tm(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=e[h+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Do;class $r extends Ni{constructor(t,e,n){super(t,e,n)}}$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Io;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;class Tf extends Ni{}Tf.prototype.ValueTypeName="color";class Vr extends Ni{}Vr.prototype.ValueTypeName="number";class Cm extends Wo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let u=l+a;l!==u;l+=4)yi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Hr extends Ni{InterpolantFactoryMethodLinear(t){return new Cm(this.times,this.values,this.getValueSize(),t)}}Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zr extends Ni{constructor(t,e,n){super(t,e,n)}}Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Io;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class Gr extends Ni{}Gr.prototype.ValueTypeName="vector";class Lm{constructor(t="",e=-1,n=[],s=Zp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=gi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Im(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Em(c);c=Hh(c,1,u),l=Hh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Vr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const m=[],p=[];bf(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){const T=d[g];m.push(T.time),p.push(T.morphTarget===v?1:0)}s.push(new Vr(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{const f=".bones["+e[h].name+"]";n(Gr,f+".position",d,"pos",s),n(Hr,f+".quaternion",d,"rot",s),n(Gr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Pm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vr;case"vector":case"vector2":case"vector3":case"vector4":return Gr;case"color":return Tf;case"quaternion":return Hr;case"bool":case"boolean":return $r;case"string":return Zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Im(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Pm(i.type);if(i.times===void 0){const e=[],n=[];bf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const _s={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Nm=new Dm;class Jr{constructor(t){this.manager=t!==void 0?t:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";const zi={};class Um extends Error{constructor(t,e){super(t),this.response=e}}class Ef extends Jr{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=_s.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(zi[t]!==void 0){zi[t].push({onLoad:e,onProgress:n,onError:s});return}zi[t]=[],zi[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=zi[t],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){b();function b(){h.read().then(({done:T,value:M})=>{if(T)p.close();else{v+=M.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let R=0,N=u.length;R<N;R++){const F=u[R];F.onProgress&&F.onProgress(L)}p.enqueue(M),b()}},T=>{p.error(T)})}}});return new Response(m)}else throw new Um(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{_s.add(t,l);const u=zi[t];delete zi[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=zi[t];if(u===void 0)throw this.manager.itemError(t),l;delete zi[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Fm extends Jr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_s.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=No("img");function c(){u(),_s.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ku extends Jr{constructor(t){super(t)}load(t,e,n,s){const r=new an,o=new Fm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ic extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wf extends ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Hc=new pe,Gh=new U,Wh=new U;class Ou{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cu,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class km extends Ou{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Br*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Om extends ic{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new km}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xh=new pe,uo=new U,Gc=new U;class Bm extends Ou{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),uo.setFromMatrixPosition(t.matrixWorld),n.position.copy(uo),Gc.copy(n.position),Gc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gc),n.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),Xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh)}}class Af extends ic{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xo extends ff{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zm extends Ou{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bu extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new zm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class To{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Vm extends Jr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_s.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _s.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),_s.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});_s.add(t,c),r.manager.itemStart(t)}}class Hm extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const zu="\\[\\]\\.:\\/",Gm=new RegExp("["+zu+"]","g"),Vu="[^"+zu+"]",Wm="[^"+zu.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Ym=/(WCOD+)?/.source.replace("WCOD",Wm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Km=new RegExp("^"+Xm+Ym+qm+jm+"$"),$m=["material","materials","bones","map"];class Zm{constructor(t,e,n){const s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ke{constructor(t,e,n){this.path=e,this.parsedPath=n||ke.parseTrackName(e),this.node=ke.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ke.Composite(t,e,n):new ke(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(t){const e=Km.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ke.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[s];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ke.Composite=Zm;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Yh=new pe;class Rf{constructor(t,e,n=0,s=1/0){this.ray=new Go(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Eu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,n=[]){return Zl(t,this,n,e),n.sort(qh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zl(t[s],this,n,e);return n.sort(qh),n}}function qh(i,t){return i.distance-t.distance}function Zl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Zl(r[o],t,e,!0)}}function jh(i,t,e,n){const s=Jm(n);switch(e){case $d:return i*t;case Jd:return i*t;case Qd:return i*t*2;case _u:return i*t/s.components*s.byteLength;case yu:return i*t/s.components*s.byteLength;case tf:return i*t*2/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case Zd:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Su:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case zl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ef:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jm(i){switch(i){case ss:case qd:return{byteLength:1,components:1};case Po:case jd:case Ho:return{byteLength:2,components:1};case vu:case xu:return{byteLength:2,components:4};case Cs:case gu:case pi:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qm(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`struct PhysicalMaterial {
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
}`,Qg=`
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sv=`#ifdef USE_NORMALMAP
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
#endif`,bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,Bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ax=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:cg,batching_vertex:lg,begin_vertex:ug,beginnormal_vertex:hg,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:xg,color_fragment:_g,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:Sg,common:bg,cube_uv_reflection_fragment:Tg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:wg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Lg,colorspace_pars_fragment:Pg,envmap_fragment:Ig,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:Yg,envmap_vertex:Fg,fog_vertex:kg,fog_pars_vertex:Og,fog_fragment:Bg,fog_pars_fragment:zg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:qg,lights_toon_pars_fragment:jg,lights_phong_fragment:Kg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Qg,lights_fragment_maps:tv,lights_fragment_end:ev,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:cv,map_particle_pars_fragment:lv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphinstance_vertex:dv,morphcolor_vertex:fv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:vv,normal_fragment_maps:xv,normal_pars_fragment:_v,normal_pars_vertex:yv,normal_vertex:Mv,normalmap_pars_fragment:Sv,clearcoat_normal_fragment_begin:bv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:wv,opaque_fragment:Av,packing:Rv,premultiplied_alpha_fragment:Cv,project_vertex:Lv,dithering_fragment:Pv,dithering_pars_fragment:Iv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Nv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:Fv,shadowmap_vertex:kv,shadowmask_pars_fragment:Ov,skinbase_vertex:Bv,skinning_pars_vertex:zv,skinning_vertex:Vv,skinnormal_vertex:Hv,specularmap_fragment:Gv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:Yv,transmission_fragment:qv,transmission_pars_fragment:jv,uv_pars_fragment:Kv,uv_pars_vertex:$v,uv_vertex:Zv,worldpos_vertex:Jv,background_vert:Qv,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distanceRGBA_vert:ax,distanceRGBA_frag:cx,equirect_vert:lx,equirect_frag:ux,linedashed_vert:hx,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:vx,meshmatcap_frag:xx,meshnormal_vert:_x,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:bx,meshphysical_frag:Tx,meshtoon_vert:Ex,meshtoon_frag:wx,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Lx,sprite_vert:Px,sprite_frag:Ix},Yt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Si={basic:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Ln([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Ln([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Ln([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Ln([Yt.points,Yt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Ln([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Ln([Yt.common,Yt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Ln([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Ln([Yt.sprite,Yt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Ln([Yt.common,Yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Ln([Yt.lights,Yt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Si.physical={uniforms:Ln([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const ya={r:0,b:0,g:0},Os=new Li,Dx=new pe;function Nx(i,t,e,n,s,r,o){const a=new ce(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function v(T){let M=!1;const L=g(T);L===null?p(a,c):L&&L.isColor&&(p(L,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){const L=g(M);L&&(L.isCubeTexture||L.mapping===tc)?(u===void 0&&(u=new ge(new jr(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:zr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,N,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Os.copy(M.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(Os)),u.material.toneMapped=Ce.getTransfer(L.colorSpace)!==Oe,(h!==L||d!==L.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new ge(new nc(2,2),new $e({name:"BackgroundMaterial",uniforms:zr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(L.colorSpace)!==Oe,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=L,d=L.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,M){T.getRGB(ya,df(i)),n.buffers.color.setClear(ya.r,ya.g,ya.b,M,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:m,dispose:b}}function Ux(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(x,w,O,W,Y){let Q=!1;const K=h(W,O,w);r!==K&&(r=K,l(r.object)),Q=f(x,W,O,Y),Q&&g(x,W,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(x,w,O,W),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,w,O){const W=O.wireframe===!0;let Y=n[x.id];Y===void 0&&(Y={},n[x.id]=Y);let Q=Y[w.id];Q===void 0&&(Q={},Y[w.id]=Q);let K=Q[W];return K===void 0&&(K=d(c()),Q[W]=K),K}function d(x){const w=[],O=[],W=[];for(let Y=0;Y<e;Y++)w[Y]=0,O[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:O,attributeDivisors:W,object:x,attributes:{},index:null}}function f(x,w,O,W){const Y=r.attributes,Q=w.attributes;let K=0;const H=O.getAttributes();for(const X in H)if(H[X].location>=0){const mt=Y[X];let dt=Q[X];if(dt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor)),mt===void 0||mt.attribute!==dt||dt&&mt.data!==dt.data)return!0;K++}return r.attributesNum!==K||r.index!==W}function g(x,w,O,W){const Y={},Q=w.attributes;let K=0;const H=O.getAttributes();for(const X in H)if(H[X].location>=0){let mt=Q[X];mt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(mt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(mt=x.instanceColor));const dt={};dt.attribute=mt,mt&&mt.data&&(dt.data=mt.data),Y[X]=dt,K++}r.attributes=Y,r.attributesNum=K,r.index=W}function v(){const x=r.newAttributes;for(let w=0,O=x.length;w<O;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){const O=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;O[x]=1,W[x]===0&&(i.enableVertexAttribArray(x),W[x]=1),Y[x]!==w&&(i.vertexAttribDivisor(x,w),Y[x]=w)}function b(){const x=r.newAttributes,w=r.enabledAttributes;for(let O=0,W=w.length;O<W;O++)w[O]!==x[O]&&(i.disableVertexAttribArray(O),w[O]=0)}function T(x,w,O,W,Y,Q,K){K===!0?i.vertexAttribIPointer(x,w,O,Y,Q):i.vertexAttribPointer(x,w,O,W,Y,Q)}function M(x,w,O,W){v();const Y=W.attributes,Q=O.getAttributes(),K=w.defaultAttributeValues;for(const H in Q){const X=Q[H];if(X.location>=0){let pt=Y[H];if(pt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor)),pt!==void 0){const mt=pt.normalized,dt=pt.itemSize,kt=t.get(pt);if(kt===void 0)continue;const Ot=kt.buffer,lt=kt.type,rt=kt.bytesPerElement,bt=lt===i.INT||lt===i.UNSIGNED_INT||pt.gpuType===gu;if(pt.isInterleavedBufferAttribute){const Tt=pt.data,Vt=Tt.stride,Z=pt.offset;if(Tt.isInstancedInterleavedBuffer){for(let nt=0;nt<X.locationSize;nt++)p(X.location+nt,Tt.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let nt=0;nt<X.locationSize;nt++)m(X.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let nt=0;nt<X.locationSize;nt++)T(X.location+nt,dt/X.locationSize,lt,mt,Vt*rt,(Z+dt/X.locationSize*nt)*rt,bt)}else{if(pt.isInstancedBufferAttribute){for(let Tt=0;Tt<X.locationSize;Tt++)p(X.location+Tt,pt.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)m(X.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Tt=0;Tt<X.locationSize;Tt++)T(X.location+Tt,dt/X.locationSize,lt,mt,dt*rt,dt/X.locationSize*Tt*rt,bt)}}else if(K!==void 0){const mt=K[H];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(X.location,mt);break;case 3:i.vertexAttrib3fv(X.location,mt);break;case 4:i.vertexAttrib4fv(X.location,mt);break;default:i.vertexAttrib1fv(X.location,mt)}}}}b()}function L(){F();for(const x in n){const w=n[x];for(const O in w){const W=w[O];for(const Y in W)u(W[Y].object),delete W[Y];delete w[O]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const w=n[x.id];for(const O in w){const W=w[O];for(const Y in W)u(W[Y].object),delete W[Y];delete w[O]}delete n[x.id]}function N(x){for(const w in n){const O=n[w];if(O[x.id]===void 0)continue;const W=O[x.id];for(const Y in W)u(W[Y].object),delete W[Y];delete O[x.id]}}function F(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Fx(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Tn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){const F=N===Ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ss&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==pi&&!F)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:L,maxSamples:R}}function Ox(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ki,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const b=r?0:n,T=b*4;let M=p.clippingState||null;c.value=M,M=u(g,d,T,f);for(let L=0;L!==T;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==v;++T,M+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Bx(i){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=Ur:a===xl&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vl||a===xl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Z0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Sr=4,Kh=[.125,.215,.35,.446,.526,.582],Ws=20,Wc=new Xo,$h=new ce;let Xc=null,Yc=0,qc=0,jc=!1;const Hs=(1+Math.sqrt(5))/2,gr=1/Hs,Zh=[new U(-Hs,gr,0),new U(Hs,gr,0),new U(-gr,0,Hs),new U(gr,0,Hs),new U(0,Hs,-gr),new U(0,Hs,gr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],zx=new U;class Jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=zx}=r;Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xc,Yc,qc),this._renderer.xr.enabled=jc,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Ho,format:Tn,colorSpace:On,depthBuffer:!1},s=Jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(r)),this._blurMaterial=Hx(r,t,e)}return s}_compileMaterial(t){const e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Wc)}_sceneToCubeUV(t,e,n,s,r){const c=new Vn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor($h),h.toneMapping=Es,h.autoClear=!1;const g=new xs({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),v=new ge(new jr,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy($h),m=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):T===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const M=this._cubeSize;Ma(s,T*M,b>2?M:0,M,M),h.setRenderTarget(s),m&&h.render(v,c),h.render(t,c)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ur||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ma(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Wc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(s-r-1)%Zh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ge(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ws;m>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);const p=[];let b=0;for(let N=0;N<Ws;++N){const F=N/v,E=Math.exp(-F*F/2);p.push(E),N===0?b+=E:N<m&&(b+=2*E)}for(let N=0;N<p.length;N++)p[N]=p[N]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const M=this._sizeLods[s],L=3*M*(s>T-Sr?s-T+Sr:0),R=4*(this._cubeSize-M);Ma(e,L,R,3*M,2*M),c.setRenderTarget(e),c.render(h,Wc)}}function Vx(i){const t=[],e=[],n=[];let s=i;const r=i-Sr+1+Kh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Sr?c=Kh[o-i+Sr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),T=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let R=0;R<f;R++){const N=R%3*2/3-1,F=R>2?0:-1,E=[N,F,0,N+2/3,F,0,N+2/3,F+1,0,N,F,0,N+2/3,F+1,0,N,F+1,0];b.set(E,v*g*R),T.set(d,m*g*R);const x=[R,R,R,R,R,R];M.set(x,p*g*R)}const L=new mn;L.setAttribute("position",new We(b,v)),L.setAttribute("uv",new We(T,m)),L.setAttribute("faceIndex",new We(M,p)),t.push(L),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jh(i,t,e){const n=new Ls(i,t,e);return n.texture.mapping=tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hx(i,t,e){const n=new Float32Array(Ws),s=new U(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Qh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function td(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function Gx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===vl||c===xl,u=c===Ur||c===Fr;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Jl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Jl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xx(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let T=0,M=b.length;T<M;T+=3){const L=b[T+0],R=b[T+1],N=b[T+2];d.push(L,R,R,N,N,L)}}else if(g!==void 0){const b=g.array;v=g.version;for(let T=0,M=b.length/3-1;T<M;T+=3){const L=T+0,R=T+1,N=T+2;d.push(L,R,R,N,N,L)}}else return;const m=new(af(d)?hf:uf)(d,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Yx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jx(i,t,e){const n=new WeakMap,s=new Ne;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let x=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let L=a.attributes.position.count*M,R=1;L>t.maxTextureSize&&(R=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const N=new Float32Array(L*R*4*h),F=new cf(N,L,R,h);F.type=pi,F.needsUpdate=!0;const E=M*4;for(let w=0;w<h;w++){const O=p[w],W=b[w],Y=T[w],Q=L*R*4*w;for(let K=0;K<O.count;K++){const H=K*E;g===!0&&(s.fromBufferAttribute(O,K),N[Q+H+0]=s.x,N[Q+H+1]=s.y,N[Q+H+2]=s.z,N[Q+H+3]=0),v===!0&&(s.fromBufferAttribute(W,K),N[Q+H+4]=s.x,N[Q+H+5]=s.y,N[Q+H+6]=s.z,N[Q+H+7]=0),m===!0&&(s.fromBufferAttribute(Y,K),N[Q+H+8]=s.x,N[Q+H+9]=s.y,N[Q+H+10]=s.z,N[Q+H+11]=Y.itemSize===4?s.w:1)}}d={count:h,texture:F,size:new qt(L,R)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Kx(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Lf=new an,ed=new Pu(1,1),Pf=new cf,If=new N0,Df=new pf,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function Qr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function Jx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function Qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function t_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(ln(e,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),un(e,n)}}function e_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(ln(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),un(e,n)}}function n_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(ln(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),un(e,n)}}function i_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function r_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function o_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function a_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function l_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function h_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=rf,r=ed):r=Lf,e.setTexture2D(t||r,s)}function d_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function f_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Df,s)}function p_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pf,s)}function m_(i){switch(i){case 5126:return $x;case 35664:return Zx;case 35665:return Jx;case 35666:return Qx;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,t){i.uniform1fv(this.addr,t)}function v_(i,t){const e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){const e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){const e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function y_(i,t){const e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M_(i,t){const e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S_(i,t){const e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function E_(i,t){i.uniform3iv(this.addr,t)}function w_(i,t){i.uniform4iv(this.addr,t)}function A_(i,t){i.uniform1uiv(this.addr,t)}function R_(i,t){i.uniform2uiv(this.addr,t)}function C_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){const n=this.cache,s=t.length,r=sc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lf,r[o])}function I_(i,t,e){const n=this.cache,s=t.length,r=sc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||If,r[o])}function D_(i,t,e){const n=this.cache,s=t.length,r=sc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Df,r[o])}function N_(i,t,e){const n=this.cache,s=t.length,r=sc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pf,r[o])}function U_(i){switch(i){case 5126:return g_;case 35664:return v_;case 35665:return x_;case 35666:return __;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return w_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}class F_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}}class k_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}}class O_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){const n=i.name,s=n.length;for(Kc.lastIndex=0;;){const r=Kc.exec(n),o=Kc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ad(e,l===void 0?new F_(a,i,t):new k_(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new O_(a),ad(e,h)),e=h}}}class Da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const z_=37297;let V_=0;function H_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ld=new xe;function G_(i){Ce._getMatrix(ld,Ce.workingColorSpace,i);const t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ud(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+H_(i.getShaderSource(t),o)}else return s}function W_(i,t){const e=G_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X_(i,t){let e;switch(t){case Gp:e="Linear";break;case Wp:e="Reinhard";break;case Xp:e="Cineon";break;case Yp:e="ACESFilmic";break;case jp:e="AgX";break;case Kp:e="Neutral";break;case qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sa=new U;function Y_(){Ce.getLuminanceCoefficients(Sa);const i=Sa.x.toFixed(4),t=Sa.y.toFixed(4),e=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function j_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mo(i){return i!==""}function hd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace($_,J_)}const Z_=new Map;function J_(i,t){let e=_e[t];if(e===void 0){const n=Z_.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Q_,ty)}function ty(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ey(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function ny(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case Fr:t="ENVMAP_TYPE_CUBE";break;case tc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fr:t="ENVMAP_MODE_REFRACTION";break}return t}function sy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wd:t="ENVMAP_BLENDING_MULTIPLY";break;case Vp:t="ENVMAP_BLENDING_MIX";break;case Hp:t="ENVMAP_BLENDING_ADD";break}return t}function ry(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function oy(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ey(e),l=ny(e),u=iy(e),h=sy(e),d=ry(e),f=q_(e),g=j_(r),v=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?_e.tonemapping_pars_fragment:"",e.toneMapping!==Es?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=Ql(o),o=hd(o,e),o=dd(o,e),a=Ql(a),a=hd(a,e),a=dd(a,e),o=fd(o),a=fd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=b+m+o,M=b+p+a,L=cd(s,s.VERTEX_SHADER,T),R=cd(s,s.FRAGMENT_SHADER,M);s.attachShader(v,L),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(w){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),W=s.getShaderInfoLog(L).trim(),Y=s.getShaderInfoLog(R).trim();let Q=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,R);else{const H=ud(s,L,"vertex"),X=ud(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+H+`
`+X)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(W===""||Y==="")&&(K=!1);K&&(w.diagnostics={runnable:Q,programLog:O,vertexShader:{log:W,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(L),s.deleteShader(R),F=new Da(s,v),E=K_(s,v)}let F;this.getUniforms=function(){return F===void 0&&N(this),F};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,z_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=R,this}let ay=0;class cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ly(t),e.set(t,n)),n}}class ly{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}}function uy(i,t,e,n,s,r,o){const a=new Eu,c=new cy,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,x,w,O,W){const Y=O.fog,Q=W.geometry,K=E.isMeshStandardMaterial?O.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||K),X=H&&H.mapping===tc?H.image.height:null,pt=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dt=mt!==void 0?mt.length:0;let kt=0;Q.morphAttributes.position!==void 0&&(kt=1),Q.morphAttributes.normal!==void 0&&(kt=2),Q.morphAttributes.color!==void 0&&(kt=3);let Ot,lt,rt,bt;if(pt){const Gt=Si[pt];Ot=Gt.vertexShader,lt=Gt.fragmentShader}else Ot=E.vertexShader,lt=E.fragmentShader,c.update(E),rt=c.getVertexShaderID(E),bt=c.getFragmentShaderID(E);const Tt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),Z=W.isInstancedMesh===!0,nt=W.isBatchedMesh===!0,it=!!E.map,yt=!!E.matcap,Mt=!!H,A=!!E.aoMap,At=!!E.lightMap,ot=!!E.bumpMap,V=!!E.normalMap,B=!!E.displacementMap,$=!!E.emissiveMap,k=!!E.metalnessMap,y=!!E.roughnessMap,_=E.anisotropy>0,S=E.clearcoat>0,P=E.dispersion>0,z=E.iridescence>0,I=E.sheen>0,j=E.transmission>0,D=_&&!!E.anisotropyMap,J=S&&!!E.clearcoatMap,ct=S&&!!E.clearcoatNormalMap,q=S&&!!E.clearcoatRoughnessMap,at=z&&!!E.iridescenceMap,wt=z&&!!E.iridescenceThicknessMap,St=I&&!!E.sheenColorMap,gt=I&&!!E.sheenRoughnessMap,Et=!!E.specularMap,_t=!!E.specularColorMap,Ct=!!E.specularIntensityMap,G=j&&!!E.transmissionMap,Rt=j&&!!E.thicknessMap,ut=!!E.gradientMap,vt=!!E.alphaMap,Ft=E.alphaTest>0,Ut=!!E.alphaHash,Lt=!!E.extensions;let Xt=Es;E.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const Kt={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:Ot,fragmentShader:lt,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:bt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:nt,batchingColor:nt&&W._colorsTexture!==null,instancing:Z,instancingColor:Z&&W.instanceColor!==null,instancingMorph:Z&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:On,alphaToCoverage:!!E.alphaToCoverage,map:it,matcap:yt,envMap:Mt,envMapMode:Mt&&H.mapping,envMapCubeUVHeight:X,aoMap:A,lightMap:At,bumpMap:ot,normalMap:V,displacementMap:d&&B,emissiveMap:$,normalMapObjectSpace:V&&E.normalMapType===e0,normalMapTangentSpace:V&&E.normalMapType===sf,metalnessMap:k,roughnessMap:y,anisotropy:_,anisotropyMap:D,clearcoat:S,clearcoatMap:J,clearcoatNormalMap:ct,clearcoatRoughnessMap:q,dispersion:P,iridescence:z,iridescenceMap:at,iridescenceThicknessMap:wt,sheen:I,sheenColorMap:St,sheenRoughnessMap:gt,specularMap:Et,specularColorMap:_t,specularIntensityMap:Ct,transmission:j,transmissionMap:G,thicknessMap:Rt,gradientMap:ut,opaque:E.transparent===!1&&E.blending===wr&&E.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ft,alphaHash:Ut,combine:E.combine,mapUv:it&&v(E.map.channel),aoMapUv:A&&v(E.aoMap.channel),lightMapUv:At&&v(E.lightMap.channel),bumpMapUv:ot&&v(E.bumpMap.channel),normalMapUv:V&&v(E.normalMap.channel),displacementMapUv:B&&v(E.displacementMap.channel),emissiveMapUv:$&&v(E.emissiveMap.channel),metalnessMapUv:k&&v(E.metalnessMap.channel),roughnessMapUv:y&&v(E.roughnessMap.channel),anisotropyMapUv:D&&v(E.anisotropyMap.channel),clearcoatMapUv:J&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(E.sheenRoughnessMap.channel),specularMapUv:Et&&v(E.specularMap.channel),specularColorMapUv:_t&&v(E.specularColorMap.channel),specularIntensityMapUv:Ct&&v(E.specularIntensityMap.channel),transmissionMapUv:G&&v(E.transmissionMap.channel),thicknessMapUv:Rt&&v(E.thicknessMap.channel),alphaMapUv:vt&&v(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(V||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Q.attributes.uv&&(it||vt),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Vt,skinning:W.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:kt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:it&&E.map.isVideoTexture===!0&&Ce.getTransfer(E.map.colorSpace)===Oe,decodeVideoTextureEmissive:$&&E.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(E.emissiveMap.colorSpace)===Oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===pn,flipSided:E.side===kn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Lt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&E.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)x.push(w),x.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(b(x,E),T(x,E),x.push(i.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function b(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function T(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const x=g[E.type];let w;if(x){const O=Si[x];w=q0.clone(O.uniforms)}else w=E.uniforms;return w}function L(E,x){let w;for(let O=0,W=u.length;O<W;O++){const Y=u[O];if(Y.cacheKey===x){w=Y,++w.usedTimes;break}}return w===void 0&&(w=new oy(i,x,E,r),u.push(w)),w}function R(E){if(--E.usedTimes===0){const x=u.indexOf(E);u[x]=u[u.length-1],u.pop(),E.destroy()}}function N(E){c.remove(E)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:R,releaseShaderCache:N,programs:u,dispose:F}}function hy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||dy),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function fy(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gd,i.set(n,[o])):s>=r.length?(o=new gd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function py(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ce};break;case"SpotLight":e={position:new U,direction:new U,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function my(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gy=0;function vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){const t=new py,e=my(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new pe,o=new pe;function a(l){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,T=0,M=0,L=0,R=0,N=0;l.sort(vy);for(let E=0,x=l.length;E<x;E++){const w=l[E],O=w.color,W=w.intensity,Y=w.distance,Q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=O.r*W,h+=O.g*W,d+=O.b*W;else if(w.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(w.sh.coefficients[K],W);N++}else if(w.isDirectionalLight){const K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const H=w.shadow,X=e.get(w);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=w.shadow.matrix,b++}n.directional[f]=K,f++}else if(w.isSpotLight){const K=t.get(w);K.position.setFromMatrixPosition(w.matrixWorld),K.color.copy(O).multiplyScalar(W),K.distance=Y,K.coneCos=Math.cos(w.angle),K.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),K.decay=w.decay,n.spot[v]=K;const H=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,H.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[v]=H.matrix,w.castShadow){const X=e.get(w);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=Q,M++}v++}else if(w.isRectAreaLight){const K=t.get(w);K.color.copy(O).multiplyScalar(W),K.halfWidth.set(w.width*.5,0,0),K.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=K,m++}else if(w.isPointLight){const K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),K.distance=w.distance,K.decay=w.decay,w.castShadow){const H=w.shadow,X=e.get(w);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=w.shadow.matrix,T++}n.point[g]=K,g++}else if(w.isHemisphereLight){const K=t.get(w);K.skyColor.copy(w.color).multiplyScalar(W),K.groundColor.copy(w.groundColor).multiplyScalar(W),n.hemi[p]=K,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const F=n.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==b||F.numPointShadows!==T||F.numSpotShadows!==M||F.numSpotMaps!==L||F.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=N,F.directionalLength=f,F.pointLength=g,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=b,F.numPointShadows=T,F.numSpotShadows=M,F.numSpotMaps=L,F.numLightProbes=N,n.version=gy++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const T=l[p];if(T.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(T.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function vd(i){const t=new xy(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _y(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new vd(i),t.set(s,[a])):r>=o.length?(a=new vd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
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
}`;function Sy(i,t,e){let n=new Cu;const s=new qt,r=new qt,o=new Ne,a=new Sm({depthPacking:t0}),c=new bm,l={},u=e.maxTextureSize,h={[xi]:kn,[kn]:xi,[pn]:pn},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:yy,fragmentShader:My}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new mn;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let p=this.type;this.render=function(R,N,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ts),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=p!==Vi&&this.type===Vi,Y=p===Vi&&this.type!==Vi;for(let Q=0,K=R.length;Q<K;Q++){const H=R[Q],X=H.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const pt=X.getFrameExtents();if(s.multiply(pt),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,X.mapSize.y=r.y)),X.map===null||W===!0||Y===!0){const dt=this.type!==Vi?{minFilter:xn,magFilter:xn}:{};X.map!==null&&X.map.dispose(),X.map=new Ls(s.x,s.y,dt),X.map.texture.name=H.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const mt=X.getViewportCount();for(let dt=0;dt<mt;dt++){const kt=X.getViewport(dt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),O.viewport(o),X.updateMatrices(H,dt),n=X.getFrustum(),M(N,F,X.camera,H,this.type)}X.isPointLightShadow!==!0&&this.type===Vi&&b(X,F),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,x,w)};function b(R,N){const F=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ls(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(N,null,F,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(N,null,F,f,v,null)}function T(R,N,F,E){let x=null;const w=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)x=w;else if(x=F.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const O=x.uuid,W=N.uuid;let Y=l[O];Y===void 0&&(Y={},l[O]=Y);let Q=Y[W];Q===void 0&&(Q=x.clone(),Y[W]=Q,N.addEventListener("dispose",L)),x=Q}if(x.visible=N.visible,x.wireframe=N.wireframe,E===Vi?x.side=N.shadowSide!==null?N.shadowSide:N.side:x.side=N.shadowSide!==null?N.shadowSide:h[N.side],x.alphaMap=N.alphaMap,x.alphaTest=N.alphaTest,x.map=N.map,x.clipShadows=N.clipShadows,x.clippingPlanes=N.clippingPlanes,x.clipIntersection=N.clipIntersection,x.displacementMap=N.displacementMap,x.displacementScale=N.displacementScale,x.displacementBias=N.displacementBias,x.wireframeLinewidth=N.wireframeLinewidth,x.linewidth=N.linewidth,F.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=i.properties.get(x);O.light=F}return x}function M(R,N,F,E,x){if(R.visible===!1)return;if(R.layers.test(N.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Vi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);const W=t.update(R),Y=R.material;if(Array.isArray(Y)){const Q=W.groups;for(let K=0,H=Q.length;K<H;K++){const X=Q[K],pt=Y[X.materialIndex];if(pt&&pt.visible){const mt=T(R,pt,E,x);R.onBeforeShadow(i,R,N,F,W,mt,X),i.renderBufferDirect(F,null,W,mt,R,X),R.onAfterShadow(i,R,N,F,W,mt,X)}}}else if(Y.visible){const Q=T(R,Y,E,x);R.onBeforeShadow(i,R,N,F,W,Q,null),i.renderBufferDirect(F,null,W,Q,R,null),R.onAfterShadow(i,R,N,F,W,Q,null)}}const O=R.children;for(let W=0,Y=O.length;W<Y;W++)M(O[W],N,F,E,x)}function L(R){R.target.removeEventListener("dispose",L);for(const F in l){const E=l[F],x=R.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const by={[ul]:hl,[dl]:ml,[fl]:gl,[Nr]:pl,[hl]:ul,[ml]:dl,[gl]:fl,[pl]:Nr};function Ty(i,t){function e(){let G=!1;const Rt=new Ne;let ut=null;const vt=new Ne(0,0,0,0);return{setMask:function(Ft){ut!==Ft&&!G&&(i.colorMask(Ft,Ft,Ft,Ft),ut=Ft)},setLocked:function(Ft){G=Ft},setClear:function(Ft,Ut,Lt,Xt,Kt){Kt===!0&&(Ft*=Xt,Ut*=Xt,Lt*=Xt),Rt.set(Ft,Ut,Lt,Xt),vt.equals(Rt)===!1&&(i.clearColor(Ft,Ut,Lt,Xt),vt.copy(Rt))},reset:function(){G=!1,ut=null,vt.set(-1,0,0,0)}}}function n(){let G=!1,Rt=!1,ut=null,vt=null,Ft=null;return{setReversed:function(Ut){if(Rt!==Ut){const Lt=t.get("EXT_clip_control");Rt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const Xt=Ft;Ft=null,this.setClear(Xt)}Rt=Ut},getReversed:function(){return Rt},setTest:function(Ut){Ut?Tt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Ut){ut!==Ut&&!G&&(i.depthMask(Ut),ut=Ut)},setFunc:function(Ut){if(Rt&&(Ut=by[Ut]),vt!==Ut){switch(Ut){case ul:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ut}},setLocked:function(Ut){G=Ut},setClear:function(Ut){Ft!==Ut&&(Rt&&(Ut=1-Ut),i.clearDepth(Ut),Ft=Ut)},reset:function(){G=!1,ut=null,vt=null,Ft=null,Rt=!1}}}function s(){let G=!1,Rt=null,ut=null,vt=null,Ft=null,Ut=null,Lt=null,Xt=null,Kt=null;return{setTest:function(Gt){G||(Gt?Tt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Gt){Rt!==Gt&&!G&&(i.stencilMask(Gt),Rt=Gt)},setFunc:function(Gt,me,tt){(ut!==Gt||vt!==me||Ft!==tt)&&(i.stencilFunc(Gt,me,tt),ut=Gt,vt=me,Ft=tt)},setOp:function(Gt,me,tt){(Ut!==Gt||Lt!==me||Xt!==tt)&&(i.stencilOp(Gt,me,tt),Ut=Gt,Lt=me,Xt=tt)},setLocked:function(Gt){G=Gt},setClear:function(Gt){Kt!==Gt&&(i.clearStencil(Gt),Kt=Gt)},reset:function(){G=!1,Rt=null,ut=null,vt=null,Ft=null,Ut=null,Lt=null,Xt=null,Kt=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,T=null,M=null,L=null,R=null,N=new ce(0,0,0),F=0,E=!1,x=null,w=null,O=null,W=null,Y=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),K=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),K=H>=2);let pt=null,mt={};const dt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Ot=new Ne().fromArray(dt),lt=new Ne().fromArray(kt);function rt(G,Rt,ut,vt){const Ft=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(G,Ut),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<ut;Lt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(Rt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Ut}const bt={};bt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(Nr),ot(!1),V(Qu),Tt(i.CULL_FACE),A(Ts);function Tt(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Vt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Z(G,Rt){return h[G]!==Rt?(i.bindFramebuffer(G,Rt),h[G]=Rt,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Rt),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function nt(G,Rt){let ut=f,vt=!1;if(G){ut=d.get(Rt),ut===void 0&&(ut=[],d.set(Rt,ut));const Ft=G.textures;if(ut.length!==Ft.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Lt=Ft.length;Ut<Lt;Ut++)ut[Ut]=i.COLOR_ATTACHMENT0+Ut;ut.length=Ft.length,vt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ut)}function it(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const yt={[Gs]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};yt[wp]=i.MIN,yt[Ap]=i.MAX;const Mt={[Rp]:i.ZERO,[Cp]:i.ONE,[Lp]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Ip]:i.DST_ALPHA,[Pp]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function A(G,Rt,ut,vt,Ft,Ut,Lt,Xt,Kt,Gt){if(G===Ts){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(Tt(i.BLEND),v=!0),G!==bp){if(G!==m||Gt!==E){if((p!==Gs||M!==Gs)&&(i.blendEquation(i.FUNC_ADD),p=Gs,M=Gs),Gt)switch(G){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,T=null,L=null,R=null,N.set(0,0,0),F=0,m=G,E=Gt}return}Ft=Ft||Rt,Ut=Ut||ut,Lt=Lt||vt,(Rt!==p||Ft!==M)&&(i.blendEquationSeparate(yt[Rt],yt[Ft]),p=Rt,M=Ft),(ut!==b||vt!==T||Ut!==L||Lt!==R)&&(i.blendFuncSeparate(Mt[ut],Mt[vt],Mt[Ut],Mt[Lt]),b=ut,T=vt,L=Ut,R=Lt),(Xt.equals(N)===!1||Kt!==F)&&(i.blendColor(Xt.r,Xt.g,Xt.b,Kt),N.copy(Xt),F=Kt),m=G,E=!1}function At(G,Rt){G.side===pn?Vt(i.CULL_FACE):Tt(i.CULL_FACE);let ut=G.side===kn;Rt&&(ut=!ut),ot(ut),G.blending===wr&&G.transparent===!1?A(Ts):A(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const vt=G.stencilWrite;a.setTest(vt),vt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),$(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function V(G){G!==yp?(Tt(i.CULL_FACE),G!==w&&(G===Qu?i.cullFace(i.BACK):G===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),w=G}function B(G){G!==O&&(K&&i.lineWidth(G),O=G)}function $(G,Rt,ut){G?(Tt(i.POLYGON_OFFSET_FILL),(W!==Rt||Y!==ut)&&(i.polygonOffset(Rt,ut),W=Rt,Y=ut)):Vt(i.POLYGON_OFFSET_FILL)}function k(G){G?Tt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function y(G){G===void 0&&(G=i.TEXTURE0+Q-1),pt!==G&&(i.activeTexture(G),pt=G)}function _(G,Rt,ut){ut===void 0&&(pt===null?ut=i.TEXTURE0+Q-1:ut=pt);let vt=mt[ut];vt===void 0&&(vt={type:void 0,texture:void 0},mt[ut]=vt),(vt.type!==G||vt.texture!==Rt)&&(pt!==ut&&(i.activeTexture(ut),pt=ut),i.bindTexture(G,Rt||bt[G]),vt.type=G,vt.texture=Rt)}function S(){const G=mt[pt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function I(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(G){Ot.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ot.copy(G))}function gt(G){lt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),lt.copy(G))}function Et(G,Rt){let ut=l.get(Rt);ut===void 0&&(ut=new WeakMap,l.set(Rt,ut));let vt=ut.get(G);vt===void 0&&(vt=i.getUniformBlockIndex(Rt,G.name),ut.set(G,vt))}function _t(G,Rt){const vt=l.get(Rt).get(G);c.get(Rt)!==vt&&(i.uniformBlockBinding(Rt,vt,G.__bindingPointIndex),c.set(Rt,vt))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},pt=null,mt={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,T=null,M=null,L=null,R=null,N=new ce(0,0,0),F=0,E=!1,x=null,w=null,O=null,W=null,Y=null,Ot.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Vt,bindFramebuffer:Z,drawBuffers:nt,useProgram:it,setBlending:A,setMaterial:At,setFlipSided:ot,setCullFace:V,setLineWidth:B,setPolygonOffset:$,setScissorTest:k,activeTexture:y,bindTexture:_,unbindTexture:S,compressedTexImage2D:P,compressedTexImage3D:z,texImage2D:at,texImage3D:wt,updateUBOMapping:Et,uniformBlockBinding:_t,texStorage2D:ct,texStorage3D:q,texSubImage2D:I,texSubImage3D:j,compressedTexSubImage2D:D,compressedTexSubImage3D:J,scissor:St,viewport:gt,reset:Ct}}function Ey(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return f?new OffscreenCanvas(y,_):No("canvas")}function v(y,_,S){let P=1;const z=k(y);if((z.width>S||z.height>S)&&(P=S/Math.max(z.width,z.height)),P<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const I=Math.floor(P*z.width),j=Math.floor(P*z.height);h===void 0&&(h=g(I,j));const D=_?g(I,j):h;return D.width=I,D.height=j,D.getContext("2d").drawImage(y,0,0,I,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+I+"x"+j+")."),D}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,_,S,P,z=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let I=_;if(_===i.RED&&(S===i.FLOAT&&(I=i.R32F),S===i.HALF_FLOAT&&(I=i.R16F),S===i.UNSIGNED_BYTE&&(I=i.R8)),_===i.RED_INTEGER&&(S===i.UNSIGNED_BYTE&&(I=i.R8UI),S===i.UNSIGNED_SHORT&&(I=i.R16UI),S===i.UNSIGNED_INT&&(I=i.R32UI),S===i.BYTE&&(I=i.R8I),S===i.SHORT&&(I=i.R16I),S===i.INT&&(I=i.R32I)),_===i.RG&&(S===i.FLOAT&&(I=i.RG32F),S===i.HALF_FLOAT&&(I=i.RG16F),S===i.UNSIGNED_BYTE&&(I=i.RG8)),_===i.RG_INTEGER&&(S===i.UNSIGNED_BYTE&&(I=i.RG8UI),S===i.UNSIGNED_SHORT&&(I=i.RG16UI),S===i.UNSIGNED_INT&&(I=i.RG32UI),S===i.BYTE&&(I=i.RG8I),S===i.SHORT&&(I=i.RG16I),S===i.INT&&(I=i.RG32I)),_===i.RGB_INTEGER&&(S===i.UNSIGNED_BYTE&&(I=i.RGB8UI),S===i.UNSIGNED_SHORT&&(I=i.RGB16UI),S===i.UNSIGNED_INT&&(I=i.RGB32UI),S===i.BYTE&&(I=i.RGB8I),S===i.SHORT&&(I=i.RGB16I),S===i.INT&&(I=i.RGB32I)),_===i.RGBA_INTEGER&&(S===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),S===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),S===i.UNSIGNED_INT&&(I=i.RGBA32UI),S===i.BYTE&&(I=i.RGBA8I),S===i.SHORT&&(I=i.RGBA16I),S===i.INT&&(I=i.RGBA32I)),_===i.RGB&&S===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),_===i.RGBA){const j=z?Va:Ce.getTransfer(P);S===i.FLOAT&&(I=i.RGBA32F),S===i.HALF_FLOAT&&(I=i.RGBA16F),S===i.UNSIGNED_BYTE&&(I=j===Oe?i.SRGB8_ALPHA8:i.RGBA8),S===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),S===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function M(y,_){let S;return y?_===null||_===Cs||_===kr?S=i.DEPTH24_STENCIL8:_===pi?S=i.DEPTH32F_STENCIL8:_===Po&&(S=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Cs||_===kr?S=i.DEPTH_COMPONENT24:_===pi?S=i.DEPTH_COMPONENT32F:_===Po&&(S=i.DEPTH_COMPONENT16),S}function L(y,_){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==xn&&y.minFilter!==Un?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function R(y){const _=y.target;_.removeEventListener("dispose",R),F(_),_.isVideoTexture&&u.delete(_)}function N(y){const _=y.target;_.removeEventListener("dispose",N),x(_)}function F(y){const _=n.get(y);if(_.__webglInit===void 0)return;const S=y.source,P=d.get(S);if(P){const z=P[_.__cacheKey];z.usedTimes--,z.usedTimes===0&&E(y),Object.keys(P).length===0&&d.delete(S)}n.remove(y)}function E(y){const _=n.get(y);i.deleteTexture(_.__webglTexture);const S=y.source,P=d.get(S);delete P[_.__cacheKey],o.memory.textures--}function x(y){const _=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(_.__webglFramebuffer[P]))for(let z=0;z<_.__webglFramebuffer[P].length;z++)i.deleteFramebuffer(_.__webglFramebuffer[P][z]);else i.deleteFramebuffer(_.__webglFramebuffer[P]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[P])}else{if(Array.isArray(_.__webglFramebuffer))for(let P=0;P<_.__webglFramebuffer.length;P++)i.deleteFramebuffer(_.__webglFramebuffer[P]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let P=0;P<_.__webglColorRenderbuffer.length;P++)_.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[P]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const S=y.textures;for(let P=0,z=S.length;P<z;P++){const I=n.get(S[P]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),o.memory.textures--),n.remove(S[P])}n.remove(y)}let w=0;function O(){w=0}function W(){const y=w;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),w+=1,y}function Y(y){const _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function Q(y,_){const S=n.get(y);if(y.isVideoTexture&&B(y),y.isRenderTargetTexture===!1&&y.version>0&&S.__version!==y.version){const P=y.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(S,y,_);return}}e.bindTexture(i.TEXTURE_2D,S.__webglTexture,i.TEXTURE0+_)}function K(y,_){const S=n.get(y);if(y.version>0&&S.__version!==y.version){lt(S,y,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,S.__webglTexture,i.TEXTURE0+_)}function H(y,_){const S=n.get(y);if(y.version>0&&S.__version!==y.version){lt(S,y,_);return}e.bindTexture(i.TEXTURE_3D,S.__webglTexture,i.TEXTURE0+_)}function X(y,_){const S=n.get(y);if(y.version>0&&S.__version!==y.version){rt(S,y,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+_)}const pt={[_n]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},mt={[xn]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},dt={[n0]:i.NEVER,[c0]:i.ALWAYS,[i0]:i.LESS,[rf]:i.LEQUAL,[s0]:i.EQUAL,[a0]:i.GEQUAL,[r0]:i.GREATER,[o0]:i.NOTEQUAL};function kt(y,_){if(_.type===pi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Un||_.magFilter===Aa||_.magFilter===po||_.magFilter===Ji||_.minFilter===Un||_.minFilter===Aa||_.minFilter===po||_.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,pt[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,pt[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,pt[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,mt[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,mt[_.minFilter]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,dt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===xn||_.minFilter!==po&&_.minFilter!==Ji||_.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const S=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ot(y,_){let S=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",R));const P=_.source;let z=d.get(P);z===void 0&&(z={},d.set(P,z));const I=Y(_);if(I!==y.__cacheKey){z[I]===void 0&&(z[I]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,S=!0),z[I].usedTimes++;const j=z[y.__cacheKey];j!==void 0&&(z[y.__cacheKey].usedTimes--,j.usedTimes===0&&E(_)),y.__cacheKey=I,y.__webglTexture=z[I].texture}return S}function lt(y,_,S){let P=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(P=i.TEXTURE_3D);const z=Ot(y,_),I=_.source;e.bindTexture(P,y.__webglTexture,i.TEXTURE0+S);const j=n.get(I);if(I.version!==j.__version||z===!0){e.activeTexture(i.TEXTURE0+S);const D=Ce.getPrimaries(Ce.workingColorSpace),J=_.colorSpace===Zi?null:Ce.getPrimaries(_.colorSpace),ct=_.colorSpace===Zi||D===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let q=v(_.image,!1,s.maxTextureSize);q=$(_,q);const at=r.convert(_.format,_.colorSpace),wt=r.convert(_.type);let St=T(_.internalFormat,at,wt,_.colorSpace,_.isVideoTexture);kt(P,_);let gt;const Et=_.mipmaps,_t=_.isVideoTexture!==!0,Ct=j.__version===void 0||z===!0,G=I.dataReady,Rt=L(_,q);if(_.isDepthTexture)St=M(_.format===Or,_.type),Ct&&(_t?e.texStorage2D(i.TEXTURE_2D,1,St,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,St,q.width,q.height,0,at,wt,null));else if(_.isDataTexture)if(Et.length>0){_t&&Ct&&e.texStorage2D(i.TEXTURE_2D,Rt,St,Et[0].width,Et[0].height);for(let ut=0,vt=Et.length;ut<vt;ut++)gt=Et[ut],_t?G&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,gt.width,gt.height,at,wt,gt.data):e.texImage2D(i.TEXTURE_2D,ut,St,gt.width,gt.height,0,at,wt,gt.data);_.generateMipmaps=!1}else _t?(Ct&&e.texStorage2D(i.TEXTURE_2D,Rt,St,q.width,q.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,q.width,q.height,at,wt,q.data)):e.texImage2D(i.TEXTURE_2D,0,St,q.width,q.height,0,at,wt,q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){_t&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,St,Et[0].width,Et[0].height,q.depth);for(let ut=0,vt=Et.length;ut<vt;ut++)if(gt=Et[ut],_.format!==Tn)if(at!==null)if(_t){if(G)if(_.layerUpdates.size>0){const Ft=jh(gt.width,gt.height,_.format,_.type);for(const Ut of _.layerUpdates){const Lt=gt.data.subarray(Ut*Ft/gt.data.BYTES_PER_ELEMENT,(Ut+1)*Ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ut,gt.width,gt.height,1,at,Lt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,gt.width,gt.height,q.depth,at,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,St,gt.width,gt.height,q.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,gt.width,gt.height,q.depth,at,wt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,St,gt.width,gt.height,q.depth,0,at,wt,gt.data)}else{_t&&Ct&&e.texStorage2D(i.TEXTURE_2D,Rt,St,Et[0].width,Et[0].height);for(let ut=0,vt=Et.length;ut<vt;ut++)gt=Et[ut],_.format!==Tn?at!==null?_t?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,gt.width,gt.height,at,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,St,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?G&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,gt.width,gt.height,at,wt,gt.data):e.texImage2D(i.TEXTURE_2D,ut,St,gt.width,gt.height,0,at,wt,gt.data)}else if(_.isDataArrayTexture)if(_t){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,St,q.width,q.height,q.depth),G)if(_.layerUpdates.size>0){const ut=jh(q.width,q.height,_.format,_.type);for(const vt of _.layerUpdates){const Ft=q.data.subarray(vt*ut/q.data.BYTES_PER_ELEMENT,(vt+1)*ut/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,q.width,q.height,1,at,wt,Ft)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,at,wt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,q.width,q.height,q.depth,0,at,wt,q.data);else if(_.isData3DTexture)_t?(Ct&&e.texStorage3D(i.TEXTURE_3D,Rt,St,q.width,q.height,q.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,at,wt,q.data)):e.texImage3D(i.TEXTURE_3D,0,St,q.width,q.height,q.depth,0,at,wt,q.data);else if(_.isFramebufferTexture){if(Ct)if(_t)e.texStorage2D(i.TEXTURE_2D,Rt,St,q.width,q.height);else{let ut=q.width,vt=q.height;for(let Ft=0;Ft<Rt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,St,ut,vt,0,at,wt,null),ut>>=1,vt>>=1}}else if(Et.length>0){if(_t&&Ct){const ut=k(Et[0]);e.texStorage2D(i.TEXTURE_2D,Rt,St,ut.width,ut.height)}for(let ut=0,vt=Et.length;ut<vt;ut++)gt=Et[ut],_t?G&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,at,wt,gt):e.texImage2D(i.TEXTURE_2D,ut,St,at,wt,gt);_.generateMipmaps=!1}else if(_t){if(Ct){const ut=k(q);e.texStorage2D(i.TEXTURE_2D,Rt,St,ut.width,ut.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,wt,q)}else e.texImage2D(i.TEXTURE_2D,0,St,at,wt,q);m(_)&&p(P),j.__version=I.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function rt(y,_,S){if(_.image.length!==6)return;const P=Ot(y,_),z=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+S);const I=n.get(z);if(z.version!==I.__version||P===!0){e.activeTexture(i.TEXTURE0+S);const j=Ce.getPrimaries(Ce.workingColorSpace),D=_.colorSpace===Zi?null:Ce.getPrimaries(_.colorSpace),J=_.colorSpace===Zi||j===D?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ct=_.isCompressedTexture||_.image[0].isCompressedTexture,q=_.image[0]&&_.image[0].isDataTexture,at=[];for(let vt=0;vt<6;vt++)!ct&&!q?at[vt]=v(_.image[vt],!0,s.maxCubemapSize):at[vt]=q?_.image[vt].image:_.image[vt],at[vt]=$(_,at[vt]);const wt=at[0],St=r.convert(_.format,_.colorSpace),gt=r.convert(_.type),Et=T(_.internalFormat,St,gt,_.colorSpace),_t=_.isVideoTexture!==!0,Ct=I.__version===void 0||P===!0,G=z.dataReady;let Rt=L(_,wt);kt(i.TEXTURE_CUBE_MAP,_);let ut;if(ct){_t&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Et,wt.width,wt.height);for(let vt=0;vt<6;vt++){ut=at[vt].mipmaps;for(let Ft=0;Ft<ut.length;Ft++){const Ut=ut[Ft];_.format!==Tn?St!==null?_t?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft,0,0,Ut.width,Ut.height,St,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft,Et,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft,0,0,Ut.width,Ut.height,St,gt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft,Et,Ut.width,Ut.height,0,St,gt,Ut.data)}}}else{if(ut=_.mipmaps,_t&&Ct){ut.length>0&&Rt++;const vt=k(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Et,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(q){_t?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,at[vt].width,at[vt].height,St,gt,at[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Et,at[vt].width,at[vt].height,0,St,gt,at[vt].data);for(let Ft=0;Ft<ut.length;Ft++){const Lt=ut[Ft].image[vt].image;_t?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft+1,0,0,Lt.width,Lt.height,St,gt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft+1,Et,Lt.width,Lt.height,0,St,gt,Lt.data)}}else{_t?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,St,gt,at[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Et,St,gt,at[vt]);for(let Ft=0;Ft<ut.length;Ft++){const Ut=ut[Ft];_t?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft+1,0,0,St,gt,Ut.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft+1,Et,St,gt,Ut.image[vt])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),I.__version=z.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function bt(y,_,S,P,z,I){const j=r.convert(S.format,S.colorSpace),D=r.convert(S.type),J=T(S.internalFormat,j,D,S.colorSpace),ct=n.get(_),q=n.get(S);if(q.__renderTarget=_,!ct.__hasExternalTextures){const at=Math.max(1,_.width>>I),wt=Math.max(1,_.height>>I);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,I,J,at,wt,_.depth,0,j,D,null):e.texImage2D(z,I,J,at,wt,0,j,D,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),V(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,z,q.__webglTexture,0,ot(_)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,z,q.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(y,_,S){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){const P=_.depthTexture,z=P&&P.isDepthTexture?P.type:null,I=M(_.stencilBuffer,z),j=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=ot(_);V(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,I,_.width,_.height):S?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,I,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,I,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,y)}else{const P=_.textures;for(let z=0;z<P.length;z++){const I=P[z],j=r.convert(I.format,I.colorSpace),D=r.convert(I.type),J=T(I.internalFormat,j,D,I.colorSpace),ct=ot(_);S&&V(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,J,_.width,_.height):V(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const P=n.get(_.depthTexture);P.__renderTarget=_,(!P.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);const z=P.__webglTexture,I=ot(_);if(_.depthTexture.format===Ar)V(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(_.depthTexture.format===Or)V(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Z(y){const _=n.get(y),S=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){const P=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),P){const z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,P.removeEventListener("dispose",z)};P.addEventListener("dispose",z),_.__depthDisposeCallback=z}_.__boundDepthTexture=P}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(S)throw new Error("target.depthTexture not supported in Cube render targets");Vt(_.__webglFramebuffer,y)}else if(S){_.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[P]),_.__webglDepthbuffer[P]===void 0)_.__webglDepthbuffer[P]=i.createRenderbuffer(),Tt(_.__webglDepthbuffer[P],y,!1);else{const z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=_.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,I)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Tt(_.__webglDepthbuffer,y,!1);else{const P=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(y,_,S){const P=n.get(y);_!==void 0&&bt(P.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),S!==void 0&&Z(y)}function it(y){const _=y.texture,S=n.get(y),P=n.get(_);y.addEventListener("dispose",N);const z=y.textures,I=y.isWebGLCubeRenderTarget===!0,j=z.length>1;if(j||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=_.version,o.memory.textures++),I){S.__webglFramebuffer=[];for(let D=0;D<6;D++)if(_.mipmaps&&_.mipmaps.length>0){S.__webglFramebuffer[D]=[];for(let J=0;J<_.mipmaps.length;J++)S.__webglFramebuffer[D][J]=i.createFramebuffer()}else S.__webglFramebuffer[D]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){S.__webglFramebuffer=[];for(let D=0;D<_.mipmaps.length;D++)S.__webglFramebuffer[D]=i.createFramebuffer()}else S.__webglFramebuffer=i.createFramebuffer();if(j)for(let D=0,J=z.length;D<J;D++){const ct=n.get(z[D]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&V(y)===!1){S.__webglMultisampledFramebuffer=i.createFramebuffer(),S.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let D=0;D<z.length;D++){const J=z[D];S.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,S.__webglColorRenderbuffer[D]);const ct=r.convert(J.format,J.colorSpace),q=r.convert(J.type),at=T(J.internalFormat,ct,q,J.colorSpace,y.isXRRenderTarget===!0),wt=ot(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,at,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,S.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(S.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(S.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),kt(i.TEXTURE_CUBE_MAP,_);for(let D=0;D<6;D++)if(_.mipmaps&&_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)bt(S.__webglFramebuffer[D][J],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,J);else bt(S.__webglFramebuffer[D],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){for(let D=0,J=z.length;D<J;D++){const ct=z[D],q=n.get(ct);e.bindTexture(i.TEXTURE_2D,q.__webglTexture),kt(i.TEXTURE_2D,ct),bt(S.__webglFramebuffer,y,ct,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,0),m(ct)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let D=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(D=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,P.__webglTexture),kt(D,_),_.mipmaps&&_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)bt(S.__webglFramebuffer[J],y,_,i.COLOR_ATTACHMENT0,D,J);else bt(S.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,D,0);m(_)&&p(D),e.unbindTexture()}y.depthBuffer&&Z(y)}function yt(y){const _=y.textures;for(let S=0,P=_.length;S<P;S++){const z=_[S];if(m(z)){const I=b(y),j=n.get(z).__webglTexture;e.bindTexture(I,j),p(I),e.unbindTexture()}}}const Mt=[],A=[];function At(y){if(y.samples>0){if(V(y)===!1){const _=y.textures,S=y.width,P=y.height;let z=i.COLOR_BUFFER_BIT;const I=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(y),D=_.length>1;if(D)for(let J=0;J<_.length;J++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let J=0;J<_.length;J++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[J]);const ct=n.get(_[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,S,P,0,0,S,P,z,i.NEAREST),c===!0&&(Mt.length=0,A.length=0,Mt.push(i.COLOR_ATTACHMENT0+J),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Mt.push(I),A.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let J=0;J<_.length;J++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,j.__webglColorRenderbuffer[J]);const ct=n.get(_[J]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){const _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ot(y){return Math.min(s.maxSamples,y.samples)}function V(y){const _=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function B(y){const _=o.render.frame;u.get(y)!==_&&(u.set(y,_),y.update())}function $(y,_){const S=y.colorSpace,P=y.format,z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||S!==On&&S!==Zi&&(Ce.getTransfer(S)===Oe?(P!==Tn||z!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",S)),_}function k(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=Q,this.setTexture2DArray=K,this.setTexture3D=H,this.setTextureCube=X,this.rebindTextures=nt,this.setupRenderTarget=it,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=V}function wy(i,t){function e(n,s=Zi){let r;const o=Ce.getTransfer(s);if(n===ss)return i.UNSIGNED_BYTE;if(n===vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.BYTE;if(n===jd)return i.SHORT;if(n===Po)return i.UNSIGNED_SHORT;if(n===gu)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Ho)return i.HALF_FLOAT;if(n===$d)return i.ALPHA;if(n===Zd)return i.RGB;if(n===Tn)return i.RGBA;if(n===Jd)return i.LUMINANCE;if(n===Qd)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===yu)return i.RED_INTEGER;if(n===tf)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===Su)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===La||n===Pa)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Tl)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wl||n===Al||n===Rl||n===Cl||n===Ll||n===Pl||n===Il||n===Dl||n===Nl||n===Ul||n===Fl||n===kl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===zl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ef||n===Hl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`;class Cy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new nc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ly extends qr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=new Cy,m=e.getContextAttributes();let p=null,b=null;const T=[],M=[],L=new qt;let R=null;const N=new Vn;N.viewport=new Ne;const F=new Vn;F.viewport=new Ne;const E=[N,F],x=new Hm;let w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let rt=T[lt];return rt===void 0&&(rt=new Nc,T[lt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(lt){let rt=T[lt];return rt===void 0&&(rt=new Nc,T[lt]=rt),rt.getGripSpace()},this.getHand=function(lt){let rt=T[lt];return rt===void 0&&(rt=new Nc,T[lt]=rt),rt.getHandSpace()};function W(lt){const rt=M.indexOf(lt.inputSource);if(rt===-1)return;const bt=T[rt];bt!==void 0&&(bt.update(lt.inputSource,lt.frame,l||o),bt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Q);for(let lt=0;lt<T.length;lt++){const rt=M[lt];rt!==null&&(M[lt]=null,T[lt].disconnect(rt))}w=null,O=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,b=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Tt=null,Vt=null;m.depth&&(Vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=m.stencil?Or:Ar,Tt=m.stencil?kr:Cs);const Z={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Z),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ls(d.textureWidth,d.textureHeight,{format:Tn,type:ss,depthTexture:new Pu(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ls(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(lt){for(let rt=0;rt<lt.removed.length;rt++){const bt=lt.removed[rt],Tt=M.indexOf(bt);Tt>=0&&(M[Tt]=null,T[Tt].disconnect(bt))}for(let rt=0;rt<lt.added.length;rt++){const bt=lt.added[rt];let Tt=M.indexOf(bt);if(Tt===-1){for(let Z=0;Z<T.length;Z++)if(Z>=M.length){M.push(bt),Tt=Z;break}else if(M[Z]===null){M[Z]=bt,Tt=Z;break}if(Tt===-1)break}const Vt=T[Tt];Vt&&Vt.connect(bt)}}const K=new U,H=new U;function X(lt,rt,bt){K.setFromMatrixPosition(rt.matrixWorld),H.setFromMatrixPosition(bt.matrixWorld);const Tt=K.distanceTo(H),Vt=rt.projectionMatrix.elements,Z=bt.projectionMatrix.elements,nt=Vt[14]/(Vt[10]-1),it=Vt[14]/(Vt[10]+1),yt=(Vt[9]+1)/Vt[5],Mt=(Vt[9]-1)/Vt[5],A=(Vt[8]-1)/Vt[0],At=(Z[8]+1)/Z[0],ot=nt*A,V=nt*At,B=Tt/(-A+At),$=B*-A;if(rt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX($),lt.translateZ(B),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Vt[10]===-1)lt.projectionMatrix.copy(rt.projectionMatrix),lt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const k=nt+B,y=it+B,_=ot-$,S=V+(Tt-$),P=yt*it/y*k,z=Mt*it/y*k;lt.projectionMatrix.makePerspective(_,S,P,z,k,y),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function pt(lt,rt){rt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(rt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let rt=lt.near,bt=lt.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),x.near=F.near=N.near=rt,x.far=F.far=N.far=bt,(w!==x.near||O!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,O=x.far),N.layers.mask=lt.layers.mask|2,F.layers.mask=lt.layers.mask|4,x.layers.mask=N.layers.mask|F.layers.mask;const Tt=lt.parent,Vt=x.cameras;pt(x,Tt);for(let Z=0;Z<Vt.length;Z++)pt(Vt[Z],Tt);Vt.length===2?X(x,N,F):x.projectionMatrix.copy(N.projectionMatrix),mt(lt,x,Tt)};function mt(lt,rt,bt){bt===null?lt.matrix.copy(rt.matrixWorld):(lt.matrix.copy(bt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(rt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(rt.projectionMatrix),lt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Br*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(lt){c=lt,d!==null&&(d.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let dt=null;function kt(lt,rt){if(u=rt.getViewerPose(l||o),g=rt,u!==null){const bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Tt=!1;bt.length!==x.cameras.length&&(x.cameras.length=0,Tt=!0);for(let nt=0;nt<bt.length;nt++){const it=bt[nt];let yt=null;if(f!==null)yt=f.getViewport(it);else{const A=h.getViewSubImage(d,it);yt=A.viewport,nt===0&&(t.setRenderTargetTextures(b,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(b))}let Mt=E[nt];Mt===void 0&&(Mt=new Vn,Mt.layers.enable(nt),Mt.viewport=new Ne,E[nt]=Mt),Mt.matrix.fromArray(it.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(it.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(yt.x,yt.y,yt.width,yt.height),nt===0&&(x.matrix.copy(Mt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Tt===!0&&x.cameras.push(Mt)}const Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const nt=h.getDepthInformation(bt[0]);nt&&nt.isValid&&nt.texture&&v.init(t,nt,s.renderState)}}for(let bt=0;bt<T.length;bt++){const Tt=M[bt],Vt=T[bt];Tt!==null&&Vt!==void 0&&Vt.update(Tt,rt,l||o)}dt&&dt(lt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Ot=new Cf;Ot.setAnimationLoop(kt),this.setAnimationLoop=function(lt){dt=lt},this.dispose=function(){}}}const Bs=new Li,Py=new pe;function Iy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,df(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),T=b.envMap,M=b.envMapRotation;T&&(m.envMap.value=T,Bs.copy(M),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Bs)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dy(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){const M=T.program;n.uniformBlockBinding(b,M)}function l(b,T){let M=s[b.id];M===void 0&&(g(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",m));const L=T.program;n.updateUBOMapping(b,L);const R=t.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function u(b){const T=h();b.__bindingPointIndex=T;const M=i.createBuffer(),L=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const T=s[b.id],M=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,N=M.length;R<N;R++){const F=Array.isArray(M[R])?M[R]:[M[R]];for(let E=0,x=F.length;E<x;E++){const w=F[E];if(f(w,R,E,L)===!0){const O=w.__offset,W=Array.isArray(w.value)?w.value:[w.value];let Y=0;for(let Q=0;Q<W.length;Q++){const K=W[Q],H=v(K);typeof K=="number"||typeof K=="boolean"?(w.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,w.__data)):K.isMatrix3?(w.__data[0]=K.elements[0],w.__data[1]=K.elements[1],w.__data[2]=K.elements[2],w.__data[3]=0,w.__data[4]=K.elements[3],w.__data[5]=K.elements[4],w.__data[6]=K.elements[5],w.__data[7]=0,w.__data[8]=K.elements[6],w.__data[9]=K.elements[7],w.__data[10]=K.elements[8],w.__data[11]=0):(K.toArray(w.__data,Y),Y+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,T,M,L){const R=b.value,N=T+"_"+M;if(L[N]===void 0)return typeof R=="number"||typeof R=="boolean"?L[N]=R:L[N]=R.clone(),!0;{const F=L[N];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return L[N]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(b){const T=b.uniforms;let M=0;const L=16;for(let N=0,F=T.length;N<F;N++){const E=Array.isArray(T[N])?T[N]:[T[N]];for(let x=0,w=E.length;x<w;x++){const O=E[x],W=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,Q=W.length;Y<Q;Y++){const K=W[Y],H=v(K),X=M%L,pt=X%H.boundary,mt=X+pt;M+=pt,mt!==0&&L-mt<H.storage&&(M+=L-mt),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=H.storage}}}const R=M%L;return R>0&&(M+=L-R),b.__size=M,b.__cache={},this}function v(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){const T=b.target;T.removeEventListener("dispose",m);const M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Ny{constructor(t={}){const{canvas:e=E0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Es,this.toneMappingExposure=1;const M=this;let L=!1,R=0,N=0,F=null,E=-1,x=null;const w=new Ne,O=new Ne;let W=null;const Y=new ce(0);let Q=0,K=e.width,H=e.height,X=1,pt=null,mt=null;const dt=new Ne(0,0,K,H),kt=new Ne(0,0,K,H);let Ot=!1;const lt=new Cu;let rt=!1,bt=!1;this.transmissionResolutionScale=1;const Tt=new pe,Vt=new pe,Z=new U,nt=new Ne,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Mt(){return F===null?X:1}let A=n;function At(C,st){return e.getContext(C,st)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mu}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),A===null){const st="webgl2";if(A=At(st,C),A===null)throw At(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ot,V,B,$,k,y,_,S,P,z,I,j,D,J,ct,q,at,wt,St,gt,Et,_t,Ct,G;function Rt(){ot=new Wx(A),ot.init(),_t=new wy(A,ot),V=new kx(A,ot,t,_t),B=new Ty(A,ot),V.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),$=new qx(A),k=new hy,y=new Ey(A,ot,B,k,V,_t,$),_=new Bx(M),S=new Gx(M),P=new Qm(A),Ct=new Ux(A,P),z=new Xx(A,P,$,Ct),I=new Kx(A,z,P,$),St=new jx(A,V,y),q=new Ox(k),j=new uy(M,_,S,ot,V,Ct,q),D=new Iy(M,k),J=new fy,ct=new _y(ot),wt=new Nx(M,_,S,B,I,f,c),at=new Sy(M,I,V),G=new Dy(A,$,V,B),gt=new Fx(A,ot,$),Et=new Yx(A,ot,$),$.programs=j.programs,M.capabilities=V,M.extensions=ot,M.properties=k,M.renderLists=J,M.shadowMap=at,M.state=B,M.info=$}Rt();const ut=new Ly(M,A);this.xr=ut,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const C=ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(K,H,!1))},this.getSize=function(C){return C.set(K,H)},this.setSize=function(C,st,ht=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,H=st,e.width=Math.floor(C*X),e.height=Math.floor(st*X),ht===!0&&(e.style.width=C+"px",e.style.height=st+"px"),this.setViewport(0,0,C,st)},this.getDrawingBufferSize=function(C){return C.set(K*X,H*X).floor()},this.setDrawingBufferSize=function(C,st,ht){K=C,H=st,X=ht,e.width=Math.floor(C*ht),e.height=Math.floor(st*ht),this.setViewport(0,0,C,st)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,st,ht,ft){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,st,ht,ft),B.viewport(w.copy(dt).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(kt)},this.setScissor=function(C,st,ht,ft){C.isVector4?kt.set(C.x,C.y,C.z,C.w):kt.set(C,st,ht,ft),B.scissor(O.copy(kt).multiplyScalar(X).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(C){B.setScissorTest(Ot=C)},this.setOpaqueSort=function(C){pt=C},this.setTransparentSort=function(C){mt=C},this.getClearColor=function(C){return C.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(C=!0,st=!0,ht=!0){let ft=0;if(C){let et=!1;if(F!==null){const Nt=F.texture.format;et=Nt===Su||Nt===Mu||Nt===yu}if(et){const Nt=F.texture.type,Wt=Nt===ss||Nt===Cs||Nt===Po||Nt===kr||Nt===vu||Nt===xu,jt=wt.getClearColor(),Qt=wt.getClearAlpha(),he=jt.r,de=jt.g,se=jt.b;Wt?(g[0]=he,g[1]=de,g[2]=se,g[3]=Qt,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=he,v[1]=de,v[2]=se,v[3]=Qt,A.clearBufferiv(A.COLOR,0,v))}else ft|=A.COLOR_BUFFER_BIT}st&&(ft|=A.DEPTH_BUFFER_BIT),ht&&(ft|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),wt.dispose(),J.dispose(),ct.dispose(),k.dispose(),_.dispose(),S.dispose(),I.dispose(),Ct.dispose(),G.dispose(),j.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",It),ut.removeEventListener("sessionend",Dt),Bt.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const C=$.autoReset,st=at.enabled,ht=at.autoUpdate,ft=at.needsUpdate,et=at.type;Rt(),$.autoReset=C,at.enabled=st,at.autoUpdate=ht,at.needsUpdate=ft,at.type=et}function Ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){const st=C.target;st.removeEventListener("dispose",Lt),Xt(st)}function Xt(C){Kt(C),k.remove(C)}function Kt(C){const st=k.get(C).programs;st!==void 0&&(st.forEach(function(ht){j.releaseProgram(ht)}),C.isShaderMaterial&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,st,ht,ft,et,Nt){st===null&&(st=it);const Wt=et.isMesh&&et.matrixWorld.determinant()<0,jt=fe(C,st,ht,ft,et);B.setMaterial(ft,Wt);let Qt=ht.index,he=1;if(ft.wireframe===!0){if(Qt=z.getWireframeAttribute(ht),Qt===void 0)return;he=2}const de=ht.drawRange,se=ht.attributes.position;let Me=de.start*he,Te=(de.start+de.count)*he;Nt!==null&&(Me=Math.max(Me,Nt.start*he),Te=Math.min(Te,(Nt.start+Nt.count)*he)),Qt!==null?(Me=Math.max(Me,0),Te=Math.min(Te,Qt.count)):se!=null&&(Me=Math.max(Me,0),Te=Math.min(Te,se.count));const He=Te-Me;if(He<0||He===1/0)return;Ct.setup(et,ft,jt,ht,Qt);let Ve,Ee=gt;if(Qt!==null&&(Ve=P.get(Qt),Ee=Et,Ee.setIndex(Ve)),et.isMesh)ft.wireframe===!0?(B.setLineWidth(ft.wireframeLinewidth*Mt()),Ee.setMode(A.LINES)):Ee.setMode(A.TRIANGLES);else if(et.isLine){let re=ft.linewidth;re===void 0&&(re=1),B.setLineWidth(re*Mt()),et.isLineSegments?Ee.setMode(A.LINES):et.isLineLoop?Ee.setMode(A.LINE_LOOP):Ee.setMode(A.LINE_STRIP)}else et.isPoints?Ee.setMode(A.POINTS):et.isSprite&&Ee.setMode(A.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const re=et._multiDrawStarts,sn=et._multiDrawCounts,Le=et._multiDrawCount,En=Qt?P.get(Qt).bytesPerElement:1,Mi=k.get(ft).currentProgram.getUniforms();for(let gn=0;gn<Le;gn++)Mi.setValue(A,"_gl_DrawID",gn),Ee.render(re[gn]/En,sn[gn])}else if(et.isInstancedMesh)Ee.renderInstances(Me,He,et.count);else if(ht.isInstancedBufferGeometry){const re=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,sn=Math.min(ht.instanceCount,re);Ee.renderInstances(Me,He,sn)}else Ee.render(Me,He)};function Gt(C,st,ht){C.transparent===!0&&C.side===pn&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,ne(C,st,ht),C.side=xi,C.needsUpdate=!0,ne(C,st,ht),C.side=pn):ne(C,st,ht)}this.compile=function(C,st,ht=null){ht===null&&(ht=C),p=ct.get(ht),p.init(st),T.push(p),ht.traverseVisible(function(et){et.isLight&&et.layers.test(st.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),C!==ht&&C.traverseVisible(function(et){et.isLight&&et.layers.test(st.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();const ft=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Nt=et.material;if(Nt)if(Array.isArray(Nt))for(let Wt=0;Wt<Nt.length;Wt++){const jt=Nt[Wt];Gt(jt,ht,et),ft.add(jt)}else Gt(Nt,ht,et),ft.add(Nt)}),p=T.pop(),ft},this.compileAsync=function(C,st,ht=null){const ft=this.compile(C,st,ht);return new Promise(et=>{function Nt(){if(ft.forEach(function(Wt){k.get(Wt).currentProgram.isReady()&&ft.delete(Wt)}),ft.size===0){et(C);return}setTimeout(Nt,10)}ot.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let me=null;function tt(C){me&&me(C)}function It(){Bt.stop()}function Dt(){Bt.start()}const Bt=new Cf;Bt.setAnimationLoop(tt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(C){me=C,ut.setAnimationLoop(C),C===null?Bt.stop():Bt.start()},ut.addEventListener("sessionstart",It),ut.addEventListener("sessionend",Dt),this.render=function(C,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(st),st=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,st,F),p=ct.get(C,T.length),p.init(st),T.push(p),Vt.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),lt.setFromProjectionMatrix(Vt),bt=this.localClippingEnabled,rt=q.init(this.clippingPlanes,bt),m=J.get(C,b.length),m.init(),b.push(m),ut.enabled===!0&&ut.isPresenting===!0){const Nt=M.xr.getDepthSensingMesh();Nt!==null&&Ht(Nt,st,-1/0,M.sortObjects)}Ht(C,st,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(pt,mt),yt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,yt&&wt.addToRenderList(m,C),this.info.render.frame++,rt===!0&&q.beginShadows();const ht=p.state.shadowsArray;at.render(ht,C,st),rt===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=m.opaque,et=m.transmissive;if(p.setupLights(),st.isArrayCamera){const Nt=st.cameras;if(et.length>0)for(let Wt=0,jt=Nt.length;Wt<jt;Wt++){const Qt=Nt[Wt];Zt(ft,et,C,Qt)}yt&&wt.render(C);for(let Wt=0,jt=Nt.length;Wt<jt;Wt++){const Qt=Nt[Wt];te(m,C,Qt,Qt.viewport)}}else et.length>0&&Zt(ft,et,C,st),yt&&wt.render(C),te(m,C,st);F!==null&&N===0&&(y.updateMultisampleRenderTarget(F),y.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(M,C,st),Ct.resetDefaultState(),E=-1,x=null,T.pop(),T.length>0?(p=T[T.length-1],rt===!0&&q.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ht(C,st,ht,ft){if(C.visible===!1)return;if(C.layers.test(st.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(st);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||lt.intersectsSprite(C)){ft&&nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Vt);const Wt=I.update(C),jt=C.material;jt.visible&&m.push(C,Wt,jt,ht,nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||lt.intersectsObject(C))){const Wt=I.update(C),jt=C.material;if(ft&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),nt.copy(C.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),nt.copy(Wt.boundingSphere.center)),nt.applyMatrix4(C.matrixWorld).applyMatrix4(Vt)),Array.isArray(jt)){const Qt=Wt.groups;for(let he=0,de=Qt.length;he<de;he++){const se=Qt[he],Me=jt[se.materialIndex];Me&&Me.visible&&m.push(C,Wt,Me,ht,nt.z,se)}}else jt.visible&&m.push(C,Wt,jt,ht,nt.z,null)}}const Nt=C.children;for(let Wt=0,jt=Nt.length;Wt<jt;Wt++)Ht(Nt[Wt],st,ht,ft)}function te(C,st,ht,ft){const et=C.opaque,Nt=C.transmissive,Wt=C.transparent;p.setupLightsView(ht),rt===!0&&q.setGlobalState(M.clippingPlanes,ht),ft&&B.viewport(w.copy(ft)),et.length>0&&ee(et,st,ht),Nt.length>0&&ee(Nt,st,ht),Wt.length>0&&ee(Wt,st,ht),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Zt(C,st,ht,ft){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ft.id]===void 0&&(p.state.transmissionRenderTarget[ft.id]=new Ls(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Ho:ss,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Nt=p.state.transmissionRenderTarget[ft.id],Wt=ft.viewport||w;Nt.setSize(Wt.z*M.transmissionResolutionScale,Wt.w*M.transmissionResolutionScale);const jt=M.getRenderTarget();M.setRenderTarget(Nt),M.getClearColor(Y),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),yt&&wt.render(ht);const Qt=M.toneMapping;M.toneMapping=Es;const he=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),p.setupLightsView(ft),rt===!0&&q.setGlobalState(M.clippingPlanes,ft),ee(C,ht,ft),y.updateMultisampleRenderTarget(Nt),y.updateRenderTargetMipmap(Nt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let se=0,Me=st.length;se<Me;se++){const Te=st[se],He=Te.object,Ve=Te.geometry,Ee=Te.material,re=Te.group;if(Ee.side===pn&&He.layers.test(ft.layers)){const sn=Ee.side;Ee.side=kn,Ee.needsUpdate=!0,ue(He,ht,ft,Ve,Ee,re),Ee.side=sn,Ee.needsUpdate=!0,de=!0}}de===!0&&(y.updateMultisampleRenderTarget(Nt),y.updateRenderTargetMipmap(Nt))}M.setRenderTarget(jt),M.setClearColor(Y,Q),he!==void 0&&(ft.viewport=he),M.toneMapping=Qt}function ee(C,st,ht){const ft=st.isScene===!0?st.overrideMaterial:null;for(let et=0,Nt=C.length;et<Nt;et++){const Wt=C[et],jt=Wt.object,Qt=Wt.geometry,he=ft===null?Wt.material:ft,de=Wt.group;jt.layers.test(ht.layers)&&ue(jt,st,ht,Qt,he,de)}}function ue(C,st,ht,ft,et,Nt){C.onBeforeRender(M,st,ht,ft,et,Nt),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(M,st,ht,ft,C,Nt),et.transparent===!0&&et.side===pn&&et.forceSinglePass===!1?(et.side=kn,et.needsUpdate=!0,M.renderBufferDirect(ht,st,ft,et,C,Nt),et.side=xi,et.needsUpdate=!0,M.renderBufferDirect(ht,st,ft,et,C,Nt),et.side=pn):M.renderBufferDirect(ht,st,ft,et,C,Nt),C.onAfterRender(M,st,ht,ft,et,Nt)}function ne(C,st,ht){st.isScene!==!0&&(st=it);const ft=k.get(C),et=p.state.lights,Nt=p.state.shadowsArray,Wt=et.state.version,jt=j.getParameters(C,et.state,Nt,st,ht),Qt=j.getProgramCacheKey(jt);let he=ft.programs;ft.environment=C.isMeshStandardMaterial?st.environment:null,ft.fog=st.fog,ft.envMap=(C.isMeshStandardMaterial?S:_).get(C.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&C.envMap===null?st.environmentRotation:C.envMapRotation,he===void 0&&(C.addEventListener("dispose",Lt),he=new Map,ft.programs=he);let de=he.get(Qt);if(de!==void 0){if(ft.currentProgram===de&&ft.lightsStateVersion===Wt)return ie(C,jt),de}else jt.uniforms=j.getUniforms(C),C.onBeforeCompile(jt,M),de=j.acquireProgram(jt,Qt),he.set(Qt,de),ft.uniforms=jt.uniforms;const se=ft.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(se.clippingPlanes=q.uniform),ie(C,jt),ft.needsLights=De(C),ft.lightsStateVersion=Wt,ft.needsLights&&(se.ambientLightColor.value=et.state.ambient,se.lightProbe.value=et.state.probe,se.directionalLights.value=et.state.directional,se.directionalLightShadows.value=et.state.directionalShadow,se.spotLights.value=et.state.spot,se.spotLightShadows.value=et.state.spotShadow,se.rectAreaLights.value=et.state.rectArea,se.ltc_1.value=et.state.rectAreaLTC1,se.ltc_2.value=et.state.rectAreaLTC2,se.pointLights.value=et.state.point,se.pointLightShadows.value=et.state.pointShadow,se.hemisphereLights.value=et.state.hemi,se.directionalShadowMap.value=et.state.directionalShadowMap,se.directionalShadowMatrix.value=et.state.directionalShadowMatrix,se.spotShadowMap.value=et.state.spotShadowMap,se.spotLightMatrix.value=et.state.spotLightMatrix,se.spotLightMap.value=et.state.spotLightMap,se.pointShadowMap.value=et.state.pointShadowMap,se.pointShadowMatrix.value=et.state.pointShadowMatrix),ft.currentProgram=de,ft.uniformsList=null,de}function $t(C){if(C.uniformsList===null){const st=C.currentProgram.getUniforms();C.uniformsList=Da.seqWithValue(st.seq,C.uniforms)}return C.uniformsList}function ie(C,st){const ht=k.get(C);ht.outputColorSpace=st.outputColorSpace,ht.batching=st.batching,ht.batchingColor=st.batchingColor,ht.instancing=st.instancing,ht.instancingColor=st.instancingColor,ht.instancingMorph=st.instancingMorph,ht.skinning=st.skinning,ht.morphTargets=st.morphTargets,ht.morphNormals=st.morphNormals,ht.morphColors=st.morphColors,ht.morphTargetsCount=st.morphTargetsCount,ht.numClippingPlanes=st.numClippingPlanes,ht.numIntersection=st.numClipIntersection,ht.vertexAlphas=st.vertexAlphas,ht.vertexTangents=st.vertexTangents,ht.toneMapping=st.toneMapping}function fe(C,st,ht,ft,et){st.isScene!==!0&&(st=it),y.resetTextureUnits();const Nt=st.fog,Wt=ft.isMeshStandardMaterial?st.environment:null,jt=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:On,Qt=(ft.isMeshStandardMaterial?S:_).get(ft.envMap||Wt),he=ft.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,de=!!ht.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),se=!!ht.morphAttributes.position,Me=!!ht.morphAttributes.normal,Te=!!ht.morphAttributes.color;let He=Es;ft.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(He=M.toneMapping);const Ve=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ee=Ve!==void 0?Ve.length:0,re=k.get(ft),sn=p.state.lights;if(rt===!0&&(bt===!0||C!==x)){const Rn=C===x&&ft.id===E;q.setState(ft,C,Rn)}let Le=!1;ft.version===re.__version?(re.needsLights&&re.lightsStateVersion!==sn.state.version||re.outputColorSpace!==jt||et.isBatchedMesh&&re.batching===!1||!et.isBatchedMesh&&re.batching===!0||et.isBatchedMesh&&re.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&re.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&re.instancing===!1||!et.isInstancedMesh&&re.instancing===!0||et.isSkinnedMesh&&re.skinning===!1||!et.isSkinnedMesh&&re.skinning===!0||et.isInstancedMesh&&re.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&re.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&re.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&re.instancingMorph===!1&&et.morphTexture!==null||re.envMap!==Qt||ft.fog===!0&&re.fog!==Nt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==q.numPlanes||re.numIntersection!==q.numIntersection)||re.vertexAlphas!==he||re.vertexTangents!==de||re.morphTargets!==se||re.morphNormals!==Me||re.morphColors!==Te||re.toneMapping!==He||re.morphTargetsCount!==Ee)&&(Le=!0):(Le=!0,re.__version=ft.version);let En=re.currentProgram;Le===!0&&(En=ne(ft,st,et));let Mi=!1,gn=!1,os=!1;const Be=En.getUniforms(),wn=re.uniforms;if(B.useProgram(En.program)&&(Mi=!0,gn=!0,os=!0),ft.id!==E&&(E=ft.id,gn=!0),Mi||x!==C){B.buffers.depth.getReversed()?(Tt.copy(C.projectionMatrix),A0(Tt),R0(Tt),Be.setValue(A,"projectionMatrix",Tt)):Be.setValue(A,"projectionMatrix",C.projectionMatrix),Be.setValue(A,"viewMatrix",C.matrixWorldInverse);const zn=Be.map.cameraPosition;zn!==void 0&&zn.setValue(A,Z.setFromMatrixPosition(C.matrixWorld)),V.logarithmicDepthBuffer&&Be.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Be.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,gn=!0,os=!0)}if(et.isSkinnedMesh){Be.setOptional(A,et,"bindMatrix"),Be.setOptional(A,et,"bindMatrixInverse");const Rn=et.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Be.setValue(A,"boneTexture",Rn.boneTexture,y))}et.isBatchedMesh&&(Be.setOptional(A,et,"batchingTexture"),Be.setValue(A,"batchingTexture",et._matricesTexture,y),Be.setOptional(A,et,"batchingIdTexture"),Be.setValue(A,"batchingIdTexture",et._indirectTexture,y),Be.setOptional(A,et,"batchingColorTexture"),et._colorsTexture!==null&&Be.setValue(A,"batchingColorTexture",et._colorsTexture,y));const An=ht.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&St.update(et,ht,En),(gn||re.receiveShadow!==et.receiveShadow)&&(re.receiveShadow=et.receiveShadow,Be.setValue(A,"receiveShadow",et.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(wn.envMap.value=Qt,wn.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&st.environment!==null&&(wn.envMapIntensity.value=st.environmentIntensity),gn&&(Be.setValue(A,"toneMappingExposure",M.toneMappingExposure),re.needsLights&&Pe(wn,os),Nt&&ft.fog===!0&&D.refreshFogUniforms(wn,Nt),D.refreshMaterialUniforms(wn,ft,X,H,p.state.transmissionRenderTarget[C.id]),Da.upload(A,$t(re),wn,y)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Da.upload(A,$t(re),wn,y),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Be.setValue(A,"center",et.center),Be.setValue(A,"modelViewMatrix",et.modelViewMatrix),Be.setValue(A,"normalMatrix",et.normalMatrix),Be.setValue(A,"modelMatrix",et.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const Rn=ft.uniformsGroups;for(let zn=0,fc=Rn.length;zn<fc;zn++){const Ds=Rn[zn];G.update(Ds,En),G.bind(Ds,En)}}return En}function Pe(C,st){C.ambientLightColor.needsUpdate=st,C.lightProbe.needsUpdate=st,C.directionalLights.needsUpdate=st,C.directionalLightShadows.needsUpdate=st,C.pointLights.needsUpdate=st,C.pointLightShadows.needsUpdate=st,C.spotLights.needsUpdate=st,C.spotLightShadows.needsUpdate=st,C.rectAreaLights.needsUpdate=st,C.hemisphereLights.needsUpdate=st}function De(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,st,ht){k.get(C.texture).__webglTexture=st,k.get(C.depthTexture).__webglTexture=ht;const ft=k.get(C);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ht===void 0,ft.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,st){const ht=k.get(C);ht.__webglFramebuffer=st,ht.__useDefaultFramebuffer=st===void 0};const hn=A.createFramebuffer();this.setRenderTarget=function(C,st=0,ht=0){F=C,R=st,N=ht;let ft=!0,et=null,Nt=!1,Wt=!1;if(C){const Qt=k.get(C);if(Qt.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(A.FRAMEBUFFER,null),ft=!1;else if(Qt.__webglFramebuffer===void 0)y.setupRenderTarget(C);else if(Qt.__hasExternalTextures)y.rebindTextures(C,k.get(C.texture).__webglTexture,k.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const se=C.depthTexture;if(Qt.__boundDepthTexture!==se){if(se!==null&&k.has(se)&&(C.width!==se.image.width||C.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(C)}}const he=C.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Wt=!0);const de=k.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(de[st])?et=de[st][ht]:et=de[st],Nt=!0):C.samples>0&&y.useMultisampledRTT(C)===!1?et=k.get(C).__webglMultisampledFramebuffer:Array.isArray(de)?et=de[ht]:et=de,w.copy(C.viewport),O.copy(C.scissor),W=C.scissorTest}else w.copy(dt).multiplyScalar(X).floor(),O.copy(kt).multiplyScalar(X).floor(),W=Ot;if(ht!==0&&(et=hn),B.bindFramebuffer(A.FRAMEBUFFER,et)&&ft&&B.drawBuffers(C,et),B.viewport(w),B.scissor(O),B.setScissorTest(W),Nt){const Qt=k.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+st,Qt.__webglTexture,ht)}else if(Wt){const Qt=k.get(C.texture),he=st;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Qt.__webglTexture,ht,he)}else if(C!==null&&ht!==0){const Qt=k.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Qt.__webglTexture,ht)}E=-1},this.readRenderTargetPixels=function(C,st,ht,ft,et,Nt,Wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=k.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(jt=jt[Wt]),jt){B.bindFramebuffer(A.FRAMEBUFFER,jt);try{const Qt=C.texture,he=Qt.format,de=Qt.type;if(!V.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=C.width-ft&&ht>=0&&ht<=C.height-et&&A.readPixels(st,ht,ft,et,_t.convert(he),_t.convert(de),Nt)}finally{const Qt=F!==null?k.get(F).__webglFramebuffer:null;B.bindFramebuffer(A.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(C,st,ht,ft,et,Nt,Wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=k.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(jt=jt[Wt]),jt){const Qt=C.texture,he=Qt.format,de=Qt.type;if(!V.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(st>=0&&st<=C.width-ft&&ht>=0&&ht<=C.height-et){B.bindFramebuffer(A.FRAMEBUFFER,jt);const se=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,se),A.bufferData(A.PIXEL_PACK_BUFFER,Nt.byteLength,A.STREAM_READ),A.readPixels(st,ht,ft,et,_t.convert(he),_t.convert(de),0);const Me=F!==null?k.get(F).__webglFramebuffer:null;B.bindFramebuffer(A.FRAMEBUFFER,Me);const Te=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await w0(A,Te,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,se),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Nt),A.deleteBuffer(se),A.deleteSync(Te),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,st=null,ht=0){C.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),st=arguments[0]||null,C=arguments[1]);const ft=Math.pow(2,-ht),et=Math.floor(C.image.width*ft),Nt=Math.floor(C.image.height*ft),Wt=st!==null?st.x:0,jt=st!==null?st.y:0;y.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,ht,0,0,Wt,jt,et,Nt),B.unbindTexture()};const nn=A.createFramebuffer(),yn=A.createFramebuffer();this.copyTextureToTexture=function(C,st,ht=null,ft=null,et=0,Nt=null){C.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,C=arguments[1],st=arguments[2],Nt=arguments[3]||0,ht=null),Nt===null&&(et!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Nt=et,et=0):Nt=0);let Wt,jt,Qt,he,de,se,Me,Te,He;const Ve=C.isCompressedTexture?C.mipmaps[Nt]:C.image;if(ht!==null)Wt=ht.max.x-ht.min.x,jt=ht.max.y-ht.min.y,Qt=ht.isBox3?ht.max.z-ht.min.z:1,he=ht.min.x,de=ht.min.y,se=ht.isBox3?ht.min.z:0;else{const An=Math.pow(2,-et);Wt=Math.floor(Ve.width*An),jt=Math.floor(Ve.height*An),C.isDataArrayTexture?Qt=Ve.depth:C.isData3DTexture?Qt=Math.floor(Ve.depth*An):Qt=1,he=0,de=0,se=0}ft!==null?(Me=ft.x,Te=ft.y,He=ft.z):(Me=0,Te=0,He=0);const Ee=_t.convert(st.format),re=_t.convert(st.type);let sn;st.isData3DTexture?(y.setTexture3D(st,0),sn=A.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(y.setTexture2DArray(st,0),sn=A.TEXTURE_2D_ARRAY):(y.setTexture2D(st,0),sn=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,st.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,st.unpackAlignment);const Le=A.getParameter(A.UNPACK_ROW_LENGTH),En=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Mi=A.getParameter(A.UNPACK_SKIP_PIXELS),gn=A.getParameter(A.UNPACK_SKIP_ROWS),os=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ve.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ve.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,he),A.pixelStorei(A.UNPACK_SKIP_ROWS,de),A.pixelStorei(A.UNPACK_SKIP_IMAGES,se);const Be=C.isDataArrayTexture||C.isData3DTexture,wn=st.isDataArrayTexture||st.isData3DTexture;if(C.isDepthTexture){const An=k.get(C),Rn=k.get(st),zn=k.get(An.__renderTarget),fc=k.get(Rn.__renderTarget);B.bindFramebuffer(A.READ_FRAMEBUFFER,zn.__webglFramebuffer),B.bindFramebuffer(A.DRAW_FRAMEBUFFER,fc.__webglFramebuffer);for(let Ds=0;Ds<Qt;Ds++)Be&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,k.get(C).__webglTexture,et,se+Ds),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,k.get(st).__webglTexture,Nt,He+Ds)),A.blitFramebuffer(he,de,Wt,jt,Me,Te,Wt,jt,A.DEPTH_BUFFER_BIT,A.NEAREST);B.bindFramebuffer(A.READ_FRAMEBUFFER,null),B.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||k.has(C)){const An=k.get(C),Rn=k.get(st);B.bindFramebuffer(A.READ_FRAMEBUFFER,nn),B.bindFramebuffer(A.DRAW_FRAMEBUFFER,yn);for(let zn=0;zn<Qt;zn++)Be?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,An.__webglTexture,et,se+zn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,An.__webglTexture,et),wn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rn.__webglTexture,Nt,He+zn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Rn.__webglTexture,Nt),et!==0?A.blitFramebuffer(he,de,Wt,jt,Me,Te,Wt,jt,A.COLOR_BUFFER_BIT,A.NEAREST):wn?A.copyTexSubImage3D(sn,Nt,Me,Te,He+zn,he,de,Wt,jt):A.copyTexSubImage2D(sn,Nt,Me,Te,he,de,Wt,jt);B.bindFramebuffer(A.READ_FRAMEBUFFER,null),B.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(sn,Nt,Me,Te,He,Wt,jt,Qt,Ee,re,Ve.data):st.isCompressedArrayTexture?A.compressedTexSubImage3D(sn,Nt,Me,Te,He,Wt,jt,Qt,Ee,Ve.data):A.texSubImage3D(sn,Nt,Me,Te,He,Wt,jt,Qt,Ee,re,Ve):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Nt,Me,Te,Wt,jt,Ee,re,Ve.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Nt,Me,Te,Ve.width,Ve.height,Ee,Ve.data):A.texSubImage2D(A.TEXTURE_2D,Nt,Me,Te,Wt,jt,Ee,re,Ve);A.pixelStorei(A.UNPACK_ROW_LENGTH,Le),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,En),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Mi),A.pixelStorei(A.UNPACK_SKIP_ROWS,gn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,os),Nt===0&&st.generateMipmaps&&A.generateMipmap(sn),B.unbindTexture()},this.copyTextureToTexture3D=function(C,st,ht=null,ft=null,et=0){return C.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ht=arguments[0]||null,ft=arguments[1]||null,C=arguments[2],st=arguments[3],et=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,st,ht,ft,et)},this.initRenderTarget=function(C){k.get(C).__webglFramebuffer===void 0&&y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?y.setTextureCube(C,0):C.isData3DTexture?y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?y.setTexture2DArray(C,0):y.setTexture2D(C,0),B.unbindTexture()},this.resetState=function(){R=0,N=0,F=null,B.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}class Uy extends wu{constructor(){super();const t=new jr;t.deleteAttribute("uv");const e=new ts({side:kn}),n=new ts,s=new Af(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ge(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ge(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new ge(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new ge(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new ge(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new ge(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new ge(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new ge(t,vr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new ge(t,vr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new ge(t,vr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new ge(t,vr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new ge(t,vr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new ge(t,vr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function vr(i){const t=new xs;return t.color.setScalar(i),t}const qn=Math.PI*2;function Eo(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function Wi(i,t){const e=Eo(t),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e();return(s,r)=>{const o=(s%1+1)%1*i,a=(r%1+1)%1*i,c=Math.floor(o)%i,l=Math.floor(a)%i,u=(c+1)%i,h=(l+1)%i,d=o-Math.floor(o),f=a-Math.floor(a),g=d*d*(3-2*d),v=f*f*(3-2*f),m=n[l*i+c],p=n[l*i+u],b=n[h*i+c],T=n[h*i+u];return(m+(p-m)*g)*(1-v)+(b+(T-b)*g)*v}}function Xi(i){const t=document.createElement("canvas");return t.width=t.height=i,t.getContext("2d")}function Yi(i,t,e=8){const n=new Ps(i.canvas);return n.wrapS=n.wrapT=_n,n.anisotropy=Math.min(e,t.capabilities.getMaxAnisotropy()),n}function Fy(i){const e=Xi(512),n=e.createImageData(512,512),s=Wi(6,101),r=Wi(16,202),o=Wi(8,303),a=Wi(24,404),c=Wi(96,505),l=Eo(9091),u=new Float32Array(512*512);u.fill(.53);for(let p=0;p<4200;p++){const b=Math.floor(l()*512),T=Math.floor(l()*512),M=.05+l()*.14;for(let L=-1;L<=1;L++)for(let R=-1;R<=1;R++){const N=R===0&&L===0?1:.35,F=(b+R+512)%512,E=(T+L+512)%512;u[E*512+F]=Math.max(.18,u[E*512+F]-M*N)}}for(let p=0;p<512;p++){const b=p/512;for(let T=0;T<512;T++){const M=T/512,L=(p*512+T)*4,R=.5+(s(M,b)-.5)*.42+(r(M,b)-.5)*.24,N=.5+(o(M,b)-.5)*.36+(a(M,b)-.5)*.22,F=u[p*512+T]+(c(M,b)-.5)*.08;n.data[L]=Math.max(0,Math.min(255,Math.round(R*255))),n.data[L+1]=Math.max(0,Math.min(255,Math.round(N*255))),n.data[L+2]=Math.max(0,Math.min(255,Math.round(F*255))),n.data[L+3]=255}}e.putImageData(n,0,0);const h=256,d=Xi(h),f=d.createImageData(h,h),g=new Float32Array(h*h),v=Wi(32,707),m=Wi(64,808);for(let p=0;p<h;p++){const b=p/h;for(let T=0;T<h;T++){const M=T/h,L=Math.abs(Math.sin(qn*(M*14+b*10+.14*v(M,b)))),R=Math.abs(Math.sin(qn*(M*12-b*15+.14*m(M,b)))),N=Math.pow(Math.min(L,R),.35);g[p*h+T]=.48+.36*N+.16*m(M,b)}}for(let p=0;p<h;p++)for(let b=0;b<h;b++){const T=g[p*h+(b-1+h)%h],M=g[p*h+(b+1)%h],L=g[(p-1+h)%h*h+b],R=g[(p+1)%h*h+b],N=.5+(M-T)*1.15,F=.5+(R-L)*1.15,E=g[p*h+b],x=(p*h+b)*4;f.data[x]=Math.max(0,Math.min(255,Math.round(N*255))),f.data[x+1]=Math.max(0,Math.min(255,Math.round(F*255))),f.data[x+2]=Math.max(0,Math.min(255,Math.round(E*255))),f.data[x+3]=255}return d.putImageData(f,0,0),{dermis:Yi(e,i,8),grain:Yi(d,i,4)}}function ky(i){function t(l,u,h,d,f){for(const g of[-1,1]){const v=new Path2D;for(let m=-u*2;m<=u*2;m+=h)v.moveTo(m,0),v.lineTo(m+g*u,u);l.strokeStyle=f?"#b4b4b4":"#6c6c6c",l.lineWidth=d,l.stroke(v),l.strokeStyle=f?"#ffffff":"#a8a8a8",l.lineWidth=d*.44,l.stroke(v)}}function e(){const l=Xi(256);l.fillStyle="#000000",l.fillRect(0,0,256,256),t(l,256,256,17,!0);for(const[u,h]of[[0,0],[256,0],[128,128],[0,256],[256,256]])l.fillStyle="#eaeaea",l.beginPath(),l.ellipse(u,h,9.5,15.5,-.24,0,qn),l.fill();return Yi(l,i,8)}function n(){const u=Xi(512);u.fillStyle="#050505",u.fillRect(0,0,512,512),t(u,512,32,1.55,!1),u.lineCap="round",u.lineJoin="round";function h(f,g,v,m){u.save(),u.translate(f,g),u.rotate(v),u.scale(m,m);const p=new Path2D("M0 0 C-20 -10 -22 -34 -7 -66 C12 -46 18 -18 0 0Z");u.fillStyle="#9f9f9f",u.fill(p),u.strokeStyle="#ececec",u.lineWidth=3,u.stroke(p),u.strokeStyle="#dadada",u.lineWidth=2,u.beginPath(),u.moveTo(0,-2),u.quadraticCurveTo(0,-34,-7,-62),u.stroke(),u.restore()}function d(f,g,v,m){u.save(),u.translate(f,g),u.rotate(m),u.scale(v,v);for(let p=0;p<5;p++){u.rotate(qn/5);const b=new Path2D("M-4 -6 C-18 -13 -24 -27 -15 -38 C-9 -44 -2 -43 0 -39 C8 -46 18 -41 20 -31 C22 -20 11 -11 4 -6 Q0 -11 -4 -6Z");u.fillStyle="#969696",u.fill(b),u.strokeStyle="#f3f3f3",u.lineWidth=3.8,u.stroke(b)}u.fillStyle="#f4f4f4",u.beginPath(),u.arc(0,0,6.5,0,qn),u.fill(),u.restore()}for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++){u.save(),u.translate(g*512,f*512);for(let v=0;v<2;v++){u.save(),u.translate(v*256,v*256);const m=new Path2D("M104 0 C40 82 50 158 122 232 S172 428 104 512");u.strokeStyle="#b4b4b4",u.lineWidth=5.6,u.stroke(m),u.strokeStyle="#f0f0f0",u.lineWidth=2.2,u.stroke(m);const p=new Path2D("M72 126 Q106 102 130 82 M131 246 Q96 235 76 208 M148 394 Q182 378 202 348");u.strokeStyle="#d8d8d8",u.lineWidth=3.6,u.stroke(p),h(76,134,-.78,.78),h(112,102,.82,.84),h(135,250,.9,.74),h(147,386,-.74,.82),h(184,366,.5,.65),d(138,78,v?.74:.88,.32),d(74,204,.56,-.14),d(202,344,.62,.61),u.restore()}u.restore()}return Yi(u,i,8)}function s(){const u=Xi(512),h=Eo(20251205);u.fillStyle="rgb(15,13,42)",u.fillRect(0,0,512,512);const d=g=>{for(const v of[-512,0,512])for(const m of[-512,0,512])u.save(),u.translate(v,m),g(),u.restore()};for(let g=0;g<26;g++){const v=h()*512,m=h()*512,p=40+h()*95,b=h()<.5,T=.03+h()*.04;d(()=>{const M=u.createRadialGradient(v,m,0,v,m,p);M.addColorStop(0,b?`rgba(96,78,168,${T})`:`rgba(56,88,158,${T})`),M.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=M,u.fillRect(v-p,m-p,p*2,p*2)})}const f=(g,v,m,p)=>{u.fillStyle=p,u.beginPath(),u.arc(g,v,m,0,qn),u.fill()};for(let g=0;g<260;g++){const v=h()*512,m=h()*512,p=.5+h()*.7,b=.1+h()*.24;d(()=>f(v,m,p,`rgba(226,232,255,${b})`))}for(let g=0;g<110;g++){const v=h()*512,m=h()*512,p=.9+h()*1.1,b=.38+h()*.42,T=h()<.22?"214,222,255":"238,241,255";d(()=>f(v,m,p,`rgba(${T},${b})`))}for(let g=0;g<30;g++){const v=h()*512,m=h()*512,p=1.7+h()*1.2;d(()=>{const b=u.createRadialGradient(v,m,0,v,m,p*4.2);b.addColorStop(0,"rgba(235,240,255,0.20)"),b.addColorStop(1,"rgba(235,240,255,0)"),u.fillStyle=b,u.fillRect(v-p*4.2,m-p*4.2,p*8.4,p*8.4),f(v,m,p,"rgba(245,247,255,0.96)")})}for(let g=0;g<10;g++){const v=h()*512,m=h()*512,p=5+h()*4.5,T=h()<.45?"242,212,146":"240,244,255";d(()=>{u.fillStyle=`rgba(${T},0.88)`,u.beginPath(),u.moveTo(v,m-p),u.quadraticCurveTo(v,m,v+p,m),u.quadraticCurveTo(v,m,v,m+p),u.quadraticCurveTo(v,m,v-p,m),u.quadraticCurveTo(v,m,v,m-p),u.fill(),f(v,m,1.15,`rgba(${T},0.95)`)})}return Yi(u,i,8)}function r(l){const h=Xi(256),d=h.createImageData(256,256),g=[[30,0],[10,1],[4,0],[3,3],[5,1],[2,2],[6,1],[9,0],[51,2],[3,3],[5,2]].flatMap(([m,p])=>Array(m).fill(l[p])),v=g.concat(g.slice().reverse());for(let m=0;m<256;m++)for(let p=0;p<256;p++){const b=(p+m&7)<4?.72:.28,T=v[p],M=v[m],L=((p&1)-(m&1))*1.1,R=(m*256+p)*4;for(let N=0;N<3;N++)d.data[R+N]=Math.max(0,Math.min(255,T[N]*b+M[N]*(1-b)+L));d.data[R+3]=255}return h.putImageData(d,0,0),Yi(h,i,8)}function o(l){const h=Xi(256),d=h.createImageData(256,256),f=Wi(4,777),g=Wi(12,778),v=Eo(779),m=new Float32Array(256*256);for(let T=0;T<m.length;T++)m[T]=(v()-.5)*5;const[p,b]=l;for(let T=0;T<256;T++)for(let M=0;M<256;M++){const L=M/256,R=T/256,F=.42*(.62*f(L,R)+.38*g(L,R)),E=(T*256+M)*4;for(let x=0;x<3;x++)d.data[E+x]=Math.max(0,Math.min(255,p[x]+(b[x]-p[x])*F+m[T*256+M]));d.data[E+3]=255}return h.putImageData(d,0,0),Yi(h,i,8)}function a(){const u=Xi(512),h=u.createImageData(512,512),d=Eo(42071);for(let g=0;g<512;g++){const v=g/512;for(let m=0;m<512;m++){const p=m/512,b=(g*512+m)*4,T=64*p+.12*Math.sin(qn*(4*v+2*p)),M=64*v+.14*Math.sin(qn*(3*p-v)),L=(Math.floor(T)+Math.floor(M)&3)<2,R=-Math.cos(qn*(L?T:M)),N=Math.sin(qn*(3*p-2*v)+Math.sin(qn*4*v));h.data[b]=104+12*R+6*N+13*d(),h.data[b+1]=94+21*R,h.data[b+2]=0,h.data[b+3]=255}}u.putImageData(h,0,0),u.lineCap="round";const f=14500;for(let g=0;g<f;g++){const v=d()*512,m=d()*512,b=-1.1+(.44*Math.sin(qn*(2*v+m)/512)+.34*Math.sin(qn*(v-3*m)/512))+(d()-.5)*2.35,T=g>=f-1200,M=2+d()**2*(T?19:11),L=Math.cos(b)*M,R=Math.sin(b)*M,N=(d()-.5)*.68,F=Math.round(52+154*d()),E=Math.round(112+116*d()),x=T?Math.round(148+107*d()):0;u.strokeStyle=`rgb(${F},${E},${x})`,u.lineWidth=.55+d()*(T?1:1.35);const w=[0],O=[0],W=M+2;v<W?w.push(512):v>512-W&&w.push(-512),m<W?O.push(512):m>512-W&&O.push(-512),u.beginPath();for(const Y of w)for(const Q of O){const K=v+Y,H=m+Q;u.moveTo(K,H),u.quadraticCurveTo(K+L*.55-R*N,H+R*.55+L*N,K+L,H+R)}u.stroke()}return Yi(u,i,8)}function c(){const l=Xi(64);l.fillStyle="#848484",l.fillRect(0,0,64,64),l.strokeStyle="#bcbcbc",l.lineWidth=1.5;for(let h=-8;h<72;h+=8)for(let d=-8;d<72;d+=8)l.beginPath(),l.moveTo(d,h),l.quadraticCurveTo(d+1,h+4,d+4,h+6),l.quadraticCurveTo(d+7,h+4,d+8,h),l.stroke();const u=Yi(l,i,4);return u.repeat.set(3,5),u}return{brushedWool:a(),knitBump:c(),stockings:[{name:"透明白丝",ivory:1},{name:"珍珠白",ivory:1},{name:"黑色细网格",ivory:0,map:e(),repeat:[38,52]},{name:"白色蕾丝提花",ivory:1,map:n(),repeat:[5,10]},{name:"星空",ivory:0,colorMode:1,map:s(),repeat:[4,9]}],skirts:[{name:"墨黑双线百褶短裙",short:"墨黑双线"},{name:"灰蓝格纹百褶短裙",short:"灰蓝格纹",map:r([[116,136,154],[53,73,96],[84,102,124],[206,206,190]])},{name:"列车员制服百褶工作裙",short:"列车员工作裙",map:o([[46,58,98],[15,20,42]])},{name:"奶白百褶短裙",short:"奶白短裙"}]}}const $i=`
varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vLocal = position;
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Oy=`
varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vWorldRight;
varying vec3 vWorldSagittal;

void main() {
  vLocal = position;
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = mat3(modelMatrix) * normal;
  vWorldRight = normalize(mat3(modelMatrix) * vec3(1.0, 0.0, 0.0));
  vWorldSagittal = normalize(mat3(modelMatrix) * vec3(0.0, 1.0, 0.85));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,By=`
attribute float stretch;
attribute vec3 restWale;
attribute vec3 riseWeave;

varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vStretch;
varying vec3 vYarnAxis;
varying vec3 vRiseChart;

void main() {
  vLocal = position;
  vUv = uv;
  vStretch = stretch;
  vRiseChart = riseWeave;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = mat3(modelMatrix) * normal;
  vYarnAxis = mat3(modelMatrix) * restWale;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,zy=`
attribute float heightAboveBand;

varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vBeltDist;

void main() {
  vLocal = position;
  vUv = uv;
  vBeltDist = heightAboveBand;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Vy=`
varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec3 lifted = position + 0.0046 * normal;
  vLocal = lifted;
  vUv = uv;
  vec4 wp = modelMatrix * vec4(lifted, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Bn=`
uniform float uInspectionLight;
uniform float uHemStrength;
uniform sampler2D uEdgeTexture;

varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

const float TAU = 6.28318530718;

float filteredCos(float phase) {
  float fw = fwidth(phase);
  return cos(phase * TAU) * exp(-3.2 * fw * fw);
}

float hash21(vec2 p) {
  p = fract(p * vec2(0.1031, 0.11369));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float gaussianBell(float x, float c, float r) {
  float t = (x - c) / r;
  return exp(-t * t);
}

vec3 viewToWorldDir(vec3 dir) {
  return normalize(dir * mat3(viewMatrix));
}

vec3 sightDir() {
  return viewToWorldDir(vec3(0.0, 0.0, 1.0));
}

vec3 keyLightDir() {
  return normalize(mix(vec3(-0.72, 0.64, 0.91), viewToWorldDir(vec3(-1.0, 0.22, 0.15)), uInspectionLight));
}

vec3 rimLightDir() {
  return normalize(vec3(0.81, 0.34, -0.91));
}

float hemOcclusion(vec3 p) {
  vec2 radial = vec2(p.x, p.z + 0.048);
  vec2 edge = texture2D(uEdgeTexture, vec2(atan(radial.x, radial.y) / TAU, 0.5)).rg;
  float hemY = 2.1 + 1.9 * edge.r;
  float air = clamp(1.95 * edge.g - length(radial), 0.0, 0.55);
  float below = hemY - p.y;
  float lower = 0.52 + 0.34 * smoothstep(-0.02, 0.12 + air * 0.35, below) + 0.14 * smoothstep(0.01, 0.05 + 0.18 * air, below);
  float penumbra = 0.10 + 0.58 * air;
  float upper = 0.54 + 0.12 * air + 0.40 * smoothstep(-penumbra, 0.25 + penumbra, below) + 0.05 * smoothstep(0.0, penumbra, below);
  return mix(1.0, mix(lower, min(1.0, upper), smoothstep(2.64, 2.99, p.y)), uHemStrength);
}

float seatCavity(vec3 p) {
  return smoothstep(0.14, 0.39, -p.z) * gaussianBell(p.x, 0.0, 0.095) * smoothstep(3.02, 3.21, p.y) * (1.0 - smoothstep(3.38, 3.78, p.y));
}

float seatContactAO(vec3 p, vec3 n) {
  float ax = abs(p.x);
  float foldY = 3.01 + 0.72 * (ax - 0.275) * (ax - 0.275) + 0.035 * gaussianBell(ax, 0.0, 0.11);
  float span = smoothstep(0.004, 0.08, ax) * (1.0 - smoothstep(0.44, 0.72, ax));
  float contact = 0.14 * gaussianBell(p.y, foldY - 0.006, 0.05) + 0.045 * gaussianBell(p.y, foldY - 0.032, 0.12);
  return 1.0 - 0.15 * seatCavity(p) - span * contact * smoothstep(0.18, 0.70, -n.z) * (0.58 + 0.42 * smoothstep(-0.1, 0.6, -n.y));
}
`,rc=`
uniform sampler2D uDermis;
uniform sampler2D uGrain;
uniform float uSkinTiles;
uniform vec2 uSkinOffset;
uniform vec3 uSkinBaseColor;
uniform float uSkinRoughBias;
uniform float uMannequinMode;

struct SkinSample {
  vec3 albedo;
  vec3 normal;
  float roughness;
};

SkinSample sampleSkinUV(vec3 outward, float warmth, float golden, float dryness, float u, float tiles, vec2 offset) {
  float az = u * TAU;
  vec2 coord = vec2(u * tiles, vLocal.y * 1.55) + offset;
  coord += 0.022 * vec2(sin(az * 2.0 + vLocal.y * 2.6), cos(az + vLocal.y * 3.2));
  vec2 wide = vec2(u, vLocal.y * 0.62) + offset * 0.37;

  vec3 field = texture2D(uDermis, coord).rgb;
  vec3 broad = texture2D(uDermis, wide).rgb;

  float blood = (field.r - 0.5) * 0.92 + (broad.r - 0.5) * 0.72 + warmth;
  float pigment = (field.g - 0.5) * 0.64 + (broad.g - 0.5) * 0.38;
  float follicle = max(0.0, 0.535 - field.b);

  vec3 organic = uSkinBaseColor;
  organic += blood * vec3(0.045, -0.072, -0.058);
  organic -= pigment * vec3(0.082, 0.105, 0.095);
  organic += golden * vec3(0.021, 0.011, -0.042) - follicle * vec3(0.18, 0.22, 0.19);

  vec2 grainUv = coord * 3.1 + 0.03 * field.rg;
  vec3 g = texture2D(uGrain, grainUv).rgb;
  vec2 ridge = vec2(
    textureOffset(uDermis, coord, ivec2(1, 0)).b - field.b,
    textureOffset(uDermis, coord, ivec2(0, 1)).b - field.b
  );
  vec2 slope = ((g.rg - 0.5) * 0.45 - ridge * 0.75) * (1.0 - 0.75 * uMannequinMode);

  vec3 tangent = normalize(cross(vec3(0.0, 1.0, 0.0), outward) + vec3(0.00001));
  vec3 bitangent = normalize(cross(outward, tangent));

  vec3 plaster = mix(vec3(0.84, 0.83, 0.80), uSkinBaseColor, 0.25) + (g.b - 0.5) * 0.018;

  SkinSample s;
  s.normal = normalize(outward + slope.x * tangent + slope.y * bitangent);
  s.albedo = mix(organic + (g.b - 0.54) * 0.024, plaster, uMannequinMode);
  s.roughness = clamp(mix(0.47 + dryness + uSkinRoughBias + (field.b - 0.52) * 0.22 + (broad.g - 0.5) * 0.14, 0.78, uMannequinMode), 0.28, 0.88);
  return s;
}

float ggxSkinSpec(vec3 N, vec3 V, vec3 L, float roughness) {
  vec3 H = normalize(V + L);
  float nl = max(dot(N, L), 0.0);
  float nv = max(dot(N, V), 0.025);
  float nh = max(dot(N, H), 0.0);
  float a2 = pow(roughness, 4.0) + 0.017;
  float d = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159265 * d * d);
  float Vis = 0.5 / max(0.001, nv * sqrt(nl * nl * (1.0 - a2) + a2) + nl * sqrt(nv * nv * (1.0 - a2) + a2));
  float F = 0.031 + 0.969 * pow(1.0 - clamp(dot(V, H), 0.0, 1.0), 5.0);
  return D * Vis * F * nl;
}

vec3 shadeSkin(SkinSample skin, float shadowAmt, float cavity) {
  vec3 N = skin.normal;
  vec3 V = sightDir();
  vec3 L = normalize(vec3(-0.73, 0.52, 0.87));
  vec3 H = normalize(L + V);

  float nl = dot(N, L);
  float direct = clamp((nl + 0.18) / 1.18, 0.0, 1.0);
  float facing = max(0.0, dot(N, V));
  vec3 scatter = vec3(0.031, 0.013, 0.007) * (1.0 - direct) * (1.0 - uMannequinMode);

  vec3 col = skin.albedo * (0.54 + 0.40 * direct * (1.0 - shadowAmt) + 0.06 * facing) + scatter;
  float spec = (0.044 * pow(max(dot(N, H), 0.0), 7.0) + 2.2 * ggxSkinSpec(N, V, L, skin.roughness)) * (1.0 - 0.65 * uMannequinMode);
  col += vec3(1.0, 0.954, 0.905) * spec * (1.0 - shadowAmt);
  col += vec3(0.79, 0.86, 0.95) * 0.78 * ggxSkinSpec(N, V, normalize(vec3(0.76, 0.25, 0.79)), skin.roughness + 0.055) * (1.0 - shadowAmt) * (1.0 - 0.65 * uMannequinMode);
  col += vec3(0.045, 0.048, 0.052) * pow(max(dot(N, rimLightDir()), 0.0), 3.0) * (0.55 + 0.45 * pow(1.0 - facing, 2.0));

  float fill = max(dot(N, normalize(vec3(0.59, 0.62, -0.70))), 0.0);
  col += skin.albedo * 0.21 * fill * fill * smoothstep(2.70, 3.24, vLocal.y) * (1.0 - smoothstep(4.24, 4.60, vLocal.y));

  vec3 backLamp = normalize(vec3(-0.24, 0.86, -0.88));
  float wrap = clamp((dot(N, backLamp) + 0.13) / 1.13, 0.0, 1.0);
  float backSpec = pow(max(dot(N, normalize(backLamp + V)), 0.0), 10.0);
  col += (skin.albedo * 0.19 * wrap + 0.048 * backSpec * wrap * (1.0 - 0.6 * uMannequinMode)) * smoothstep(2.54, 3.05, vLocal.y);

  return col * cavity;
}

vec3 lightTorso(vec3 col, vec3 N) {
  float win = dot(N, normalize(vec3(-0.92, 0.36, 0.60)));
  col *= 0.86 + 0.15 * smoothstep(-0.50, 0.67, win);
  col += vec3(0.065, 0.060, 0.058) * pow(max(0.0, win), 2.0) * (1.0 - 0.55 * uMannequinMode);
  return col + vec3(0.036, 0.040, 0.047) * pow(max(dot(N, rimLightDir()), 0.0), 4.0);
}
`,Hy=Bn+rc+`
uniform sampler2D uYarnDepth;
uniform sampler2D uYarnCoverage;
uniform mat4 uYarnLightMatrix;
uniform float uSide;
uniform float uLegGloss;
uniform float uYarnShadow;

float sampleYarnShadowTap(vec2 uv, float depth, float bias) {
  float gap = depth - texture2D(uYarnDepth, uv).r;
  vec2 yarn = texture2D(uYarnCoverage, uv).rg;
  float contact = 1.0 - smoothstep(0.025, 0.105, gap * 8.75);
  return (yarn.x * 0.15 + yarn.y * 0.40) * contact * smoothstep(bias, bias + 0.00025, gap);
}

float computeYarnShadow(vec3 N, vec3 L) {
  vec3 lc = (uYarnLightMatrix * vec4(vLocal, 1.0)).xyz * 0.5 + 0.5;
  if (any(lessThan(lc, vec3(0.0))) || any(greaterThan(lc, vec3(1.0)))) return 0.0;
  float bias = 0.00008 + 0.00016 * (1.0 - max(dot(N, L), 0.0));
  float gap = max(0.0, lc.z - texture2D(uYarnDepth, lc.xy).r);
  float stepSize = clamp(0.80 + gap * 320.0, 0.8, 6.0) / 1024.0;
  float sum = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      float w = (i == 0 ? 2.0 : 1.0) * (j == 0 ? 2.0 : 1.0);
      sum += w * sampleYarnShadowTap(lc.xy + vec2(float(i), float(j)) * stepSize, lc.z, bias);
    }
  }
  return sum / 16.0;
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(vec3(-0.73, 0.52, 0.87));
  float angle = (vUv.x - 0.5) * TAU;
  float medial = uSide * sin(angle);
  float kneeY = uSide > 0.0 ? 1.61 : 1.63;
  float dy = vLocal.y - kneeY;
  float front = smoothstep(0.08, 0.83, cos(angle));

  float blushW = 0.67 + 0.09 * smoothstep(-0.12, 0.13, dy);
  float blush = exp(-pow((dy + 0.024 * medial) / 0.21, 2.0) - pow((medial - 0.055) / blushW, 2.0)) * front;
  float innerThigh = smoothstep(-0.10, 0.85, medial) * gaussianBell(vLocal.y, 2.65, 0.61);
  float backKnee = gaussianBell(dy, 0.0, 0.22) * smoothstep(0.05, 0.88, -cos(angle));
  float warmth = 0.84 * blush + 0.20 * innerThigh + 0.14 * backKnee - 0.12 * gaussianBell(vLocal.y, 1.02, 0.39) * front;
  float golden = 0.35 + 0.26 * cos(angle - 0.85) * gaussianBell(vLocal.y, 2.22, 1.13);

  SkinSample skin = sampleSkinUV(N, warmth, golden, 0.02 * front - 0.028 * blush, vUv.x, uSkinTiles, uSkinOffset);
  float kneeBell = gaussianBell(dy, 0.0, 0.26);
  skin.roughness = clamp(
    skin.roughness
      - 0.15 * kneeBell * front
      - 0.06 * front * smoothstep(1.9, 2.6, vLocal.y)
      + 0.08 * innerThigh,
    0.28, 0.88);

  float hollow = gaussianBell(vLocal.y, kneeY - 0.105, 0.088) * gaussianBell(medial, -0.47, 0.26)
               + 0.72 * gaussianBell(vLocal.y, kneeY - 0.065, 0.104) * gaussianBell(medial, 0.56, 0.23);
  float highThigh = smoothstep(2.72, 3.20, vLocal.y);
  float innerAO = 0.13 * highThigh * smoothstep(0.60, 0.97, medial) * (0.58 + 0.42 * front);

  vec3 col = shadeSkin(skin, computeYarnShadow(N, L) * uYarnShadow, (1.0 - 0.08 * hollow * front) * (1.0 - innerAO));

  if (vLocal.y > 3.48) {
    float pu = 0.5 + atan(vLocal.x, vLocal.z + 0.05) / TAU;
    SkinSample hip = sampleSkinUV(N, 0.04, 0.22, 0.0, pu, 5.0, vec2(0.51, 0.31));
    col = mix(col, lightTorso(shadeSkin(hip, 0.0, 1.0), hip.normal), smoothstep(3.48, 3.82, vLocal.y));
  }

  col *= hemOcclusion(vLocal) * seatContactAO(vLocal, N);
  vec3 Vv = sightDir();
  float fres = pow(1.0 - max(dot(N, Vv), 0.0), 3.0);
  col += vec3(1.0, 0.97, 0.93) * (fres * 0.14 * uLegGloss) * (0.35 + 0.65 * front);
  gl_FragColor = vec4(col, 1.0);
}
`,Gy=Bn+rc+`
void main() {
  vec3 N = normalize(vWorldNormal);
  float pu = 0.5 + atan(vLocal.x, vLocal.z + 0.05) / TAU;
  SkinSample skin = sampleSkinUV(N, 0.04, 0.22, 0.0, pu, 5.0, vec2(0.51, 0.31));
  vec3 col = lightTorso(shadeSkin(skin, 0.0, 1.0), skin.normal);
  gl_FragColor = vec4(col * hemOcclusion(vLocal), 1.0);
}
`,Wy=Bn+rc+`
uniform sampler2D uGenBase;
uniform sampler2D uGenNorm;
uniform sampler2D uGenSpec;
uniform float uGenTexReady;

varying vec3 vWorldRight;
varying vec3 vWorldSagittal;


vec4 anatField(float x, float s) {
  float w1 = (valueNoise(vec2(x * 16.0 + 3.1, s * 13.0 + 1.7)) - 0.5) * 0.0040;
  float xw = x + w1;
  float ax = abs(xw);

  float monsEnv = smoothstep(3.62, 3.78, s) * (1.0 - smoothstep(3.86, 3.96, s));
  float monsShape = exp(-pow(xw / 0.145, 2.0));
  float hMons = 0.0100 * monsEnv * monsShape;

  float majEnv = smoothstep(3.29, 3.42, s) * (1.0 - smoothstep(3.70, 3.83, s));
  float xMaj = 0.045 + 0.011 * gaussianBell(s, 3.57, 0.13) - 0.012 * smoothstep(3.67, 3.80, s);
  float wMaj = 0.026 + 0.007 * gaussianBell(s, 3.59, 0.11);
  float majLobe = gaussianBell(xw, xMaj, wMaj) + gaussianBell(xw, -xMaj, wMaj);
  float hMaj = 0.0125 * majEnv * majLobe;
  float outerCrease = majEnv * gaussianBell(ax, xMaj + 0.040, 0.014);
  hMaj -= 0.0020 * outerCrease;

  float sulcEnv = smoothstep(3.36, 3.46, s) * (1.0 - smoothstep(3.69, 3.77, s));
  float xSulc = 0.025 + 0.003 * gaussianBell(s, 3.57, 0.10);
  float sulcus = sulcEnv * gaussianBell(ax, xSulc, 0.0080);

  float minEnv = smoothstep(3.36, 3.45, s) * (1.0 - smoothstep(3.69, 3.745, s));
  float xMin = 0.0145 + 0.0040 * gaussianBell(s, 3.57, 0.09);
  float minLobe = gaussianBell(xw, xMin, 0.0075) + gaussianBell(xw, -xMin, 0.0075);
  float hMin = 0.0055 * minEnv * minLobe;

  float sHood = 3.740 - 0.024 * clamp(ax / 0.022, 0.0, 1.0);
  float hoodMask = gaussianBell(s, sHood, 0.0120) * gaussianBell(xw, 0.0, 0.0195);
  float glansMask = gaussianBell(s, 3.713, 0.0090) * gaussianBell(xw, 0.0, 0.0086);
  float hoodFold = gaussianBell(s, 3.722, 0.0068) * gaussianBell(xw, 0.0, 0.0130);
  float hHood = 0.0050 * hoodMask + 0.0042 * glansMask - 0.0024 * hoodFold;

  float cleftEnv = smoothstep(3.34, 3.43, s) * (1.0 - smoothstep(3.685, 3.732, s));
  float wCleft = 0.0088 + 0.0038 * gaussianBell(s, 3.55, 0.095);
  float cleft = cleftEnv * exp(-pow(xw / wCleft, 2.0));
  float fourchette = gaussianBell(s, 3.375, 0.020) * gaussianBell(xw, 0.0, 0.013);
  float perineum = smoothstep(3.22, 3.30, s) * (1.0 - smoothstep(3.35, 3.40, s)) * exp(-pow(xw / 0.009, 2.0));
  float hCleft = -0.0135 * cleft - 0.0032 * fourchette - 0.0022 * perineum - 0.0022 * sulcus;

  float height = hMons + hMaj + hMin + hHood + hCleft;
  return vec4(height, cleft, minEnv * clamp(minLobe, 0.0, 1.0) + glansMask, majEnv * clamp(majLobe, 0.0, 1.0));
}

void main() {
  float s = vLocal.y + 0.85 * vLocal.z;
  float x = vLocal.x;

  float xFade = 1.0 - smoothstep(0.115, 0.210, abs(x));
  float sTopFade = 1.0 - smoothstep(3.84, 3.95, s);
  float sBotFade = smoothstep(3.21, 3.33, s);
  float zFade = smoothstep(-0.02, 0.09, vLocal.z);
  float edgeAlpha = clamp(xFade * sTopFade * sBotFade * zFade, 0.0, 1.0);
  if (edgeAlpha < 0.002) discard;

  vec3 N = normalize(vWorldNormal);
  float pu = 0.5 + atan(vLocal.x, vLocal.z + 0.05) / TAU;
  SkinSample skin = sampleSkinUV(N, 0.04, 0.22, 0.0, pu, 5.0, vec2(0.51, 0.31));

  float texV = clamp(vUv.y, 0.14, 0.96);
  float safeHalfW = clamp(0.110 + 0.28 * max(texV - 0.22, 0.0), 0.110, 0.295);
  float duRaw = vUv.x - 0.5;
  float texU = 0.5 + clamp(duRaw, -safeHalfW, safeHalfW);
  vec2 texUv = vec2(texU, texV);
  float islandFade = (1.0 - smoothstep(safeHalfW * 0.76, safeHalfW * 0.97, abs(duRaw)))
                   * smoothstep(0.20, 0.27, vUv.y)
                   * (1.0 - smoothstep(0.88, 0.96, vUv.y));
  float texBlend = clamp(edgeAlpha * islandFade, 0.0, 1.0) * uGenTexReady;

  vec3 baseTex = texture2D(uGenBase, texUv).rgb;
  vec3 normTex = texture2D(uGenNorm, texUv).xyz * 2.0 - 1.0;
  float specTex = texture2D(uGenSpec, texUv).r;

  float eps = 0.0024;
  vec4 fC = anatField(x, s);
  float hX1 = anatField(x + eps, s).x;
  float hX0 = anatField(x - eps, s).x;
  float hS1 = anatField(x, s + eps).x;
  float hS0 = anatField(x, s - eps).x;

  float dHdx = (hX1 - hX0) / (2.0 * eps);
  float dHds = (hS1 - hS0) / (2.0 * eps);

  vec3 worldT = normalize(vWorldRight - N * dot(N, vWorldRight) + vec3(0.00001));
  vec3 worldB = normalize(cross(N, worldT));
  if (dot(worldB, vWorldSagittal) < 0.0) worldB = -worldB;

  float bumpScale = mix(0.22, 0.18, uMannequinMode) * edgeAlpha;
  vec2 slope = vec2(dHdx, dHds);
  float sMag = length(slope);
  if (sMag > 0.0001) slope *= (0.88 * tanh(sMag * 0.95)) / sMag;

  vec2 texSlope = normTex.xy * mix(1.9, 1.1, uMannequinMode) * texBlend;
  vec3 N_anat = normalize(
    skin.normal
    - bumpScale * (slope.x * worldT + slope.y * worldB)
    + (texSlope.x * worldT + texSlope.y * worldB)
  );

  float w1 = (valueNoise(vec2(x * 16.0 + 3.1, s * 13.0 + 1.7)) - 0.5) * 0.0040;
  float xw = x + w1;
  float ax = abs(xw);

  float majMask = clamp(fC.w, 0.0, 1.0);
  float minMask = clamp(fC.z, 0.0, 1.0);
  float cleftMask = clamp(fC.y, 0.0, 1.0);
  float glansMask = gaussianBell(s, 3.713, 0.009) * gaussianBell(xw, 0.0, 0.009);
  float sulcMask = smoothstep(3.36, 3.46, s) * (1.0 - smoothstep(3.69, 3.77, s)) * gaussianBell(ax, 0.025, 0.008);
  float outerFold = smoothstep(3.31, 3.44, s) * (1.0 - smoothstep(3.70, 3.82, s)) * gaussianBell(ax, 0.085, 0.016);
  float hoodShadow = gaussianBell(s, 3.722, 0.007) * gaussianBell(xw, 0.0, 0.013);
  float vestibule = smoothstep(3.35, 3.46, s) * (1.0 - smoothstep(3.70, 3.75, s)) * gaussianBell(xw, 0.0, 0.025);

  vec3 refTexSkin = vec3(0.765, 0.590, 0.505);
  vec3 toneRatio = clamp(skin.albedo / refTexSkin, vec3(0.62), vec3(1.52));
  float texLum = dot(baseTex, vec3(0.299, 0.587, 0.114));
  float skinLum = clamp(dot(skin.albedo, vec3(0.299, 0.587, 0.114)), 0.12, 0.95);
  float lumRatio = clamp(skinLum / 0.635, 0.65, 1.32);
  float texRedness = baseTex.r - 0.5 * (baseTex.g + baseTex.b);
  float mucosal = clamp((texRedness - 0.16) * 4.2 + (0.60 - texLum) * 2.0, 0.0, 1.0);

  vec3 alignedTex = baseTex * mix(toneRatio, vec3(lumRatio), mucosal * 0.58);
  vec3 colAlb = mix(skin.albedo, alignedTex, smoothstep(0.0, 0.45, texBlend));

  vec3 plasterTone = mix(vec3(0.84, 0.83, 0.80), uSkinBaseColor, 0.25);
  float plasterShade = clamp(0.82 + 0.24 * (texLum - 0.58), 0.72, 1.04);
  skin.albedo = mix(colAlb, plasterTone * plasterShade * (1.0 - 0.14 * cleftMask), uMannequinMode);

  float glossDelta = clamp((specTex - 0.52) / 0.36, -0.55, 1.0);
  float texRough = clamp(skin.roughness - 0.30 * glossDelta, 0.12, 0.86);
  float wetFromSpec = smoothstep(0.45, 0.84, specTex) * (0.20 + 0.80 * mucosal);
  skin.roughness = clamp(
    mix(skin.roughness, mix(texRough, 0.14, wetFromSpec * 0.55 * (1.0 - 0.85 * uMannequinMode)), texBlend),
    0.12,
    0.88
  );
  skin.normal = N_anat;

  float ao = 1.0
    - 0.26 * cleftMask
    - 0.14 * sulcMask
    - 0.14 * hoodShadow
    - 0.09 * outerFold
    - 0.10 * vestibule * (1.0 - minMask * 0.5);
  ao = clamp(mix(ao, 1.0 - 0.36 * cleftMask - 0.16 * sulcMask, uMannequinMode), 0.30, 1.0);

  vec3 col = shadeSkin(skin, 0.0, ao);

  vec3 V = sightDir();
  vec3 L1 = keyLightDir();
  vec3 L2 = normalize(vec3(0.68, 0.32, 0.82));
  float specMask = clamp((specTex - 0.36) * 1.55, 0.0, 1.0) * texBlend;
  float wetRim = specMask * (0.28 + 0.72 * mucosal) * (1.0 - 0.45 * cleftMask);
  float wetSpec = 1.45 * ggxSkinSpec(N_anat, V, L1, 0.11) + 0.65 * ggxSkinSpec(N_anat, V, L2, 0.16);
  col += vec3(1.0, 0.93, 0.91) * wetSpec * wetRim * (1.0 - 0.85 * uMannequinMode);

  float wrapSSS = max(0.0, 1.0 - abs(dot(N_anat, V))) * (0.28 * majMask + 0.55 * minMask + 0.45 * glansMask) * (0.4 + 0.6 * mucosal);
  col += alignedTex * vec3(0.20, 0.07, 0.07) * wrapSSS * (1.0 - uMannequinMode);

  col = lightTorso(col, N_anat);
  gl_FragColor = vec4(col * hemOcclusion(vLocal), edgeAlpha);
}
`,Xy=Bn+rc+`
uniform float uNavelY;
varying float vBeltDist;

void main() {
  vec3 N = normalize(vWorldNormal);
  float angle = (vUv.x - 0.5) * TAU;
  float front = smoothstep(0.20, 0.90, cos(angle));
  float dy = vLocal.y - uNavelY;
  float dx = vLocal.x - 0.08 * dy;

  float hollow = gaussianBell(dx, 0.0, 0.022) * gaussianBell(dy, 0.004, 0.032) * front;
  float lidY = 0.026 - 0.009 * (dx / 0.03) * (dx / 0.03) + 0.07 * dx;
  float innerFold = gaussianBell(dx, 0.001, 0.022) * gaussianBell(dy, lidY - 0.010, 0.0065) * front;

  float warmth = 0.13 * front * gaussianBell(dy, 0.005, 0.27) + 0.25 * hollow - 0.14 * (1.0 - front);
  float golden = 0.15 + 0.30 * abs(sin(angle)) + 0.16 * gaussianBell(dy, -0.115, 0.12);

  SkinSample skin = sampleSkinUV(N, warmth, golden, -0.015, vUv.x, uSkinTiles, uSkinOffset);
  skin.albedo -= vec3(0.034, 0.055, 0.048) * hollow * (1.0 - 0.7 * uMannequinMode);

  vec3 col = shadeSkin(skin, 0.0, 1.0 - 0.26 * hollow - 0.18 * innerFold);
  float underCloth = mix(hemOcclusion(vLocal), 1.0, smoothstep(-0.072, -0.008, vBeltDist));
  gl_FragColor = vec4(lightTorso(col, skin.normal) * underCloth, 1.0);
}
`,Nf=`
uniform float uPatterned;
uniform float uDenier;
uniform sampler2D uYarnTile;
uniform vec2 uYarnRepeat;
varying vec3 vRiseChart;

float fiberRetention(float ext) {
  return 1.0 / (1.0 + 2.65 * clamp(ext, 0.0, 5.0));
}

float openCoverage(vec2 uv) {
  float thread = texture2D(uYarnTile, uv * uYarnRepeat).r;
  if (vRiseChart.z > 0.0) {
    thread = mix(thread, texture2D(uYarnTile, vRiseChart.xy * uYarnRepeat).r, vRiseChart.z);
  }
  return clamp(thread * (0.86 + 0.006 * uDenier), 0.0, 1.0);
}
`,Yy=Bn+Nf+`
uniform float uIvory;
uniform float uSilkPhase;
uniform sampler2D uIntegrity;
uniform vec3 uStockingTint;
uniform float uStockingTintMix;
uniform float uCustomColorMode;
uniform sampler2D uCustomGraphic;
uniform float uCustomGraphicMix;
uniform vec2 uCustomGraphicRepeat;

varying float vStretch;
varying vec3 vYarnAxis;

float stripReflection(vec3 L, vec3 V, vec3 N, vec3 wale, vec3 course, float wWidth, float wLength) {
  vec3 H = normalize(L + V);
  vec2 slope = vec2(dot(H, course) / wWidth, dot(H, wale) / wLength);
  return exp(-dot(slope, slope)) * smoothstep(-0.15, 0.30, dot(N, L)) * smoothstep(0.16, 0.70, dot(N, H));
}

vec4 knitMicro(vec2 uv) {
  vec2 yarn = uv * vec2(240.0, 650.0);
  float knit = filteredCos(yarn.y + 0.24 * cos(TAU * yarn.x)) * 0.55 + filteredCos(2.0 * yarn.x + abs(fract(yarn.y) - 0.5)) * 0.45;
  vec2 fw = fwidth(yarn);
  float resolved = 1.0 - smoothstep(0.19, 0.58, max(fw.x, fw.y));
  float course = fract(yarn.y);
  float needle = abs(fract(yarn.x + 0.5) - 0.5);
  float path = 0.09 + 0.27 * sin(3.14159265 * course);
  float threadGlow = exp(-pow((needle - path) / 0.09, 2.0));
  float slub = (valueNoise(vec2(uv.x * 47.0, uv.y * 1140.0)) - 0.5) * exp(-fwidth(uv.y) * 400.0);
  return vec4(knit, resolved * (threadGlow - 0.30), slub, filteredCos(uv.x * 156.0 + 0.10 * sin(TAU * uv.y * 12.0)));
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = sightDir();
  float facing = abs(dot(N, V));

  vec3 damage = texture2D(uIntegrity, vUv).rgb;
  float intact = damage.r;
  if (intact < 0.015) discard;

  vec2 texel = vec2(1.0 / 1024.0, 1.0 / 1536.0);
  float cutL = 1.0 - smoothstep(0.045, 0.48, texture2D(uIntegrity, vUv - vec2(2.4 * texel.x, 0.0)).g);
  float cutR = 1.0 - smoothstep(0.045, 0.48, texture2D(uIntegrity, vUv + vec2(2.4 * texel.x, 0.0)).g);
  float cutD = 1.0 - smoothstep(0.045, 0.48, texture2D(uIntegrity, vUv - vec2(0.0, 2.4 * texel.y)).g);
  float cutU = 1.0 - smoothstep(0.045, 0.48, texture2D(uIntegrity, vUv + vec2(0.0, 2.4 * texel.y)).g);
  float lip = max(max(cutL, cutR), max(cutU, cutD)) * smoothstep(0.18, 0.70, damage.g);

  vec4 detail = knitMicro(vUv);
  if (vRiseChart.z > 0.0) detail = mix(detail, knitMicro(vRiseChart.xy), vRiseChart.z);
  float knit = detail.x;
  float loops = detail.y;
  float slub = detail.z;
  float wale = detail.w;

  float baseDensity = 0.245 + 0.0060 * uDenier;
  float density = 1.0 - pow(1.0 - baseDensity, 1.0 / max(0.20, pow(facing, 0.71)));
  float pull = clamp(vStretch, 0.0, 5.0);
  float retained = fiberRetention(pull);
  density += 0.039 * knit + 0.082 * slub + 0.114 * loops;
  density = mix(density, 0.93, lip * (0.50 + 0.13 * knit));

  vec3 defaultDye = mix(vec3(0.092, 0.091, 0.098), vec3(0.94, 0.925, 0.892), uIvory);
  vec3 dye = mix(defaultDye, uStockingTint, uStockingTintMix);

  vec3 Nl = faceforward(N, -V, N);
  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  vec2 du = dFdx(vUv);
  vec2 dv = dFdy(vUv);
  vec3 tangent = (du.x * dpdy - dv.x * dpdx) * sign(du.x * dv.y - du.y * dv.x);
  tangent -= Nl * dot(tangent, Nl);
  vec3 W = tangent / max(length(tangent), 1e-12);

  vec3 restAxis = vYarnAxis - Nl * dot(vYarnAxis, Nl);
  float relaxed = smoothstep(2.85, 3.12, vLocal.y) * (1.0 - smoothstep(0.03, 0.30, vStretch));
  if (length(restAxis) > 0.1) {
    W = normalize(mix(W, normalize(restAxis) * (dot(restAxis, W) < 0.0 ? -1.0 : 1.0), relaxed));
  }
  vec3 T = cross(W, Nl);

  vec3 softbox = normalize(mix(vec3(-0.57 + 0.28 * sin(uSilkPhase), 0.44, 0.96), keyLightDir(), uInspectionLight));
  vec3 rimBox = normalize(vec3(0.92, 0.24, -0.58));
  float soft = stripReflection(softbox, V, Nl, W, T, 0.48, 0.86);
  float silk = stripReflection(softbox, V, Nl, W, T, 0.215, 0.72);
  float rim = stripReflection(rimBox, V, Nl, W, T, 0.24, 0.76);
  float grazing = pow(1.0 - facing, 2.3);

  vec3 col = dye * (0.75 + 0.25 * max(dot(Nl, keyLightDir()), 0.0));
  col += mix(vec3(0.105, 0.10, 0.115), vec3(0.074, 0.07, 0.068), uIvory) * grazing;
  col += vec3(0.053, 0.086, 0.106) * pow(max(dot(Nl, rimLightDir()), 0.0), 3.6);

  vec3 B = cross(Nl, T);
  float litLip = (cutR - cutL) * dot(T, keyLightDir()) + (cutU - cutD) * dot(B, keyLightDir());
  col += vec3(0.074, 0.070, 0.067) * lip * clamp(litLip, -0.46, 1.0);
  col += 0.058 * loops + knit * 0.044 + slub * 0.062 + min(pull, 1.0) * vec3(0.050, 0.056, 0.055) * wale;
  col += vec3(0.023, 0.023, 0.026) * pow(1.0 - facing, 3.6);
  col += vec3(0.032, 0.049, 0.050) * min(pull, 1.4);

  if (uPatterned > 0.5) {
    float yarnCover = openCoverage(vUv);
    vec3 across = cross(dFdy(vWorldPos), Nl);
    vec3 along = cross(Nl, dFdx(vWorldPos));
    float area = dot(dFdx(vWorldPos), across);
    vec3 slope = (across * dFdx(yarnCover) + along * dFdy(yarnCover)) * sign(area) / max(abs(area), 1e-10);
    slope *= 0.0014 / max(1.0, length(slope) * 0.0035);
    vec3 fiberN = normalize(Nl - slope);
    float fill = mix(0.013, 0.034, uIvory) + 0.008 * uDenier / 60.0;
    density = mix(fill, 0.97, yarnCover);
    density = mix(density, max(density, 0.70), lip * 0.48);
    vec3 patDye = mix(mix(vec3(0.080, 0.076, 0.085), vec3(0.942, 0.925, 0.902), uIvory), uStockingTint, uStockingTintMix);
    if (uCustomColorMode > 0.5) {
      vec3 customRgb = texture2D(uYarnTile, vUv * uYarnRepeat).rgb;
      if (vRiseChart.z > 0.0) customRgb = mix(customRgb, texture2D(uYarnTile, vRiseChart.xy * uYarnRepeat).rgb, vRiseChart.z);
      patDye = customRgb;
      density = mix(baseDensity, 0.94, 0.72);
    }
    col = patDye * (0.65 + 0.34 * max(dot(fiberN, keyLightDir()), 0.0));
    col += 0.032 * grazing + 0.032 * loops + 0.025 * knit;
  }

  if (uCustomGraphicMix > 0.01) {
    vec2 gUv = vUv * uCustomGraphicRepeat;
    vec4 gTex = texture2D(uCustomGraphic, gUv);
    float gAmt = gTex.a * uCustomGraphicMix;
    vec3 gLit = gTex.rgb * (0.72 + 0.28 * max(dot(Nl, keyLightDir()), 0.0));
    col = mix(col, gLit, gAmt);
    density = mix(density, max(density, 0.86), gAmt * 0.65);
  }

  float rib = filteredCos(vUv.x * 188.0 + 0.13 * cos(TAU * vUv.y * 82.0));
  if (vRiseChart.z > 0.0) {
    rib = mix(rib, filteredCos(vRiseChart.x * 188.0 + 0.13 * cos(TAU * vRiseChart.y * 82.0)), vRiseChart.z);
  }
  float stretchedKnit = mix(0.53 * knit + 0.47 * rib, rib, 0.55 * smoothstep(0.65, 1.8, pull));
  float thinSheet = 1.0 - pow(1.0 - clamp(density, 0.001, 0.992), retained);
  float thinPattern = density * mix(retained, sqrt(retained), 0.40);
  density = mix(thinSheet, thinPattern, uPatterned * (1.0 - uCustomColorMode));
  density += 0.094 * stretchedKnit * (1.0 - retained) * sqrt(retained) * (1.0 - uPatterned);
  col += 0.090 * stretchedKnit * (1.0 - retained);

  float glints = clamp(1.0 + 0.40 * knit + 0.85 * loops + 0.34 * slub, 0.52, 1.55);
  float fray = (1.0 - damage.b) * intact;
  float gloss = mix(1.0, 0.48, uIvory) * (1.0 - 0.26 * uPatterned);
  col += gloss * ((1.0 - 0.48 * smoothstep(2.77, 3.26, vLocal.y) * smoothstep(0.18, 0.80, N.z))
       * (vec3(0.213, 0.201, 0.207) * soft + vec3(0.154, 0.147, 0.148) * silk) * glints
       + vec3(0.10, 0.26, 0.29) * rim);
  col += fray * (vec3(0.072, 0.069, 0.071) + vec3(0.24, 0.22, 0.21) * (soft + rim + 0.40 * grazing) * glints);
  col *= hemOcclusion(vLocal) * seatContactAO(vLocal, N);

  gl_FragColor = vec4(col, clamp(density * intact, 0.0, 0.98));
}
`,qy=`
attribute float stretch;
attribute vec3 riseWeave;
varying float vExt;
varying vec3 vRiseChart;
varying vec2 vYarnUv;
void main() {
  vExt = stretch;
  vRiseChart = riseWeave;
  vYarnUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,jy=Nf+`
uniform sampler2D uCoverage;
varying float vExt;
varying vec2 vYarnUv;

void main() {
  float a = texture2D(uCoverage, vYarnUv).r;
  if (a < 0.018) discard;
  vec2 stepUv = vec2(5.0 / 1024.0, 5.0 / 1536.0);
  float nb = min(
    min(texture2D(uCoverage, vYarnUv + vec2(stepUv.x, 0.0)).g, texture2D(uCoverage, vYarnUv - vec2(stepUv.x, 0.0)).g),
    min(texture2D(uCoverage, vYarnUv + vec2(0.0, stepUv.y)).g, texture2D(uCoverage, vYarnUv - vec2(0.0, stepUv.y)).g)
  );
  float frayed = a * (1.0 - smoothstep(0.06, 0.76, nb));
  float retained = fiberRetention(vExt);
  float fiber = uPatterned > 0.5 ? openCoverage(vYarnUv) : 1.0;
  gl_FragColor = vec4(vec2(a * fiber, frayed * mix(fiber, 1.0, 0.24)) * mix(retained, sqrt(retained), uPatterned * 0.40), 0.0, 1.0);
}
`,Gu=Bn+`
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = sightDir();
  if (dot(N, V) < 0.0) N = -N;

  float az = atan(vLocal.x, vLocal.z + 0.052) / TAU;
  vec2 yarn = vec2(az * 680.0, vLocal.y * 290.0);
  float wale = filteredCos(yarn.x + 0.19 * cos(TAU * yarn.y));
  float course = filteredCos(yarn.y + 0.23 * cos(TAU * yarn.x));
  float fiber = 0.60 * wale + 0.40 * course;

  vec2 tex = vec2(az * 146.0, vLocal.y * 46.0);
  float marl = 0.55 * (valueNoise(tex * vec2(2.0, 4.0)) - 0.5) + 0.45 * (valueNoise(tex * vec2(1.5, 11.0)) - 0.5);

  vec3 T = normalize(vec3(N.z, 0.0, -N.x) + vec3(0.0001));
  vec3 B = normalize(cross(N, T));
  N = normalize(N + 0.045 * wale * T + 0.028 * course * B);

  float binding = 1.0 - smoothstep(0.010, 0.019, vUv.y);
  float stitch = gaussianBell(vUv.y, 0.0125, 0.0017) * (0.5 + 0.5 * filteredCos(az * 380.0 + vLocal.y * 205.0));

  vec3 dye = vec3(0.795, 0.680, 0.818) * (0.98 + 0.038 * marl + 0.021 * fiber - 0.03 * binding);
  dye += binding * vec3(0.013, 0.010, 0.022);

  vec3 K = normalize(vec3(-0.81, 0.70, 0.65));
  vec3 S = normalize(vec3(0.67, 0.58, -0.84));
  float key = smoothstep(-0.35, 0.90, dot(N, K));
  float fill = smoothstep(-0.18, 0.94, dot(N, S));

  vec3 col = dye * (0.47 + 0.54 * key + 0.34 * fill);
  float nv = clamp(dot(N, V), 0.0, 1.0);
  float silk = 0.60 * pow(max(dot(N, normalize(K + V)), 0.0), 18.0) + 0.35 * pow(max(dot(N, normalize(S + V)), 0.0), 13.0);
  col += vec3(0.115, 0.112, 0.108) * silk + 0.032 * pow(1.0 - nv, 2.5) * (0.28 + 0.72 * max(key, fill));
  col += (0.023 * fiber + 0.017 * marl) * (0.55 + 0.45 * key) + 0.032 * stitch;

  float enclosure = gaussianBell(vLocal.x, 0.0, 0.16) * (1.0 - smoothstep(3.12, 3.46, vLocal.y));
  col *= 1.0 - 0.24 * enclosure * (0.33 + 0.67 * smoothstep(-0.2, 0.87, -N.y));
  col *= 1.0 - 0.30 * seatCavity(vLocal);

  gl_FragColor = vec4(col * hemOcclusion(vLocal), 1.0);
}
`,oc=`
uniform float uSkirtStyle;
uniform sampler2D uTartanTile;
uniform sampler2D uWoolTile;
uniform sampler2D uSkirtCustomMap;
uniform float uUseSkirtCustomMap;
uniform vec2 uSkirtCustomRepeat;
uniform vec3 uSkirtTint;
uniform float uSkirtTintMix;

vec3 pickSkirtDye(vec2 uv, vec3 fallback) {
  if (uUseSkirtCustomMap > 0.5) {
    vec3 customCol = texture2D(uSkirtCustomMap, uv * (uSkirtCustomRepeat / vec2(12.0, 3.3))).rgb;
    return mix(customCol, customCol * uSkirtTint * 1.4, uSkirtTintMix * 0.45);
  }
  vec3 c = fallback;
  if (uSkirtStyle > 2.5) c = vec3(0.858, 0.852, 0.834);
  else if (uSkirtStyle >= 0.5) c = texture2D(uTartanTile, uv).rgb;
  return mix(c, uSkirtTint, uSkirtTintMix);
}

vec2 woolPileUV(vec2 chart) {
  return chart * vec2(14.0, 2.6) + 0.056 * vec2(sin(TAU * (chart.x * 3.0 + chart.y * 0.71)), cos(TAU * (chart.x * 4.0 - chart.y * 0.67)));
}

vec3 shadeFlannel(vec3 dye, vec2 chart, vec3 N, float pile, float ao) {
  vec2 uv = woolPileUV(chart);
  vec3 fibres = texture2D(uWoolTile, uv).rgb;
  vec2 slope = vec2(
    textureOffset(uWoolTile, uv, ivec2(1, 0)).g,
    textureOffset(uWoolTile, uv, ivec2(0, 1)).g
  ) - fibres.gg;

  vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), N) + vec3(0.00001));
  vec3 along = normalize(cross(N, across));
  N = normalize(N - pile * 0.46 * (slope.x * across + slope.y * along));

  float loft = texture2D(uWoolTile, uv * vec2(0.5, 0.53) + vec2(0.37, 0.21)).r - 0.45;
  float marl = (fibres.r - 0.45) * 1.55 + loft * 0.65;
  float az = TAU * chart.x;
  float tufts = valueNoise(vec2(cos(az) * 32.0 + sin(az) * 8.0, sin(az) * 30.0 + chart.y * 22.0)) - 0.5;

  float lambert = dot(N, keyLightDir());
  float facing = abs(dot(N, sightDir()));
  float light = 0.48 + 0.49 * max((lambert + 0.18) / 1.18, 0.0) + 0.11 * max(dot(N, normalize(vec3(0.71, 0.48, 0.42))), 0.0);
  float grazing = pow(1.0 - clamp(facing, 0.0, 1.0), 2.0) * (0.27 + 0.73 * max(lambert, 0.0));

  float pale = smoothstep(0.18, 0.80, dot(dye, vec3(0.24, 0.63, 0.13)));
  vec3 wool = dye * (1.0 + pile * (marl * mix(0.68, 0.22, pale) + tufts * mix(0.13, 0.045, pale)));
  wool += vec3(0.062, 0.060, 0.056) * pile * (marl + 0.80 * fibres.b) * (1.0 - 0.65 * pale);

  return (wool * light + pile * grazing * (0.64 + dye * 0.35) * (0.050 + 0.13 * fibres.b + 0.032 * tufts)) * ao;
}
`,Ky=Bn+oc+`
uniform sampler2D uSkirtTearMask;
void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;

  if (texture2D(uSkirtTearMask, vUv).g < 0.5) discard;

  float d = vUv.y * 1.36;
  float p = fract(vUv.x * 18.0);
  float w = fwidth(d) * 0.8;
  float ribbon = (smoothstep(0.034 - w, 0.034 + w, d) - smoothstep(0.058 - w, 0.058 + w, d))
               + (smoothstep(0.078 - w, 0.078 + w, d) - smoothstep(0.111 - w, 0.111 + w, d));
  float selvage = gaussianBell(d, 0.012, 0.004) + gaussianBell(d, 0.119, 0.0025);
  float groove = gaussianBell(p, 0.27, 0.128) + 0.24 * gaussianBell(p, 0.43, 0.14);
  float ao = 1.0 - 0.36 * groove * (1.0 - smoothstep(0.78, 1.0, vUv.y));

  vec3 base = mix(vec3(0.163, 0.170, 0.189), vec3(0.75, 0.735, 0.700), ribbon);
  base = pickSkirtDye(vUv * vec2(12.0, 3.3), base);

  float trim = (uSkirtStyle < 0.5 && uUseSkirtCustomMap < 0.5 && uSkirtTintMix < 0.5) ? ribbon : 0.0;
  vec3 col = shadeFlannel(base, vUv, N, (1.0 - 0.40 * trim) * (1.0 - 0.24 * groove), ao);

  if (trim > 0.001) {
    float edge = gaussianBell(d, 0.034, 0.003) + gaussianBell(d, 0.079, 0.003);
    col += 0.019 * edge;
    col *= 1.0 - 0.09 * (gaussianBell(d, 0.060, 0.0035) + gaussianBell(d, 0.114, 0.0035));
  }
  col += selvage * (0.021 + 0.013 * filteredCos(vUv.x * 460.0));
  col *= 1.0 - 0.075 * gaussianBell(d, 0.018, 0.0055);
  gl_FragColor = vec4(col, 1.0);
}
`,$y=Bn+oc+`
void main() {
  vec2 uv = woolPileUV(vUv);
  vec3 fibre = texture2D(uWoolTile, uv).rgb;
  float width = max(fwidth(uv.x), fwidth(uv.y)) * 512.0;
  float edge = 1.0 - abs(dot(normalize(vWorldNormal), sightDir()));
  float alpha = smoothstep(0.10, 0.72, fibre.b) * (0.23 + 0.65 * edge * edge) * (1.0 - smoothstep(2.0, 5.5, width));
  if (alpha < 0.015) discard;

  float d = vUv.y * 1.36;
  float ribbon = step(0.034, d) * (1.0 - step(0.058, d)) + step(0.078, d) * (1.0 - step(0.111, d));
  vec3 dye = pickSkirtDye(vUv * vec2(12.0, 3.3), mix(vec3(0.163, 0.170, 0.189), vec3(0.75, 0.735, 0.70), ribbon));
  float diff = 0.62 + 0.34 * max(dot(normalize(vWorldNormal), keyLightDir()), 0.0);
  gl_FragColor = vec4(dye * diff + vec3(0.070, 0.068, 0.064) * (0.35 + fibre.r), alpha);
}
`,Zy=Bn+oc+`
void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 dye = pickSkirtDye(vUv * vec2(12.0, 3.3), vec3(0.148, 0.156, 0.182));
  float stitch = gaussianBell(vUv.y, 0.056, 0.0023) * (0.63 + 0.37 * filteredCos(vUv.x * 340.0));
  float turn = 1.0 - smoothstep(0.008, 0.074, vUv.y);
  vec3 col = shadeFlannel(dye, vUv, N, 0.55, 0.78 + 0.13 * turn) + 0.022 * stitch;
  gl_FragColor = vec4(col, 1.0);
}
`,Jy=Bn+oc+`
void main() {
  float y = min(1.0, vUv.y * 16.0 / 13.0);
  float stitch = gaussianBell(y, 0.09, 0.013) + 0.58 * gaussianBell(y, 0.92, 0.014);
  vec3 N = normalize(vWorldNormal);
  vec3 dye = pickSkirtDye(vec2(vUv.x * 12.0, 3.3 + y * 0.38), vec3(0.140, 0.146, 0.163));
  vec3 cloth = shadeFlannel(dye, vec2(vUv.x, 1.0 + y * 0.15), N, 0.69, 1.0);
  cloth += 0.018 * stitch * (0.65 + 0.35 * filteredCos(vUv.x * 420.0));
  cloth *= 1.0 - 0.18 * smoothstep(14.0 / 16.0, 1.0, vUv.y);
  gl_FragColor = vec4(cloth, 1.0);
}
`,le=Math.PI*2,on=Ae.clamp,oe=3.92,bi=4.185,go=4.004,Hi=-.048,Uf=bi+.17,ac=Uf+.038,cc=bi-.149,tu=cc-.145,Xa=cc-.023,eu=3.68,xd=128,ys=140,ti=Math.round(3.18/oe*ys),Ms=Math.ceil(3.42/oe*ys),Ff=Ms*oe/ys,Re=.75*Math.PI,Ge=576,Gi=36,Na=.006,Cr={value:1},Qy={value:1},kf={value:1};function t1(i){kf.value=i}let Ua=1;function e1(i){Ua=Math.min(1,Math.max(0,i))}function n1(i){const t=Cr.value,e=Math.min(1,i*6);Math.abs(Ua-t)<1e-4?Cr.value=Ua:Cr.value+=(Ua-t)*e}function Pt(i,t,e){const n=on((e-i)/(t-i),0,1);return n*n*(3-2*n)}function zt(i,t,e){const n=(i-t)/e;return Math.exp(-n*n)}function to(i){return i.map((t,e)=>t.map((n,s)=>{if(s===0)return 0;const r=i[Math.max(0,e-1)],o=i[Math.min(i.length-1,e+1)],a=t[0]-r[0],c=o[0]-t[0];if(!a)return(o[s]-t[s])/c;if(!c)return(t[s]-r[s])/a;const l=(t[s]-r[s])/a,u=(o[s]-t[s])/c;if(l*u<=0)return 0;const h=2*c+a,d=c+2*a;return(h+d)/(h/l+d/u)}))}function si(i,t,e,n){let s=0;for(;s<i.length-2&&e>i[s+1][0];)s++;const r=i[s],o=i[s+1],a=o[0]-r[0],c=on((e-r[0])/a,0,1),l=c*c,u=l*c;return(2*u-3*l+1)*r[n]+(u-2*l+c)*a*t[s][n]+(-2*u+3*l)*o[n]+(u-l)*a*t[s+1][n]}const Of=[[0,.15,.095,.54,-.245],[.22,.154,.101,.538,-.258],[.48,.184,.142,.528,-.273],[.69,.228,.195,.502,-.307],[.87,.253,.222,.466,-.326],[1.08,.25,.241,.422,-.313],[1.37,.227,.265,.375,-.258],[1.5,.224,.291,.353,-.22],[1.62,.232,.311,.343,-.202],[1.71,.236,.313,.345,-.202],[1.83,.241,.311,.35,-.212],[2,.26,.328,.363,-.234],[2.26,.298,.367,.382,-.261],[2.54,.346,.396,.401,-.315],[2.79,.389,.409,.421,-.39],[3.03,.424,.413,.427,-.453],[3.24,.435,.41,.425,-.498],[3.42,.424,.401,.422,-.508],[3.65,.405,.386,.414,-.468],[3.92,.38,.35,.4,-.45]],i1=to(Of),Ai=(i,t)=>si(Of,i1,i,t),Fa=[[2.86,.852,.409,-.45],[2.98,.867,.411,-.507],[3.12,.878,.411,-.567],[3.26,.876,.41,-.612],[3.39,.861,.407,-.633],[3.51,.839,.407,-.632],[3.65,.798,.413,-.597],[3.8,.745,.427,-.545],[3.92,.7,.436,-.456],[4.01,.652,.432,-.365],[4.115,.602,.417,-.308],[bi,.566,.405,-.291],[4.32,.521,.389,-.286],[ac,.515,.385,-.29]],$c=to(Fa);function Ss(i){return{width:si(Fa,$c,i,1),front:si(Fa,$c,i,2),back:si(Fa,$c,i,3)}}const nu=[[2.48,.082,.177,.175],[2.7,.057,.153,.146],[2.87,.045,.137,.122],[2.99,.044,.124,.096],[3.09,.048,.111,.068],[3.145,.054,.103,.049],[3.185,.055,.091,.037],[3.23,.045,.078,.033],[3.27,.031,.066,.027],[3.32,.016,.049,.02],[3.37,.005,.029,.013],[3.42,0,0,0]],_d=to(nu),Wu=[[-180,3.154],[-163,3.158],[-151,3.168],[-142,3.186],[-135,3.211],[-132.5,3.244],[-132.36,3.32],[-131.75,3.428],[-131.3,3.485],[-130.25,3.532],[-128.7,3.57],[-125.3,3.64],[-120.5,3.7],[-114.5,3.75],[-103.8,3.8],[-90,3.84],[-76.6,3.86],[-48,3.881],[-22,3.887],[0,3.879],[24,3.862],[42.5,3.838],[53.6,3.8],[70.1,3.75],[83,3.7],[93.8,3.64],[105.3,3.55],[115,3.44],[120.2,3.345],[123.9,3.29],[128,3.245],[135,3.211],[143,3.178],[154,3.162],[168,3.155],[180,3.154]],Ya=to(Wu);Ya[0][1]=0;Ya[Ya.length-1][1]=0;const ka=[[2.94,.441,.214,.159],[3,.456,.236,.156],[3.065,.508,.267,.151],[3.16,.568,.279,.146],[3.28,.62,.242,.136],[3.4,.65,.202,.123],[3.47,.654,.18,.119],[3.56,.644,.152,.122],[3.68,.605,.112,.133],[3.81,.536,.078,.148],[3.92,.476,.052,.159]],Zc=to(ka),lc=[[0,0,.035],[.065,.061,.027],[.14,.108,.002],[.24,.151,-.095],[.3,.196,-.109],[.4,.29,-.045],[.5,.4,-.012],[.67,.56,.008],[.86,.82,.021],[1,1,.035]],Bf=to(lc);function iu(i){return(si(lc,Bf,i,2)+.109)/.144}function su(i){return(.99-.42*Pt(.36,1,i))*(1-Pt(.82,1,i))}function ru(i){return Pt(tu-.267,tu-.018,i)}function ou(i){return 3.008+.72*(i-.275)**2+.035*zt(i,0,.11)}function Zs(i,t,e,n){const s=n.width*t,r=Math.abs(s),o=.5*(n.front+n.back),a=.5*(n.front-n.back),c=Math.max(0,e),l=Math.max(0,-e),u=1-Pt(3.8,3.975,i),h=ou(r),d=zt(i,3.38,.52)*Pt(h-.18,h+.14,i),f=.048*zt(r,.34,.32)*d,g=(.148*zt(i,3.31,.36)+.041*zt(i,3.65,.33))*zt(s,0,.096+.055*Pt(3.3,3.87,i)),v=.023*zt(i,3.99,.24)*zt(s,0,.091)+.008*zt(i,3.91,.18)*zt(r,.245,.11),m=Math.pow(l,1-.27*u),p=.03*zt(s,0,.39)*zt(i,3.86,.33)+.012*zt(s,0,.3)*zt(i,3.54,.25),b=.023*zt(r,.55,.155)*zt(i,4,.25);return new U(s,i,o+a*(c-m)+u*((g+v-f)*l+(p+b)*c))}function yd(i,t,e,n){const s=Ss(i),r=Math.atan2(n,t*e);if(Math.abs(r)<=.75*Math.PI+1e-8){const c=r*2/3;return Zs(i,t*Math.cos(c),Math.sin(c),s)}const o=Zs(i,0,-1,s).z,a=Zs(i,0,1,s).z;return new U(0,i,o+(a-o)*on(.5+n/Math.SQRT2,0,1))}function uc(i,t){return t<0?.018*(1-Pt(2.76,3.19,i)):0}function Xu(i,t){const e=Math.abs(i),n=3.14+1.34*e-.52*e*e,s=Pt(.042,.17,e)*(1-Pt(.53,.76,e)),r=.08+.044*e;return .048*s*zt(t,n,r)*(1-Pt(3.83,3.916,t))}function s1(i,t,e){const n=si(nu,_d,i,1),s=si(nu,_d,i,e>=0?2:3),r=(1-t)/(1-Math.SQRT1_2);return n+(s-n)*r+.075*Math.max(0,r-1)**2}function Uo(i,t){const e=zt(i,1.6,.7),n=.407+.013*(1-Pt(.32,1.64,i))-.044*zt(i,1.63,.56)+.022*Pt(2.1,3.23,i),r=Pt(1.03,1.7,i)*(1-Pt(2.37,3.37,i))*Math.min(.14,Math.max(0,n-Ai(i,1)-.055)),o=n-r,a=t<0?.22*(1-Pt(.2,1.9,i)):0;return{x:t*o+(t<0?.009*e:0),z:.5*(Ai(i,2)+Ai(i,4))+(t<0?-.085+.01*e:.018)*(1-Pt(2.53,3.09,i))+a}}function zf(i){return .5*(Ai(i,2)-Ai(i,4))}function Vf(i,t,e){const n=t*oe,s=(i-.5)*le,r=Math.sin(s),o=Math.cos(s),a=-r*e,c=Ai(n,1),l=zf(n),u=Uo(n,e),h=Math.max(0,o),d=Math.max(0,-o),f=e<0?1.59:1.63,g=(n-f)/.147,v=.32+.18*on((g+1)*.5,0,1),m=Math.hypot((a-.055)/v,g+.074*a),p=.023*Math.exp(-Math.pow(m,2.65)),b=.023*zt(n,f-.1,.1)*zt(a,-.5,.25)+.015*zt(n,f-.05,.12)*zt(a,.56,.22)+.007*zt(n,f-.15,.065)*zt(a,.12,.36),T=.032*zt(n,f+.24,.18)*zt(a,.58,.34),M=.008*zt(n,f-.245,.145)*zt(a,.065,.24),L=.014*zt(n,2.39,.39)*zt(a,-.25,.44),R=.01*zt(n,1.44,.17)*r*r,N=.026*zt(n,.97,.24)*zt(a,.44,.27)+.016*zt(n,1.05,.23)*zt(a,-.4,.27),F=.016*zt(n,f+.1,.25)*(zt(a,-.58,.21)+.78*zt(a,.58,.19)),E=.02*zt(n,f-.025+.024*a,.15)*zt(a,.03,.58),x=.022*zt(n,.87,.3)*Math.max(0,a)+.014*zt(n,1.07,.24)*Math.max(0,-a),w=(.01+.005*a)*zt(n,f+.02,.13)*a*a,O=new U(u.x+(c+x+w)*r,n+uc(n,e),u.z+l*o+(p+T+M+L-b-R)*h+(E-F-N)*d),W=-e*0*(1-Pt(.15,1.45,n));if(W){const Y=O.x-u.x,Q=O.z-u.z,K=Math.cos(W),H=Math.sin(W);O.x=u.x+Y*K+Q*H,O.z=u.z-Y*H+Q*K}if(n>2.86){const Y=yd(n,e,r,o),Q=Pt(2.86,eu,n),K=3.255+.016*Math.min(1,Math.abs(o)/Math.SQRT1_2)-(.036+.033*d)*Pt(.5,.71,a)*Pt(.12,.65,Math.abs(o)),H=Pt(K-.139,K,n)*Pt(.51,.705,a);O.y+=(n-O.y)*H,O.x+=(Y.x-O.x)*Q;const X=Ae.lerp(Pt(2.86,3.57,n),Pt(2.87,3.44,n),d);if(O.z+=(Y.z-O.z)*(X+(1-X)*H),O.z-=.023*zt(n,3.16,.161)*d,O.z+=.009*Pt(2.74,3.14,n)*(1-Pt(3.31,3.67,n))*zt(a,.1,.82)*h,n<3.918){const pt=Pt(.015,.24,O.z),mt=.018*zt(O.x,0,.29)*zt(n,3.64,.21),dt=.029*zt(O.x,0,.23)*zt(n,3.255,.119);O.z+=pt*(.62*mt-dt)*(1-Pt(3.81,3.916,n))}}if(a>.42&&n>2.48&&n<eu){const Y=Pt(2.48,2.71,n)*Pt(.42,Math.SQRT1_2-1e-8,a),Q=e*s1(n,a,o),K=yd(n,e,r,o).x,H=Ae.lerp(Q,K,Pt(3.27,Ff,n));O.x+=Y*(H-O.x)}if(n>2.96&&n<3.62){const Y=Pt(2.96,3.13,n)*(1-Pt(3.15,3.61,n));O.z-=(O.z+.034)*Y*zt(O.x,0,.19)*.33}return O}function vi(i){return si(Wu,Ya,Ae.radToDeg(Math.atan2(Math.sin(i),Math.cos(i))),1)}function wo(i){return vi(Re+(le-2*Re)*i)}const Yu=ti*oe/ys;function vs(i){const t=Math.abs(i),e=Math.sign(i)*Re;return Pt(Re-.3,Re,t)*(vi(t<Re?e:i)-Yu)}function Js(i,t){return i+t*(1-Pt(0,.19,Math.abs(i-Yu)))}function Md(i,t){if(!t||Math.abs(i-Yu)>=.19)return i/oe;let e=i;for(let n=0;n<5;n++)e+=i-Js(e,t);return e/oe}function Fo(i,t){const e=(i-.5)*le;return Math.atan2(Math.cos(e),t*Math.sin(e))}const vo=3.55,au=-.035,Ao=256,Sd=(()=>{const i=[];function t(s,r){const o=.5+Math.atan2(Math.cos(s),Math.sin(s))/le,a=Vf(o,r/oe,1),c=a.z-au,l=vo-a.y;i.push([Math.atan2(c,l),Math.hypot(c,l)])}for(let s=0;s<=80;s++)t(-Re,Ae.lerp(3.63,wo(1),s/80));for(let s=1;s<=160;s++){const r=1-s/160;t(Re+(le-2*Re)*r,wo(r))}for(let s=1;s<=80;s++)t(Re,Ae.lerp(wo(0),3.63,s/80));const e=new Float64Array(Ao+1);let n=0;for(let s=0;s<=Ao;s++){const r=Math.PI*(s/Ao-.5);for(;n<i.length-2&&r>i[n+1][0];)n++;const o=i[n],a=i[n+1],c=Ae.lerp(o[1],a[1],on((r-o[0])/(a[0]-o[0]),0,1)),l=r>=0?.454:.496,u=1/Math.hypot(Math.cos(r)/.396,Math.sin(r)/l);e[s]=u-c}return e})();function mi(i,t,e,n=0){const s=Vf(i,t,e),r=t*oe;if(Math.abs(s.x)<.33&&r>2.96&&r<vo){const o=vo-s.y,a=s.z-au,c=Math.hypot(o,a),l=on((Math.atan2(a,o)/Math.PI+.5)*Ao,0,Ao-1e-5),u=Math.floor(l),h=Ae.lerp(Sd[u],Sd[u+1],l-u),d=(1-Pt(.085,.33,Math.abs(s.x)))*Pt(2.96,3.12,r)*(1-Pt(3.43,vo,r));s.y-=h*d*o/c,s.z+=h*d*a/c}if(r>2.94&&r<oe){const o=Math.cos((i-.5)*le),a=Math.abs(s.x),c=s.y,l=Pt(.2,.68,o)*Pt(.043,.12,a)*(1-Pt(.34,.55,a))*Pt(3.04,3.18,c)*(1-Pt(3.38,3.6,c));if(l>0){const d=Uo(r,e),f=(s.x-d.x)/Ai(r,1),g=(c-vo)/.396,v=d.z+zf(r)*Math.sqrt(Math.max(0,1-f*f)),m=au+.454*Math.sqrt(Math.max(0,1-g*g))-.13*a*a,p=Math.max(0,.072-Math.abs(v-m)),b=Math.max(v,m)+p*p/(4*.072);s.z+=.82*l*(b-s.z)}s.z-=Pt(.045,.27,s.z)*Xu(s.x,c);const h=(1-(1-Pt(.06,.205,a))*(1-Pt(3.28,3.5,c)))*Pt(.23,.68,-o)*Pt(2.99,3.19,c)*(1-Pt(3.79,oe,c))*(1-Pt(.47,.69,a));if(h>0){const d=c-(ou(a)-3.008)*(1-Pt(3.18,3.49,c)),f=si(ka,Zc,d,1),g=si(ka,Zc,d,2),v=si(ka,Zc,d,3),m=.6*Math.exp(-Math.pow(a/(.64*v),1.55))+.4*Math.max(0,1-a/.33)**2,p=-f+g*m+.91*Math.max(0,a-.3)**2;s.z+=h*(p-s.z)}}if(r>2.84&&r<3.42&&s.z<-.12){const o=Math.abs(s.x),a=ou(o),c=Pt(.004,.08,o)*(1-Pt(.44,.72,o)),l=Pt(.18,.76,-Math.cos((i-.5)*le)),u=.016*zt(s.y,a-.007,.05)-.009*zt(s.y,a+.095,.112);s.z+=c*l*u*Pt(2.84,2.96,r)*(1-Pt(3.23,3.42,r))}if(n){const o=Uo(r,e),a=-Math.sin((i-.5)*le)*e,c=Math.max(Pt(3.18,eu,r),Pt(3.03,3.31,r)*Pt(.7,.96,a)),l=s.x-o.x*(1-c),u=s.z-o.z,h=Math.hypot(l,u)||1;s.x+=n*l/h,s.z+=n*u/h}return s}function bd(i,t,e,n=0){let s=on(t-uc(t,e),0,oe),r=mi(i,s/oe,e,n);for(let o=0;o<6&&Math.abs(t-r.y)>1e-4;o++){const a=on(s+t-r.y,0,oe);if(a===s)break;s=a,r=mi(i,s/oe,e,n)}return r}function Ti(i,t,e){const n=i.attributes.normal;for(let s=0;s<=e;s++){const r=s*(t+1),o=r+t,a=n.getX(r)+n.getX(o),c=n.getY(r)+n.getY(o),l=n.getZ(r)+n.getZ(o),u=1/Math.max(1e-8,Math.hypot(a,c,l));n.setXYZ(r,a*u,c*u,l*u),n.setXYZ(o,a*u,c*u,l*u)}if(i.userData.legSide){const s=i.userData.legSide>0?[t/8,3*t/8]:[5*t/8,7*t/8];for(let r=Ms;r<=e;r++)for(const o of s){const a=r*(t+1)+o,c=n.getY(a),l=n.getZ(a),u=Math.hypot(c,l)||1;n.setXYZ(a,0,c/u,l/u)}}n.needsUpdate=!0}function qi(i,t,e,n=0){const s=[],r=[],o=[];for(let c=0;c<=t;c++)for(let l=0;l<=i;l++){const u=e(l/i,c/t);s.push(u.x,u.y,u.z),r.push(l/i,c/t)}for(let c=0;c<t;c++)for(let l=0;l<i;l++){const u=c*(i+1)+l,h=u+i+1;n&&c>=ti&&n*Math.sin(((l+.5)/i-.5)*le)<-Math.SQRT1_2||o.push(u,u+1,h+1,u,h+1,h)}const a=new mn;return a.setAttribute("position",new Ke(s,3)),a.setAttribute("uv",new Ke(r,2)),a.userData.legSide=n,a.setIndex(o),a.computeVertexNormals(),Ti(a,i,t),a.computeBoundingSphere(),a}function Xs(i,t,e){const n=.5+Math.atan2(t*Math.cos(i),Math.sin(i))/le;return mi(n,e/oe,t)}function Hf(i,t){const e=Math.sin(i)>0?1:-1,n=Math.abs(Math.atan2(Math.sin(i),Math.cos(i))),s=.0015;let r;n>=Re-1e-5&&Math.abs(t-vi(i))<2e-4?r=Xs(i+s,1,vi(i+s)).sub(Xs(i-s,1,vi(i-s))):r=Xs(i,1,t-s*e).sub(Xs(i,1,t+s*e));const o=Math.hypot(r.y,r.z)||1;return[r.z/o,-r.y/o]}function r1(i,t,e,n,s){const r=.5+Math.atan2(Math.cos(i),Math.sin(i))/le,o=.001,a=mi(r+o,t/oe,1).sub(mi(r-o,t/oe,1)),c=mi(r,(t+o)/oe,1).sub(mi(r,(t-o)/oe,1)),l=a.cross(c).normalize(),u=l.x/Math.max(.2,l.y*n+l.z*s),h=Ae.lerp(.62,.24,Pt(-.58,.48,s))+.56*zt(s,0,.43);return .25*e*h*Math.tanh(u/h)}function Oa(i,t){const[e,n]=Hf(i,t),s=Xs(i,-1,t),r=Xs(i,1,t),o=r.x-s.x,a=r1(i,t,o,e,n),c=.008*Pt(.022,.087,o)*Pt(-.17,-.03,s.z)*(1-Pt(3.29,3.51,s.y));return{a:s,b:r,ny:e,nz:n,bow:a,relief:c,width:o}}function Ba(i){const t=Math.sin(on(i,-.75*Math.PI,.75*Math.PI)*2/3),e=Math.max(t,0),n=Math.max(-t,0);return 3.914-.302*e*e-.092*n**3+.015*(4*n*n*(1-n*n))}function Td(i){return i+(Xa-oe)*Pt(3.49,oe,i)}function ho(i,t,e){if(e<=oe)return Xs(i,t,e);const n=on(i,-Re,Re)*2/3;return Zs(e,t*Math.cos(n),Math.sin(n),Ss(e))}function o1(i,t,e){const n=ho(i,t,e),s=ho(i+.002,t,e).sub(ho(i-.002,t,e)),r=ho(i,t,e+.001).sub(ho(i,t,e-.001)),o=s.cross(r).multiplyScalar(-t).normalize(),a=-Math.cos(i),c=Math.abs(n.x),l=Pt(.48,Math.SQRT1_2,a)*Pt(vi(i)-.1,vi(i),e);if(l>0&&e<Ff+.05){const[d,f]=Hf(i,e);o.lerp(new U(0,d,f),l*.87).normalize()}o.x*=Pt(1e-4,.073,c),o.normalize();const u=Pt(.06,.29,n.z)*(1-Pt(.46,.68,c))*Pt(2.97,3.17,n.y);o.lerp(new U(0,0,1),.82*u).normalize();const h=Pt(-.16,.012,e-vi(i))*(1-Pt(-.02,.075,e-Ba(i)));return n.addScaledVector(o,.004+.019*h),n.z+=u*Xu(n.x,n.y)-h*.039*zt(n.x,0,.13)*zt(n.y,3.48,.3)*Pt(.17,.43,-n.z),n}function a1(i,t,e){const n=i+1,s=qi(i,t,(v,m)=>{const p=Fo(v,e),b=Td(Js(m*oe,vs(p)));return b<2.94?mi(v,b/oe,e,.004):Math.abs(p)>Re+1e-5&&m*t>ti+.001?new U:o1(p,e,b)},e),{position:r,uv:o}=s.attributes,a=Array.from(s.index.array),c=[];function l(v,m){const p=.5+Math.atan2(e*Math.cos(v),Math.sin(v))/le,b=Math.round(i*p),T=Js(m*oe/t,vs(Fo(b/i,e)));c.push({edge:m*n+b,u:b/i,v:m/t,section:Oa(v,Td(T))})}for(let v=Ms;v>ti;v--)l(Re,v);for(let v=0;v<=i/4;v++)l(Re+(le-2*Re)*v/(i/4),ti);for(let v=ti+1;v<=Ms;v++)l(-Re,v);const u=8,h=i/4-1,d=Math.round(c[0].u*i);let f=c.map(v=>v.edge),g=0;for(let v=1;v<=u;v++){const m=v/u,p=[];for(let b=0;b<c.length;b++){const T=c[b],M=d-e*(1+g%h),L=(ti+1+Math.floor(g/h))*n+M;g++;const R=new U().fromBufferAttribute(r,T.edge),N=.2*T.section.bow*m*(2-m);R.x*=1-m,R.y+=T.section.ny*N,R.z+=T.section.nz*N,r.setXYZ(L,R.x,R.y,R.z);const F=Ae.lerp(c[0].u,c[c.length-1].u,b/(c.length-1));if(o.setXY(L,Ae.lerp(T.u,F,m),Ae.lerp(T.v,1,m)),p.push(L),b){const E=f[b-1],x=f[b],w=p[b-1],O=L;e>0?a.push(E,w,x,x,w,O):a.push(E,x,w,x,O,w)}}f=p}return s.setIndex(a),s.computeVertexNormals(),Ti(s,i,t),s.computeBoundingSphere(),s}function Lr(i,t){for(const{copies:e,faces:n}of i){let s=0,r=0,o=0;for(const{geometry:c,face:l}of n){const u=c.attributes.position.array,h=c.index.array,d=3*h[l],f=3*h[l+1],g=3*h[l+2],v=u[f]-u[d],m=u[f+1]-u[d+1],p=u[f+2]-u[d+2],b=u[g]-u[d],T=u[g+1]-u[d+1],M=u[g+2]-u[d+2];s+=m*M-p*T,r+=p*b-v*M,o+=v*T-m*b}const a=1/(Math.hypot(s,r,o)||1);for(const{leg:c,index:l}of e)c.cloth.geometry.attributes.normal.setXYZ(l,s*a,r*a,o*a)}for(const e of t)e.cloth.geometry.attributes.normal.needsUpdate=!0}function Jc(i){const t=i*2-1,e=Math.abs(t);return Math.sign(t)*(e<.32?e/.32*.26:.26+(e-.32)/.68*(Math.PI-.26))}function cu(i,t){const e=t/Math.hypot(.55*i,t);return cc+.066*(1-e*e)+.023*(1-e)}function c1(i,t){return tu+.86*(cu(i,t)-cc)}function l1(i,t){const e=Math.max(0,t);return .003+.008*e*e+.004*i*i}function u1(i,t,e){const{width:n,front:s,back:r}=Ss(i),o=(s-r)/2,a=Hi-(s+r)/2,c=(t/n)**2+(e/o)**2,l=e*a/(o*o);return(-l+Math.sqrt(l*l+c*(1-(a/o)**2)))/c}function h1(i,t){const e=new ei;e.visible=!1,i.add(e);const n=new ts({color:14933457,roughness:.92,bumpMap:t,bumpScale:8e-4}),s=new ts({color:12368301,roughness:1,bumpMap:t,bumpScale:.001}),r=new ts({color:12432802,roughness:1}),o=[];function a(f,g,v,m){const p=new Kl(f.map(T=>new U(T[0],T[1],T[2]))),b=qi(18,(f.length-1)*5,(T,M)=>{const L=p.getPoint(M),R=p.getTangent(M),N=new U(0,0,1).cross(R).normalize(),F=R.clone().cross(N),E=M*(f.length-1),x=Math.min(f.length-2,Math.floor(E)),w=E-x,O=Ae.lerp(f[x][3],f[x+1][3],w*w*(3-2*w));return L.addScaledVector(N,O*Math.cos(le*T)).addScaledVector(F,O*m*Math.sin(le*T))});v.add(new ge(b,g))}a([[.154,.025,.012,.005],[.188,.025,.012,.061],[.24,.018,.02,.084],[.304,.006,.03,.078],[.355,-.004,.039,.063],[.409,-.012,.045,.053]],n,e,.69);function c(f,g){const v=new U(...f[0].slice(0,3)),m=new ei;m.position.copy(v),e.add(m),o.push({joint:m,spread:g}),a(f.map(([p,b,T,M])=>[p-v.x,b-v.y,T-v.z,M]),n,m,.84)}c([[.24,.03,.019,.039],[.158,.065,.01,.031],[.103,.071,.009,.027],[.048,.041,.004,.021],[.012,.017,0,.016],[0,.01,0,.003]],-.22),c([[.27,-.012,.031,.043],[.196,-.045,.044,.034],[.117,-.058,.039,.03],[.067,-.043,.02,.023],[.019,-.015,.004,.017],[.001,-.009,0,.003]],.25),c([[.24,.064,-.005,.03],[.175,.102,-.012,.027],[.115,.091,-.019,.023],[.089,.056,-.015,.017],[.105,.036,-.007,.003]],-.14),c([[.268,.061,-.035,.029],[.217,.099,-.046,.025],[.169,.087,-.058,.021],[.15,.055,-.048,.017],[.168,.042,-.032,.003]],-.11),c([[.292,.045,-.052,.022],[.257,.077,-.067,.02],[.218,.069,-.077,.017],[.211,.045,-.067,.014],[.226,.039,-.052,.003]],-.09);const l=new U(1,-.14,.12).normalize(),u=[[.063,0],[.066,.004],[.061,.042],[.064,.047],[.064,.052],[.059,.055],[.053,.052],[.051,.04]],h=new ge(new ec(u.map(([f,g])=>new qt(f,g)),36),s);h.quaternion.setFromUnitVectors(new U(0,1,0),l),h.position.set(.354,-.002,.038),e.add(h);const d=new ge(new Uu(.053,36),new ts({color:5658191,roughness:1,side:pn}));d.quaternion.setFromUnitVectors(new U(0,0,1),l),d.position.copy(h.position).addScaledVector(l,.038),e.add(d);for(const f of[-.022,0,.022]){const g=new Kl([new U(.217,.022+f,.069),new U(.25,.02+f,.079),new U(.288,.014+f,.081),new U(.322,.008+f*.76,.08)]);e.add(new ge(new Fu(g,12,.0016,5,!1),r))}return{group:e,joints:o}}const hc={classic:{name:"经典纤细",desc:"自然冷白 · 标准比例",skinHex:"#edbeb0",roughBias:0,mannequin:0,thighScale:1,hipScale:1,heightScale:1,backdrop:["#3a2b52","#07060f"]},athletic:{name:"运动健美",desc:"小麦光泽 · 紧致线条",skinHex:"#d39a79",roughBias:-.07,mannequin:0,thighScale:1.06,hipScale:1.02,heightScale:1.03,backdrop:["#877b72","#262326"]},curvy:{name:"柔美丰腴",desc:"暖粉瓷肌 · 丰润曲线",skinHex:"#f1c7bc",roughBias:.02,mannequin:0,thighScale:1.11,hipScale:1.12,heightScale:.97,backdrop:["#8d7e87","#2c2530"]},tall:{name:"高挑模特",desc:"清冷白皙 · 修长轮廓",skinHex:"#f3d1c8",roughBias:.01,mannequin:0,thighScale:.93,hipScale:.95,heightScale:1.08,backdrop:["#6d8492","#172531"]},mannequin:{name:"素描人台",desc:"哑光石膏 · 纯粹衣物观察",skinHex:"#d9d6cf",roughBias:.2,mannequin:1,thighScale:1,hipScale:1,heightScale:1,backdrop:["#667277","#21292e"]}};function d1(i,t,e,n,s){const r=new ei;t.add(r);const o=192,a=new Uint8Array(o*4),c=new Kr(a,o,1,Tn);c.wrapS=_n,c.minFilter=Un,c.magFilter=Un;const l=new Float32Array(o),u=new Float32Array(o);function h(V,B){l.fill(1/0);const $=(k,y)=>Math.atan2(k,y+.048)/le*o;for(let k=0;k<B;k++){const y=V.getX(k),_=V.getZ(k),S=V.getX(k+1),P=V.getZ(k+1),z=$(y,_);let I=$(S,P);I-z>o/2&&(I-=o),I-z<-o/2&&(I+=o);const j=V.getY(k),D=V.getY(k+1);for(let J=Math.ceil(Math.min(z,I)-.5);J<=Math.floor(Math.max(z,I)-.5);J++){const ct=(J+.5-z)/(I-z||1),q=(J+o)%o,at=j+(D-j)*ct;at<l[q]&&(l[q]=at,u[q]=Math.hypot(y+(S-y)*ct,_+(P-_)*ct+.048))}}for(let k=0;k<o;k++){const y=4*k;a[y]=255*on((l[k]-2.1)/1.9,0,1),a[y+1]=255*on(u[k]/1.95,0,1),a[y+3]=255}c.needsUpdate=!0}function d(V,B,$){return{uDermis:{value:n.dermis},uGrain:{value:n.grain},uSkinTiles:{value:V},uSkinOffset:{value:new qt(B,$)},uEdgeTexture:{value:c},uHemStrength:Cr,uInspectionLight:s.inspectionLight,uSkinBaseColor:s.skinBaseColor,uSkinRoughBias:s.skinRoughBias,uMannequinMode:s.mannequinMode}}function f(V){const B=xd,$=ys,k=Array.from({length:B+1},(Et,_t)=>vs(Fo(_t/B,V))),y=(Et,_t)=>Js(_t*oe,k[Math.round(Et*B)]),_=new $e({vertexShader:$i,fragmentShader:Hy,uniforms:{...d(3,V<0?.23:.78,V<0?.64:.17),uSide:{value:V<0?1:-1},uLegGloss:Qy,uYarnShadow:kf,uYarnLightMatrix:{value:new pe},uYarnDepth:{value:null},uYarnCoverage:{value:null}}}),S=new ge(qi(B,$,(Et,_t)=>mi(Et,y(Et,_t)/oe,V),V),_);r.add(S);const P=document.createElement("canvas");P.width=1024,P.height=1536;const z=P.getContext("2d",{willReadFrequently:!0});z.fillStyle="#ffffff",z.fillRect(0,0,P.width,P.height);const I=new Ps(P);I.wrapS=_n,I.anisotropy=Math.min(4,i.capabilities.getMaxAnisotropy());const j={uEdgeTexture:{value:c},uHemStrength:Cr,uInspectionLight:s.inspectionLight,uIntegrity:{value:I},uIvory:{value:0},uSilkPhase:s.silkPhase,uPatterned:{value:0},uYarnTile:{value:e.stockings[2].map},uYarnRepeat:{value:new qt(1,1)},uDenier:{value:s.fabric.denier},uStockingTint:s.stockingTint,uStockingTintMix:s.stockingTintMix,uCustomColorMode:s.customColorMode,uCustomGraphic:s.customGraphic,uCustomGraphicMix:s.customGraphicMix,uCustomGraphicRepeat:s.customGraphicRepeat},D=new $e({vertexShader:By,fragmentShader:Yy,uniforms:j,transparent:!0,depthWrite:!1,side:pn}),J=a1(B,$,V),ct=new Float32Array(J.attributes.position.count*3),q=J.attributes.position,at=new U,wt=new U;for(let Et=0;Et<=$;Et++)for(let _t=0;_t<=B;_t++)at.fromBufferAttribute(q,Math.max(0,Et-1)*(B+1)+_t),wt.fromBufferAttribute(q,Math.min($,Et+1)*(B+1)+_t),wt.sub(at).normalize().toArray(ct,3*(Et*(B+1)+_t));J.setAttribute("restWale",new We(ct,3)),J.setAttribute("stretch",new We(new Float32Array((B+1)*($+1)),1));const St=new ge(J,D);St.frustumCulled=!1,St.renderOrder=V<0?1:2,r.add(St);const gt={U:B,V:$,side:V,skin:S,cloth:St,uniforms:j,mask:P,pen:z,texture:I,rest:J.attributes.position.array.slice(),baseSkin:S.geometry.attributes.position.array.slice(),baseCloth:J.attributes.position.array.slice(),holes:[]};return St.userData.leg=gt,gt}const g=[f(-1),f(1)],v=(()=>{const V=new Map,B=[];for(const k of g){let z=function(I){if(_.getY(I)<2)return-1;if(P[I]>=0)return P[I];const j=`${Math.round(_.getX(I)*1e5)},${Math.round(_.getY(I)*1e5)},${Math.round(_.getZ(I)*1e5)}`;let D=V.get(j);return D===void 0&&(D=B.length,V.set(j,D),B.push({copies:[],adjacent:new Set})),B[D].copies.push({leg:k,index:I}),P[I]=D,D};var $=z;const y=k.cloth.geometry,_=y.attributes.position,S=y.index.array,P=new Int32Array(_.count).fill(-1);k.riseIds=P;for(let I=0;I<S.length;I+=3){if(_.getY(S[I])<1.95)continue;const j=z(S[I]),D=z(S[I+1]),J=z(S[I+2]);for(const[ct,q]of[[j,D],[D,J],[J,j]])ct>=0&&q>=0&&ct!==q&&(B[ct].adjacent.add(q),B[q].adjacent.add(ct))}}return B})(),m=v.filter(V=>V.copies.length>1);for(const V of m)V.faces=[];for(const V of g){const B=V.cloth.geometry,$=B.index.array;for(let k=0;k<$.length;k+=3)for(let y=0;y<3;y++){const _=v[V.riseIds[$[k+y]]];_!=null&&_.faces&&_.faces.push({geometry:B,face:k})}}Lr(m,g);for(const V of g){const{position:B,normal:$,restWale:k}=V.cloth.geometry.attributes,y=new Float32Array(B.count*3),_=new U,S=new U,P=new U;for(let z=0;z<B.count;z++){const I=Pt(2.96,3.15,B.getY(z));if(!I)continue;const j=B.getX(z),D=B.getY(z),J=B.getZ(z);y[3*z]=.5+.43*j,y[3*z+1]=.84+.13*Math.atan2(J+.055,3.65-D),y[3*z+2]=I*(1-Pt(.13,.31,Math.abs(j))),P.fromBufferAttribute($,z),_.fromBufferAttribute(k,z),S.set(0,P.z,-P.y),S.lengthSq()<.05&&S.set(0,1,0).addScaledVector(P,-P.y),S.normalize(),S.dot(_)<0&&S.negate(),_.lerp(S,I).normalize(),k.setXYZ(z,_.x,_.y,_.z)}V.cloth.geometry.setAttribute("riseWeave",new We(y,3))}const p=new $e({vertexShader:$i,fragmentShader:Gy,uniforms:d(5,.51,.31)}),b=new ge(qi(168,22,(V,B)=>{const $=oe+(go-oe)*B,k=Ae.lerp((V-.5)*le,Jc(V),B);return Zs($,Math.sin(k),Math.cos(k),Ss($))}),p);for(let V=0;V<=22;V++)for(let B=0;B<=168;B++){const $=Ae.lerp((B/168-.5)*le,Jc(B/168),V/22);b.geometry.attributes.uv.setX(V*169+B,.5+$/le)}r.add(b);const T=16,M=xd/4,L=Ms-ti,R=M+2*L,N=(()=>{const V=[];for(let k=Ms;k>ti;k--)V.push(Oa(Re,Js(k*oe/ys,vs(Re))));for(let k=0;k<=M;k++){const y=k/M;V.push(Oa(Re+(le-2*Re)*y,wo(y)))}for(let k=ti+1;k<=Ms;k++)V.push(Oa(-Re,Js(k*oe/ys,vs(-Re))));const B=qi(T,R,(k,y)=>{const _=V[Math.round(y*(V.length-1))],S=_.a.clone().lerp(_.b,k),P=4*k*(1-k),z=P*(_.bow-_.relief*P*zt((k-.5)*_.width,0,.029));return S.y+=_.ny*z,S.z+=_.nz*z,S}),$=B.index.array;for(let k=0;k<$.length;k+=3){const y=$[k+1];$[k+1]=$[k+2],$[k+2]=y}return B.computeVertexNormals(),new ge(B,p)})();r.add(N);const F=(()=>{const B=[],$=[],k=[],y=[],_=[[],[]],S=[-Re],P=Wu.filter(([Lt])=>Math.abs(Lt)<=135);for(let Lt=1;Lt<P.length;Lt++){const[Xt,Kt]=P[Lt-1],[Gt,me]=P[Lt],tt=Math.ceil(Math.max((Gt-Xt)/2,Math.abs(me-Kt)/.011));for(let It=1;It<=tt;It++)S.push(Ae.degToRad(Ae.lerp(Xt,Gt,It/tt)))}const z=S.length-1,I=(Lt,Xt,Kt)=>{const Gt=B.length/3;return B.push(Lt.x,Lt.y,Lt.z),$.push(Xt,Kt),Gt},j=(Lt,Xt,Kt,Gt,me)=>{me?k.push(Lt,Gt,Xt,Lt,Kt,Gt):k.push(Lt,Xt,Gt,Lt,Gt,Kt)};function D(Lt,Xt,Kt,Gt,me,tt,It=!1){const Dt=Math.min(Xt-1,Math.floor(Gt*Xt)),Bt=Math.min(Kt-1,Math.floor(me*Kt)),Ht=Gt*Xt-Dt,te=me*Kt-Bt,Zt=Xt+1,ee=Bt*Zt+Dt,ue=Ht>=te?[ee,ee+1,ee+Zt+1]:[ee,ee+Zt,ee+Zt+1],ne=[1-Math.max(Ht,te),Math.abs(Ht-te),Math.min(Ht,te)],$t=Lt.attributes,ie=new U,fe=new U,Pe=new U;for(let De=0;De<3;De++)ie.addScaledVector(Pe.fromBufferAttribute($t.position,ue[De]),ne[De]),fe.addScaledVector(Pe.fromBufferAttribute($t.normal,ue[De]),ne[De]);return It&&(fe.x*=Pt(1e-4,.026,Math.abs(ie.x))),ie.addScaledVector(fe.normalize(),tt)}function J(Lt,Xt,Kt){const Gt=vi(Lt),me=Ba(Lt),tt=Gt+(me-Gt)*Kt,It=Math.min(Kt,1-Kt)*(me-Gt),Dt=Math.abs(Lt)/Re,Bt=me-tt,Ht=zt(Dt,.73,.22)*Pt(.015,.065,It),te=.036+.235*Dt*Dt+.013*Xt,Zt=zt(Bt,te,.029)+.4*zt(Bt,te+.07,.031),ue=.009+.0012*zt(It,0,.011)-.006*zt(Bt,0,.011)+.0024*(Xt>0?1:.75)*Ht*Zt;if(tt<=oe){const De=.5+Math.atan2(Xt*Math.cos(Lt),Math.sin(Lt))/le,hn=Math.atan2(Math.sin(Lt),Math.cos(Lt)),nn=g[Xt<0?0:1],yn=D(nn.skin.geometry,nn.U,nn.V,De,Md(tt,vs(hn)),ue,!0);return yn.z+=.1*Xu(yn.x,yn.y)*Pt(.02,.24,yn.z)*Pt(.006,.055,It),yn}const ne=Xt*(Math.PI/2-Lt*2/3),$t=(De,hn)=>Zs(hn,Math.sin(De),Math.cos(De),Ss(hn)),ie=$t(ne,tt),fe=$t(ne+.001,tt).sub($t(ne-.001,tt)),Pe=$t(ne,tt+.001).sub($t(ne,tt-.001));return ie.addScaledVector(fe.cross(Pe).normalize(),ue)}const ct=Lt=>new U().fromArray(B,Lt*3);for(const Lt of[-1,1]){const Xt=[];y.push(Xt);for(let Kt=0;Kt<=56;Kt++){const Gt=[],me=Kt/56;Xt.push(Gt);for(let tt=0;tt<=z;tt++){const It=S[tt],Dt=J(It,Lt,me),Bt=Ba(It)-vi(It);Gt.push(I(Dt,tt/z,Math.min(me,1-me)*Bt)),Kt&&tt&&j(Xt[Kt-1][tt-1],Xt[Kt-1][tt],Gt[tt-1],Gt[tt],Lt>0)}}}const q=T;function at(Lt,Xt,Kt,Gt,me){const tt=ct(Lt),It=ct(Xt),Dt=tt.distanceTo(It),Bt=[Lt];let Ht;if(Kt>Re)Ht=L+M*(Kt-Re)/(le-2*Re);else{const $t=Md(Gt,vs(Kt))*ys;Ht=Kt>0?Ms-$t:L+M+$t-ti}const te=on(Ht/R,0,1),Zt=Pt(3e-4,.022,Dt),ee=$t=>D(N.geometry,T,R,$t,te,.01),ue=tt.clone().sub(ee(0)),ne=It.clone().sub(ee(1));for(let $t=1;$t<q;$t++){const ie=$t/q,fe=tt.clone().lerp(It,ie);if(Zt){const Pe=ee(ie).addScaledVector(ue,1-Pt(0,.32,ie)).addScaledVector(ne,Pt(.68,1,ie));fe.lerp(Pe,Zt)}Bt.push(I(fe,ie,me+Math.min(ie,1-ie)*Dt))}return Bt.push(Xt),Bt}const wt=(Lt,Xt,Kt)=>{for(let Gt=0;Gt<q;Gt++)j(Lt[Gt],Lt[Gt+1],Xt[Gt],Xt[Gt+1],Kt)},St=[];for(const Lt of[z,0]){const Xt=[];St.push(Xt);for(let Kt=0;Kt<=56;Kt++){const Gt=y[0][Kt][Lt],me=y[1][Kt][Lt],tt=Lt?Re:-Re,It=Ae.lerp(vi(tt),Ba(tt),Kt/56),Dt=at(Gt,me,tt,It,$[2*Gt+1]);Xt.push(Dt),Kt&&wt(Xt[Kt-1],Dt,!Lt)}}let gt=St[0][0];const Et=2*M;for(let Lt=1;Lt<=Et;Lt++){const Xt=Lt/Et,Kt=Re+(le-2*Re)*Xt;let Gt=St[1][0];if(Lt<Et){const me=I(J(Kt,-1,0),0,0),tt=I(J(Kt,1,0),1,0);Gt=at(me,tt,Kt,wo(Xt),0),_[0].push([Gt[0],Gt[1]]),_[1].push([Gt[q],Gt[q-1]])}wt(gt,Gt,!0),gt=Gt}const _t=new mn;_t.setAttribute("position",new Ke(B,3)),_t.setAttribute("uv",new Ke($,2)),_t.setIndex(k),_t.computeVertexNormals();const Ct=_t.attributes.position;let G=0,Rt=0,ut=0,vt=0;for(let Lt=0;Lt<Ct.count;Lt++){const Xt=Ct.getX(Lt),Kt=Ct.getY(Lt),Gt=Ct.getZ(Lt);Gt>.2&&Math.abs(Xt)<.045&&Kt>3.34&&Kt<3.52&&(G+=Xt,Rt+=Kt,ut+=Gt,vt++)}const Ft=vt?new U(G/vt,Rt/vt,ut/vt):new U(0,3.43,.39),Ut=new ge(_t,new $e({vertexShader:$i,fragmentShader:Gu,uniforms:{uEdgeTexture:{value:c},uInspectionLight:s.inspectionLight},side:pn}));return Ut.userData.isUnderwear=!0,Ut.userData.centerFrontLocal=Ft,Ut})();r.add(F);const E=(()=>{const y=Hi,_=new Float32Array(14577),S=new Float32Array(_.length),P=Array.from({length:112},(q,at)=>Math.sin(at/112*le)),z=Array.from({length:112},(q,at)=>Math.cos(at/112*le)),I=new Float32Array(_.length);for(const q of[F,...g.map(at=>at.cloth)]){const at=q.geometry,wt=at.attributes.position,St=at.index.array;for(let gt=0;gt<St.length;gt+=3){const Et=[St[gt],St[gt+1],St[gt+2]],_t=Et.map(Rt=>wt.getY(Rt)),Ct=Math.max(3.45,Math.min(..._t)),G=Math.max(..._t);for(let Rt=Math.ceil((Ct-2.39)*128/(4.39-2.39));Rt<=Math.min(128,(G-2.39)*128/(4.39-2.39));Rt++){const ut=2.39+1.9999999999999996*Rt/128,vt=[];for(let Dt=0;Dt<3;Dt++){const Bt=(Dt+1)%3;if(_t[Dt]>ut==_t[Bt]>ut)continue;const Ht=(ut-_t[Dt])/(_t[Bt]-_t[Dt]),te=Et[Dt],Zt=Et[Bt];vt.push([Ae.lerp(wt.getX(te),wt.getX(Zt),Ht),Ae.lerp(wt.getZ(te),wt.getZ(Zt),Ht)-y])}if(vt.length!==2)continue;const[[Ft,Ut],[Lt,Xt]]=vt,Kt=Lt-Ft,Gt=Xt-Ut,me=Ft*Gt-Ut*Kt,tt=Math.atan2(Ft,Ut)*112/le,It=tt+Math.atan2(-me,Ft*Lt+Ut*Xt)*112/le;for(let Dt=Math.ceil(Math.min(tt,It));Dt<=Math.floor(Math.max(tt,It));Dt++){const Bt=(Dt+112)%112,Ht=P[Bt]*Gt-z[Bt]*Kt;if(Math.abs(Ht)<1e-9)continue;const te=Rt*113+Bt;I[te]=Math.max(I[te],me/Ht)}}}}for(let q=0;q<=128;q++){const at=2.39+1.9999999999999996*q/128,wt=at<=oe?[-1,1].map(Et=>P.map((_t,Ct)=>{const G=bd(Ct/112,at,Et,.006);return[G.x,G.z-y]})):[P.map((Et,_t)=>{const Ct=Zs(at,Et,z[_t],Ss(at));return[Ct.x,Ct.z-y]})],St=wt.flat(),gt=P.map((Et,_t)=>St.reduce((Ct,G)=>Math.max(Ct,Et*G[0]+z[_t]*G[1]),0));for(let Et=0;Et<112;Et++){const _t=P[Et],Ct=z[Et];let G=1/0,Rt=0;for(let Ft=0;Ft<112;Ft++){const Ut=_t*P[Ft]+Ct*z[Ft];Ut>.05&&(G=Math.min(G,gt[Ft]/Ut))}for(const Ft of wt)for(let Ut=0;Ut<Ft.length;Ut++){const Lt=Ft[Ut],Xt=Ft[(Ut+1)%Ft.length],Kt=Xt[0]-Lt[0],Gt=Xt[1]-Lt[1],me=_t*Gt-Ct*Kt;if(Math.abs(me)<1e-8)continue;const tt=(Lt[0]*Ct-Lt[1]*_t)/me;tt>=0&&tt<=1&&(Rt=Math.max(Rt,(Lt[0]*Gt-Lt[1]*Kt)/me))}const ut=.046*Math.max(-Ct,0)*Pt(3.01,3.31,at)*(1-Pt(3.77,4.18,at)),vt=.012-.011*ru(at);_[q*113+Et]=Math.max(Rt,G-ut,I[q*113+Et])+vt}_[q*113+112]=_[q*113]}const j=_.slice(),D=(4.39-2.39)/128;for(let q=127;q>=0;q--)for(let at=0;at<=112;at++){const wt=q*113+at,St=.052+.036*Math.abs(P[at%112]);j[wt]=Math.max(_[wt],j[wt+112+1]+St*D)}function J(q,at,wt,St=!1){const gt=on((at-2.39)/1.9999999999999996*128,0,127.99999),Et=Math.atan2(q,wt-y)/le,_t=(Et-Math.floor(Et))*112,Ct=Math.floor(gt),G=Math.floor(_t),Rt=Ct*113+G,ut=Rt+112+1,vt=_t-G,Ft=gt-Ct;if(St){const Gt=j[Rt]*(1-vt)+j[Rt+1]*vt,me=j[ut]*(1-vt)+j[ut+1]*vt;return Gt+(me-Gt)*Ft}const Ut=Math.max(_[Rt],S[Rt]),Lt=Math.max(_[Rt+1],S[Rt+1]),Xt=Math.max(_[ut],S[ut]),Kt=Math.max(_[ut+1],S[ut+1]);return(Ut+(Lt-Ut)*vt)*(1-Ft)+(Xt+(Kt-Xt)*vt)*Ft}function ct(q,at,wt){if(at<2.39||at>4.39)return;const St=Math.hypot(q,wt-y),gt=Math.atan2(q,wt-y)/le,Et=Math.round((gt-Math.floor(gt))*112),_t=Math.round((at-2.39)/(4.39-2.39)*128);if(!(St<_[_t*113+Et%112]-.015))for(let Ct=Math.max(0,_t-2);Ct<=Math.min(128,_t+2);Ct++)for(let G=-2;G<=2;G++){const Rt=(Et+G+112)%112,ut=Ct*113+Rt,vt=St+.013-.01*Math.max(0,Math.abs(G)-1)-.012*Math.max(0,Math.abs(Ct-_t)-1);S[ut]=Math.max(S[ut],vt),Rt===0&&(S[ut+112]=S[ut])}}return{centerZ:y,sample:J,deposit:ct,clear:()=>S.fill(0)}})();function x(V,B,$){const k=u1(V,B,$),y=E.sample(B,V,Hi+$);return k+Math.max(0,y-k)*(1-Pt(Xa+.006,Xa+.065,V))}function w(V,B,$){const k=x(V,B,$),y=.021,_=.5*(x(V-y,B,$)+x(V+y,B,$));return k+on((_-k)*.82,-.001,.0028)}function O(V,B){const $=Math.min(17,Math.floor(V*18)),k=V*18-$,y=su(B),_=k+y*(si(lc,Bf,k,1)-k),S=($+_)/18*le,P=1-B,z=iu(k),I=S+.13+.05*B+.03*P*Math.sin(3*S+.62)+.017*P*Math.cos(5*S+B),j=Math.sin(I),D=Math.cos(I),J=.047*Math.sin(3*I+.45)+.024*Math.sin(5*I-1.1)+.013*Math.cos(8*I),ct=-.032*Math.pow(Math.sin(Math.PI*on((k-.29)/.71,0,1)),2),q=Math.sin(Math.PI*B),at=1.123-.353*B-.077*B*B+.032*q,wt=.7-.272*B-.071*B*B+.053*q,St=Math.hypot(at*j,wt*D),gt=at*j/St,Et=wt*D/St,_t=c1(gt,Et),Ct=-.054+.015*(1-D)+.008*j*j,G=2.978+(_t-2.978)*B+Math.pow(P,1.35)*(.56*J+.68*ct+.012*(1-z)+Ct),Rt=E.sample(gt,G,Hi+Et,!0)+.023,ut=.128*y*(.94+.06*Math.sin(S*3+.4)),vt=St-.099*y,Ft=.5*(vt+Rt+Math.hypot(vt-Rt,.035)),Ut=on(St+.023*y-Ft,.034*y,ut);let Lt=Ft+Ut*z;const Xt=ru(G);return Xt>0&&(Lt+=(w(G,gt,Et)+Na-Lt)*Xt),new U(gt*Lt,G,Hi+Et*Lt)}const W={uInspectionLight:s.inspectionLight,uEdgeTexture:{value:c},uSkirtStyle:s.skirtStyle,uTartanTile:s.tartanTile,uWoolTile:{value:e.brushedWool},uSkirtCustomMap:s.skirtCustomMap,uUseSkirtCustomMap:s.useSkirtCustomMap,uSkirtCustomRepeat:s.skirtCustomRepeat,uSkirtTint:s.skirtTint,uSkirtTintMix:s.skirtTintMix},Y=new ge(qi(Ge,Gi,O),new $e({vertexShader:$i,fragmentShader:Ky,uniforms:W,side:xi}));r.add(Y);const Q=new ge(Y.geometry,new $e({vertexShader:Vy,fragmentShader:$y,uniforms:W,transparent:!0,depthWrite:!1}));Y.add(Q);const K=[[0,0,0],[0,.003,.0055],[0,.009,.0095],[0,.016,.0105],[0,.023,.0078],[0,.026,.002],[.009,.025,0],[.034,.023,0],[.057,.021,0],[.069,.012,0]];for(let V=Math.ceil(.07*Gi);V<=Gi;V++){const B=V/Gi;K.push([B,.009-.0065*Pt(.68,1,B),0])}K.push([1,0,0]);const H=qi(Ge,K.length-1,(V,B)=>new U(V,B,0)),X=H.attributes.position,pt=H.attributes.uv,mt=K.length;for(let V=0;V<mt;V++)for(let B=0;B<=Ge;B++)pt.setXY(V*(Ge+1)+B,B/Ge,K[V][0]);const dt=H.index.array;for(let V=0;V<dt.length;V+=3){const B=dt[V+1];dt[V+1]=dt[V+2],dt[V+2]=B}X.setUsage(of);const kt=new ge(H,new $e({vertexShader:$i,fragmentShader:Zy,uniforms:W,side:xi}));r.add(kt);function Ot(V){const B=Ge+1,$=Y.geometry.attributes.normal;for(let k=0;k<mt;k++){const[y,_,S]=K[k],P=y*Gi,z=Math.min(Gi-1,Math.floor(P)),I=P-z;for(let j=0;j<B;j++){const D=z*B+j,J=D+B,ct=V.getX(J)-V.getX(D),q=V.getY(J)-V.getY(D),at=V.getZ(J)-V.getZ(D),wt=V.getX(D)+I*ct,St=V.getY(D)+I*q,gt=V.getZ(D)+I*at;let Et=Ae.lerp($.getX(D),$.getX(J),I),_t=Ae.lerp($.getY(D),$.getY(J),I),Ct=Ae.lerp($.getZ(D),$.getZ(J),I);const G=gt-Hi,Rt=Math.hypot(wt,G)||1,ut=wt/Rt,vt=G/Rt,Ft=.72*(1-Pt(.08,.68,Et*ut+Ct*vt));Et+=(ut-Et)*Ft,_t*=1-Ft,Ct+=(vt-Ct)*Ft;const Ut=_/(Math.hypot(Et,_t,Ct)||1),Lt=S/(Math.hypot(ct,q,at)||1);X.setXYZ(k*B+j,wt-Ut*Et-Lt*ct,St-Ut*_t-Lt*q,gt-Ut*Ct-Lt*at)}}X.needsUpdate=!0,H.computeVertexNormals(),Ti(H,Ge,mt-1),H.computeBoundingSphere()}function lt(V){const B=on(V.uv.x,0,1)*Ge,$=on(V.uv.y,0,1)*Gi,k=Math.min(Ge-1,Math.floor(B)),y=Math.min(Gi-1,Math.floor($)),_=B-k,S=$-y,P=Ge+1,z=y*P+k,I=z+P,j=_>=S?[z,z+1,I+1]:[z,I+1,I],D=_>=S?[1-_,_-S,S]:[1-S,_,S-_],J=new U,ct=new U,q=Y.geometry.attributes.position;for(let at=0;at<3;at++)J.addScaledVector(ct.fromBufferAttribute(q,j[at]),D[at]);return{...V,object:Y,point:Y.localToWorld(J),face:{a:j[0],b:j[1],c:j[2]}}}const rt=new ge(qi(Ge,16,(V,B)=>{const $=Y.geometry.attributes.position,k=$.count-1-Ge+Math.round(V*Ge),y=new U().fromBufferAttribute($,k);if(B===0)return y;const _=B*16,S=Math.min(1,_/13),P=Math.min(1,Math.max(0,_-13)),z=Math.max(0,(_-14)/2),I=y.z-Hi,j=Math.hypot(y.x,I),D=y.x/j,J=I/j,ct=Ae.lerp(y.y,cu(D,J),S)+.0025*P,q=j-Na,at=w(y.y-.026,D,J),wt=q+(q-at)*(ct-y.y)/.026,St=w(ct,D,J),gt=Ae.lerp(Math.max(x(ct,D,J)-.003,wt),St,Pt(.01,.051,ct-y.y)),Et=l1(D,J)*Pt(0,1,S),_t=Na+.005*Math.sin(Math.PI*S)**2,Ct=gt+Et+_t-.006*P;return new U(D*Ct,ct-.032*z,Hi+J*Ct)}),new $e({vertexShader:$i,fragmentShader:Jy,uniforms:W,side:pn}));r.add(rt);function bt(V,B){const $=Jc(V),k=bi-.095,y=bi+.115;let _;return B<.23?_=Ae.lerp(go,k,B/.23):B<.64?_=Ae.lerp(k,y,(B-.23)/.41):_=Ae.lerp(y,ac,(B-.64)/.36),[$,_]}const Tt=144,Vt=88,Z=qi(Tt,Vt,(V,B)=>{const[$,k]=bt(V,B),y=Math.sin($),_=Math.cos($),{width:S,front:P,back:z}=Ss(k),I=S*y,j=.5*(P+z+(P-z)*_),D=k-bi,J=I-.085*D,ct=Pt(.06,.89,_),q=Pt(go,bi+.06,k),at=Math.abs(I),wt=Pt(-.115,.755,D),St=zt(D,.315,.48),gt=.025*zt(at,.12+.052*wt,.125+.03*wt)*St,Et=.0065*zt(I,.004*Math.sin(5*k),.043)*zt(D,.365,.37),_t=.021*zt(at,.34+.12*wt,.128)*zt(D,.275,.39),Ct=.009*zt(at,.265+.074*wt,.06)*zt(D,.325,.35),G=.016*zt(D,.025,.29)*zt(I,0,.28)+gt-Et+_t-Ct,Rt=.015+.008*Pt(-.026,.021,D),ut=.026*zt(J,0,.032)*zt(D,0,.049)+.023*zt(J,0,Rt)*Math.exp(-Math.pow((D-.005)/.029,4)),vt=.026-.009*(J/.03)**2+.07*J,Ft=.01*zt(J,.001,.031)*zt(D,vt,.0085),Ut=.01*zt(J,-.002,.012)*zt(D,-.014,.014);return new U(I,k,j+ct*(q*G-ut+Ft+Ut))}),nt=Z.attributes.uv,it=Z.attributes.position,yt=new Float32Array(nt.count);for(let V=0;V<=Vt;V++)for(let B=0;B<=Tt;B++){const[$,k]=bt(B/Tt,V/Vt),y=V*(Tt+1)+B,_=it.getX(y),S=it.getZ(y)-Hi,P=Math.hypot(_,S);yt[y]=it.getY(y)-cu(_/P,S/P),nt.setXY(y,.5+$/le,(k-go)/1.72)}Z.setAttribute("heightAboveBand",new We(yt,1));const Mt=new ge(Z,new $e({vertexShader:zy,fragmentShader:Xy,uniforms:{...d(5,.51,.31),uNavelY:{value:bi}}}));r.add(Mt);for(const V of g){let B=function($){const k=Math.pow(Pt(.38,1.61,$),1.18)*(1-Pt(1.66,3,$)),y=Math.max(0,Math.abs(Uo($,V.side).x)-Ai($,1)-.023);return[Math.min(k*.162,y)*-V.side,k*.055]};var ot=B;V.colliders=Array.from({length:201},($,k)=>{const y=k/200,_=Uo(y*oe,V.side),S=y*oe+uc(y*oe,V.side),P=[],z=[];for(let D=0;D<=96;D++){const J=bd(D/96,S,V.side),ct=J.x-_.x,q=J.z-_.z;let at=Math.atan2(ct,q)/le+.5;if(D)for(;at<P[D-1]-1e-7;)at+=1;P.push(at),z.push(Math.hypot(ct,q))}const I=new Float32Array(97),j=new Float32Array(97);for(let D=0;D<=96;D++){let J=D/96;J+=Math.ceil(P[0]-J-1e-8);let ct=0;for(;ct<95&&P[ct+1]<J;)ct++;const q=on((J-P[ct])/Math.max(1e-7,P[ct+1]-P[ct]),0,1);I[D]=z[ct]+(z[ct+1]-z[ct])*q,j[D]=(ct+q)/96}return{cx:_.x,cz:_.z,radial:I,u:j,bound:Math.max(...I)+.032,base:I.slice()}}),V.calmRest=V.rest.slice(),V.calmSkin=V.baseSkin.slice(),V.poseRows=Array.from({length:V.V+1},($,k)=>B(k*oe/V.V)),V.poseAmount=0;for(let $=0;$<V.colliders.length;$++){const k=V.colliders[$];k.bindX=k.cx,k.bindZ=k.cz,[k.travelX,k.travelZ]=B($*oe/(V.colliders.length-1))}}t.add(new wf(14674175,2761784,1.05));const A=new Bu(16773597,2);A.position.set(-2,6,4),t.add(A);const At=h1(t,e.knitBump);return{body:r,legs:g,yoke:b,pelvicSaddle:N,modalBriefs:F,upperBody:Mt,skirt:Y,skirtPile:Q,hemFacing:kt,waistband:rt,edgeShadow:{texture:c,update:h},riseStitches:v,joinedStitches:m,dressHull:E,fittedPleat:O,updateHemFacing:Ot,hemAttachment:lt,glove:At}}function f1(i,t,e){let n=null,s=null,r=null,o=null,a=null,c=!1,l=0,u=0,h=0,d=!1;const f=new U;for(const F of[i,t]){if(!F)continue;const E=`starlightStage.${F.id}`;try{const x=localStorage.getItem(E);x!==null&&(F.checked=x==="true")}catch{}F.addEventListener("change",()=>{try{localStorage.setItem(E,String(F.checked))}catch{}})}function g(F,E,x){const w=F.sampleRate,O=Math.floor(w*E),W=F.createBuffer(1,O,w),Y=W.getChannelData(0);let Q=0,K=0,H=0,X=x.charCodeAt(0)*1337+O;const pt=()=>(X=Math.imul(X,1664525)+1013904223>>>0,X/4294967296*2-1);for(let mt=0;mt<O;mt++){const dt=mt/O,kt=pt();if(x==="nylon"){const Ot=kt-H*.82;H=kt;const lt=.65+.35*Math.sin(mt*.28+Math.sin(mt*.017)*5),rt=Math.sin(Math.PI*dt)**.45;Y[mt]=Ot*lt*rt*.42}else if(x==="heavy"){Q=Q*.86+kt*.14,K=K*.55+kt*.45;const Ot=Math.sin(Math.PI*dt)**.5;Y[mt]=(K-Q*.65)*Ot*.85}else if(x==="cotton"){Q=Q*.72+kt*.28;const Ot=Math.sin(Math.PI*dt)**.45;Y[mt]=(kt-Q*.75)*Ot*.5}else if(x==="snap"){const Ot=Math.exp(-dt*24),lt=Math.sin(2*Math.PI*(145*Math.exp(-dt*9)+52)*(mt/w));Q=Q*.65+kt*.35,Y[mt]=(lt*.7+Q*.55)*Ot*.9}else if(x==="rip"){const Ot=Math.pow(1-dt,1.45)*(.25+.75*Math.sin(Math.min(1,dt*14)*Math.PI*.5)),lt=Math.abs(Math.sin(mt*.041+Math.sin(mt*.008)*11))>.76?1.55:.45,rt=kt-H*.72;H=kt,Y[mt]=rt*lt*Ot*.95}}return W}function v(){if(!n){const F=window.AudioContext||window.webkitAudioContext;if(!F)return!1;try{n=new F}catch{return!1}s=n.createGain(),s.gain.value=i.checked?.95:0,s.connect(n.destination),o={nylon:g(n,.36,"nylon"),heavy:g(n,.42,"heavy"),cotton:g(n,.38,"cotton"),snap:g(n,.16,"snap"),rip:g(n,.34,"rip")}}return n.state==="suspended"&&n.resume().catch(()=>{}),!0}function m(){r&&n&&(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(0,n.currentTime,.018),r=null)}function p(F,E,x,w,O=!1){if(!i.checked||!n||n.state!=="running"||document.hidden)return 0;const W=o[F];if(!W)return 0;const Y=n.createBufferSource(),Q=n.createBiquadFilter(),K=n.createBiquadFilter(),H=n.createGain();Y.buffer=W,Y.playbackRate.value=x*(.94+Math.random()*.12),Q.type="bandpass",Q.frequency.value=F==="nylon"?3800:F==="heavy"?1850:F==="rip"?3200:2500,Q.Q.value=F==="snap"?.45:.7,K.type="lowpass",K.frequency.value=w,K.Q.value=.65,H.gain.value=E,Y.connect(Q),Q.connect(K),K.connect(H),H.connect(s),O&&(m(),r=H),Y.onended=()=>{r===H&&(r=null),Y.disconnect(),Q.disconnect(),K.disconnect(),H.disconnect()};const X=O?Math.random()*.08:0;return Y.start(n.currentTime,X),(W.duration-X)/Y.playbackRate.value}function b(F){t!=null&&t.checked&&navigator.vibrate&&navigator.vibrate(F)}function T(){m(),f.set(0,0,0),h=0,d=!1,l=performance.now(),u=0,i.checked&&v()}function M(F,E,x=!1){const w=performance.now(),O=F.distanceTo(f);if(h+=O,f.copy(F),!x&&E>.8&&!d&&(b(9),d=!0),E<.67&&(d=!1),w-l<15||h<.0025)return;const W=Math.min(1,h*330/Math.max(15,w-l));l=w,h=0;const Y=x&&e.skirt!==3,Q=x?Y?"heavy":"cotton":"nylon",K=x?1:.62+e.denier/120,H=(x?.28:.2)*K*Math.sqrt(W)*(.72+.28*Math.min(1,E));if(w>=u||!r){const X=p(Q,H,.88+.24*W,x?Y?4200:6200:4400+1800*W,!0);u=w+X*820}if(r&&n){const X=n.currentTime;r.gain.cancelScheduledValues(X),r.gain.setTargetAtTime(H,X,.014),r.gain.setTargetAtTime(0,X+.07,.028)}}function L(){b(16),m(),p("rip",.34,1.08,6800,!1)}function R(F,E){m();const x=Math.min(1,.72*F+.28*Math.min(1,E));x>.035&&p("snap",.25*x,.9+x*.12,1600+x*1400,!1)}function N(){if(!v())return!1;if(c){if(c=!1,a){const Y=n.currentTime;a.gain.gain.setTargetAtTime(0,Y,.25);const Q=a;setTimeout(()=>{Q.oscs.forEach(K=>{try{K.stop(),K.disconnect()}catch{}}),Q.lfo.stop(),Q.filter.disconnect(),Q.gain.disconnect()},900),a=null}return!1}c=!0;const F=[146.83,220,261.63,329.63,440],E=n.createBiquadFilter();E.type="lowpass",E.frequency.value=520,E.Q.value=.9;const x=n.createGain();x.gain.value=1e-4,E.connect(x),x.connect(n.destination);const w=n.createOscillator(),O=n.createGain();w.frequency.value=.11,O.gain.value=180,w.connect(O),O.connect(E.frequency),w.start();const W=F.map((Y,Q)=>{const K=n.createOscillator();K.type=Q%2===0?"sine":"triangle",K.frequency.value=Y,K.detune.value=(Q-2)*4.5;const H=n.createGain();return H.gain.value=Q===0?.22:.11,K.connect(H),H.connect(E),K.start(),K});return x.gain.setTargetAtTime(.055,n.currentTime,.6),a={oscs:W,lfo:w,filter:E,gain:x},!0}return i.addEventListener("change",()=>{i.checked&&v(),s&&n&&s.gain.setTargetAtTime(i.checked?.95:0,n.currentTime,.01)}),document.addEventListener("pointerup",()=>{i.checked&&(n==null?void 0:n.state)==="suspended"&&n.resume().catch(()=>{})}),{begin:T,drag:M,tear:L,contact:R,stopStroke:m,toggleAmbient:N,isAmbientPlaying:()=>c}}const Dn=Ae.clamp;function p1(i){const{body:t,skirt:e,dressHull:n,fittedPleat:s,updateHemFacing:r,edgeShadow:o}=i,a=lc.slice(0,-1).map(tt=>tt[0]),c=a.length*18,l=18,u=c*(l+1),h=new Float32Array(u*3),d=new Float32Array(h.length),f=new Float32Array(h.length),g=new Float32Array(u),v=new Float32Array(u),m=new Float32Array(u),p=new Float32Array(c),b=new Float32Array(c),T=new Float32Array(c),M=new Uint16Array(u),L=new Uint16Array(u),R=new Uint16Array(u),N=new Uint16Array(u),F=(tt,It)=>It*c+(tt+c)%c;for(let tt=0;tt<=l;tt++)for(let It=0;It<c;It++){const Dt=F(It,tt),Bt=(Math.floor(It/a.length)+a[It%a.length])/18,Ht=tt/l;s(Bt,Ht).toArray(h,3*Dt),g[Dt]=Dn((.97-Ht)*7,0,1),v[Dt]=Math.pow(1-Ht,1.27),m[Dt]=.016*iu(a[It%a.length])*su(Ht),M[Dt]=3*F(It-1,tt),L[Dt]=3*F(It+1,tt),R[Dt]=3*F(It,Math.min(l,tt+1)),N[Dt]=3*F(It,Math.max(0,tt-1))}const E=new Float32Array(u),x=new Float32Array(u);let w=0;for(let tt=0;tt<u;tt++){const It=M[tt],Dt=L[tt],Bt=R[tt],Ht=N[tt],te=h[Dt]-h[It],Zt=h[Dt+1]-h[It+1],ee=h[Dt+2]-h[It+2],ue=h[Bt]-h[Ht],ne=h[Bt+1]-h[Ht+1],$t=h[Bt+2]-h[Ht+2];E[tt]=.25*Math.hypot(Zt*$t-ee*ne,ee*ue-te*$t,te*ne-Zt*ue),w+=E[tt]}const O=w/u;for(let tt=0;tt<u;tt++){const It=Math.floor(tt/c);x[tt]=1/(1.22+.93*Math.exp(-It/1.35)),g[tt]*=Dn(O/Math.max(1e-5,E[tt]),.55,1.32)*x[tt]}d.set(h),f.set(h);const W=[],Y=[],Q=[];function K(tt,It,Dt){W.push(tt,It),Q.push(Dt);const Bt=3*tt,Ht=3*It;Y.push(Math.hypot(h[Bt]-h[Ht],h[Bt+1]-h[Ht+1],h[Bt+2]-h[Ht+2]))}for(let tt=0;tt<=l;tt++)for(let It=0;It<c;It++){const Dt=F(It,tt);K(Dt,F(It+1,tt),.86),K(Dt,F(It+2,tt),.21),K(Dt,F(It+a.length,tt),.042),tt<l&&(K(Dt,F(It,tt+1),.95),K(Dt,F(It+1,tt+1),.38),K(Dt,F(It-1,tt+1),.38)),tt<l-1&&K(Dt,F(It,tt+2),.35)}const H=new Uint16Array(W),X=new Float32Array(Y),pt=new Float32Array(Q),mt=new Uint8Array(X.length).fill(1),dt=new Uint8Array(u);let kt=[],Ot=null;const lt=e.geometry,rt=lt.attributes.position,bt=rt.array.slice(),Tt=lt.attributes.uv,Vt=new Uint16Array(rt.count*4),Z=new Float32Array(Vt.length),nt=new Float32Array(rt.count);for(let tt=0;tt<rt.count;tt++){const It=Tt.getX(tt)*18,Dt=Math.min(17,Math.floor(It)),Bt=It-Dt;nt[tt]=.016*iu(Bt)*su(Tt.getY(tt));let Ht=0;for(;Ht+1<a.length&&a[Ht+1]<Bt;)Ht++;const te=(Bt-a[Ht])/((a[Ht+1]??1)-a[Ht]),Zt=Tt.getY(tt)*l,ee=Math.min(l-1,Math.floor(Zt)),ue=Zt-ee,ne=Dt*a.length+Ht;Vt.set([F(ne,ee),F(ne+1,ee),F(ne,ee+1),F(ne+1,ee+1)],tt*4),Z.set([(1-te)*(1-ue),te*(1-ue),(1-te)*ue,te*ue],tt*4)}rt.setUsage(of);let it=null,yt=3.1,Mt=!0,A=null,At=!1,ot=null,V=null;const B=2;let $=.91,k=.414,y=-1;function _(tt,It){const Dt=tt%B;if(!It||Dt>1.24)return!1;const Bt=Math.floor(tt/B);if(Bt!==y){y=Bt;const te=.43+.49*Math.sin(Bt*2.39)+.14*Math.sin(Bt*.81);$=Math.cos(te),k=Math.sin(te);for(let Zt=0;Zt<c;Zt++){const ee=h[Zt*3],ue=h[Zt*3+2]-n.centerZ,ne=$*ee+k*ue;b[Zt]=.09*(ne+1.25),T[Zt]=.81-.19*ne/Math.hypot(ee,ue)}}let Ht=0;for(let te=0;te<c;te++){const Zt=Dt-b[te],ee=Pt(0,.2,Zt)*(1-Pt(.51,.94,Zt)),ue=1+.115*Math.sin(4.9*Zt+.65*Math.cos(te/c*le))+.055*Math.sin(8.3*Zt+te/c*le*2);p[te]=(4.55+.12*Math.sin(Bt*1.37))*It*ee*ue*T[te],Ht=Math.max(Ht,p[te])}return Ht>1e-5}function S(tt,It,Dt){const Bt=tt[It],Ht=tt[It+2]-n.centerZ,te=Math.sqrt(Bt*Bt+Ht*Ht),Zt=tt[It+1],ee=Dt+(Na-Dt)*ru(Zt),ue=n.sample(Bt,Zt,tt[It+2])+ee;if(te<ue&&te>1e-6){const ne=ue/te;tt[It]=Bt*ne,tt[It+2]=n.centerZ+Ht*ne}}function P(tt){const It=t.worldToLocal(tt.point.clone()),Dt=[tt.face.a,tt.face.b,tt.face.c],Bt=Dt.map($t=>new U().fromBufferAttribute(rt,$t)),Ht=new U;Hn.getBarycoord(It,Bt[0],Bt[1],Bt[2],Ht);const te=new Map;Dt.forEach(($t,ie)=>{for(let fe=0;fe<4;fe++){const Pe=Vt[4*$t+fe],De=Ht.getComponent(ie)*Z[4*$t+fe];te.set(Pe,(te.get(Pe)||0)+De)}});const Zt=new U;for(const[$t,ie]of te)Zt.addScaledVector(new U().fromArray(d,3*$t),ie);const ee=[];let ue=0,ne=1/0;for(let $t=0;$t<u;$t++){const ie=$t*3,fe=d[ie]-Zt.x,Pe=d[ie+1]-Zt.y,De=d[ie+2]-Zt.z,hn=fe*fe+Pe*Pe+De*De;hn<ne&&(ne=hn,ue=$t),hn<.11*.11&&g[$t]>0&&ee.push({a:$t,x:d[ie],y:d[ie+1],z:d[ie+2],w:.62*Math.exp(-hn/.0048)})}if(!ee.length){const $t=ue*3;ee.push({a:ue,x:d[$t],y:d[$t+1],z:d[$t+2],w:.7})}return it={tri:Dt,bary:Ht,point:It,pins:ee,delta:new U,world:tt.point.clone()},yt=2.5,it}function z(tt){tt.set(0,0,0);for(let It=0;It<3;It++){const Dt=it.tri[It],Bt=it.bary.getComponent(It);tt.x+=rt.getX(Dt)*Bt,tt.y+=rt.getY(Dt)*Bt,tt.z+=rt.getZ(Dt)*Bt}return t.localToWorld(tt)}function I(tt,It,Dt,Bt){const Ht=_(Dt,Bt),te=Ht||it||It;if(it||It?yt=3.1:Ht&&(yt=Math.max(yt,.8)),yt<=0)return;yt-=tt,Mt=!0;const Zt=Math.exp(-tt*(it?4.3:3.85));for(let ne=0;ne<u;ne++){if(!g[ne])continue;const $t=ne*3,ie=v[ne],fe=3.8+12.2*(1-ie)*(1-ie);let Pe=0,De=-7.15,hn=0;const nn=Ht?p[ne%c]:0;if(nn>.005){const ht=M[ne],ft=L[ne],et=R[ne],Nt=N[ne],Wt=d[ft]-d[ht],jt=d[ft+1]-d[ht+1],Qt=d[ft+2]-d[ht+2],he=d[et]-d[Nt],de=d[et+1]-d[Nt+1],se=d[et+2]-d[Nt+2];let Me=jt*se-Qt*de,Te=Qt*he-Wt*se,He=Wt*de-jt*he;const Ve=1/Math.max(1e-5,Math.hypot(Me,Te,He));Me*=Ve,Te*=Ve,He*=Ve;const Ee=$*nn-(d[$t]-f[$t])/tt,re=(.2+.56*ie)*nn-(d[$t+1]-f[$t+1])/tt,sn=k*nn-(d[$t+2]-f[$t+2])/tt,Le=Ee*Me+re*Te+sn*He,En=Dn(1.85*Le*Math.abs(Le),-60,60),Mi=.49*nn,gn=x[ne],os=.73*ie*ie*nn*nn,Be=d[$t],wn=d[$t+2]-n.centerZ,An=.5*os/Math.max(.01,Math.hypot(Be,wn));Pe=gn*(En*Me+Mi*Ee+An*Be),De+=gn*(En*Te+Mi*re+os),hn=gn*(En*He+Mi*sn+An*wn)}if(It!=null&&It.held){const ht=It.target,ft=It.origin,et=h[$t]-ft.x,Nt=h[$t+2]-ft.z,jt=Pt(2.08,Math.max(2.45,h[$t+1]-.12),ft.y)*ie*Math.exp(-(et*et+Nt*Nt)/.52);Pe+=40*jt*ht.x,hn+=40*jt*ht.z,De+=jt*(24*ht.y+9*Math.hypot(ht.x,ht.z))}const yn=At&&ot?ot:h,C=At&&ot?ot:A,st=At?fe*2.4+8:fe;At&&(De=-1.6);for(let ht=0;ht<3;ht++){const ft=$t+ht,et=d[ft],Nt=(et-f[ft])*Zt,Wt=C?(C[ft]-et)*(4.5+2.5*(1-ie)):0,jt=(yn[ft]-et)*st+Wt+(ht===0?Pe:ht===1?De:hn);d[ft]=et+Nt+jt*tt*tt,f[ft]=et}}const ee=At&&V?V:X;for(let ne=0;ne<3;ne++){const $t=ne%2===1;for(let ie=0;ie<ee.length;ie++){const fe=$t?ee.length-1-ie:ie;if(!mt[fe])continue;const Pe=H[2*fe],De=H[2*fe+1],hn=g[Pe]+g[De];if(hn===0)continue;const nn=3*Pe,yn=3*De,C=d[yn]-d[nn],st=d[yn+1]-d[nn+1],ht=d[yn+2]-d[nn+2],ft=Math.sqrt(C*C+st*st+ht*ht);if(ft<1e-6)continue;const et=(ft-ee[fe])/ft*(pt[fe]/hn),Nt=et*g[Pe],Wt=et*g[De];d[nn]+=Nt*C,d[nn+1]+=Nt*st,d[nn+2]+=Nt*ht,d[yn]-=Wt*C,d[yn+1]-=Wt*st,d[yn+2]-=Wt*ht}if(it){const ie=it.delta;for(const fe of it.pins){const Pe=3*fe.a,De=fe.w*g[fe.a];d[Pe]+=(fe.x+ie.x-d[Pe])*De,d[Pe+1]+=(fe.y+ie.y-d[Pe+1])*De,d[Pe+2]+=(fe.z+ie.z-d[Pe+2])*De}}for(let ie=0;ie<u;ie++)g[ie]&&S(d,ie*3,.021+m[ie])}const ue=At&&ot?ot:A;if(ue&&!te&&yt<.24){const ne=Pt(0,.24,yt),$t=Pt(0,.24,yt+tt),ie=1-ne/Math.max(1e-9,$t);for(let fe=0;fe<d.length;fe++)d[fe]+=(ue[fe]-d[fe])*ie,f[fe]+=(ue[fe]-f[fe])*ie}}const j=Ge+1,D=new Float64Array(j),J=new Float64Array(j),ct=(tt,It)=>Math.atan2(tt,It-n.centerZ),q=(tt,It)=>tt+le*Math.round((It-tt)/le);for(let tt=0;tt<=Ge;tt++){const It=(rt.count-j+tt)*3;J[tt]=q(ct(bt[It],bt[It+2]),tt/Ge*le)}function at(tt){for(let Dt=0;Dt<Ge;Dt++){const Bt=3*Dt;D[Dt]=q(ct(tt[Bt],tt[Bt+2]),J[Dt])}for(let Dt=0;Dt<6;Dt++)for(let Bt=0;Bt<Ge;Bt++){const Ht=(Bt+1)%Ge,te=Ht===0?le:0,ee=.24*(J[Bt+1]-J[Bt])-(D[Ht]+te-D[Bt]);ee>0&&(D[Bt]-=ee*.5,D[Ht]+=ee*.5)}const It=D[0]+le;for(let Dt=1;Dt<Ge;Dt++)D[Dt]=Dn(D[Dt],D[Dt-1]+7e-4,It-(Ge-Dt)*7e-4);D[Ge]=It;for(let Dt=0;Dt<=Ge;Dt++){const Bt=3*(rt.count-j+Dt);tt[Bt]=bt[Bt],tt[Bt+1]=bt[Bt+1],tt[Bt+2]=bt[Bt+2];const Ht=tt[Bt+1];let te=Ht-.003;for(let Zt=Bt-j*3;Zt>=0;Zt-=j*3){const ee=Math.min(tt[Zt+1],te),ue=Pt(2.96,Ht,ee),ne=D[Dt]+(J[Dt]-D[Dt])*ue,$t=Math.hypot(tt[Zt],tt[Zt+2]-n.centerZ);tt[Zt]=Math.sin(ne)*$t,tt[Zt+1]=ee,tt[Zt+2]=n.centerZ+Math.cos(ne)*$t,S(tt,Zt,.016+nt[Zt/3]),te=ee-.003}}}function wt(){if(!Mt)return;Mt=!1;const tt=rt.array;for(let It=0;It<rt.count;It++){const Dt=3*It;let Bt=bt[Dt],Ht=bt[Dt+1],te=bt[Dt+2];for(let Zt=0;Zt<4;Zt++){const ee=Vt[4*It+Zt]*3,ue=Z[4*It+Zt];Bt+=(d[ee]-h[ee])*ue,Ht+=(d[ee+1]-h[ee+1])*ue,te+=(d[ee+2]-h[ee+2])*ue}tt[Dt]=Bt,tt[Dt+1]=Ht,tt[Dt+2]=te}at(tt),rt.needsUpdate=!0,lt.computeVertexNormals(),Ti(lt,Ge,Gi),lt.computeBoundingSphere(),r(rt),o.update(rt,Ge)}const St=1024,gt=512,Et=document.createElement("canvas");Et.width=St,Et.height=gt;const _t=Et.getContext("2d");_t.fillStyle="#fff",_t.fillRect(0,0,St,gt);const Ct=new Ps(Et);Ct.wrapS=_n,Ct.wrapT=Nn,Ct.needsUpdate=!0,i.skirt.material.uniforms.uSkirtTearMask={value:Ct};function G(tt,It){const Dt=tt*198+It*353+kt.length*42,Bt=tt*St,Ht=(1-It)*gt,te=34,Zt=30,ee=110;_t.save(),_t.globalCompositeOperation="darken",_t.fillStyle="#000";for(const ue of[Bt,Bt+St,Bt-St]){_t.beginPath();for(let ne=0;ne<=ee;ne++){const $t=ne/ee*Math.PI*2,ie=1+.072*Math.sin(3*$t+Dt)+.036*Math.cos(5*$t)+.022*Math.cos(9*$t),fe=ue+Math.cos($t)*te*ie,Pe=Ht+Math.sin($t)*Zt*ie;ne===0?_t.moveTo(fe,Pe):_t.lineTo(fe,Pe)}_t.closePath(),_t.fill()}_t.restore(),Ct.needsUpdate=!0}function Rt(){if(!it)return 0;let tt=it.pins[0];for(const Ht of it.pins)Ht.w>tt.w&&(tt=Ht);const It=tt.a,Dt=It%c,Bt=Math.floor(It/c);Ot={pixels:_t.getImageData(0,0,St,gt),edgeAlive:mt.slice(),tornNode:dt.slice(),holes:kt.slice()};for(let Ht=-1;Ht<=1;Ht++)for(let te=-2;te<=2;te++){if(Math.pow(te/2,2)+Math.pow(Ht/1.5,2)>1)continue;const Zt=((Dt+te)%c+c)%c,ee=Bt+Ht;ee<0||ee>=l+1||(dt[ee*c+Zt]=1)}for(let Ht=0;Ht<X.length;Ht++)dt[H[2*Ht]]&&dt[H[2*Ht+1]]&&(mt[Ht]=0);return G(Dt/c,Bt/l),kt.push({i:Dt,j:Bt}),yt=3.1,!vt&&kt.length>=ut&&Lt(),1}const ut=8;let vt=!1;function Ft(){return Math.min(1,kt.length/ut)}function Ut(tt){vt=!tt,i.skirt.visible=tt,i.hemFacing&&(i.hemFacing.visible=tt),e1(tt?1:0),!tt&&it&&(it=null,yt=0,Mt=!0)}function Lt(){vt||Ut(!1)}function Xt(){return vt}function Kt(){return vt&&Ut(!0),Ot?(_t.putImageData(Ot.pixels,0,0),Ct.needsUpdate=!0,mt.set(Ot.edgeAlive),dt.set(Ot.tornNode),kt=Ot.holes,Ot=null,!0):!1}function Gt(){vt&&Ut(!0),_t.fillStyle="#fff",_t.fillRect(0,0,St,gt),Ct.needsUpdate=!0,mt.fill(1),dt.fill(0),kt=[],Ot=null}for(let tt=0;tt<180;tt++)I(1/90,null,0,0);A=d.slice(),ot=A.slice();const me=n.centerZ;for(let tt=0;tt<c;tt++){const It=(l*c+tt)*3,Dt=A[It+1],Bt=tt*3,Ht=Pt(-.2,.75,(A[Bt+2]-me)/.7),te=.12+.18*(1-Ht);for(let Zt=0;Zt<l;Zt++){const ue=(Zt*c+tt)*3,ne=1-Zt/l,$t=1+(.24+.22*Ht)*Math.pow(ne,1.25);ot[ue]=A[ue]*$t,ot[ue+1]=Dt-te*Math.pow(ne,.85),ot[ue+2]=me+(A[ue+2]-me)*$t}}V=new Float32Array(X.length);for(let tt=0;tt<X.length;tt++){const It=3*H[2*tt],Dt=3*H[2*tt+1];V[tt]=Math.hypot(ot[It]-ot[Dt],ot[It+1]-ot[Dt+1],ot[It+2]-ot[Dt+2])}return yt=0,Mt=!0,wt(),{begin:P,step:I,flush:wt,pinPosition:z,tearAtPinch:Rt,undoTear:Kt,repairTears:Gt,tearCount:()=>kt.length,hasTearUndo:()=>!!Ot,reset(){vt&&Ut(!0),it=null;const tt=At&&ot?ot:A;d.set(tt),f.set(tt),yt=0,Mt=!0},damageRatio:Ft,isVanished:Xt,setLiftHold(tt){return At=!!tt&&!!ot,ot&&(yt=3.1,Mt=!0),At},get liftHold(){return At},release(){it&&(yt=3.1),it=null},get pinch(){return it},get active(){return yt>0}}}function m1(i,t){const{body:e,legs:n,joinedStitches:s}=i,r=256,o=384,a=document.createElement("canvas");a.width=r,a.height=o;const c=a.getContext("2d",{willReadFrequently:!0}),l=document.createElement("canvas");l.width=1024,l.height=1536;const u=l.getContext("2d",{willReadFrequently:!0});let h=null;const d=8;let f=!1;const g=()=>n.reduce((x,w)=>x+w.holes.length,0);function v(x){f=!x,t1(x?1:0);for(const w of n)if(w.cloth&&(w.cloth.visible=x),x)M(w);else{const O=w.holes;w.holes=[],M(w),w.holes=O}}function m(){!f&&g()>=d&&v(!1)}function p(){return f}function b(x){c.drawImage(x,0,0,r,o);const w=c.getImageData(0,0,r,o).data,O=new Float32Array(r*o);for(let Y=0;Y<O.length;Y++){const Q=1-w[4*Y+1]/255;O[Y]=Q*Q}const W=new Float32Array(O.length);for(const Y of[2,3,3]){const Q=2*Y+1;for(let K=0;K<o;K++){const H=K*r;let X=0;for(let pt=-Y;pt<=Y;pt++)X+=O[H+(pt+r)%r];for(let pt=0;pt<r;pt++)W[H+pt]=X/Q,X+=O[H+(pt+Y+1)%r]-O[H+(pt-Y+r)%r]}for(let K=0;K<r;K++){let H=0;for(let X=-Y;X<=Y;X++)H+=W[Math.max(0,X)*r+K];for(let X=0;X<o;X++)O[X*r+K]=H/Q,H+=W[Math.min(o-1,X+Y+1)*r+K]-W[Math.max(0,X-Y)*r+K]}}return O}function T(x,w,O){if(!x)return 0;const W=(w-Math.floor(w))*r-.5,Y=Dn((1-O)*o-.5,0,o-1),Q=Math.floor(W),K=Math.floor(Y),H=(Q+r)%r,X=(H+1)%r,pt=W-Q,mt=Y-K,dt=K*r,kt=Math.min(K+1,o-1)*r,Ot=x[dt+H]+(x[dt+X]-x[dt+H])*pt;return Dn(Ot+(x[kt+H]+(x[kt+X]-x[kt+H])*pt-Ot)*mt,0,1)}function M(x){const w=x.holes.length?b(x.mask):null,O=x.skin.geometry,W=x.cloth.geometry,Y=W.attributes.position.array,Q=O.attributes.position.array,K=W.attributes.uv;for(let H=0;H<=x.V;H++){const X=H/x.V;for(let pt=0;pt<=x.U;pt++){const mt=H*(x.U+1)+pt,dt=3*mt,Ot=(1-Pt(2.94,3.1,X*oe))*T(w,K.getX(mt),K.getY(mt)),lt=x.baseCloth[dt]-x.baseSkin[dt],rt=x.baseCloth[dt+2]-x.baseSkin[dt+2],bt=Math.hypot(lt,rt)||1,Tt=.01*Ot,Vt=.012*4*Ot*(1-Ot);x.calmSkin[dt]=x.baseSkin[dt]+Tt*lt/bt,x.calmSkin[dt+2]=x.baseSkin[dt+2]+Tt*rt/bt;const Z=x.poseRows[H],nt=Z[0]*x.poseAmount,it=Z[1]*x.poseAmount;Q[dt]=x.calmSkin[dt]+nt,Q[dt+2]=x.calmSkin[dt+2]+it;for(const yt of[0,2]){const Mt=(yt===0?lt:rt)/bt;x.calmRest[dt+yt]=x.baseCloth[dt+yt]+Mt*(Tt+Vt);const A=x.calmRest[dt+yt]+(yt===0?nt:it);Y[dt+yt]+=A-x.rest[dt+yt],x.rest[dt+yt]=A}}}for(const H of[O,W])H.attributes.position.needsUpdate=!0,H.computeVertexNormals(),Ti(H,x.U,x.V),H.computeBoundingSphere();for(let H=0;H<x.colliders.length;H++){const X=x.colliders[H],pt=H/(x.colliders.length-1),mt=1-Pt(2.94,3.1,pt*oe);for(let dt=0;dt<X.radial.length;dt++)X.radial[dt]=X.base[dt]+.01*mt*T(w,X.u[dt],pt)}Lr(s,n)}function L(x,w,O,W,Y){const Q=Dn(Math.round(w*.36),12,22),K=w*(.76+.12*W(40)),H=(W(61)-.5)*.19,X=(W(43)-.5)*.86,pt=Y<.23;for(const mt of[-1,1]){const dt=mt>0===pt,kt=mt>0?X:-X,Ot=Dn(O*.12,3.2,6.2),lt=(rt,bt)=>{const Tt=Math.min(1,Math.abs(bt)/(O*6));return rt*(1-.24*Tt)+w*(H*bt/O*.36+.034*Math.sin(bt/O*2.4)*Tt)};for(let rt=0;rt<Q;rt++){const bt=K*((rt+.2*Math.sin(2.43*rt))*2/Q-1),Tt=K*((rt+1+.2*Math.sin(2.43*(rt+1)))*2/Q-1),Vt=(bt+Tt)/2,Z=Vt/K,nt=Math.exp(-((Z-kt)**2)/.51),it=O*.78*Math.sqrt(Math.max(.04,1-(Vt/w)**2)),yt=O*(.68+(dt?4.75:2.85)*nt)*(.73+.23*W(rt+mt*20)+.26*Math.sin(rt*1.43+kt)**2),Mt=(W(92+rt)-.5)*3;for(let A=0,At=0;At<yt;A++){const ot=At/yt,V=Ot*(.75+.65*W(150+A+rt*35)),B=mt*(it+At),$=mt*(it+Math.min(yt,At+V)),k=(A%5===1?.96:.18)+.35*W(309+A+rt),y=(Tt-bt)*(.085+.11*W(rt+200)+.26*Pt(.54,1,ot)),_=bt+y,S=Tt-y,P=Math.round(26+75*W(241+rt)+(143+12*Math.sin(rt*1.43))*Pt(.39,1,ot));x.fillStyle=`rgb(${P},255,255)`,x.beginPath(),x.moveTo(lt(_,B),B),x.lineTo(lt(S,B),B+Mt),x.lineTo(lt(S,$),$+Mt),x.lineTo(lt(_,$),$),x.closePath(),x.fill(),x.strokeStyle=`rgb(239,255,${Math.round(77+174*ot)})`,x.lineWidth=.62,x.beginPath(),x.moveTo(lt(bt,B),B),x.lineTo(lt(bt,$),$),x.stroke(),At+=V+k}}x.save(),x.globalCompositeOperation="source-over";for(let rt=0;rt<(dt?11:6);rt++){const bt=mt*O*(1.04+rt*.15+.09*W(604+rt)),Tt=K*(kt+.42*(W(630+rt)-.5)),Vt=K*(.12+.21*W(652+rt)),Z=lt(Tt-Vt,bt),nt=lt(Tt+Vt,bt);x.strokeStyle="rgba(183,255,84,0.67)",x.lineWidth=.75+.65*W(672+rt),x.beginPath(),x.moveTo(Z,bt),x.quadraticCurveTo((Z+nt)/2,bt+2.4,nt,bt-.9),x.stroke()}x.restore()}}function R(x,w,O){const{leg:W,triangle:Y,bary:Q}=x,K=Y.map(Tt=>new U().fromArray(W.rest,3*Tt)),H=new U;K.forEach((Tt,Vt)=>H.addScaledVector(Tt,Q.getComponent(Vt)));const X=Hn.getNormal(K[0],K[1],K[2],new U),pt=new U(0,1,0).cross(X);pt.lengthSq()<.012&&pt.set(1,0,0).addScaledVector(X,-X.x),pt.normalize();const mt=X.clone().cross(pt).normalize(),dt=new Set(x.nodes.map(Tt=>Tt.id)),kt=l.width,Ot=l.height,lt=Math.min(kt/2,Math.ceil(.18*w)),rt=Math.min(Ot/2,Math.ceil(.84*O)),bt=u.getImageData(kt/2-lt,Ot/2-rt,2*lt,2*rt);for(const Tt of x.meshLegs){const Vt=Tt.cloth.geometry,Z=Vt.index.array,nt=Vt.attributes.uv,it=new Map,yt=Tt.pen.getImageData(0,0,kt,Ot),Mt=A=>{let At=it.get(A);if(!At){const ot=new U().fromArray(Tt.rest,A*3).sub(H);At={u:nt.getX(A)*kt,v:(1-nt.getY(A))*Ot,x:lt+ot.dot(pt)*w,y:rt-ot.dot(mt)*O,depth:ot.dot(X)},it.set(A,At)}return At};for(let A=0;A<Z.length;A+=3){const At=Z[A],ot=Z[A+1],V=Z[A+2];if(!dt.has(Tt.riseIds[At])||!dt.has(Tt.riseIds[ot])||!dt.has(Tt.riseIds[V]))continue;const B=Mt(At),$=Mt(ot),k=Mt(V);if(Math.max(B.x,$.x,k.x)<0||Math.min(B.x,$.x,k.x)>=bt.width||Math.max(B.y,$.y,k.y)<0||Math.min(B.y,$.y,k.y)>=bt.height||($.x-B.x)*(k.y-B.y)-(k.x-B.x)*($.y-B.y)>=0)continue;const y=$.u-B.u,_=$.v-B.v,S=k.u-B.u,P=k.v-B.v,z=y*P-_*S;if(Math.abs(z)<1e-7)continue;const I=Math.max(0,Math.floor(Math.min(B.u,$.u,k.u))),j=Math.min(kt-1,Math.ceil(Math.max(B.u,$.u,k.u))),D=Math.max(0,Math.floor(Math.min(B.v,$.v,k.v))),J=Math.min(Ot-1,Math.ceil(Math.max(B.v,$.v,k.v)));for(let ct=D;ct<=J;ct++)for(let q=I;q<=j;q++){const at=q+.5-B.u,wt=ct+.5-B.v,St=(at*P-wt*S)/z,gt=(y*wt-_*at)/z;if(St<0||gt<0||St+gt>1||Math.abs(B.depth+St*($.depth-B.depth)+gt*(k.depth-B.depth))>.22)continue;const Et=Math.floor(B.x+St*($.x-B.x)+gt*(k.x-B.x)),_t=Math.floor(B.y+St*($.y-B.y)+gt*(k.y-B.y));if(Et<0||_t<0||Et>=bt.width||_t>=bt.height)continue;const Ct=(_t*bt.width+Et)*4,G=(ct*kt+q)*4;for(let Rt=0;Rt<3;Rt++)yt.data[G+Rt]=Math.min(yt.data[G+Rt],bt.data[Ct+Rt])}}Tt.pen.putImageData(yt,0,0),Tt.texture.needsUpdate=!0}}function N(x,w,O,W){h=(W!=null&&W.rise?n:[x]).map(nt=>({owner:nt,holes:nt.holes.slice(),pixels:nt.pen.getImageData(0,0,nt.mask.width,nt.mask.height)}));const Y=u,Q=l.width,K=l.height;Y.fillStyle="#ffffff",Y.fillRect(0,0,Q,K);const H=!!(W!=null&&W.rise),X=Q/2,pt=H?K/2:(1-w.y)*K,mt=w.x*198+w.y*353+x.holes.length*42,dt=nt=>{const it=Math.sin(nt*78.23+mt*41.5)*43758.5;return it-Math.floor(it)},kt=Q/(le*Ai(w.y*oe,1)),Ot=(.064+.016*(1-Math.min(1,Math.abs(O.y))))*(.79+.35*dt(390))*Dn(1.08-t.denier*.003,.8,1.06)*kt,lt=(.109+Math.min(.06,Math.abs(O.y)*.12))*(.84+.3*dt(493))*K/oe,rt=nt=>mi(nt,Js(w.y*oe,vs(Fo(nt,x.side)))/oe,x.side),bt=rt(w.x+.002).sub(rt(w.x-.002)).transformDirection(e.matrixWorld);Y.save(),Y.translate(X,pt),Y.rotate(Dn(-O.dot(bt)*.06,-.075,.075)),Y.globalCompositeOperation="darken",L(Y,Ot,lt,dt,O.y),Y.beginPath();for(let nt=0;nt<=110;nt++){const it=nt/110*le,yt=1+.072*Math.sin(3*it+mt)+.036*Math.cos(5*it-mt*.2)+.022*Math.cos(9*it+mt*.3)+.014*Math.sin(19*it+mt),Mt=(Math.cos(it)*yt+.12*Math.sin(it)*Math.sin(mt))*Ot,A=Math.sin(it)*lt*yt+Mt*.065;nt===0?Y.moveTo(Mt,A):Y.lineTo(Mt,A)}Y.closePath(),Y.fillStyle="#000000",Y.fill(),Y.globalCompositeOperation="source-over";const Tt=dt(42)>.5?1:-1,Vt=2+Math.floor(dt(52)*4);for(let nt=0;nt<Vt;nt++){const it=(nt===Vt-1?-Tt:Tt)*(.45+.48*dt(nt+425)),yt=Ot*Math.sqrt(1-it*it),Mt=lt*it,A=(dt(nt+73)-.5)*6;Y.strokeStyle="rgba(177,0,63,0.96)",Y.lineWidth=1.15+1.05*dt(nt+63),Y.beginPath(),Y.moveTo(-1.02*yt,Mt),Y.bezierCurveTo(-.43*yt,Mt+A,.26*yt,Mt+1.8+A,yt*1.02,Mt+A*.72),Y.stroke()}if(Y.restore(),H){R(W,kt,K/oe),x.holes.push(w.clone()),M(x),m();return}for(const nt of x.holes){const it=w.x-nt.x-Math.round(w.x-nt.x),yt=w.y-nt.y;if(Math.abs(it)>.022||Math.abs(yt)>.15||Math.abs(yt)<.018)continue;const Mt=X-it*Q,A=(1-nt.y)*K;Y.save(),Y.globalCompositeOperation="darken";for(let At=0;At<64;At++){const ot=(At/63*2-1)*Ot*.8,V=1-Math.abs(At/32-1);Y.lineWidth=.7+dt(At+53)*1.6;const B=Math.round(195-V*120+dt(At+82)*37);Y.strokeStyle=`rgb(${B},255,229)`,Y.beginPath(),Y.moveTo(Mt+ot,A),Y.bezierCurveTo(Mt+ot*.77,A+(pt-A)*.35,X+ot*.7,A+(pt-A)*.65,X+ot,pt),Y.stroke()}Y.restore()}const Z=w.x*Q-X;x.pen.save(),x.pen.globalCompositeOperation="darken",x.pen.drawImage(l,Z,0),Z!==0&&x.pen.drawImage(l,Z-Math.sign(Z)*Q,0),x.pen.restore(),x.texture.needsUpdate=!0,x.holes.push(w.clone()),M(x),m()}function F(){if(!h)return!1;for(const{owner:x,holes:w,pixels:O}of h)x.pen.putImageData(O,0,0),x.holes=w,x.texture.needsUpdate=!0,M(x);return h=null,f&&g()<d&&v(!0),!0}function E(){f&&v(!0),h=null;for(const x of n)x.pen.fillStyle="#ffffff",x.pen.fillRect(0,0,x.mask.width,x.mask.height),x.texture.needsUpdate=!0,x.holes=[],M(x)}return{stampTear:N,updateTearRelief:M,undoLastTear:F,repairAll:E,isStockingsVanished:p,hasUndo:()=>!!h}}function g1(i,t,e){const{body:n,legs:s}=t,r=1024,o=[],a=new Xo(-2.2,2.2,2.2,-2.2,.25,9),c=new pe,l=new U,u=new U,h=new yi,d=new U(0,2.05,0),f=s.map(()=>[-1,-1,-1,-1]);for(const g of s){const v=new Ls(r,r,{minFilter:xn,magFilter:xn,depthTexture:new Pu(r,r,Cs),generateMipmaps:!1}),m=new wu,{uPatterned:p,uDenier:b,uYarnTile:T,uYarnRepeat:M}=g.uniforms,L=new $e({uniforms:{uCoverage:{value:g.texture},uPatterned:p,uDenier:b,uYarnTile:T,uYarnRepeat:M},side:pn,vertexShader:qy,fragmentShader:jy}),R=new ge(g.cloth.geometry,L);R.frustumCulled=!1,m.add(R),o.push({target:v,casters:m}),g.skin.material.uniforms.uYarnLightMatrix.value=c,g.skin.material.uniforms.uYarnDepth.value=v.depthTexture,g.skin.material.uniforms.uYarnCoverage.value=v.texture}return function(){l.set(-.73,.52,.87).normalize().applyQuaternion(h.copy(n.quaternion).invert());let v=l.distanceToSquared(u)>18e-6;for(let m=0;m<s.length;m++){const p=s[m],b=p.cloth.geometry.attributes.position.version,T=p.texture.version,M=f[m];(M[0]!==b||M[1]!==T||M[2]!==e.color||M[3]!==e.denier)&&(v=!0,f[m]=[b,T,e.color,e.denier])}if(v){u.copy(l),a.position.copy(d).addScaledVector(l,5),a.lookAt(d),a.updateMatrixWorld(),c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);for(const{target:m,casters:p}of o)i.setRenderTarget(m),i.render(p,a);i.setRenderTarget(null)}}}function v1(i,t,e,n,s){const{body:r,legs:o,riseStitches:a,joinedStitches:c,dressHull:l,glove:u}=i;let h=null,d=0;const f={x:0,y:0,vx:0,vy:0},g={value:0,velocity:0,onset:0,pulse:0,excitation:0,lastLoad:0,side:1,following:0,balance:0},v=new Float64Array(3),m=new U,p=new U,b=new U,T=new pe,M=new yi,L=new U,R=new U;let N=1,F=1,E=!1,x=1;function w(Z,nt,it,yt,Mt,A){const At=Z[nt],ot=Z[nt+1],V=Z[nt+2],B=Dn((ot-uc(ot,it.side))/oe*200,0,199.99999),$=Math.floor(B),k=B-$,y=it.colliders[$],_=it.colliders[$+1],S=y.cx+(_.cx-y.cx)*k,P=y.cz+(_.cz-y.cz)*k;let z=At-S,I=V-P,j=Math.hypot(z,I);if(j>Math.max(y.bound,_.bound))return!1;const D=(ct,q)=>{const at=(Math.atan2(ct,q)/le+.5)*96,wt=Math.min(95,Math.floor(at)),St=at-wt,gt=y.radial[wt]+(y.radial[wt+1]-y.radial[wt])*St,Et=_.radial[wt]+(_.radial[wt+1]-_.radial[wt])*St;return gt+(Et-gt)*k+(A?.01:.005)};let J=D(z,I);return j>=J?!1:(A&&(j<1e-4||(yt-S)*z+(Mt-P)*I<=0)&&(z=yt-S,I=Mt-P,j=Math.hypot(z,I),J=D(z,I)),j<1e-7&&(z=-it.side,I=0,j=1),Z[nt]=S+z*J/j,Z[nt+2]=P+I*J/j,!0)}function O(Z,nt,it){const yt=Z.contactFaces;function Mt(A,At,ot){const V=ot<0,B=V?2:3,$=(it[A]+it[At]+(V?0:it[ot]))/B,k=(it[A+1]+it[At+1]+(V?0:it[ot+1]))/B,y=(it[A+2]+it[At+2]+(V?0:it[ot+2]))/B;if(v[0]=$,v[1]=k,v[2]=y,!w(v,0,nt,$,y,!0))return!1;const _=v[0]-$,S=v[2]-y;return it[A]+=_,it[A+2]+=S,it[At]+=_,it[At+2]+=S,V||(it[ot]+=_,it[ot+2]+=S),!0}for(let A=0;A<3;A++){let At=!1;for(let ot=0;ot<yt.length;ot+=4){const V=yt[ot],B=yt[ot+1],$=yt[ot+2],k=yt[ot+3],y=it[V+1];if(y>3.23)continue;const _=nt.colliders[Dn(Math.round(y/oe*200),0,200)],S=_.bound+.13;Math.abs(it[V]-_.cx)>S||Math.abs(it[V+2]-_.cz)>S||(Mt(V,B,-1)&&(At=!0),Mt(V,$,-1)&&(At=!0),Mt(V,k,-1)&&(At=!0),Mt(V,B,k)&&(At=!0),Mt(V,$,k)&&(At=!0))}if(!At)break;for(const ot of Z.nodes){const V=ot.index*3;w(it,V,Z.leg,it[V],it[V+2],!1),it[V+1]<3.23&&w(it,V,nt,it[V],it[V+2],!0)}}}function W(){if(h){for(const Z of h.meshLegs){const nt=Z.cloth.geometry;nt.attributes.stretch.array.fill(0),nt.attributes.stretch.needsUpdate=!0,nt.attributes.position.array.set(Z.rest),nt.attributes.position.needsUpdate=!0,nt.computeVertexNormals(),Ti(nt,Z.U,Z.V)}if(Lr(c,o),!h.rise&&h.leg.holes.length){const Z=h.leg,nt=Z.skin.geometry,it=nt.attributes.position.array;for(const yt of h.nodes){const Mt=yt.index*3,A=Z.poseRows[yt.row];it[Mt]=Z.calmSkin[Mt]+A[0]*Z.poseAmount,it[Mt+2]=Z.calmSkin[Mt+2]+A[1]*Z.poseAmount,yt.index%(Z.U+1)===0&&(it[Mt+Z.U*3]=it[Mt],it[Mt+Z.U*3+2]=it[Mt+2])}nt.attributes.position.needsUpdate=!0,nt.computeVertexNormals(),Ti(nt,Z.U,Z.V)}h=null,u.group.visible=!1}}function Y(Z,nt,it,yt){const Mt=nt[it.x>=it.y&&it.x>=it.z?0:it.y>=it.z?1:2],A=[Z.riseIds[Mt]],At=new Set(A),ot=new Map,V=[],B=new Set;for(let $=0;$<A.length;$++){const k=A[$],y=a[k],_=y.copies[0],S=_.leg.rest,P=3*_.index,z=Math.hypot((S[P]-yt.x)/.68,(S[P+1]-yt.y)/.73,(S[P+2]-yt.z)/.68);if(z>=1)continue;for(const j of y.adjacent)At.has(j)||(At.add(j),A.push(j));if(S[P+1]>=Xa-.012)continue;const I=_.leg.cloth.geometry.attributes.normal;ot.set(k,V.length),V.push({id:k,index:_.index,leg:_.leg,copies:y.copies,row:Math.floor(_.index/(Z.U+1)),weight:(1-z)**2.35,loadWeight:(1-z)**1.35,nx:I.getX(_.index),ny:I.getY(_.index),nz:I.getZ(_.index),dx:0,dy:0,dz:0,vx:0,vy:0,vz:0});for(const j of y.copies)B.add(j.leg)}for(const $ of V)$.nb=Array.from(a[$.id].adjacent,k=>ot.get(k)).filter(k=>k!==void 0);return{nodes:V,meshLegs:[...B],anchorIndex:Mt*3,rise:!0,contactFaces:new Uint32Array(0)}}function Q(Z,nt){const{U:it,V:yt}=Z,Mt=Math.round(nt.x*it),A=Math.round(nt.y*yt),At=Z.cloth.geometry.attributes.normal,ot=Ai(nt.y*oe,1),V=Math.min(.68,2.6*ot),B=Math.ceil(it*V/(le*ot)),$=Math.ceil(yt*.73/oe),k=[],y=new Map;for(let S=Math.max(1,A-$);S<=Math.min(yt-1,A+$);S++)for(let P=Mt-B;P<=Mt+B;P++){const z=(P+it)%it,I=S*(it+1)+z;if(S>ti&&Math.abs(Fo(z/it,Z.side))>Re+1e-5)continue;const j=(P/it-nt.x)*le*ot,D=(S/yt-nt.y)*oe,J=Math.hypot(j/V,D/.73);J>=1||(y.set(I,k.length),k.push({index:I,weight:Math.pow(Math.max(0,1-J),2.35),loadWeight:(1-J)**1.35,nx:At.getX(I),ny:At.getY(I),nz:At.getZ(I),dx:0,dy:0,dz:0,vx:0,vy:0,vz:0,nb:[],row:S}))}for(const S of k){const P=S.index%(it+1),z=S.index-P;S.nb=[z+(P+it-1)%it,z+(P+1)%it,S.index-it-1,S.index+it+1].map(I=>y.get(I)).filter(I=>I!==void 0)}const _=[];for(const S of k){const P=S.index%(it+1),I=S.index-P+(P+1)%it,j=S.index+it+1,D=I+it+1;y.has(I)&&y.has(j)&&y.has(D)&&_.push(S.index*3,I*3,j*3,D*3)}return{nodes:k,meshLegs:[Z],contactFaces:new Uint32Array(_),anchorIndex:3*(A*(it+1)+Mt),rise:!1}}function K(Z,nt,it,yt){const Mt=r.worldToLocal(it.clone()),A=[yt.a,yt.b,yt.c],At=A.map(B=>new U().fromBufferAttribute(Z.cloth.geometry.attributes.position,B)),ot=new U;return Hn.getBarycoord(Mt,At[0],At[1],At[2],ot),W(),n.begin(),h={...Mt.y>2.72?Y(Z,A,ot,Mt):Q(Z,nt),leg:Z,triangle:A,bary:ot,uv:nt.clone(),worldAnchor:it.clone(),origin:Mt,target:new U,held:!0,pinned:!1,age:0},h.contactNode=h.nodes.reduce((B,$)=>$.weight>B.weight?$:B,h.nodes[0]),h.anchorRest=new U().fromArray(Z.rest,h.anchorIndex),u.group.visible=!0,h}function H(Z,nt,it){if(!(h!=null&&h.held))return;const yt=Z.length(),Mt=.29+.56*(t.elastic/100)+t.denier*.0022,A=.016+Math.min(.4,yt*.57);h.target.copy(Z).addScaledVector(nt,-A).applyQuaternion(r.quaternion.clone().invert()).divide(r.scale),d=yt/Mt,n.drag(h.target,d,!1),d>=1&&(n.tear(),g.side=h.leg.side,g.pulse=.19,s.stampTear(h.leg,h.uv,Z,h),X(!0),it==null||it())}function X(Z=!1){if(h!=null&&h.held){const nt=h.contactNode;h.releaseLift=nt?Math.max(0,nt.dx*nt.nx+nt.dy*nt.ny+nt.dz*nt.nz):0,h.pinned=!1,h.held=!1,h.age=0,h.target.set(0,0,0),Z&&(f.vx+=.11)}u.group.visible=!1}function pt(Z,nt){if(Math.abs(Z.poseAmount-nt)<1e-6)return!1;const it=Z.cloth.geometry,yt=Z.skin.geometry,Mt=it.attributes.position.array,A=yt.attributes.position.array,At=h==null?void 0:h.meshLegs.includes(Z);for(let ot=0;ot<=Z.V;ot++){const V=Z.poseRows[ot],B=V[0]*nt,$=V[1]*nt;for(let k=ot*(Z.U+1)*3,y=k+(Z.U+1)*3;k<y;k+=3){const _=Z.calmRest[k]+B,S=Z.calmRest[k+2]+$;At?(Mt[k]=_+(Mt[k]-Z.rest[k]),Mt[k+2]=S+(Mt[k+2]-Z.rest[k+2])):(Mt[k]=_,Mt[k+2]=S),Z.rest[k]=_,Z.rest[k+2]=S,A[k]=Z.calmSkin[k]+B,A[k+2]=Z.calmSkin[k+2]+$}}for(const ot of Z.colliders)ot.cx=ot.bindX+ot.travelX*nt,ot.cz=ot.bindZ+ot.travelZ*nt;Z.poseAmount=nt;for(const ot of[it,yt])ot.attributes.position.needsUpdate=!0,ot.computeVertexNormals(),Ti(ot,Z.U,Z.V),ot.computeBoundingSphere();return!0}function mt(Z){const nt=!!(h!=null&&h.held)&&d>.065,it=g.onset;g.onset=nt?g.onset+Z:0;const yt=nt?Math.max(0,(d-g.lastLoad)/Z):0;g.lastLoad=nt?d:0,g.excitation=Math.max(g.excitation*Math.exp(-Z/.68),Pt(.25,1.6,yt)),g.onset>.055&&it<=.055&&(g.excitation=1),nt&&(g.side=h.leg.side),g.pulse=Math.max(0,g.pulse-Z);const Mt=nt&&g.onset>.055?Pt(.065,.66,d):0,A=Math.max(Mt*(.49+.51*g.excitation),g.pulse>0?.98:0),At=A>g.value?18:8.7,ot=g.value-A,V=g.velocity+At*ot,B=Math.exp(-At*Z);g.value=Dn(A+(ot+V*Z)*B,0,1),g.velocity=(g.velocity-At*V*Z)*B,!A&&g.value<3e-4&&Math.abs(g.velocity)<.005&&(g.value=0,g.velocity=0),g.following+=(g.value*.88-g.following)*(1-Math.exp(-Z*8.2)),g.balance+=(g.side*g.following-g.balance)*(1-Math.exp(-Z*6.5)),!g.value&&g.following<6e-4&&(g.following=0,g.balance=0);let $=!1;for(const k of o)pt(k,k.side===g.side?g.value:g.following)&&($=!0);$&&Lr(c,o)}function dt(){Object.assign(g,{balance:0,following:0,value:0,velocity:0,onset:0,pulse:0,excitation:0,lastLoad:0});for(const Z of o)pt(Z,0);Lr(c,o)}function kt(Z){var j;const nt=h==null?void 0:h.held;!nt&&!e.pinch&&(d*=Math.exp(-Z*9));const it=t.elastic/100,yt=nt?h.target:(j=e.pinch)==null?void 0:j.delta,Mt=yt?yt.x*.065:0,A=yt?yt.y*.05:0;if(f.vx+=((Mt-f.x)*62-6*f.vx)*Z,f.vy+=((A-f.y)*62-6*f.vy)*Z,f.x+=f.vx*Z,f.y+=f.vy*Z,!h)return;const{nodes:At,target:ot,leg:V}=h,B=h.anchorIndex,$=nt?ot.x-(V.rest[B]-h.anchorRest.x):0,k=nt?ot.z-(V.rest[B+2]-h.anchorRest.z):0,y=nt?760:180+100*it,_=nt?70:110,S=nt?34:h.rise?2*Math.sqrt(y):11.5+3*(1-it),P=Math.exp(-S*Z);for(const D of At){let J=0,ct=0,q=0;for(const gt of D.nb){const Et=At[gt];J+=Et.dx-D.dx,ct+=Et.dy-D.dy,q+=Et.dz-D.dz}let at=$,wt=ot.y,St=k;if(h.rise){const gt=at*D.nx+wt*D.ny+St*D.nz,Et=Math.max(0,gt),_t=.08+.6*Pt(.09,.44,Et),Ct=Math.hypot(at-gt*D.nx,wt-gt*D.ny,St-gt*D.nz),G=(1-_t)*Et+.25*Ct;at=_t*at+G*D.nx,wt=_t*wt+G*D.ny,St=_t*St+G*D.nz}D.vx=(D.vx+((at*D.weight-D.dx)*y+J*_)*Z)*P,D.vy=(D.vy+((wt*D.weight-D.dy)*y+ct*_)*Z)*P,D.vz=(D.vz+((St*D.weight-D.dz)*y+q*_)*Z)*P}const z=V.cloth.geometry.attributes.position.array,I=o[V.side<0?1:0];for(const D of At){D.dx+=D.vx*Z,D.dy+=D.vy*Z,D.dz+=D.vz*Z;const J=D.leg||V,ct=J.cloth.geometry.attributes.position.array,q=D.index*3,at=Math.min(0,D.dx*D.nx+D.dy*D.ny+D.dz*D.nz);D.dx-=at*D.nx,D.dy-=at*D.ny,D.dz-=at*D.nz;const wt=J.rest[q]+D.dx,St=J.rest[q+1]+D.dy,gt=J.rest[q+2]+D.dz,Et=ct[q],_t=ct[q+2];D.previousX=Et,D.previousZ=_t,ct[q]=wt,ct[q+1]=St,ct[q+2]=gt,(!h.rise||J.rest[q+1]<=3)&&(w(ct,q,J,Et,_t,!1),St<3.23&&w(ct,q,J===V?I:V,Et,_t,!0))}h.rise||O(h,I,z);for(const D of At){const J=D.leg||V,ct=J.cloth.geometry.attributes.position.array,q=D.index*3;if(Math.abs(J.rest[q]+D.dx-ct[q])+Math.abs(J.rest[q+2]+D.dz-ct[q+2])>1e-5&&(D.dx=ct[q]-J.rest[q],D.dz=ct[q+2]-J.rest[q+2],D.vx=Dn((ct[q]-D.previousX)/Z,-4,4),D.vz=Dn((ct[q+2]-D.previousZ)/Z,-4,4)),h.rise)for(let at=1;at<D.copies.length;at++){const wt=D.copies[at],St=wt.leg.cloth.geometry.attributes.position.array,gt=wt.index*3;St[gt]=ct[q],St[gt+1]=ct[q+1],St[gt+2]=ct[q+2]}else if(D.index%(V.U+1)===0){const at=q+3*V.U;ct[at]=ct[q],ct[at+1]=ct[q+1],ct[at+2]=ct[q+2]}ct[q+1]>2.54&&l.deposit(ct[q],ct[q+1],ct[q+2])}for(const D of h.meshLegs)D.cloth.geometry.attributes.position.needsUpdate=!0;if(!nt){const D=h.contactNode;D&&h.releaseLift>.014&&D.dx*D.nx+D.dy*D.ny+D.dz*D.nz<Math.max(.009,h.releaseLift*.1)&&(n.contact(Math.min(1,h.releaseLift*2.2),Math.max(0,-(D.vx*D.nx+D.vy*D.ny+D.vz*D.nz))),h.releaseLift=0),h.age+=Z,h.age>.98&&W()}}function Ot(){if(!h||!h.leg.holes.length||h.rise)return;const{leg:Z,nodes:nt}=h,it=Z.skin.geometry,yt=it.attributes.position.array,Mt=Z.cloth.geometry.attributes.position.array;let A=!1;for(const At of nt){const ot=At.index*3,V=Z.poseRows[At.row],B=V[0]*Z.poseAmount,$=V[1]*Z.poseAmount,k=Math.hypot(Mt[ot]-Z.rest[ot],Mt[ot+1]-Z.rest[ot+1],Mt[ot+2]-Z.rest[ot+2]),y=1-Pt(.006,.045,k),_=Z.baseSkin[ot]+B+(Z.calmSkin[ot]-Z.baseSkin[ot])*y,S=Z.baseSkin[ot+2]+$+(Z.calmSkin[ot+2]-Z.baseSkin[ot+2])*y;Math.abs(_-yt[ot])+Math.abs(S-yt[ot+2])>1e-6&&(yt[ot]=_,yt[ot+2]=S,A=!0),At.index%(Z.U+1)===0&&(yt[ot+Z.U*3]=_,yt[ot+Z.U*3+2]=S)}A&&(it.attributes.position.needsUpdate=!0,it.computeVertexNormals(),Ti(it,Z.U,Z.V))}const lt=new U,rt=new U,bt=new U;function Tt(){if(!h)return;const{leg:Z,nodes:nt,anchorIndex:it}=h,yt=Z.cloth.geometry,Mt=yt.attributes.position.array,A=Z.rest,At=yt.attributes.stretch,ot=Math.hypot(Mt[it]-A[it],Mt[it+1]-A[it+1],Mt[it+2]-A[it+2]);if(h.rise){for(const $ of nt){const k=3*$.index,y=$.leg.rest;let _=0;for(const S of $.nb){const P=nt[S],z=3*P.index,I=P.leg.rest,j=y[k]-I[z],D=y[k+1]-I[z+1],J=y[k+2]-I[z+2],ct=Math.hypot(j,D,J);ct>.002&&(_=Math.max(_,Math.hypot(j+$.dx-P.dx,D+$.dy-P.dy,J+$.dz-P.dz)/ct-1))}for(const S of $.copies)S.leg.cloth.geometry.attributes.stretch.array[S.index]=_+.95*ot*$.loadWeight}for(const $ of h.meshLegs)$.cloth.geometry.attributes.stretch.needsUpdate=!0;return}const V=($,k,y,_,S)=>(lt.set($[y]-$[k],$[y+1]-$[k+1],$[y+2]-$[k+2]),rt.set($[S]-$[_],$[S+1]-$[_+1],$[S+2]-$[_+2]),bt.crossVectors(lt,rt).length()),B=Z.U+1;for(const $ of nt){const k=$.row*B,y=$.index-k,_=3*(k+(y+Z.U-1)%Z.U),S=3*(k+(y+1)%Z.U),P=3*($.index-B),z=3*($.index+B),I=V(A,_,S,P,z),j=lt.length(),D=rt.length(),J=V(Mt,_,S,P,z)/Math.max(1e-6,I),ct=Math.max(lt.length()/Math.max(1e-4,j),rt.length()/Math.max(1e-4,D)),q=.74*Math.max(0,J-1)+.42*Math.max(0,ct-1)+.95*ot*$.loadWeight*Pt(.5,1,J);At.array[$.index]=q,y===0&&(At.array[$.index+Z.U]=q)}At.needsUpdate=!0}function Vt(Z,nt){const it=e.pinch,yt=(h==null?void 0:h.held)||it;if(yt){if(E||(N=1,x=it?it.point.x>=0?1:-1:h.leg.side),N*=Math.exp(-Z*33),F=0,u.group.visible=!0,it)e.pinPosition(u.group.position),L.set(it.point.x,0,it.point.z-l.centerZ).normalize(),R.copy(it.delta);else{const{leg:Mt,triangle:A,bary:At}=h,ot=Mt.cloth.geometry,V=ot.attributes.position,B=ot.attributes.normal;u.group.position.set(0,0,0),L.set(0,0,0);for(let $=0;$<3;$++){const k=A[$],y=At.getComponent($);u.group.position.x+=V.getX(k)*y,u.group.position.y+=V.getY(k)*y,u.group.position.z+=V.getZ(k)*y,L.x+=B.getX(k)*y,L.y+=B.getY(k)*y,L.z+=B.getZ(k)*y}r.localToWorld(u.group.position),L.normalize(),R.copy(h.target)}L.applyQuaternion(r.quaternion),R.applyQuaternion(r.quaternion),m.set(Math.cos(nt)*x*.47,-.14,-Math.sin(nt)*x*.47).addScaledVector(L,.75).addScaledVector(R,1.6).normalize(),b.set(Math.sin(nt),.06,Math.cos(nt)),p.crossVectors(b,m).multiplyScalar(x),p.lengthSq()<.008&&p.set(0,1,0),p.normalize(),b.crossVectors(m,p).multiplyScalar(x).normalize(),p.crossVectors(b,m).multiplyScalar(x).normalize(),T.makeBasis(R.copy(m).multiplyScalar(x),p,b),M.setFromRotationMatrix(T),E?u.group.quaternion.slerp(M,1-Math.exp(-Z*18)):u.group.quaternion.copy(M),u.group.scale.set(x,1,1)}else if(F<1){F=Math.min(1,F+Z/.16),N=F,u.group.position.addScaledVector(m,Z*.72);const Mt=1-Pt(.3,1,F);u.group.scale.set(x*Mt,Mt,Mt),u.group.visible=F<1}else u.group.visible=!1;for(const{joint:Mt,spread:A}of u.joints)Mt.rotation.z=A*N;E=!!yt}return{beginGrab:K,updateTarget:H,releaseGrab:X,parkPatch:W,stepPhysics:kt,tickReflex:mt,settleReflex:dt,updateContactSkin:Ot,updateMeshStrain:Tt,poseHand:Vt,getGrab:()=>h,getTension:()=>d,setTension:Z=>{d=Z},getSwing:()=>f,getReflex:()=>g}}const qa=[{name:"白针织",color:"#efe8da",thick:30,alpha:1,patterned:0},{name:"粉雪纺",color:"#e7a6bf",thick:12,alpha:.88,patterned:0},{name:"藏青条纹",color:"#35476b",thick:22,alpha:1,patterned:1,repeat:[10,2]},{name:"黑蕾丝",color:"#232329",thick:8,alpha:.85,patterned:1,repeat:[6,3]}],li=128,xr=14,x1=4.2,_1=ac,Ed=.016,y1=4,M1=.02,S1=.08;function b1(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,256,256),t.fillStyle="#fff";const e=256/12;for(let n=0;n<12;n++)t.fillRect(0,n*e,256,e*.55);return i}function T1(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,256,256),t.strokeStyle="rgba(235,235,245,0.95)",t.lineWidth=2.2;const e=256/14;for(let n=-256;n<=256+e;n+=e)t.beginPath(),t.moveTo(n,0),t.lineTo(n+256,256),t.stroke(),t.beginPath(),t.moveTo(n+256,0),t.lineTo(n,256),t.stroke();return i}function E1(){const i=document.createElement("canvas");i.width=1024,i.height=256;const t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,1024,256);const e=new Ps(i);return e.wrapS=_n,e.wrapT=Nn,e.needsUpdate=!0,{canvas:i,ctx:t,texture:e}}function w1(){const i=new Uint8Array([255,255,255,255]),t=new Kr(i,1,1,Tn);return t.needsUpdate=!0,t}const A1=`
uniform vec3 uTopColor;
uniform float uTopAlpha;
uniform sampler2D uTopMask;
uniform sampler2D uTopMap;
uniform vec2 uTopRepeat;
uniform float uTopPatterned;
void main() {
  vec4 mask = texture2D(uTopMask, vUv);
  if (mask.g < 0.5) discard;

  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;

  vec3 col;
  if (uTopPatterned > 0.5) {
    vec4 p = texture2D(uTopMap, vUv * uTopRepeat);
    float lum = p.r;
    col = mix(uTopColor * 0.55, uTopColor, lum);
  } else {
    col = uTopColor;
  }

  float diff = max(dot(N, keyLightDir()), 0.0);
  float rim = pow(1.0 - abs(dot(N, sightDir())), 3.0);
  float knit = valueNoise(vUv * vec2(220.0, 60.0)) * 0.05;

  col = col * (0.42 + 0.62 * diff) + rim * 0.08;
  col *= (1.0 + knit);

  gl_FragColor = vec4(col, uTopAlpha);
}
`;function R1(i,t){const e=x1,n=_1,s=(li+1)*(xr+1),r=new Float32Array(s*3),o=new Float32Array(s*2),a=n-e;for(let H=0;H<=xr;H++){const X=H/xr,pt=e+X*a,mt=Ss(pt),dt=mt.width,kt=mt.front,Ot=mt.back;for(let lt=0;lt<=li;lt++){const rt=lt/li,bt=rt*le,Tt=dt*Math.sin(bt),Vt=Math.cos(bt);let Z=.5*(kt+Ot+(kt-Ot)*Vt);const nt=pt-bi,it=Pt(.06,.89,Vt);if(it>.001){const y=Pt(go,bi+.06,pt),_=Math.abs(Tt),S=Pt(-.115,.755,nt),P=zt(nt,.315,.48),z=.025*zt(_,.12+.052*S,.125+.03*S)*P,I=.0065*zt(Tt,.004*Math.sin(5*pt),.043)*zt(nt,.365,.37),j=.021*zt(_,.34+.12*S,.128)*zt(nt,.275,.39),D=.009*zt(_,.265+.074*S,.06)*zt(nt,.325,.35),J=.016*zt(nt,.025,.29)*zt(Tt,0,.28)+z-I+j-D;Z+=it*y*J}const yt=Tt,Mt=Z,A=Math.hypot(yt,Mt)||1,At=yt/A,ot=Mt/A,V=yt+At*Ed,B=pt,$=Mt+ot*Ed,k=(H*(li+1)+lt)*3;r[k+0]=V,r[k+1]=B,r[k+2]=$,o[k+0]=rt,o[k+1]=X}}const c=r.slice(),l=[];for(let H=0;H<xr;H++)for(let X=0;X<li;X++){const pt=H*(li+1)+X,mt=pt+1,dt=pt+(li+1),kt=dt+1;l.push(pt,dt,mt,mt,dt,kt)}const u=new mn;u.setAttribute("position",new We(r,3)),u.setAttribute("uv",new We(o,2)),u.setIndex(l),u.computeVertexNormals();const h=u.attributes.normal;for(let H=0;H<=xr;H++){const X=H*(li+1),pt=(X+0)*3,mt=(X+li)*3;h.array[mt+0]=h.array[pt+0],h.array[mt+1]=h.array[pt+1],h.array[mt+2]=h.array[pt+2]}h.needsUpdate=!0;const d=E1(),f=w1(),g=new Ps(b1());g.wrapS=g.wrapT=_n,g.needsUpdate=!0;const v=new Ps(T1());v.wrapS=v.wrapT=_n,v.needsUpdate=!0;const m=qa[0],p={uTopColor:{value:new ce(m.color)},uTopAlpha:{value:m.alpha},uTopMask:{value:d.texture},uTopMap:{value:g},uTopRepeat:{value:new qt(1,1)},uTopPatterned:{value:m.patterned},uInspectionLight:{value:0},uEdgeTexture:{value:f}},b=Bn+A1,T=new $e({vertexShader:$i,fragmentShader:b,side:pn,transparent:!0,uniforms:p}),M=new ge(u,T);M.userData.isTop=!0,M.renderOrder=3,i.body.add(M);const L={holes:[],snapshot:null,current:m,materialIndex:0,grab:null,lastUv:{x:.5,y:.5},lastDelta:null,decaying:!1,tornThisGrab:!1,_tmpOffset:new U,_tmpDelta:new U};function R(){return L.current.thick}function N(H){let X=Math.sin(H)*43758.5453;return X-Math.floor(X)}function F(H,X){const dt=d.ctx,kt=dt.getImageData(0,0,1024,256);L.snapshot={pixels:kt,holes:L.holes.slice()};const Ot=H.x*1024,lt=(1-H.y)*256,rt=H.x*198+H.y*353+L.holes.length*42,bt=N(rt*1.13),Tt=N(rt*2.71+17),Vt=N(rt*3.19+91),Z=Math.min(90,Math.max(18,46*(30/R())))*(.85+.3*bt),nt=Z*.62,it=110,yt=2+Math.floor(Tt*3);dt.save(),dt.globalCompositeOperation="darken";const Mt=[Ot,Ot-1024,Ot+1024];for(const A of Mt){dt.beginPath();for(let At=0;At<=it;At++){const ot=At/it*le,V=1+.072*Math.sin(3*ot+rt)+.036*Math.cos(5*ot-rt*.2)+.022*Math.cos(9*ot+rt*.3),B=A+Z*V*Math.cos(ot),$=lt+nt*V*Math.sin(ot);At===0?dt.moveTo(B,$):dt.lineTo(B,$)}dt.closePath(),dt.fillStyle="#000",dt.fill()}dt.globalCompositeOperation="source-over";for(let A=0;A<yt;A++){const At=nt*(.2+.5*Vt)*(A%2===0?1:-1),ot=Z*(.35+.4*N(rt*5.1+A)),V=Ot;dt.beginPath(),dt.moveTo(V-ot,lt+At),dt.bezierCurveTo(V-ot*.5,lt+At+3,V+ot*.5,lt+At-3,V+ot,lt+At),dt.strokeStyle="rgba(177,0,63,0.96)",dt.lineWidth=1.15+N(rt*7.7+A)*1.5,dt.stroke()}dt.restore(),d.texture.needsUpdate=!0,L.holes.push({x:H.x,y:H.y})}function E(){L.grab=null,L.lastDelta&&L.lastDelta.length()>.001?L.decaying=!0:(L.decaying=!1,L.lastDelta=null)}function x(H){L.grab={uv:{x:H.uv.x,y:H.uv.y},world:H.point.clone(),delta:new U},L.tornThisGrab=!1,L.lastUv={x:H.uv.x,y:H.uv.y},L.lastDelta=null,L.decaying=!1}function w(H,X){if(!L.grab)return;L.grab.delta.copy(H);const pt=.29+.56*(t.elastic/100)+R()*.0022;H.length()/pt>=1&&!L.tornThisGrab&&(F(L.grab.uv),L.tornThisGrab=!0,X&&X(),E())}function O(H){let X=null;L.grab?(X=L.grab.delta,L.lastDelta=X):L.decaying&&L.lastDelta&&(L.lastDelta.multiplyScalar(Math.exp(-9*H)),L.lastDelta.length()<.001?(L.lastDelta=null,L.decaying=!1):X=L.lastDelta);const pt=u.attributes.position,mt=pt.array,dt=c;if(!X){L.offsetActive&&(mt.set(dt),pt.needsUpdate=!0,u.computeVertexNormals(),L.offsetActive=!1);return}L.offsetActive=!0;const kt=u.attributes.uv,Ot=L.grab?L.grab.uv.x:L.lastUv.x,lt=L.grab?L.grab.uv.y:L.lastUv.y;for(let bt=0;bt<s;bt++){const Tt=kt.array[bt*2+0],Vt=kt.array[bt*2+1];let Z=Math.abs(Tt-Ot);Z>.5&&(Z=1-Z);const nt=Math.abs(Vt-lt),it=Z*y1,yt=Math.exp(-(it*it/M1+nt*nt/S1));mt[bt*3+0]=dt[bt*3+0]+X.x*yt,mt[bt*3+1]=dt[bt*3+1]+X.y*yt,mt[bt*3+2]=dt[bt*3+2]+X.z*yt}pt.needsUpdate=!0,u.computeVertexNormals();const rt=u.attributes.normal;for(let bt=0;bt<=xr;bt++){const Tt=bt*(li+1),Vt=(Tt+0)*3,Z=(Tt+li)*3;rt.array[Z+0]=rt.array[Vt+0],rt.array[Z+1]=rt.array[Vt+1],rt.array[Z+2]=rt.array[Vt+2]}rt.needsUpdate=!0}function W(){if(!L.snapshot)return!1;const H=L.snapshot;return L.snapshot=null,d.ctx.putImageData(H.pixels,0,0),L.holes=H.holes,d.texture.needsUpdate=!0,!0}function Y(){const H=d.ctx;H.save(),H.globalCompositeOperation="source-over",H.fillStyle="#fff",H.fillRect(0,0,1024,256),H.restore(),L.holes=[],L.snapshot=null,d.texture.needsUpdate=!0}function Q(){return L.holes.length}function K(H){L.materialIndex=H;const X=qa[H];L.current=X,p.uTopColor.value=new ce(X.color),p.uTopAlpha.value=X.alpha,p.uTopPatterned.value=X.patterned,H===2?(p.uTopMap.value=g,p.uTopRepeat.value.set(10,2)):H===3?(p.uTopMap.value=v,p.uTopRepeat.value.set(6,3)):(p.uTopMap.value=g,p.uTopRepeat.value.set(1,1))}return K(0),{mesh:M,beginGrab:x,updateTarget:w,release:E,tick:O,setMaterial:K,undoLast:W,repair:Y,tearCount:Q,get materialIndex(){return L.materialIndex}}}function wd(i,t){if(t===Jp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Xl||t===nf){let e=i.getIndex();if(e===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===Xl)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}class C1 extends Jr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new N1(e)}),this.register(function(e){return new U1(e)}),this.register(function(e){return new W1(e)}),this.register(function(e){return new X1(e)}),this.register(function(e){return new Y1(e)}),this.register(function(e){return new k1(e)}),this.register(function(e){return new O1(e)}),this.register(function(e){return new B1(e)}),this.register(function(e){return new z1(e)}),this.register(function(e){return new D1(e)}),this.register(function(e){return new V1(e)}),this.register(function(e){return new F1(e)}),this.register(function(e){return new G1(e)}),this.register(function(e){return new H1(e)}),this.register(function(e){return new P1(e)}),this.register(function(e){return new q1(e)}),this.register(function(e){return new j1(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=To.extractUrlBase(t);o=To.resolveURL(l,this.path)}else o=To.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Ef(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(u){e(u),r.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Gf){try{o[Se.KHR_BINARY_GLTF]=new K1(t)}catch(h){s&&s(h);return}r=JSON.parse(o[Se.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new cM(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Se.KHR_MATERIALS_UNLIT:o[h]=new I1;break;case Se.KHR_DRACO_MESH_COMPRESSION:o[h]=new $1(r,this.dracoLoader);break;case Se.KHR_TEXTURE_TRANSFORM:o[h]=new Z1;break;case Se.KHR_MESH_QUANTIZATION:o[h]=new J1;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function L1(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}const Se={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class P1{constructor(t){this.parser=t,this.name=Se.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const u=new ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],On);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bu(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Af(u),l.distance=h;break;case"spot":l=new Om(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class I1{constructor(){this.name=Se.KHR_MATERIALS_UNLIT}getMaterialType(){return xs}extendParams(t,e,n){const s=[];t.color=new ce(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],On),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,tn))}return Promise.all(s)}}class D1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class N1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new qt(a,a)}return Promise.all(r)}}class U1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class F1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class k1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new ce(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],On)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,tn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class O1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class B1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new ce().setRGB(a[0],a[1],a[2],On),Promise.all(r)}}class z1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class V1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new ce().setRGB(a[0],a[1],a[2],On),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,tn)),Promise.all(r)}}class H1{constructor(t){this.parser=t,this.name=Se.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class G1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class W1{constructor(t){this.parser=t,this.name=Se.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class X1{constructor(t){this.parser=t,this.name=Se.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Y1{constructor(t){this.parser=t,this.name=Se.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class q1{constructor(t){this.name=Se.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class j1{constructor(t){this.name=Se.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const v=new pe,m=new U,p=new yi,b=new U(1,1,1),T=new sm(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&b.fromBufferAttribute(c.SCALE,M),T.setMatrixAt(M,v.compose(m,p,b));for(const M in c)if(M==="_COLOR_0"){const L=c[M];T.instanceColor=new ql(L.array,L.itemSize,L.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);qe.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Gf="glTF",fo=12,Ad={JSON:1313821514,BIN:5130562};class K1{constructor(t){this.name=Se.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Gf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-fo,r=new DataView(t,fo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Ad.JSON){const l=new Uint8Array(t,fo+o,a);this.content=n.decode(l)}else if(c===Ad.BIN){const l=fo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class $1{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Se.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=lu[u]||u.toLowerCase();a[h]=o[u]}for(const u in t.attributes){const h=lu[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[t.attributes[u]],f=Pr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(f)},a,l,On,d)})})}}class Z1{constructor(){this.name=Se.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class J1{constructor(){this.name=Se.KHR_MESH_QUANTIZATION}}class Wf extends Wo{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-e,h=(n-e)/u,d=h*h,f=d*h,g=t*l,v=g-l,m=-2*f+3*d,p=f-d,b=1-m,T=p-d+h;for(let M=0;M!==a;M++){const L=o[v+M+a],R=o[v+M+c]*u,N=o[g+M+a],F=o[g+M]*u;r[M]=b*L+T*R+m*N+p*F}return r}}const Q1=new yi;class tM extends Wf{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return Q1.fromArray(r).normalize().toArray(r),r}}const Jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rd={9728:xn,9729:Un,9984:Yd,9985:Aa,9986:po,9987:Ji},Cd={33071:Nn,33648:za,10497:_n},Qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eM={CUBICSPLINE:void 0,LINEAR:Do,STEP:Io},tl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ts({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),i.DefaultMaterial}function zs(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ji(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function iM(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,u=t.length;l<u;l++){const h=t[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];if(n){const d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){const d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function sM(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rM(i){let t;const e=i.extensions&&i.extensions[Se.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+el(e.attributes):t=i.indices+":"+el(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+el(i.targets[n]);return t}function el(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function uu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const aM=new pe;class cM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new L1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ku(this.options.manager):this.textureLoader=new Vm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ef(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return zs(r,a,s),ji(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Se.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(To.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=Qc[s.type],a=Pr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new We(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Qc[s.type],l=Pr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let T=e.cache.get(b);T||(v=new l(a,p*f,s.count*f/u),T=new Q0(v,f/u),e.cache.add(b,T)),m=new Au(T,c,d%f/u,g)}else a===null?v=new l(s.count*c):v=new l(a,d,s.count*c),m=new We(v,c,g);if(s.sparse!==void 0){const p=Qc.SCALAR,b=Pr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,L=new b(o[1],T,s.sparse.count*p),R=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new We(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let N=0,F=L.length;N<F;N++){const E=L[N];if(m.setX(E,R[N*c]),c>=2&&m.setY(E,R[N*c+1]),c>=3&&m.setZ(E,R[N*c+2]),c>=4&&m.setW(E,R[N*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Rd[d.magFilter]||Un,u.minFilter=Rd[d.minFilter]||Ji,u.wrapS=Cd[d.wrapS]||_n,u.wrapT=Cd[d.wrapT]||_n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==xn&&u.minFilter!==Un,s.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const o=s.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){const m=new an(v);m.needsUpdate=!0,d(m)}),e.load(To.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),ji(h,o),h.userData.mimeType=o.mimeType||oM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Se.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Se.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Se.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new vf,wi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new gf,wi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ts}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},c=r.extensions||{},l=[];if(c[Se.KHR_MATERIALS_UNLIT]){const h=s[Se.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,e))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],On),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",h.baseColorTexture,tn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=pn);const u=r.alphaMode||tl.OPAQUE;if(u===tl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===tl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xs&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==xs&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xs){const h=r.emissiveFactor;a.emissive=new ce().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&o!==xs&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,tn)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),ji(h,r),e.associations.set(h,{materials:t}),r.extensions&&zs(s,h,r),h})}createUniqueName(t){const e=ke.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Ld(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],u=rM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Se.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ld(new mn,l,e),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?nM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const v=u[f],m=o[f];let p;const b=l[f];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new em(v,b):new ge(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Jn.TRIANGLE_STRIP?p.geometry=wd(p.geometry,nf):m.mode===Jn.TRIANGLE_FAN&&(p.geometry=wd(p.geometry,Xl));else if(m.mode===Jn.LINES)p=new am(v,b);else if(m.mode===Jn.LINE_STRIP)p=new Lu(v,b);else if(m.mode===Jn.LINE_LOOP)p=new cm(v,b);else if(m.mode===Jn.POINTS)p=new lm(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&sM(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ji(p,r),m.extensions&&zs(s,p,m),e.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)e.associations.set(h[f],{meshes:t,primitives:f});if(h.length===1)return r.extensions&&zs(s,h[0],r),h[0];const d=new ei;r.extensions&&zs(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Vn(Ae.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Xo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ji(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new pe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ru(a,c)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let b=0,T=d.length;b<T;b++){const M=d[b],L=f[b],R=g[b],N=v[b],F=m[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const E=n._createAnimationTracks(M,L,R,N,F);if(E)for(let x=0;x<E.length;x++)p.push(E[x])}return new Lm(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,aM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new mf:l.length>1?u=new ei:l.length===1?u=l[0]:u=new qe,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ji(u,r),r.extensions&&zs(n,u,r),r.matrix!==void 0){const h=new pe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new ei;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&zs(e,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof wi||d instanceof an)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,c=[];fs[r.path]===fs.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(fs[r.path]){case fs.weights:l=Vr;break;case fs.rotation:l=Hr;break;case fs.position:case fs.scale:l=Gr;break;default:switch(n.itemSize){case 1:l=Vr;break;case 2:case 3:default:l=Gr;break}break}const u=s.interpolation!==void 0?eM[s.interpolation]:Do,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+fs[r.path],e.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=uu(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof Hr?tM:Wf;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function lM(i,t,e){const n=t.attributes,s=new rs;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const u=uu(Pr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=e.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=uu(Pr[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Ii;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ld(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=lu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ce.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ce.workingColorSpace}" not supported.`),ji(i,t),lM(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?iM(i,t.targets,e):i})}const Wr=[{name:"浅粉缎面",dye:[.95,.74,.79],thick:20},{name:"纯白棉",dye:[.93,.91,.89],thick:16},{name:"黑蕾丝",dye:[.14,.13,.16],thick:9}],ms=1024,br=512,ja=3.12,Xf=4.02,uM=4,hM=.02,dM=.08;function Pd(i,t){return .5+Math.atan2(i,t+.052)/le}function Id(i){return Ae.clamp((i-ja)/(Xf-ja),0,1)}function fM(){const i=document.createElement("canvas");i.width=ms,i.height=br;const t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,ms,br);const e=new Ps(i);return e.wrapS=_n,e.wrapT=Nn,e.needsUpdate=!0,{canvas:i,ctx:t,texture:e}}function pM(){let t=Gu.slice(Bn.length).replace("vec3(0.795, 0.680, 0.818)","uBriefDye");return t=t.replace("void main() {",`void main() {
  float bPu = 0.5 + atan(vLocal.x, vLocal.z + 0.052) / 6.28318530718;
  float bPv = clamp((vLocal.y - ${ja.toFixed(2)}) / ${(Xf-ja).toFixed(2)}, 0.0, 1.0);
  if (texture2D(uBriefMask, vec2(bPu, bPv)).g < 0.5) discard;`),Bn+`uniform sampler2D uBriefMask;
uniform vec3 uBriefDye;
`+t}const _r={uOffset:.5,uScale:2.8,sRef:3.55,vOffset:.6,vScale:1.45};function nl(i,t,e,n=255){const s=new Kr(new Uint8Array([i,t,e,n]),1,1,Tn);return s.needsUpdate=!0,s}function mM(i){const t=i.modalBriefs.geometry,e=t.attributes.position,n=t.attributes.normal,s=t.index.array,r=new Map,o=[],a=[],c=[];function l(w){const O=e.getX(w),W=e.getY(w),Y=e.getZ(w),Q=`${Math.round(O*1e5)},${Math.round(W*1e5)},${Math.round(Y*1e5)}`;let K=r.get(Q);return K===void 0?(K=o.length/3,r.set(Q,K),o.push(O,W,Y),a.push(n.getX(w),n.getY(w),n.getZ(w))):(a[K*3]+=n.getX(w),a[K*3+1]+=n.getY(w),a[K*3+2]+=n.getZ(w)),K}for(let w=0;w<s.length;w+=3){const O=[s[w],s[w+1],s[w+2]];let W=0,Y=0,Q=0,K=0;for(const mt of O)W+=e.getX(mt),Y+=e.getY(mt),Q+=e.getZ(mt),K+=n.getZ(mt);if(W/=3,Y/=3,Q/=3,K/=3,!(Q>-.04&&Math.abs(W)<.28&&Y>3.14&&Y<3.63&&K>-.25))continue;const H=l(O[0]),X=l(O[1]),pt=l(O[2]);H===X||X===pt||pt===H||c.push(H,X,pt)}for(let w=0;w<a.length;w+=3){Math.abs(o[w*3])<.002&&(a[w]=0,Math.hypot(a[w+1],a[w+2])<1e-4&&(a[w+1]=.25,a[w+2]=.968));const O=1/(Math.hypot(a[w],a[w+1],a[w+2])||1);a[w]*=O,a[w+1]*=O,a[w+2]*=O}const u=new Map;function h(w,O){const W=w<O?`${w}_${O}`:`${O}_${w}`;let Y=u.get(W);if(Y!==void 0)return Y;Y=o.length/3,u.set(W,Y),o.push(.5*(o[w*3]+o[O*3]),.5*(o[w*3+1]+o[O*3+1]),.5*(o[w*3+2]+o[O*3+2]));const Q=a[w*3]+a[O*3],K=a[w*3+1]+a[O*3+1],H=a[w*3+2]+a[O*3+2],X=1/(Math.hypot(Q,K,H)||1);return a.push(Q*X,K*X,H*X),Y}const d=[];for(let w=0;w<c.length;w+=3){const O=c[w],W=c[w+1],Y=c[w+2],Q=h(O,W),K=h(W,Y),H=h(Y,O);d.push(O,Q,H,Q,W,K,H,K,Y,Q,K,H)}const f=new Float32Array(o.length/3*2);for(let w=0;w<o.length/3;w++){const O=o[w*3],W=o[w*3+1],Y=o[w*3+2],Q=W+.85*Y,K=Pt(3.61,3.53,W),H=1-Pt(.11,.22,Math.abs(O)),X=Pt(3.16,3.28,Q),pt=K*H*X,mt=.0014*zt(Q,3.78,.13)*zt(O,0,.12),dt=.0016*(zt(O,.045,.026)+zt(O,-.045,.026))*zt(Q,3.56,.15),kt=-.0018*zt(O,0,.011)*zt(Q,3.55,.13),Ot=Ae.clamp((mt+dt+kt)*pt,-.0018,.0018),rt=-.002-.004*K+Ot;o[w*3]=O+a[w*3]*rt,o[w*3+1]=W+a[w*3+1]*rt,o[w*3+2]=Y+a[w*3+2]*rt,f[w*2]=_r.uOffset+O*_r.uScale,f[w*2+1]=_r.vOffset+(Q-_r.sRef)*_r.vScale}const g=new mn;g.setAttribute("position",new Ke(o,3)),g.setAttribute("uv",new We(f,2)),g.setIndex(d),g.computeVertexNormals();const v=g.attributes.normal;for(let w=0;w<v.count;w++)if(Math.abs(o[w*3])<.002){const O=v.getY(w),W=v.getZ(w),Y=1/(Math.hypot(O,W)||1);v.setXYZ(w,0,O*Y,W*Y)}v.needsUpdate=!0,g.computeBoundingSphere();const m={value:nl(195,150,128)},p={value:nl(128,128,255)},b={value:nl(135,135,135)},T={value:0},M="./",L=new ku;let R=0;const N=(w,O)=>{L.load(`${M}tex/${w}`,W=>{W.wrapS=Nn,W.wrapT=Nn,W.anisotropy=4,W.colorSpace=Zi,W.needsUpdate=!0,O.value=W,R+=1,R===3&&(T.value=1)})};N("gen_base.jpg",m),N("gen_norm.jpg",p),N("gen_spec.jpg",b);const F=i.yoke.material.uniforms,E={uDermis:F.uDermis,uGrain:F.uGrain,uSkinTiles:F.uSkinTiles,uSkinOffset:F.uSkinOffset,uEdgeTexture:F.uEdgeTexture,uHemStrength:F.uHemStrength,uInspectionLight:F.uInspectionLight,uSkinBaseColor:F.uSkinBaseColor,uSkinRoughBias:F.uSkinRoughBias,uMannequinMode:F.uMannequinMode,uGenBase:m,uGenNorm:p,uGenSpec:b,uGenTexReady:T},x=new ge(g,new $e({vertexShader:Oy,fragmentShader:Wy,uniforms:E,transparent:!0,depthWrite:!1,depthTest:!0}));return x.renderOrder=0,x.userData.uvCalibration=_r,i.body.add(x),x}function gM(i,t,e){const n=i.modalBriefs,s=n.geometry,r=s.attributes.position.array.slice(),o=s.attributes.position.count,a=new Float32Array(o*2);for(let S=0;S<o;S++)a[S*2]=Pd(r[S*3],r[S*3+2]),a[S*2+1]=Id(r[S*3+1]);const c=fM(),l=Wr[0],u={uBriefMask:{value:c.texture},uBriefDye:{value:new U(...l.dye)},uEdgeTexture:{value:i.edgeShadow.texture},uHemStrength:Cr,uInspectionLight:e?e.inspectionLight:{value:0}};n.material=new $e({vertexShader:$i,fragmentShader:pM(),uniforms:u,side:pn});const h=mM(i);h.visible=!1;const d={scale:.045,pos:[0,3.38,.22],rotX:-1.12},f=new ei;f.position.set(d.pos[0],d.pos[1],d.pos[2]),f.rotation.x=d.rotX,f.scale.setScalar(d.scale),f.visible=!1,i.body.add(f),i.graft=f;const g="./",v=new ku,m=v.load(`${g}tex/graft_base_v6.jpg`);m.colorSpace=tn,m.anisotropy=4;const p=v.load(`${g}tex/graft_norm_v6.jpg`);p.anisotropy=4;const b=v.load(`${g}tex/graft_rough_v6.jpg`),T=v.load(`${g}tex/graft_thick_v6.jpg`),M=new ri({map:m,normalMap:p,normalScale:new qt(.85,.85),color:new ce(.94,.86,.82),roughness:1,roughnessMap:b,metalness:0,thickness:.12,thicknessMap:T,attenuationColor:new ce(.85,.55,.5),attenuationDistance:.25,envMapIntensity:.3,clearcoat:.5,clearcoatRoughness:.42});e&&e.graftEnvMap&&(M.envMap=e.graftEnvMap);const L=new Bu(16773606,2);L.position.set(-3.6,3.2,4.6),i.body.add(L),i.body.add(L.target),i.body.add(new wf(16774380,8019024,.65)),new C1().load(`${g}models/genitalia.glb`,S=>{S.scene.traverse(P=>{P.isMesh&&(P.material=M,P.frustumCulled=!1,f.userData.mesh||(f.userData.mesh=P))}),f.add(S.scene),f.userData.loaded=!0});const R={tears:[],current:l,materialIndex:0,grab:null,lastUv:{x:.5,y:.5},lastDelta:null,decaying:!1,tornThisGrab:!1,offsetActive:!1};function N(S){const P=Math.sin(S)*43758.5453;return P-Math.floor(P)}const F=5,E=s.attributes.normal.array.slice(),x=s.attributes.uv?s.attributes.uv.array.slice():null,w=s.index?s.index.array:null,O=w?w.length/3:Math.floor(o/3),W=(S,P)=>w?w[S*3+P]:S*3+P,Y=new Float32Array(O),Q=new Float32Array(O),K=Array.from({length:o},()=>[]);for(let S=0;S<O;S++)for(let P=0;P<3;P++){const z=W(S,P);Y[S]+=a[z*2]/3,Q[S]+=a[z*2+1]/3,K[z].push(S)}const H=(S,P)=>S<P?S*o+P:P*o+S,X=new Map;for(let S=0;S<O;S++)for(let P=0;P<3;P++){const z=W(S,P),I=W(S,(P+1)%3),j=H(z,I);if(!X.has(j)){const D=r[z*3]-r[I*3],J=r[z*3+1]-r[I*3+1],ct=r[z*3+2]-r[I*3+2];X.set(j,{a:Math.min(z,I),b:Math.max(z,I),rest:Math.hypot(D,J,ct)})}}const pt=[...X.values()],mt=Array.from({length:O},()=>new Set);{const S=new Map;for(let P=0;P<O;P++)for(let z=0;z<3;z++){const I=H(W(P,z),W(P,(z+1)%3));S.has(I)||S.set(I,[]),S.get(I).push(P)}for(const P of S.values())P.length===2&&(mt[P[0]].add(P[1]),mt[P[1]].add(P[0]))}function dt(){const P=Gu.slice(Bn.length).replace("vec3(0.795, 0.680, 0.818)","uBriefDye");return Bn+`uniform vec3 uBriefDye;
`+P}const kt=new $e({vertexShader:$i,fragmentShader:dt(),uniforms:{uBriefDye:u.uBriefDye,uEdgeTexture:u.uEdgeTexture,uHemStrength:u.uHemStrength,uInspectionLight:u.uInspectionLight},side:pn});let Ot=[],lt=!1,rt=!1;function bt(S){const P=S.x*198+S.y*353+R.tears.length*42,z=N(P*1.13),I=Math.min(90,Math.max(18,46*(30/R.current.thick)))*(.85+.3*z);return{ru:I/ms,rv:I*1.4/br}}function Tt(S,P){const z=S.seed;let I=1+.13*Math.sin(3*P+z)+.085*Math.cos(5*P-z*.7)+.06*Math.cos(9*P+z*1.3)+.045*Math.sin(14*P+z*2.1)+.028*Math.sin(23*P-z*.5);for(let j=0;j<2;j++){let D=Math.abs(P-S.tongues[j]);D>Math.PI&&(D=2*Math.PI-D);const J=S.tongueWidth[j];if(D<J){const ct=1-D/J;I+=S.tongueAmp[j]*ct*ct}}return I}function Vt(S){for(const P of R.tears){let z=Y[S]-P.u;z>.5?z-=1:z<-.5&&(z+=1);const I=Q[S]-P.v,j=z/P.ru,D=I/P.rv,J=Math.hypot(j,D);if(!(J>=2)&&J<Tt(P,Math.atan2(D,j)))return!0}return!1}function Z(){const S=c.ctx;S.save(),S.globalCompositeOperation="source-over",S.fillStyle="#fff",S.fillRect(0,0,ms,br),S.fillStyle="#000";const P=110;for(const z of R.tears){const I=z.u*ms,j=(1-z.v)*br,D=z.ru*ms,J=z.rv*br;for(const ct of[I-ms,I,I+ms]){S.beginPath();for(let q=0;q<=P;q++){const at=q/P*Math.PI*2,wt=Tt(z,at),St=ct+Math.cos(at)*D*wt,gt=j+Math.sin(at)*J*wt;q===0?S.moveTo(St,gt):S.lineTo(St,gt)}S.closePath(),S.fill()}}S.restore(),c.texture.needsUpdate=!0}function nt(S,P,z){const I=new Set;for(const Ct of S)for(let G=0;G<3;G++)I.add(W(Ct,G));const j=[...I],D=new Map(j.map((Ct,G)=>[Ct,G])),J=s.attributes.position.array,ct=new Float32Array(j.length*3),q=new Float32Array(j.length*2),at=new Float32Array(j.length*3);j.forEach((Ct,G)=>{ct[G*3]=J[Ct*3],ct[G*3+1]=J[Ct*3+1],ct[G*3+2]=J[Ct*3+2],x&&(q[G*2]=x[Ct*2],q[G*2+1]=x[Ct*2+1]),at[G*3]=E[Ct*3],at[G*3+1]=E[Ct*3+1],at[G*3+2]=E[Ct*3+2]});const wt=[];for(const Ct of S)for(let G=0;G<3;G++)wt.push(D.get(W(Ct,G)));const St=new mn;St.setAttribute("position",new We(ct,3)),x&&St.setAttribute("uv",new We(q,2)),St.setAttribute("normal",new We(at,3)),St.setIndex(wt);const gt=new ge(St,kt);gt.frustumCulled=!1,i.body.add(gt);const Et=new Map;if(!P)for(const Ct of j)K[Ct].some(G=>!z[G])&&Et.set(D.get(Ct),Ct);const _t=[];for(const Ct of pt)D.has(Ct.a)&&D.has(Ct.b)&&_t.push({a:D.get(Ct.a),b:D.get(Ct.b),rest:Ct.rest});return{mesh:gt,verts:j,pins:Et,edges:_t,prev:new Float32Array(ct),free:Et.size===0,age:0,dead:!1}}function it(){for(const S of Ot)i.body.remove(S.mesh),S.mesh.geometry.dispose();Ot=[]}function yt(){f.visible=R.tears.length>0||rt}function Mt(){if(it(),lt=!1,rt=!1,Z(),yt(),R.tears.length>=F){lt=!0,n.visible=!1;const j=[];for(let D=0;D<O;D++)j.push(D);Ot.push(nt(j,!0,null));return}n.visible=!0;const S=new Uint8Array(O);let P=!1;for(let j=0;j<O;j++)S[j]=Vt(j)?1:0,S[j]&&(P=!0);const z=[];for(let j=0;j<O;j++)if(!S[j])for(let D=0;D<3;D++)z.push(W(j,D));if(s.setIndex(z),s.computeVertexNormals(),!P)return;const I=new Uint8Array(O);for(let j=0;j<O;j++){if(!S[j]||I[j])continue;const D=[],J=[j];for(I[j]=1;J.length;){const ct=J.pop();D.push(ct);for(const q of mt[ct])S[q]&&!I[q]&&(I[q]=1,J.push(q))}Ot.push(nt(D,!1,S))}}function A(S){if(!Ot.length)return;const P=s.attributes.position.array,z=Math.min(S,1/30);for(const I of Ot){I.age+=z;const j=I.mesh.geometry.attributes.position.array,D=I.prev,J=I.verts.length;for(let ct=0;ct<J;ct++){const q=I.pins.get(ct);if(q!==void 0){j[ct*3]=P[q*3],j[ct*3+1]=P[q*3+1],j[ct*3+2]=P[q*3+2],D[ct*3]=j[ct*3],D[ct*3+1]=j[ct*3+1],D[ct*3+2]=j[ct*3+2];continue}for(let Et=0;Et<3;Et++){const _t=ct*3+Et,Ct=j[_t],G=(Ct-D[_t])*.985;D[_t]=Ct,j[_t]=Ct+G+(Et===1?-42*z*z:0)}const at=I.verts[ct],wt=r[at*3],St=r[at*3+1],gt=r[at*3+2];if(j[ct*3+1]>St-.85){const Et=E[at*3],_t=E[at*3+1],Ct=E[at*3+2],G=j[ct*3]-wt,Rt=j[ct*3+1]-St,ut=j[ct*3+2]-gt,vt=G*Et+Rt*_t+ut*Ct;vt<.004&&(j[ct*3]+=Et*(.004-vt),j[ct*3+1]+=_t*(.004-vt),j[ct*3+2]+=Ct*(.004-vt))}}for(let ct=0;ct<4;ct++){for(const q of I.edges){const at=I.pins.has(q.a),wt=I.pins.has(q.b);if(at&&wt)continue;const St=q.a*3,gt=q.b*3,Et=j[gt]-j[St],_t=j[gt+1]-j[St+1],Ct=j[gt+2]-j[St+2],G=Math.hypot(Et,_t,Ct)||1e-6,Rt=(G-q.rest)/G;if(at)j[gt]-=Et*Rt,j[gt+1]-=_t*Rt,j[gt+2]-=Ct*Rt;else if(wt)j[St]+=Et*Rt,j[St+1]+=_t*Rt,j[St+2]+=Ct*Rt;else{const ut=Rt*.5;j[St]+=Et*ut,j[St+1]+=_t*ut,j[St+2]+=Ct*ut,j[gt]-=Et*ut,j[gt+1]-=_t*ut,j[gt+2]-=Ct*ut}}for(const[q,at]of I.pins)j[q*3]=P[at*3],j[q*3+1]=P[at*3+1],j[q*3+2]=P[at*3+2]}if(I.mesh.geometry.attributes.position.needsUpdate=!0,I.mesh.geometry.computeVertexNormals(),I.free){let ct=0;for(let q=0;q<J;q++)ct+=j[q*3+1];ct/=J,(ct<.25||I.age>(lt?3.2:2.2))&&(I.dead=!0)}}Ot.some(I=>I.dead)&&(Ot=Ot.filter(I=>I.dead?(i.body.remove(I.mesh),I.mesh.geometry.dispose(),!1):!0),lt&&!Ot.length&&(rt=!0,lt=!1,yt()))}function At(S){if(rt||lt)return;const{ru:P,rv:z}=bt(S),I=S.x*198+S.y*353+R.tears.length*42;R.tears.push({u:S.x,v:S.y,ru:P,rv:z,seed:I,tongues:[N(I*1.71)*Math.PI*2,N(I*2.33+7.7)*Math.PI*2],tongueAmp:[.42+.25*N(I*.91),.3+.2*N(I*1.37)],tongueWidth:[.13+.06*N(I*3.1),.11+.06*N(I*4.3)]}),Mt()}function ot(S){if(rt||lt)return;const P=n.worldToLocal(S.point.clone());R.grab={uv:{x:Pd(P.x,P.z),y:Id(P.y)},delta:new U},R.tornThisGrab=!1,R.lastUv={x:R.grab.uv.x,y:R.grab.uv.y},R.lastDelta=null,R.decaying=!1}function V(S,P){if(!R.grab)return;R.grab.delta.copy(S);const z=.29+.56*(t.elastic/100)+R.current.thick*.0022;S.length()/z>=1&&!R.tornThisGrab&&(At(R.grab.uv),R.tornThisGrab=!0,P&&P(),B())}function B(){R.grab=null,R.lastDelta&&R.lastDelta.length()>.001?R.decaying=!0:(R.decaying=!1,R.lastDelta=null)}function $(S){A(S);let P=null;R.grab?(P=R.grab.delta,R.lastDelta=P):R.decaying&&R.lastDelta&&(R.lastDelta.multiplyScalar(Math.exp(-9*S)),R.lastDelta.length()<.001?(R.lastDelta=null,R.decaying=!1):P=R.lastDelta);const z=s.attributes.position,I=z.array;if(!P){R.offsetActive&&(I.set(r),z.needsUpdate=!0,s.computeVertexNormals(),R.offsetActive=!1);return}R.offsetActive=!0;const j=R.grab?R.grab.uv.x:R.lastUv.x,D=R.grab?R.grab.uv.y:R.lastUv.y;for(let J=0;J<o;J++){const ct=a[J*2],q=a[J*2+1];let at=Math.abs(ct-j);at>.5&&(at=1-at);const wt=Math.abs(q-D),St=at*uM,gt=Math.exp(-(St*St/hM+wt*wt/dM));I[J*3]=r[J*3]+P.x*gt,I[J*3+1]=r[J*3+1]+P.y*gt,I[J*3+2]=r[J*3+2]+P.z*gt}z.needsUpdate=!0,s.computeVertexNormals()}function k(){return!R.tears.length&&!rt?!1:(R.tears.pop(),Mt(),!0)}function y(){R.tears=[],Mt()}function _(S){R.materialIndex=S,R.current=Wr[S],u.uBriefDye.value.set(...R.current.dye)}return{mesh:n,patch:h,beginGrab:ot,updateTarget:V,release:B,tick:$,setMaterial:_,undoLast:k,repair:y,debugTearAt:(S,P)=>At({x:S,y:P}),hasUndo:()=>R.tears.length>0||rt,tearCount:()=>R.tears.length,get materialIndex(){return R.materialIndex}}}function vM(i,t={}){const e=t.onStage||(()=>{}),n=t.onEvent||(()=>{}),s=t.onProgress||(()=>{}),r=i.graft,o=new ri({color:new ce(.93,.6,.7),roughness:.35,metalness:0,clearcoat:.4,clearcoatRoughness:.35});t.envMap&&(o.envMap=t.envMap,o.envMapIntensity=.25);const a=new Nu(.058,.4,6,16);a.rotateX(Math.PI/2);const c=new ge(a,o);c.frustumCulled=!1;const l=new ei;l.add(c),l.visible=!1,i.body.add(l);let u=!1,h=null,d=null,f=0,g=0,v=-1,m=null,p=0,b=!1,T=!1,M=0,L="m";const R={s:{rad:.8,push:.75},m:{rad:1,push:1},l:{rad:1.28,push:1.3}};let N=!0,F=!1,E=null,x=!1,w=0,O=0,W=0,Y=!1,Q={},K=0,H=0,X=1,pt=[],mt=1,dt=0;function kt(){const A=typeof t.getGain=="function"?t.getGain():null;return{sensFactor:A&&A.sensFactor?A.sensFactor:1,roundFactor:X>=2?1.15:1,rhythmFactor:mt}}function Ot(A){if(H>0){const At=(A-H)/1e3;if(At>.15&&At<12&&(pt.push(At),pt.length>6&&pt.shift()),pt.length>=3){const ot=pt.reduce((B,$)=>B+$,0)/pt.length,V=pt.reduce((B,$)=>B+($-ot)*($-ot),0)/pt.length;dt=ot>0?Math.sqrt(V)/ot:0,mt=dt<.25?1.2:dt<=.6?1:.85}}H=A}function lt(A){L=A==="s"||A==="l"?A:"m",c.scale.x=R[L].rad,c.scale.y=R[L].rad,F=!1}lt("m");let rt=null,bt=null,Tt=null;function Vt(){if(rt)return!0;const A=r&&r.userData&&r.userData.mesh;return A?(rt=A,bt=A.geometry.attributes.position.array.slice(),Tt=A.geometry.attributes.normal.array.slice(),!0):!1}const Z=new U;new U;const nt=new yi;function it(){h&&(i.body.worldToLocal(l.position.copy(h)),Z.copy(d),i.body.getWorldQuaternion(nt).invert(),Z.applyQuaternion(nt).normalize(),l.quaternion.setFromUnitVectors(new U(0,0,1),Z),l.rotateX(-.15),c.position.z=.27-f*.17)}function yt(){if(!Vt()||!h)return;const A=rt.geometry.attributes.position,At=A.array,ot=rt.worldToLocal(h.clone()),V=1.7,B=.45*f*R[L].push,$=1.25*f*R[L].push,k=V*V*9;for(let y=0;y<At.length;y+=3){const _=bt[y]-ot.x,S=bt[y+1]-ot.y,P=bt[y+2]-ot.z,z=_*_+S*S+P*P;if(z>k||B===0){At[y]=bt[y],At[y+1]=bt[y+1],At[y+2]=bt[y+2];continue}const I=Math.exp(-z/(2*V*V)),j=Tt[y],D=Tt[y+1],J=Tt[y+2],ct=_*j+S*D+P*J,q=z>0?_-j*ct:0,at=z>0?S-D*ct:0,wt=z>0?P-J*ct:0,St=Math.sqrt(q*q+at*at+wt*wt),gt=Math.min(1,St/.6),Et=1/Math.max(St,1e-4),_t=I*$*gt,Ct=I*B;At[y]=bt[y]-j*Ct+q*Et*_t,At[y+1]=bt[y+1]-D*Ct+at*Et*_t,At[y+2]=bt[y+2]-J*Ct+wt*Et*_t}A.needsUpdate=!0,rt.geometry.computeVertexNormals(),v=f,m=h.clone()}function Mt(A){if(!u)return;M+=A;const At=g>f?5:3.2,ot=Math.min(Math.abs(g-f),At*A);f+=Math.sign(g-f)*ot,f>p&&(p=f),f>.04&&!b&&(b=!0,e("touch")),f>.55&&!T&&(T=!0,e("deep")),h?(l.visible=!0,it(),f>.05?(c.position.x=Math.sin(M*330)*.0035*f,c.position.y=Math.cos(M*290)*.003*f):(c.position.x=0,c.position.y=0),(Math.abs(f-v)>.002||m&&m.distanceToSquared(h)>1e-6)&&yt()):l.visible=!1;const V=performance.now();if(x&&!N&&w<.3&&f>=.3&&(N=!0,n("insert-1"),F||(E=setTimeout(()=>{n("size-"+L),F=!0},900))),f>.45&&(Y=!0,f>W&&(W=f)),f<.25&&Y){Ot(V);const $=kt();O+=(3+5*W)*$.sensFactor*$.rhythmFactor*$.roundFactor,Y=!1,W=0}if(!x){const $=mt<1?2:1.6;O=Math.max(0,O-$*A)}const B=[30,60,90];for(const $ of B)O>=$&&!Q[$]&&(Q[$]=!0,n("prog-"+$)),O<$-8&&(Q[$]=!1);O>=100&&V>K&&(X+=1,n("climax-1"),O=15,K=V+1e4,Q={}),s(Math.min(100,Math.max(0,O)),X),w=f}return{get enabled(){return u},setEnabled(A){u=!!A,u||(g=0,f=0,v>0&&yt(),l.visible=!1,h=null)},hover(A,At){h=A.clone(),d=At.clone()},press(){b=!1,T=!1,p=0,x=!0,N=!1,w=0},setDrag(A){g=Ae.clamp(A/130,0,1)},release(){g=0,x=!1,Y=!1,W=0,E!==null&&(clearTimeout(E),E=null),p>.55&&e("done"),p=0},tick:Mt,group:l,setSize:lt,debugStroke:(A=.9,At=700)=>{f=A,Y=!0,W=A,x=!0;const ot=H>0?H+At:performance.now();H=ot-At,Ot(ot);const V=kt();return O+=(3+5*A)*V.sensFactor*V.rhythmFactor*V.roundFactor,Y=!1,W=0,f=0,x=!1,{progress:O,rhythmFactor:mt,rhythmCV:dt}},getState:()=>{const A=kt();return{depth:f,progress:O,size:L,round:X,rhythmFactor:mt,rhythmCV:dt,sensFactor:A.sensFactor,roundFactor:A.roundFactor,gainFactor:A.sensFactor*A.rhythmFactor*A.roundFactor}}}}const Yf="starlightStage.studio.v1",Ka={offline:{label:"离线智能解析（免 Key）",protocol:"offline",endpoint:"",model:"local-heuristic"},openai:{label:"OpenAI (GPT-4o)",protocol:"openai",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini"},gemini:{label:"Google Gemini",protocol:"gemini",endpoint:"https://generativelanguage.googleapis.com/v1beta",model:"gemini-2.5-flash"},deepseek:{label:"DeepSeek",protocol:"openai",endpoint:"https://api.deepseek.com/v1/chat/completions",model:"deepseek-chat"},openrouter:{label:"OpenRouter",protocol:"openai",endpoint:"https://openrouter.ai/api/v1/chat/completions",model:"google/gemini-2.5-flash"},ollama:{label:"本地 Ollama",protocol:"openai",endpoint:"http://127.0.0.1:11434/v1/chat/completions",model:"qwen2.5:7b"}};function xM(){const i={preset:"offline",protocol:"offline",endpoint:"",apiKey:"",model:"local-heuristic"};try{const t=localStorage.getItem(Yf);return t?{...i,...JSON.parse(t)}:i}catch{return i}}function qf(i){try{localStorage.setItem(Yf,JSON.stringify(i))}catch{}}function _M(i){const t=i.match(/<svg[\s\S]*?<\/svg>/i);if(!t)return null;let e=t[0];return e=e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/(?:xlink:)?href\s*=\s*(?:"(?:javascript:|https?:|\/\/)[^"]*"|'(?:javascript:|https?:|\/\/)[^']*')/gi,"").replace(/url\(\s*['"]?(?:https?:|\/\/|javascript:)[^)]*\)/gi,"none"),/xmlns=/.test(e)||(e=e.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"')),e}function yM(i,t,e=512){return new Promise((n,s)=>{const r=_M(i);if(!r){s(new Error("未检测到有效的 SVG 矢量代码"));return}const o=new Blob([r],{type:"image/svg+xml;charset=utf-8"}),a=URL.createObjectURL(o),c=new Image;c.onload=()=>{const l=document.createElement("canvas");l.width=e,l.height=e;const u=l.getContext("2d");u.clearRect(0,0,e,e),u.drawImage(c,0,0,e,e),URL.revokeObjectURL(a);const h=new Ps(l);h.wrapS=h.wrapT=_n,h.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),h.colorSpace=tn,h.needsUpdate=!0,n({texture:h,canvas:l,svg:r})},c.onerror=()=>{URL.revokeObjectURL(a),s(new Error("SVG 渲染失败"))},c.src=a})}function jf(i){const t=i.match(/```(?:json)?\s*([\s\S]*?)```/i),e=t?t[1]:i,n=e.indexOf("{"),s=e.lastIndexOf("}");if(n===-1||s===-1||s<=n)throw new Error("模型未返回有效的 JSON 格式");return JSON.parse(e.slice(n,s+1))}async function Kf({config:i,systemPrompt:t,userPrompt:e,imageDataUrl:n=null,maxTokens:s=1400}){var h,d,f,g,v,m,p;if(i.protocol==="gemini"){if(!i.apiKey)throw new Error("请先填写 Gemini API Key，或切换为离线智能模式");const b=(i.endpoint||Ka.gemini.endpoint).replace(/\/$/,""),T=i.model||"gemini-2.5-flash",M=`${b}/models/${encodeURIComponent(T)}:generateContent?key=${encodeURIComponent(i.apiKey)}`,L=[{text:`${t}

用户需求：${e}`}];if(n){const E=n.match(/^data:([^;]+);base64,(.+)$/);E&&L.push({inline_data:{mime_type:E[1],data:E[2]}})}const R=await fetch(M,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:L}],generationConfig:{temperature:.7,maxOutputTokens:s}})});if(!R.ok){const E=await R.text();throw new Error(`Gemini API 错误 (${R.status}): ${E.slice(0,180)}`)}const N=await R.json(),F=((g=(f=(d=(h=N==null?void 0:N.candidates)==null?void 0:h[0])==null?void 0:d.content)==null?void 0:f.parts)==null?void 0:g.map(E=>E.text||"").join(""))||"";if(!F)throw new Error("Gemini 未返回文本内容");return F}const r=(i.endpoint||Ka.openai.endpoint).trim();if(!r)throw new Error("请填写有效的 API Endpoint");const o={"Content-Type":"application/json"};i.apiKey&&(o.Authorization=`Bearer ${i.apiKey.trim()}`);const a=n?[{type:"text",text:e},{type:"image_url",image_url:{url:n}}]:e,c=await fetch(r,{method:"POST",headers:o,body:JSON.stringify({model:i.model||"gpt-4o-mini",temperature:.7,max_tokens:s,messages:[{role:"system",content:t},{role:"user",content:a}]})});if(!c.ok){const b=await c.text();throw new Error(`API 错误 (${c.status}): ${b.slice(0,180)}`)}const l=await c.json(),u=((p=(m=(v=l==null?void 0:l.choices)==null?void 0:v[0])==null?void 0:m.message)==null?void 0:p.content)||"";if(!u)throw new Error("模型未返回内容");return u}function MM(i){const t=i.toLowerCase(),e=(f,g)=>{for(const[v,m]of f)if(t.includes(v))return m;return g},n=t.includes("蕾丝")||t.includes("lace")||t.includes("花")?3:t.includes("网格")||t.includes("渔网")||t.includes("fishnet")||t.includes("网袜")?2:t.includes("白")||t.includes("奶")||t.includes("ivory")||t.includes("white")?1:0,s=t.includes("红")&&(t.includes("格")||t.includes("tartan")||t.includes("苏格兰"))?2:t.includes("蓝")&&(t.includes("格")||t.includes("tartan"))?1:t.includes("白裙")||t.includes("奶白")||t.includes("浅色裙")||t.includes("white skirt")?3:t.includes("格纹")||t.includes("格子")||t.includes("plaid")?1:0,r=e([["酒红","#5d1826"],["勃艮第","#551725"],["咖啡","#4a3126"],["焦糖","#6d4430"],["可可","#51372b"],["灰","#585c66"],["炭灰","#3a3d45"],["深蓝","#1c2944"],["藏青","#1d2740"],["墨绿","#1b3a30"],["紫","#3c254d"],["粉","#d9a4b0"],["肉色","#d2a288"],["肤色","#d2a288"]],null),o=e([["酒红裙","#681f2c"],["卡其","#a68d70"],["驼色","#b08f6c"],["米色","#d8cdb8"],["燕麦","#d5cbb9"],["抹茶","#6c7e62"],["墨绿裙","#274337"],["藏青裙","#22314a"],["牛仔","#466484"],["粉裙","#cfa0ab"],["樱花","#dbb2bc"],["紫裙","#5e4a73"],["灰裙","#707782"]],null),a=t.match(/(\d{1,2})\s*d\b/i),c=a?Math.max(8,Math.min(60,parseInt(a[1],10))):t.includes("厚")?45:t.includes("超薄")||t.includes("薄")?12:20;let l="classic";t.includes("运动")||t.includes("小麦")||t.includes("健美")||t.includes("athletic")?l="athletic":t.includes("丰满")||t.includes("丰腴")||t.includes("圆润")||t.includes("curvy")?l="curvy":t.includes("高挑")||t.includes("修长")||t.includes("模特")||t.includes("tall")?l="tall":(t.includes("人台")||t.includes("雕塑")||t.includes("石膏")||t.includes("mannequin"))&&(l="mannequin");const u=t.includes("霓虹")||t.includes("赛博")||t.includes("夜")?["#34254a","#161124"]:t.includes("暖")||t.includes("日落")||t.includes("复古")||t.includes("法式")?["#917b6d","#342623"]:t.includes("樱花")||t.includes("粉")||t.includes("柔")?["#8c7a86","#332934"]:t.includes("浅")||t.includes("极简")||t.includes("白")?["#9ba8ab","#46565c"]:["#7a939a","#1b2e38"],h=t.includes("侧光")||t.includes("戏剧")||t.includes("赛博")||t.includes("逆光"),d=t.includes("无风")||t.includes("静止");return{summary:`已根据描述「${i.slice(0,32)}」应用离线造型方案（配置 API Key 可解锁大模型深度创意与视觉识图）。`,characterPreset:l,stockingStyle:n,stockingTint:r,denier:c,elastic:t.includes("紧")?48:t.includes("高弹")?85:65,skirtStyle:s,skirtTint:o,sideLight:h,stillAir:d,backdropInner:u[0],backdropOuter:u[1]}}function SM(i,t){const e=i.toLowerCase();if(t==="stocking")return e.includes("星")||e.includes("月")||e.includes("star")||e.includes("moon")?{summary:"已生成「星月暗纹提花」无缝矢量丝袜贴图（离线生成器）",repeat:[6,12],colorMode:!1,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
          <rect width="256" height="256" fill="#060606"/>
          <g stroke="#666" stroke-width="1.2" opacity="0.55">
            <path d="M0 0L256 256M256 0L0 256M128 0L256 128M0 128L128 256M128 0L0 128M256 128L128 256"/>
          </g>
          <g fill="#f2f2f2">
            <path d="M64 38 A22 22 0 1 0 64 82 A16 16 0 1 1 64 38Z"/>
            <path d="M192 166 A22 22 0 1 0 192 210 A16 16 0 1 1 192 166Z"/>
            <polygon points="190,42 195,58 212,62 195,66 190,82 185,66 168,62 185,58"/>
            <polygon points="64,168 69,184 86,188 69,192 64,208 59,192 42,188 59,184"/>
            <circle cx="128" cy="128" r="5"/>
            <circle cx="30" cy="128" r="3"/>
            <circle cx="226" cy="128" r="3"/>
            <circle cx="128" cy="30" r="3"/>
            <circle cx="128" cy="226" r="3"/>
          </g>
        </svg>`}:e.includes("心")||e.includes("爱")||e.includes("heart")?{summary:"已生成「爱心网眼提花」无缝矢量丝袜贴图（离线生成器）",repeat:[10,18],colorMode:!1,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
          <rect width="256" height="256" fill="#040404"/>
          <g stroke="#8e8e8e" stroke-width="2.5" fill="none">
            <path d="M0 128L128 0L256 128L128 256Z"/>
            <path d="M0 0L256 256M256 0L0 256" opacity="0.45"/>
          </g>
          <path d="M128 158 C128 158 92 134 92 111 C92 97 104 89 116 95 C122 98 126 104 128 109 C130 104 134 98 140 95 C152 89 164 97 164 111 C164 134 128 158 128 158 Z" fill="#f3f3f3"/>
        </svg>`}:{summary:"已生成「巴洛克菱格藤蔓」无缝矢量丝袜贴图（离线生成器）",repeat:[7,14],colorMode:!1,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
        <rect width="256" height="256" fill="#050505"/>
        <g stroke="#c8c8c8" stroke-width="3.2" fill="none">
          <path d="M0 128 Q64 64 128 0 Q192 64 256 128 Q192 192 128 256 Q64 192 0 128Z"/>
          <path d="M128 28 C165 64 165 192 128 228 C91 192 91 64 128 28Z" stroke="#ececec" stroke-width="2.4"/>
          <circle cx="128" cy="128" r="24" fill="#d8d8d8" stroke="#fff" stroke-width="2"/>
          <circle cx="0" cy="0" r="18" fill="#d8d8d8"/><circle cx="256" cy="0" r="18" fill="#d8d8d8"/>
          <circle cx="0" cy="256" r="18" fill="#d8d8d8"/><circle cx="256" cy="256" r="18" fill="#d8d8d8"/>
        </g>
      </svg>`};const n=e.includes("樱")||e.includes("粉")?["#e7ced6","#b8768b","#7b4358","#f9f1f4"]:e.includes("绿")||e.includes("森")?["#2f4a3c","#577a64","#1d2d25","#d6c89c"]:e.includes("金")||e.includes("棕")||e.includes("驼")?["#8c6e50","#5a4330","#33251b","#e2cfa8"]:["#2c3c54","#567294","#1c2433","#d9d3c3"];return{summary:"已生成「斜纹提花格纹」无缝短裙面料（离线生成器）",repeat:[12,3.3],colorMode:!0,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
      <rect width="256" height="256" fill="${n[0]}"/>
      <g opacity="0.72">
        <rect x="0" y="34" width="256" height="44" fill="${n[1]}"/>
        <rect x="34" y="0" width="44" height="256" fill="${n[1]}"/>
        <rect x="0" y="156" width="256" height="38" fill="${n[2]}"/>
        <rect x="156" y="0" width="38" height="256" fill="${n[2]}"/>
      </g>
      <g stroke="${n[3]}" stroke-width="4" opacity="0.88">
        <line x1="0" y1="56" x2="256" y2="56"/>
        <line x1="56" y1="0" x2="56" y2="256"/>
        <line x1="0" y1="175" x2="256" y2="175" stroke-width="2.5"/>
        <line x1="175" y1="0" x2="175" y2="256" stroke-width="2.5"/>
      </g>
    </svg>`}}async function bM(i,t,e){if(!e||e.protocol==="offline"||!e.apiKey&&e.preset!=="ollama")return MM(i||"法式复古");const s=await Kf({config:e,systemPrompt:`你是 3D 互动舞台（Starlight Stage）的造型与材质导演。
根据用户的文字描述（以及可能附带的穿搭参考图），输出严格合法的 JSON 对象（不要有多余说明），字段如下：
{
  "summary": "一句中文简述本次造型搭配思路",
  "characterPreset": "classic | athletic | curvy | tall | mannequin 之一",
  "body": { "thighScale": 0.85~1.18, "hipScale": 0.88~1.18, "heightScale": 0.92~1.10 },
  "skinTone": "#RRGGBB 或 null（默认自然肤色）",
  "skinRoughBias": -0.10~0.18,
  "stockingStyle": 0(纯黑半透)|1(珍珠白)|2(黑色细网格)|3(白色蕾丝提花),
  "stockingTint": "#RRGGBB 或 null（用于自定义丝袜染色，如酒红、咖啡、炭灰、墨绿等）",
  "denier": 8~60 整数,
  "elastic": 20~95 整数,
  "skirtStyle": 0(墨黑双线百褶)|1(灰蓝格纹)|2(红黑格纹)|3(奶白百褶),
  "skirtTint": "#RRGGBB 或 null（覆盖或润色短裙主色）",
  "sideLight": true/false,
  "stillAir": true/false,
  "backdropInner": "#RRGGBB 背景中心光色",
  "backdropOuter": "#RRGGBB 背景边缘暗角色"
}`,userPrompt:i||"请分析这张参考图的穿搭材质、肤色、丝袜厚度与氛围，并生成最贴近的 3D 参数。",imageDataUrl:t});return jf(s)}async function TM(i,t,e){if(!e||e.protocol==="offline"||!e.apiKey&&e.preset!=="ollama")return SM(i,t);const r=await Kf({config:e,systemPrompt:t==="stocking"?`你是无缝提花设计师。请根据用户需求设计一张 256x256 无缝循环丝袜提花/网纹 SVG。
要求：
1. 若为单色提花/蕾丝/网纹（colorMode=false），背景必须纯黑 #000000（代表镂空透明），纱线/花纹使用亮灰到纯白 #999999~#FFFFFF（代表纱线覆盖密度）。
2. 若用户明确要求彩色印花/渐变/卡通（colorMode=true），则使用完整彩色 SVG。
3. 四边必须无缝拼接，只使用基础矢量标签（path/circle/rect/polygon/line/g），禁止 script 或外链。
只返回 JSON：
{"summary":"一句中文说明","repeat":[6,12],"colorMode":false,"svg":"<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 256 256\\">...</svg>"}`:`你是服装面料设计师。请根据用户需求设计一张 256x256 无缝循环短裙面料 SVG（格纹/碎花/千鸟格/条纹/波点等）。
要求四边无缝拼接，色彩协调高级，只使用基础矢量标签，禁止 script 或外链。
只返回 JSON：
{"summary":"一句中文说明","repeat":[12,3.3],"colorMode":true,"svg":"<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 256 256\\">...</svg>"}`,userPrompt:i,maxTokens:2e3});return jf(r)}const je=Ae.clamp,il=new Map;function EM(){return{dataset:{},style:{},hidden:!0,open:!1,checked:!1,value:"",textContent:"",innerHTML:"",tabIndex:-1,files:[],children:[],childNodes:[],options:[],length:0,classList:{add(){},remove(){},toggle(){},contains(){return!1}},addEventListener(){},removeEventListener(){},setAttribute(){},getAttribute(){return null},removeAttribute(){},querySelector(){return null},querySelectorAll(){return[]},appendChild(i){return i},append(){},remove(){},focus(){},blur(){},click(){},show(){},showModal(){},close(){},setPointerCapture(){},releasePointerCapture(){},hasPointerCapture(){return!1},getContext(){return null},getBoundingClientRect(){return{left:0,top:0,width:0,height:0,right:0,bottom:0}}}}const xt=i=>{const t=document.querySelector(i);return t||(il.has(i)||il.set(i,EM()),il.get(i))};function sl(i){return Xr(new ce,i)}function Xr(i,t){const e=String(t||"").trim().replace(/^#/,"");if(!/^[0-9a-f]{6}$/i.test(e))return i;const n=parseInt(e,16);return i.setRGB((n>>16&255)/255,(n>>8&255)/255,(n&255)/255)}const fn=xt("#stage"),we=xt("#scene"),Ys=xt("#grabHint");let Kn;try{Kn=new Ny({canvas:we,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch(i){const t=xt("#error");throw t.hidden=!1,t.textContent="当前浏览器未能初始化 WebGL 视窗，请启用硬件加速后刷新页面。",i}Kn.setClearColor(0,0);Kn.outputColorSpace=tn;const $f=new wu,Ye=new Xo(-2,2,1.4,-1.4,.03,25),ko=new Kr(new Uint8Array([0,0,0,0]),1,1,Tn);ko.needsUpdate=!0;const Ie={color:4,skirt:2,denier:20,elastic:65},ae={preset:"classic",skinHex:hc.classic.skinHex,roughBias:0,mannequin:0,thighScale:1,hipScale:1,heightScale:1},Ri=ky(Kn),wM=Fy(Kn),AM=(()=>{const i=new Jl(Kn),t=i.fromScene(new Uy,.04).texture;return i.dispose(),t})(),ve={fabric:Ie,graftEnvMap:AM,inspectionLight:{value:0},silkPhase:{value:0},skirtStyle:{value:0},tartanTile:{value:Ri.skirts[1].map},skinBaseColor:{value:sl(ae.skinHex)},skinRoughBias:{value:0},mannequinMode:{value:0},stockingTint:{value:sl("#4a1d28")},stockingTintMix:{value:0},customColorMode:{value:0},customGraphic:{value:ko},customGraphicMix:{value:0},customGraphicRepeat:{value:new qt(3,5)},skirtCustomMap:{value:ko},useSkirtCustomMap:{value:0},skirtCustomRepeat:{value:new qt(4,2)},skirtTint:{value:sl("#3d526b")},skirtTintMix:{value:0}},Jt=d1(Kn,$f,Ri,wM,ve),Ue=p1(Jt),Pi=m1(Jt,Ie),ws=f1(xt("#soundOn"),xt("#touchPulse"),Ie),be=v1(Jt,Ie,Ue,ws,Pi),RM=g1(Kn,Jt,Ie),$n=R1(Jt,Ie),vn=gM(Jt,Ie,ve),Dd=new Audio;let qs=null,hu="";function Zf(){qs&&(qs.pause(),qs=null),hu=""}function CM(){const i=xt("#soundOn"),t=Je.getState(),e=Je.enabled&&t.depth>.05&&i&&i.checked?t.progress>=60?"thrust-2":"thrust-1":"";e!==hu&&(Zf(),e&&(hu=e,qs=new Audio(`./sfx/${e}.mp3`),qs.loop=!0,qs.volume=.5,qs.play().catch(()=>{})))}const Qe={sensitivity:0,events:[],lastTearBranch:null,lastVoice:null};let ba={id:null,x:0,y:0};function Jf(){return .8+.5*(Qe.sensitivity/100)}function Qf(i){return Qe.sensitivity=je(Qe.sensitivity+i*7,0,100),Qe.sensitivity}function Ro(i){Qe.events.push(i),Qe.events.length>40&&Qe.events.shift()}function Ir(i,t){Qe.lastVoice=t?i:`${i}-*`;const e=xt("#soundOn");e&&!e.checked||(Dd.src=t?`./sfx/${i}.mp3`:`./sfx/${i}-${1+Math.floor(Math.random()*2)}.mp3`,Dd.play().catch(()=>{}))}const rl={stocking2:!1,skirt2:!1,panty2:!1},Nd={stocking:-1,skirt:-1,panty:-1};function Dr(i,t,e){t<Nd[i]&&(rl[i+"2"]=!1),Nd[i]=t;const n=Qe.sensitivity>=50;if(e){Qe.lastTearBranch=n?"high-vanish":"low-vanish",Ro(`tear-${i}-3`),Ir(`tear-${i}-3`,!0);return}if(t===1){Qe.lastTearBranch=n?"high":"low";const s=n?`tear-${i}-2`:`tear-${i}-1`;Ro(s),Ir(s,!0);return}if(t===2&&!rl[i+"2"]){rl[i+"2"]=!0,Qe.lastTearBranch=n?"high":"low";const s=n?`tear-${i}-3`:`tear-${i}-2`;Ro(s),Ir(s,!0)}}const Je=vM(Jt,{envMap:ve.graftEnvMap,getGain:()=>({sensFactor:Jf()}),onStage:i=>{Ro(i),Ir(i)},onEvent:i=>{Ro(i),i==="climax-1"&&Je.getState().round>=2&&(Qe.sensitivity=Math.max(Qe.sensitivity,30)),Ir(i,!0)},onProgress:(i,t)=>{const e=document.getElementById("arousalBar");e&&(e.style.width=i+"%");const n=document.getElementById("roundMark");if(n){const s=t||Je.getState().round;n.hidden=!(s>=2),n.textContent=s>=2?`R${s}`:""}}});let js=null;const Wn=[];window.__stageState={ready:!1,lift:!1,tears:{stockings:0,skirt:0,top:0,underwear:0},materials:{stockings:Ie.color,skirt:Ie.skirt,top:0,underwear:0},play:{sensitivity:0,sensFactor:1,round:1,rhythmFactor:1,rhythmCV:0,gainFactor:1,lastTearBranch:null,lastVoice:null,events:[]}};function hi(){window.__stageState.lift=Ue.liftHold,window.__stageState.tears.stockings=Jt.legs.reduce((t,e)=>t+e.holes.length,0),window.__stageState.tears.skirt=Ue.tearCount(),window.__stageState.tears.top=$n.tearCount(),window.__stageState.tears.underwear=vn.tearCount(),window.__stageState.materials.stockings=Ie.color,window.__stageState.materials.skirt=Ie.skirt,window.__stageState.materials.top=$n.materialIndex,window.__stageState.materials.underwear=vn.materialIndex;const i=Je.getState();window.__stageState.play.sensitivity=Math.round(Qe.sensitivity*10)/10,window.__stageState.play.sensFactor=Math.round(Jf()*1e3)/1e3,window.__stageState.play.round=i.round,window.__stageState.play.rhythmFactor=i.rhythmFactor,window.__stageState.play.rhythmCV=Math.round(i.rhythmCV*1e3)/1e3,window.__stageState.play.gainFactor=Math.round(i.gainFactor*1e3)/1e3,window.__stageState.play.lastTearBranch=Qe.lastTearBranch,window.__stageState.play.lastVoice=Qe.lastVoice,window.__stageState.play.events=Qe.events.slice()}window.__stageDebug={underwear:vn,finger:Je,fingerState:()=>Je.getState(),fingerEnter:(i=.8)=>{Je.setEnabled(!0);const t=Jt.body.localToWorld(new U(0,3.35,.44)),e=new U(0,.12,1).normalize().applyQuaternion(Jt.body.quaternion);Je.hover(t,e),Je.press(),Je.setDrag(i*130)},caress:(i=5)=>Qf(i),setSensitivity:i=>(Qe.sensitivity=je(Number(i)||0,0,100),Qe.sensitivity),playState:()=>(hi(),JSON.parse(JSON.stringify(window.__stageState.play))),skirtSample:()=>{const i=Jt.skirt.geometry.attributes.position,t=new Array(i.count*3);for(let e=0;e<i.count;e++)t[e*3]=Math.round(i.getX(e)*1e5)/1e5,t[e*3+1]=Math.round(i.getY(e)*1e5)/1e5,t[e*3+2]=Math.round(i.getZ(e)*1e5)/1e5;return t},debugTearAt:(i,t=.5,e=.55)=>{if(i==="underwear"||i==="briefs"||i==="panty"){const n=vn.debugTearAt(t,e);return hi(),Dr("panty",vn.tearCount(),vn.tearCount()>=5),Wn.push("underwear"),hi(),n}if(i==="skirt"){let n=0;const s=[[0,.5],[.1,.45],[-.1,.45],[0,.6],[.15,.55],[-.15,.55],[0,.4],[.05,.5],[-.05,.62],[.22,.48]];for(const[r,o]of s){$a.set(r,o),di.setFromCamera($a,Ye);const a=di.intersectObject(Jt.skirt,!1);if(a.length&&(Ue.begin(a[0]),n=Ue.tearAtPinch(),n))break}return n&&(Wn.push("skirt"),Dr("skirt",Ue.tearCount(),Ue.isVanished())),hi(),n}return i==="stockings"||i==="stocking"?(Pi.stampTear(Jt.legs[0],new qt(t,e),new U(0,.4,0),null),Wn.push("stockings"),Dr("stocking",Jt.legs.reduce((n,s)=>n+s.holes.length,0),Pi.isStockingsVanished()),hi(),Jt.legs[0].holes.length):0}};const Co=matchMedia("(prefers-reduced-motion: reduce)").matches,di=new Rf,$a=new qt,ol=new Rf,Ud=new Ki,Fd=new U,kd=new U,LM=new U,bs=new Ki,Qn=new U,ps=new U,tp=Jt.legs.map(i=>i.cloth),PM=[Jt.upperBody,Jt.yoke,Jt.pelvicSaddle,Jt.waistband,Jt.skirt,Jt.hemFacing,Jt.modalBriefs,...tp];let en=0,_i=0,Gn=.01,jn=.01,Oo=0,As=2.78,Bo=4,Ei=1;const bn=new U;let Ze=null,fi=null,Ci=!1,Tr=!1,er=!1,Qs=null,Rs=null,du=!1,yr=0,Od=0,Ta=0,Bd=-1,zd=null,es=null,xo=null,ni=null,Ks=null,zo=null;function Za(){return Uf*Jt.body.scale.y}function IM(){return ac*Jt.body.scale.y}function Yo(){const i=bn.x*Math.sin(en)+bn.z*Math.cos(en),t=Math.sin(Gn),e=IM()-.032-(As*.5+.6*Math.abs(t)-i*t)/Math.cos(Gn);bn.y=Math.min(bn.y,Za()-As*.5,e),Ye.position.set(Math.sin(en)*7*Math.cos(Gn),7*Math.sin(Gn),Math.cos(en)*7*Math.cos(Gn)).add(bn),Ye.lookAt(bn),Ye.updateMatrixWorld();const n=.78*Math.sin(en)+.1*Math.cos(en)>0;if(Jt.legs[0].cloth.renderOrder=n?1:2,Jt.legs[1].cloth.renderOrder=n?2:1,!Tr){const s=Jt.body.localToWorld(LM.copy(mi(.59,.565,1,.01))).project(Ye);Ys.style.left=`${(s.x+1)*fn.clientWidth/2}px`,Ys.style.top=`${(1-s.y)*fn.clientHeight/2}px`}}function DM(){const i=Za()-Bo*.5;if(Ei===1){bn.set(0,i,0);return}const t=(Bo-As)*.5;bn.y=je(bn.y,Math.max(.13+As*.5,i-t*1.35),Math.min(Za()-As*.5,i+t*1.35));const e=Math.hypot(bn.x,bn.z);e>1.36&&(bn.x*=1.36/e,bn.z*=1.36/e)}function ep(){const i=fn.clientWidth/Math.max(1,fn.clientHeight);As=Bo/Ei,DM(),Ye.left=-As*i/2,Ye.right=-Ye.left,Ye.top=As/2,Ye.bottom=-Ye.top,Ye.updateProjectionMatrix(),Yo()}function qu(){const i=fn.clientWidth,t=fn.clientHeight;Bo=je(2.28/(i/Math.max(1,t)),3.96,Za()-.16),Kn.setPixelRatio(Math.min(devicePixelRatio||1,2)),Kn.setSize(i,t,!1),ep()}new ResizeObserver(qu).observe(fn);qu();function ze(i){clearTimeout(zd);const t=xt("#toast");t.textContent=i,t.classList.add("show"),zd=setTimeout(()=>t.classList.remove("show"),1800)}function Xe(i,t){let e=null;i.addEventListener("click",t),i.addEventListener("touchstart",n=>{const s=n.touches[0];e=n.touches.length===1?[s.clientX,s.clientY]:null},{passive:!0}),i.addEventListener("touchcancel",()=>{e=null}),i.addEventListener("touchend",n=>{const s=n.changedTouches[0],r=e;e=null,!(!r||Math.hypot(s.clientX-r[0],s.clientY-r[1])>8)&&(n.preventDefault(),t())},{passive:!1})}const NM=xt("#materialPanel"),np=xt("#materialsBtn"),UM=xt("#studioPanel"),FM=xt("#studioBtn"),kM=xt("#aiPanel"),OM=xt("#aiBtn"),Yr=xt("#settingsPanel"),eo=xt("#settingsBtn"),Vo=xt("#magnification"),qo=[{dialog:NM,btn:np},{dialog:UM,btn:FM},{dialog:kM,btn:OM}];function no(i){Yr.hidden=!i,eo.setAttribute("aria-expanded",String(i))}function BM(i,t){if(i.open){i.close();return}no(!1);for(const{dialog:e}of qo)e!==i&&e.open&&e.close();i.show(),t.setAttribute("aria-expanded","true")}for(const{dialog:i,btn:t}of qo)Xe(t,()=>BM(i,t)),i.addEventListener("close",()=>t.setAttribute("aria-expanded","false"));Xe(eo,()=>{for(const{dialog:i}of qo)i.open&&i.close();no(Yr.hidden),Yr.hidden||Vo.focus({preventScroll:!0})});document.addEventListener("pointerdown",i=>{!Yr.hidden&&!Yr.contains(i.target)&&!eo.contains(i.target)&&no(!1)});function ju(i,t){const e=we.getBoundingClientRect(),n=new qt((i-e.left)*2/e.width-1,1-(t-e.top)*2/e.height);ol.setFromCamera(n,Ye);const s=ol.intersectObjects(PM,!1)[0];return s?s.point:(Ud.setFromNormalAndCoplanarPoint(Ye.getWorldDirection(new U),bn),ol.ray.intersectPlane(Ud,new U)||bn.clone())}function fu(i,t,e,n){const s=we.getBoundingClientRect();Ei=je(i,1,8);const r=Bo/Ei;Fd.setFromMatrixColumn(Ye.matrixWorld,0),kd.setFromMatrixColumn(Ye.matrixWorld,1),bn.copy(t).addScaledVector(Fd,-(e-s.left-s.width/2)*r/s.height).addScaledVector(kd,(n-s.top-s.height/2)*r/s.height),ep(),Vo.value=String(Ei);const o=`${Ei.toFixed(2)}×`;xt("#zoomValue").textContent=o,Vo.setAttribute("aria-valuetext",o)}function dc(i,t,e){const n=we.getBoundingClientRect(),s=t??n.left+n.width/2,r=e??n.top+n.height/2;fu(i,ju(s,r),s,r)}Vo.addEventListener("input",()=>dc(Number(Vo.value)));Xe(xt("#resetZoomBtn"),()=>{dc(1),no(!1),eo.focus()});function ip(i,t,e){const n=[i,t];function s(r){n.forEach((o,a)=>{const c=a===r;o.setAttribute("aria-selected",String(c)),o.tabIndex=c?0:-1,document.getElementById(o.getAttribute("aria-controls")).hidden=!c}),e==null||e(r)}return n.forEach((r,o)=>Xe(r,()=>s(o))),s}const pu=[xt("#stockingTab"),xt("#skirtTab")];ip(pu[0],pu[1],()=>sp());ip(xt("#charTab"),xt("#imgTab"));function sp(){const i=pu[1].getAttribute("aria-selected")==="true",t=i?Ri.skirts[Ie.skirt]:Ri.stockings[Ie.color];xt("#activeFabric").textContent=i?t.short:`${t.name} · ${Ie.denier} D`;const e=document.querySelector(i?"[data-skirt][aria-pressed=true] canvas":"[data-color][aria-pressed=true] canvas");if(e){const n=np.querySelector(".chip");n.getContext("2d").drawImage(e,70,0,120,140,0,0,n.width,n.height)}}function jo(i=!1){const t=Ri.stockings[Ie.color];for(const e of Jt.legs)e.uniforms.uIvory.value=t.ivory,e.uniforms.uDenier.value=Ie.denier,i||(ve.customColorMode.value=t.colorMode?1:0,e.uniforms.uPatterned.value=t.map?1:0,t.map&&(e.uniforms.uYarnTile.value=t.map,e.uniforms.uYarnRepeat.value.set(...t.repeat)));ve.skirtStyle.value=Ie.skirt,Ri.skirts[Ie.skirt].map&&(ve.tartanTile.value=Ri.skirts[Ie.skirt].map);for(const e of["color","skirt"])document.querySelectorAll(`[data-${e}]`).forEach(n=>n.setAttribute("aria-pressed",String(+n.dataset[e]===Ie[e])));xt("#denier").value=String(Ie.denier),xt("#elastic").value=String(Ie.elastic),xt("#denValue").textContent=`${Ie.denier} D`,xt("#elasticValue").textContent=`${Ie.elastic}%`,sp()}function zM(i,t,e,n){var h;i.width=320,i.height=128;const o=i.getContext("2d"),a=o.createImageData(320,128),c=(h=t.map)==null?void 0:h.image,l=c==null?void 0:c.getContext("2d").getImageData(0,0,c.width,c.height).data,u=e?[3.4,1.35]:t.ivory?[1.2,.52]:[10,3.8];for(let d=0;d<128;d++)for(let f=0;f<320;f++){const g=f/320,v=d/128,m=g*13+v*3+.65*Math.sin(g*7-v*2),p=Math.cos(m),b=.84+.13*p-.12*Math.max(0,Math.cos(m+.7))**6,T=2*Math.cos(d*2.76+m)+1.5*Math.cos(f*2.22+.76*Math.sin(d*2.7)),M=4*(d*320+f);let L=0;if(c){const R=Math.floor((1+g*u[0]+.035*Math.sin(m))%1*c.width);L=4*(Math.floor((1+v*u[1]+.054*Math.sin(m+.5))%1*c.height)*c.width+R)}for(let R=0;R<3;R++){let N;if(e)N=c?l[L+R]:n===3?[238,237,231][R]:[43,47,56][R],!n&&Math.abs(v+.06*Math.sin(m)-.76)<.031&&(N=185),!n&&Math.abs(v+.06*Math.sin(m)-.88)<.021&&(N=185);else if(c){const F=l[L]/255,E=[203,170,150][R],x=t.ivory?[252,249,242][R]:[33,32,38][R];N=t.colorMode?E*.16+l[L+R]*.84:E+(x-E)*F}else N=t.ivory?[238,231,214][R]:[53,53,61][R];a.data[M+R]=je(N*b+T+(e?4:10)*Math.max(0,p)**3,0,255)}a.data[M+3]=255}o.putImageData(a,0,0)}function rp(i,t,e){for(const[n,s]of t.entries()){const r=document.createElement("button");r.type="button",r.className="swatch",r.dataset[e]=n,r.innerHTML='<canvas aria-hidden="true"></canvas><span></span><i aria-hidden="true"><svg><use href="#ico-check"/></svg></i>',r.querySelector("span").textContent=s.name,zM(r.querySelector("canvas"),s,e==="skirt",n),Xe(r,()=>{Ie[e]=n,e==="skirt"?(ve.useSkirtCustomMap.value=0,ve.skirtTintMix.value=0):ve.stockingTintMix.value=0,jo(!1)}),i.append(r)}}rp(xt("#stockingSwatches"),Ri.stockings,"color");rp(xt("#skirtSwatches"),Ri.skirts,"skirt");for(let i=0;i<qa.length;i++){const t=qa[i],e=document.createElement("button");e.type="button",e.dataset.top=String(i),e.className="top-swatch",e.setAttribute("aria-pressed",String(i===0)),e.setAttribute("aria-label",`上衣材质：${t.name}`);const n=document.createElement("span");n.className="top-dot",n.style.background=t.color,e.append(n,document.createTextNode(t.name)),e.addEventListener("click",()=>{$n.setMaterial(i),document.querySelectorAll("[data-top]").forEach(s=>s.setAttribute("aria-pressed",String(+s.dataset.top===i))),hi()}),xt("#topSwatches").append(e)}for(let i=0;i<Wr.length;i++){const t=Wr[i],e=document.createElement("button");e.type="button",e.dataset.underwear=String(i),e.className="top-swatch",e.setAttribute("aria-pressed",String(i===0)),e.setAttribute("aria-label",`内裤材质：${t.name}`);const n=document.createElement("span");n.className="top-dot",n.style.background=`rgb(${t.dye.map(s=>Math.round(s*255)).join(",")})`,e.append(n,document.createTextNode(t.name)),e.addEventListener("click",()=>{vn.setMaterial(i),document.querySelectorAll("[data-underwear]").forEach(s=>s.setAttribute("aria-pressed",String(+s.dataset.underwear===i))),hi()}),xt("#underwearSwatches").append(e)}for(const i of["denier","elastic"])xt(`#${i}`).addEventListener("input",t=>{Ie[i]=+t.target.value,jo(ve.customColorMode.value>.5||!!xo)});function op(i){Xr(ve.stockingTint.value,i.target.value),ve.stockingTintMix.value=1}xt("#stockingTintInput").addEventListener("input",op);xt("#stockingTintInput").addEventListener("change",op);Xe(xt("#clearStockingTint"),()=>{ve.stockingTintMix.value=0,ze("已还原丝袜原色")});function ap(i){Xr(ve.skirtTint.value,i.target.value),ve.skirtTintMix.value=1}xt("#skirtTintInput").addEventListener("input",ap);xt("#skirtTintInput").addEventListener("change",ap);Xe(xt("#clearSkirtTint"),()=>{ve.skirtTintMix.value=0,ze("已还原短裙原色")});jo();function cp(i,t){document.documentElement.style.setProperty("--bg-inner",i),document.documentElement.style.setProperty("--bg-outer",t)}const VM=[{name:"瓷白冷调",hex:"#f6ddd5"},{name:"粉白柔和",hex:"#f1c7bc"},{name:"自然象牙",hex:"#edbeb0"},{name:"柔暖杏色",hex:"#e2ab92"},{name:"蜜糖小麦",hex:"#d39a79"},{name:"健康古铜",hex:"#b67a59"},{name:"深邃焦糖",hex:"#8b583e"},{name:"深棕乌木",hex:"#5f3b2a"}];function Is(i=!0){Xr(ve.skinBaseColor.value,ae.skinHex),ve.skinRoughBias.value=ae.roughBias,ve.mannequinMode.value=ae.mannequin;const t=ae.hipScale*.55+ae.thighScale*.45,e=ae.thighScale*.65+ae.hipScale*.35,n=ae.heightScale;Jt.body.scale.set(t,n,e);const s=ae.skinHex.toLowerCase(),r=xt("#skinToneInput");r.value.toLowerCase()!==s&&(r.value=s);const o=xt("#skinToneHex");o&&(o.textContent=s),xt("#skinGloss").value=String(ae.roughBias),xt("#skinGlossVal").textContent=ae.mannequin>.5?"石膏哑光":ae.roughBias<-.04?"光泽":ae.roughBias>.06?"柔雾":"标准",xt("#thighScale").value=String(ae.thighScale),xt("#thighScaleVal").textContent=`${ae.thighScale.toFixed(2)}×`,xt("#hipScale").value=String(ae.hipScale),xt("#hipScaleVal").textContent=`${ae.hipScale.toFixed(2)}×`,xt("#heightScale").value=String(ae.heightScale),xt("#heightScaleVal").textContent=`${ae.heightScale.toFixed(2)}×`,document.querySelectorAll("[data-char-preset]").forEach(a=>{a.setAttribute("aria-pressed",String(a.dataset.charPreset===ae.preset))}),document.querySelectorAll("[data-skin-hex]").forEach(a=>{a.setAttribute("aria-pressed",String(ae.mannequin<.5&&a.dataset.skinHex===s))}),i&&qu()}function Ku(i){const t=hc[i];t&&(ae.preset=i,ae.skinHex=t.skinHex,ae.roughBias=t.roughBias,ae.mannequin=t.mannequin,ae.thighScale=t.thighScale,ae.hipScale=t.hipScale,ae.heightScale=t.heightScale,cp(t.backdrop[0],t.backdrop[1]),Is(!0))}const HM=xt("#charPresets");for(const[i,t]of Object.entries(hc)){const e=document.createElement("button");e.type="button",e.className="preset-card",e.dataset.charPreset=i,e.setAttribute("aria-pressed",String(i==="classic")),e.innerHTML=`<span class="preset-dot" style="background:${t.skinHex}"></span><span class="preset-meta"><b>${t.name}</b><small>${t.desc}</small></span>`,Xe(e,()=>{Ku(i),ze(`已切换人物：${t.name}`)}),HM.append(e)}const GM=xt("#skinSwatches");for(const i of VM){const t=document.createElement("button");t.type="button",t.className="skin-dot",t.dataset.skinHex=i.hex.toLowerCase(),t.style.background=i.hex,t.title=i.name,t.setAttribute("aria-label",`选择肤色：${i.name}`),t.setAttribute("aria-pressed",String(i.hex.toLowerCase()===ae.skinHex.toLowerCase())),Xe(t,()=>{ae.preset="custom",ae.skinHex=i.hex,ae.mannequin=0,Is(!1),ze(`已切换肤色：${i.name}`)}),GM.append(t)}function lp(i){ae.preset="custom",ae.skinHex=i.target.value,ae.mannequin=0,Is(!1)}xt("#skinToneInput").addEventListener("input",lp);xt("#skinToneInput").addEventListener("change",lp);xt("#skinGloss").addEventListener("input",i=>{ae.preset="custom",ae.roughBias=+i.target.value,Is(!1)});xt("#thighScale").addEventListener("input",i=>{ae.preset="custom",ae.thighScale=+i.target.value,Is(!0)});xt("#hipScale").addEventListener("input",i=>{ae.preset="custom",ae.hipScale=+i.target.value,Is(!0)});xt("#heightScale").addEventListener("input",i=>{ae.preset="custom",ae.heightScale=+i.target.value,Is(!0)});Xe(xt("#resetCharBtn"),()=>{Ku("classic"),ze("已重置人物比例与肤色")});function up(i,t=!0){return new Promise((e,n)=>{const s=URL.createObjectURL(i),r=new Image;r.onload=()=>{const o=new an(r);o.wrapS=t?_n:Nn,o.wrapT=t?_n:Nn,o.anisotropy=Math.min(8,Kn.capabilities.getMaxAnisotropy()),o.colorSpace=tn,o.needsUpdate=!0,URL.revokeObjectURL(s),e(o)},r.onerror=()=>{URL.revokeObjectURL(s),n(new Error("图片读取失败"))},r.src=s})}xt("#stockingFile").addEventListener("change",async i=>{var e;const t=(e=i.target.files)==null?void 0:e[0];if(t){try{const n=await up(t,!0);es==null||es.dispose(),es=n,ve.customGraphic.value=n,ve.customGraphicMix.value=+xt("#stockingImgAlpha").value,xt("#clearStockingImg").hidden=!1,ze("已应用自定义丝袜印花图片")}catch(n){ze(n.message)}i.target.value=""}});Xe(xt("#clearStockingImg"),()=>{es==null||es.dispose(),es=null,ve.customGraphic.value=ko,ve.customGraphicMix.value=0,xt("#clearStockingImg").hidden=!0,ze("已清除自定义丝袜印花")});xt("#stockingImgAlpha").addEventListener("input",i=>{const t=+i.target.value;xt("#stockingImgAlphaVal").textContent=`${Math.round(t*100)}%`,es&&(ve.customGraphicMix.value=t)});xt("#stockingImgRepeat").addEventListener("input",i=>{const t=+i.target.value;xt("#stockingImgRepeatVal").textContent=`${t}×`,ve.customGraphicRepeat.value.set(t,Math.max(2,Math.round(t*1.65)))});xt("#skirtFile").addEventListener("change",async i=>{var e;const t=(e=i.target.files)==null?void 0:e[0];if(t){try{const n=await up(t,!0);ni==null||ni.dispose(),ni=n,ve.skirtCustomMap.value=n,ve.useSkirtCustomMap.value=1,xt("#clearSkirtImg").hidden=!1,ze("已应用自定义短裙面料图片")}catch(n){ze(n.message)}i.target.value=""}});Xe(xt("#clearSkirtImg"),()=>{ni==null||ni.dispose(),ni=null,ve.skirtCustomMap.value=ko,ve.useSkirtCustomMap.value=0,xt("#clearSkirtImg").hidden=!0,ze("已还原预设短裙面料")});xt("#skirtImgRepeat").addEventListener("input",i=>{const t=+i.target.value;xt("#skirtImgRepeatVal").textContent=`${t}×`,ve.skirtCustomRepeat.value.set(t*2.5,Math.max(1,t*.65))});xt("#backdropFile").addEventListener("change",i=>{var e;const t=(e=i.target.files)==null?void 0:e[0];t&&(Ks&&URL.revokeObjectURL(Ks),Ks=URL.createObjectURL(t),xt("#backdropImg").src=Ks,xt("#backdropLayer").hidden=!1,xt("#clearBackdropImg").hidden=!1,ze("已更换自定义场景背景"),i.target.value="")});Xe(xt("#clearBackdropImg"),()=>{Ks&&URL.revokeObjectURL(Ks),Ks=null,xt("#backdropImg").removeAttribute("src"),xt("#backdropLayer").hidden=!0,xt("#clearBackdropImg").hidden=!0,ze("已还原默认影棚背景")});xt("#backdropBlur").addEventListener("input",i=>{const t=+i.target.value;xt("#backdropBlurVal").textContent=`${t} px`,xt("#backdropImg").style.filter=`blur(${t}px)`});xt("#backdropDim").addEventListener("input",i=>{const t=+i.target.value;xt("#backdropDimVal").textContent=`${Math.round(t*100)}%`,xt("#backdropScrim").style.background=`rgba(16, 26, 32, ${t})`});let Pn=xM();function $u(){var t;xt("#aiProviderSelect").value=Pn.preset||"offline",xt("#aiEndpointInput").value=Pn.endpoint||"",xt("#aiModelInput").value=Pn.model||"",xt("#aiKeyInput").value=Pn.apiKey||"";const i=Pn.protocol==="offline";xt("#aiEndpointRow").hidden=i,xt("#aiModelRow").hidden=i,xt("#aiKeyRow").hidden=i,xt("#aiModeBadge").textContent=i?"离线免 Key":`${((t=Ka[Pn.preset])==null?void 0:t.label)||Pn.preset} · ${Pn.model||"未指定"}`}$u();xt("#aiProviderSelect").addEventListener("change",i=>{const t=i.target.value,e=Ka[t];Pn={...Pn,preset:t,protocol:e.protocol,endpoint:e.endpoint,model:e.model},qf(Pn),$u()});for(const[i,t]of[["#aiEndpointInput","endpoint"],["#aiModelInput","model"],["#aiKeyInput","apiKey"]])xt(i).addEventListener("change",e=>{Pn[t]=e.target.value.trim(),qf(Pn),$u()});xt("#aiPromptChips").querySelectorAll("button").forEach(i=>{Xe(i,()=>{xt("#aiPromptInput").value=i.dataset.prompt})});xt("#aiRefFile").addEventListener("change",i=>{var n;const t=(n=i.target.files)==null?void 0:n[0];if(!t)return;const e=new FileReader;e.onload=()=>{zo=String(e.result),xt("#aiRefPreview").src=zo,xt("#aiRefPreviewWrap").hidden=!1,ze("已载入参考图，可点击「AI 一键生成整体造型」")},e.readAsDataURL(t),i.target.value=""});Xe(xt("#clearAiRef"),()=>{zo=null,xt("#aiRefPreview").removeAttribute("src"),xt("#aiRefPreviewWrap").hidden=!0});function $s(i,t=!1){const e=xt("#aiResultBox");e.hidden=!1,e.classList.toggle("error",t),e.textContent=i}function Ja(i){xt("#aiRunLookBtn").disabled=i,xt("#aiGenStockingBtn").disabled=i,xt("#aiGenSkirtBtn").disabled=i,xt("#aiRunLookBtn").textContent=i?"AI 构思中...":"AI 一键生成整体造型"}function WM(i){i.characterPreset&&hc[i.characterPreset]&&Ku(i.characterPreset),i.body&&(typeof i.body.thighScale=="number"&&(ae.thighScale=je(i.body.thighScale,.86,1.18)),typeof i.body.hipScale=="number"&&(ae.hipScale=je(i.body.hipScale,.88,1.18)),typeof i.body.heightScale=="number"&&(ae.heightScale=je(i.body.heightScale,.9,1.12))),i.skinTone&&/^#[0-9a-f]{6}$/i.test(i.skinTone)&&(ae.skinHex=i.skinTone,ae.mannequin=0),typeof i.skinRoughBias=="number"&&(ae.roughBias=je(i.skinRoughBias,-.14,.22)),Is(),typeof i.stockingStyle=="number"&&(Ie.color=je(Math.round(i.stockingStyle),0,Ri.stockings.length-1)),typeof i.skirtStyle=="number"&&(Ie.skirt=je(Math.round(i.skirtStyle),0,3)),typeof i.denier=="number"&&(Ie.denier=je(Math.round(i.denier),8,60)),typeof i.elastic=="number"&&(Ie.elastic=je(Math.round(i.elastic),20,95)),i.stockingTint&&/^#[0-9a-f]{6}$/i.test(i.stockingTint)?(Xr(ve.stockingTint.value,i.stockingTint),ve.stockingTintMix.value=1,xt("#stockingTintInput").value=i.stockingTint):ve.stockingTintMix.value=0,i.skirtTint&&/^#[0-9a-f]{6}$/i.test(i.skirtTint)?(Xr(ve.skirtTint.value,i.skirtTint),ve.skirtTintMix.value=1,xt("#skirtTintInput").value=i.skirtTint):ve.skirtTintMix.value=0,ve.useSkirtCustomMap.value=0,jo(!1),typeof i.sideLight=="boolean"&&(xt("#sideLight").checked=i.sideLight,ve.inspectionLight.value=Number(i.sideLight)),typeof i.stillAir=="boolean"&&(xt("#stillAir").checked=i.stillAir),i.backdropInner&&i.backdropOuter&&cp(i.backdropInner,i.backdropOuter)}Xe(xt("#aiRunLookBtn"),async()=>{const i=xt("#aiPromptInput").value.trim();if(!i&&!zo){$s("请先输入一段造型描述，或点击上方快捷标签 / 上传参考图。",!0);return}Ja(!0),$s("正在解析创意需求并同步 3D 人物、衣物与灯光...");try{const t=await bM(i,zo,Pn);WM(t),$s(t.summary||"AI 造型方案已应用到 3D 场景。"),ze("AI 整体造型已应用")}catch(t){$s(t.message||"调用 AI 失败，请检查配置",!0)}finally{Ja(!1)}});async function hp(i){const t=xt("#aiPromptInput").value.trim()||(i==="stocking"?"金色星月暗纹提花":"复古英伦绿金格纹");Ja(!0),$s(`正在生成无缝矢量${i==="stocking"?"丝袜提花":"短裙面料"}贴图...`);try{const e=await TM(t,i,Pn),{texture:n}=await yM(e.svg,Kn,512);if(i==="stocking"){xo==null||xo.dispose(),xo=n;const s=Array.isArray(e.repeat)?e.repeat:[6,12];ve.customColorMode.value=e.colorMode?1:0;for(const r of Jt.legs)r.uniforms.uPatterned.value=1,r.uniforms.uYarnTile.value=n,r.uniforms.uYarnRepeat.value.set(s[0],s[1]);jo(!0),ze("AI 丝袜提花已织入 3D 模型")}else{ni==null||ni.dispose(),ni=n;const s=Array.isArray(e.repeat)?e.repeat:[12,3.3];ve.skirtCustomMap.value=n,ve.skirtCustomRepeat.value.set(s[0],s[1]),ve.useSkirtCustomMap.value=1,ve.skirtTintMix.value=0,xt("#clearSkirtImg").hidden=!1,ze("AI 短裙面料已应用到 18 褶百褶裙")}$s(e.summary||"AI 无缝矢量纹理已生成并应用。")}catch(e){$s(e.message||"纹理生成失败",!0)}finally{Ja(!1)}}Xe(xt("#aiGenStockingBtn"),()=>hp("stocking"));Xe(xt("#aiGenSkirtBtn"),()=>hp("skirt"));const dp=xt(".meter");for(let i=0;i<24;i++)dp.appendChild(document.createElement("i"));function ns(){const i=be.getGrab(),t=Jt.legs.reduce((e,n)=>e+n.holes.length,0)+Ue.tearCount()+$n.tearCount()+vn.tearCount();xt("#condition span").textContent=i!=null&&i.pinned||er?"衣物已固定":Ue.pinch?"裙摆受力中":i!=null&&i.held||Rs?"拉伸中":t?`已产生 ${t} 处破口`:"衣物完好",xt("#condition").classList.toggle("damaged",!!t),xt("#repairBtn").hidden=!t,xt("#undoTearBtn").hidden=!Wn.length,hi()}function XM(i){const t=Math.round(je(i,0,1)*100);t!==Bd&&(Bd=t,xt("#strain").textContent=`${t}%`,Array.from(dp.children).forEach((e,n)=>{e.className=(n+.5)/24<=t/100?t>82?"hot":"on":""}))}const In=xt("#tearHint");function Ea(i,t,e){!In||In.classList.contains("torn")||(In.textContent=`${i} ${t}%`,In.style.left=`${e.clientX+16}px`,In.style.top=`${e.clientY-38}px`,In.classList.toggle("critical",t>=80),In.classList.add("show"))}function wa(){In&&(In.textContent="撕开了！",In.classList.remove("show","critical"),In.classList.add("torn"),setTimeout(()=>In.classList.remove("torn"),650))}function YM(){!In||In.classList.contains("torn")||In.classList.remove("show","critical")}function Qa(i){const t=we.getBoundingClientRect();$a.set((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),di.setFromCamera($a,Ye)}function fp(){const i=[Jt.waistband,Jt.upperBody,Jt.yoke,Jt.pelvicSaddle,Jt.modalBriefs,$n.mesh];Ue.isVanished()||i.push(Jt.skirt,Jt.hemFacing),Pi.isStockingsVanished()||i.push(...tp);const t=di.intersectObjects(i,!1);if(!t.length)return null;const e=t[0];if(e.object===Jt.hemFacing)return Jt.hemAttachment(e);if(e.object===Jt.skirt||e.object===$n.mesh||e.object===Jt.modalBriefs)return e;if(e.object.userData.leg){const o=t.find(a=>a.object===Jt.modalBriefs);if(o&&o.distance-e.distance<=.15){const a=Jt.modalBriefs.worldToLocal(o.point.clone());if(a.z>.04&&Math.abs(a.x)<.34&&a.y>3.15&&a.y<4.04)return o}}const n=e.object.userData.leg;if(!n)return{blocked:!0};if(e.point.y<.02)return null;const s=je(Math.floor((1-e.uv.y)*n.mask.height),0,n.mask.height-1),r=je(Math.floor(e.uv.x%1*n.mask.width),0,n.mask.width-1);return n.pen.getImageData(r,s,1,1).data[0]<35?{blocked:!0}:e}function Zu(){document.querySelectorAll("[data-view]").forEach(i=>i.setAttribute("aria-pressed",String(+i.dataset.view===Oo)))}function qM(i){fi={x:i.clientX,y:i.clientY,angle:en,pitch:Gn},_i=en,jn=Gn,Oo=-1,Zu(),we.style.cursor="grabbing"}function pp(){fi&&(en=_i,Gn=jn,fi=null,Yo(),we.style.cursor="grab")}function Fn(i=!1){ws.stopStroke(),YM(),pp(),er=!1,Ue.release(),$n.release(),Qs=null,Je.release(),js=null,vn.release(),Rs=null,xt("#unpinBtn").hidden=!0,be.releaseGrab(i);const t=Ze;Ze=null,Ci=!1,t!==null&&we.hasPointerCapture(t)&&we.releasePointerCapture(t),we.style.cursor="grab",ns()}const ii=new Map;let cn=null;function mp(){const[i,t]=ii.values();return{x:(i.x+t.x)/2,y:(i.y+t.y)/2,dist:Math.max(6,Math.hypot(i.x-t.x,i.y-t.y))}}function gp(){const i=mp();cn={kind:"touch",scale:Ei,dist:i.dist,anchor:ju(i.x,i.y)}}we.addEventListener("contextmenu",i=>i.preventDefault());we.addEventListener("wheel",i=>{if(i.preventDefault(),Ze!==null||Ci||cn)return;const t=i.deltaMode===1?16:i.deltaMode===2?fn.clientHeight:1;dc(Ei*Math.exp(-je(i.deltaY*t,-500,500)*.0019),i.clientX,i.clientY)},{passive:!1});we.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"){if(ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size<2&&!cn)return;ii.size===2&&(Ze!==null&&Fn(),gp());for(const t of ii.keys())we.setPointerCapture(t)}else if((i.button===1||i.button===0&&i.altKey)&&!cn&&Ze===null&&!Ci)cn={kind:"mouse",id:i.pointerId,anchor:ju(i.clientX,i.clientY)},we.setPointerCapture(i.pointerId);else return;i.stopImmediatePropagation(),i.preventDefault()},{capture:!0});we.addEventListener("pointermove",i=>{if(ii.has(i.pointerId)&&ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),!!cn){if(cn.kind==="touch"&&ii.size>=2){const t=mp();fu(cn.scale*t.dist/cn.dist,cn.anchor,t.x,t.y)}else cn.id===i.pointerId&&fu(Ei,cn.anchor,i.clientX,i.clientY);i.stopImmediatePropagation(),i.preventDefault()}},{capture:!0});for(const i of["pointerup","pointercancel"])window.addEventListener(i,t=>{const e=ii.delete(t.pointerId);!cn||!e&&cn.id!==t.pointerId||(cn.kind==="touch"&&ii.size>=2&&gp(),(!ii.size||cn.id===t.pointerId)&&(cn=null),t.stopImmediatePropagation())},{capture:!0});we.addEventListener("pointerdown",i=>{if(Ze!==null||Ci||!(i.button===0||i.button===2))return;if(Je.enabled&&i.button===0&&!i.shiftKey){Qa(i);const s=Jt.graft&&Jt.graft.userData.mesh,r=s?di.intersectObject(s,!1):[];if(r.length){const o=r[0];Je.hover(o.point,o.face.normal.clone().transformDirection(o.object.matrixWorld)),Je.press(),js={id:i.pointerId,y:i.clientY},Ze=i.pointerId,we.setPointerCapture(i.pointerId),we.classList.add("pointer-focus"),i.preventDefault();return}}const t=be.getGrab(),e=i.button===2||i.shiftKey;if((t!=null&&t.pinned||er)&&!e){Fn();return}_i=en,jn=Gn,Qa(i);const n=e?null:fp();if(n!=null&&n.blocked){i.preventDefault();return}n?n.object===Jt.skirt?(Tr=!0,Ys.classList.add("gone"),be.parkPatch(),du=!1,Ue.begin(n),ws.begin(),Ye.getWorldDirection(Qn),bs.setFromNormalAndCoplanarPoint(Qn,n.point),Jt.glove.group.visible=!0,we.style.cursor="grabbing",ns()):n.object===$n.mesh?(Tr=!0,Ys.classList.add("gone"),Qs={world:n.point.clone()},$n.beginGrab(n),Ye.getWorldDirection(Qn),bs.setFromNormalAndCoplanarPoint(Qn,n.point),we.style.cursor="grabbing",ns()):n.object===Jt.modalBriefs?(Tr=!0,Ys.classList.add("gone"),Rs={world:n.point.clone()},vn.beginGrab(n),ws.begin(),Ye.getWorldDirection(Qn),bs.setFromNormalAndCoplanarPoint(Qn,n.point),we.style.cursor="grabbing",ns()):(Tr=!0,Ys.classList.add("gone"),be.beginGrab(n.object.userData.leg,n.uv,n.point,n.face),Ye.getWorldDirection(Qn),bs.setFromNormalAndCoplanarPoint(Qn,n.point),we.style.cursor="grabbing",ns()):qM(i),we.classList.add("pointer-focus"),Ze=i.pointerId,we.setPointerCapture(i.pointerId),we.focus({preventScroll:!0}),i.preventDefault()});we.addEventListener("pointermove",i=>{if(Ze!==null&&Ze!==i.pointerId)return;if(Ze===i.pointerId&&!js){if(ba.id===i.pointerId){const e=Math.hypot(i.clientX-ba.x,i.clientY-ba.y);e>0&&(Qe.sensitivity=je(Qe.sensitivity+Math.min(e,60)*.012,0,100))}ba={id:i.pointerId,x:i.clientX,y:i.clientY}}if(js&&i.pointerId===js.id){Je.setDrag(i.clientY-js.y);return}if(Je.enabled&&Ze===null){Qa(i);const e=Jt.graft&&Jt.graft.userData.mesh,n=e?di.intersectObject(e,!1):[];if(n.length){const s=n[0];Je.hover(s.point,s.face.normal.clone().transformDirection(s.object.matrixWorld))}}if(fi){_i=fi.angle-(i.clientX-fi.x)*le/Math.max(340,fn.clientWidth*.9),jn=je(fi.pitch+(i.clientY-fi.y)*.0021,-.13,.17),Co&&(en=_i,Gn=jn,Yo());return}if(Qa(i),Qs&&Ze===i.pointerId){if(di.ray.intersectPlane(bs,ps)){const e=ps.sub(Qs.world);be.setTension(Math.min(.99,e.length()/.78)),Ea("上衣",Math.round(Math.min(.99,e.length()/.78)*100),i);const n=e.applyQuaternion(Jt.body.quaternion.clone().invert()).divide(Jt.body.scale);$n.updateTarget(n,()=>{wa(),Wn.push("top"),Qs=null,Ir("tear-top"),ze("上衣已产生破口"),Fn(!0)})}return}if(Rs&&Ze===i.pointerId){if(di.ray.intersectPlane(bs,ps)){const n=ps.sub(Rs.world).applyQuaternion(Jt.body.quaternion.clone().invert()).divide(Jt.body.scale),s=Wr[vn.materialIndex]||Wr[0],r=.29+.56*(Ie.elastic/100)+s.thick*.0022,o=Math.min(.99,n.length()/r);be.setTension(o),Ea("内裤",Math.round(o*100),i),ws.drag(n,o,!0),vn.updateTarget(n,()=>{ws.tear(),wa(),Wn.push("underwear"),Rs=null,Dr("panty",vn.tearCount(),vn.tearCount()>=5),ze("内裤已产生破口"),Fn(!0)})}return}if(Ue.pinch&&!er&&Ze===i.pointerId){const e=Ue.pinch;if(di.ray.intersectPlane(bs,ps)){const n=ps.sub(e.world),s=.78,r=n.length();be.setTension(Math.min(.99,r/s));const o=.29+.56*(Ie.elastic/100)+26*.0022;if(Ea("裙子",Math.round(Math.min(1,r/o)*100),i),!du&&r/o>=1&&(du=!0,Ue.tearAtPinch())){wa(),Wn.push("skirt"),Dr("skirt",Ue.tearCount(),Ue.isVanished()),ze(Ue.isVanished()?"裙子已损坏脱落":"裙子已产生破口"),Fn(!0);return}e.delta.copy(n).clampLength(0,s).addScaledVector(Qn,-Math.min(.3,r*.48)).applyQuaternion(Jt.body.quaternion.clone().invert()).divide(Jt.body.scale),ws.drag(e.delta,be.getTension(),!0)}return}const t=be.getGrab();t!=null&&t.held&&!t.pinned&&Ze===i.pointerId&&di.ray.intersectPlane(bs,ps)&&(Ea("丝袜",Math.round(be.getTension()*100),i),be.updateTarget(ps.sub(t.worldAnchor),Qn,()=>{wa(),Fn(!0),Wn.push("stockings"),Dr("stocking",Jt.legs.reduce((e,n)=>e+n.holes.length,0),Pi.isStockingsVanished()),ze(Pi.isStockingsVanished()?"丝袜已损坏脱落":"丝袜已产生破口")}))});for(const i of["pointerup","pointercancel","lostpointercapture"])we.addEventListener(i,t=>{var e;t.pointerId===Ze&&(fi&&((e=be.getGrab())!=null&&e.pinned||er)?(pp(),Ze=null,we.hasPointerCapture(t.pointerId)&&we.releasePointerCapture(t.pointerId)):Fn())});window.addEventListener("blur",()=>{ii.clear(),cn=null,Fn()});function vp(){const i=Wn[Wn.length-1];let t=!1;Fn(),be.parkPatch(),i==="skirt"?t=Ue.undoTear():i==="top"?t=$n.undoLast():i==="underwear"?t=vn.undoLast():t=Pi.hasUndo()?Pi.undoLastTear():!1,t&&(Wn.pop(),ns(),ze("已撤销最近一次破口"))}function xp(){Fn(),be.parkPatch(),be.settleReflex(),Jt.dressHull.clear(),Ue.reset(),be.setTension(0);const i=be.getSwing();i.x=i.y=i.vx=i.vy=0,Pi.repairAll(),Ue.repairTears(),$n.repair(),vn.repair(),Wn.length=0,ns(),ze("衣物已复原")}Xe(xt("#undoTearBtn"),vp);Xe(xt("#repairBtn"),xp);Xe(xt("#unpinBtn"),()=>Fn());Xe(xt("#liftSkirtBtn"),()=>{const i=Ue.setLiftHold(!Ue.liftHold);xt("#liftSkirtBtn").setAttribute("aria-pressed",String(i)),hi(),ze(i?"裙摆已掀起":"裙摆已放下")});Xe(xt("#fingerBtn"),()=>{const i=!Je.enabled;Je.setEnabled(i),xt("#fingerBtn").setAttribute("aria-pressed",String(i)),document.getElementById("sizeGroup").hidden=!i,document.getElementById("arousalWrap").hidden=!i,i||Zf(),ze(i?"按摩棒模式：点住下身往下拖":"按摩棒模式已关闭")});document.querySelectorAll("#sizeGroup button").forEach(i=>i.addEventListener("click",()=>{Je.setSize(i.dataset.size),document.querySelectorAll("#sizeGroup button").forEach(t=>t.classList.toggle("on",t===i))}));document.querySelectorAll("[data-view]").forEach(i=>{Xe(i,()=>{Fn(),Oo=+i.dataset.view;const t=Oo*Math.PI/2;_i=en+Math.atan2(Math.sin(t-en),Math.cos(t-en)),jn=.01,Zu(),Co&&(en=_i,Gn=jn,Yo())})});const tr=xt("#guideDialog");Xe(xt("#helpBtn"),()=>tr.showModal());tr.addEventListener("click",i=>{i.target===tr&&tr.close()});const Vd=xt("#ambientToggle");Vd.addEventListener("click",()=>{const i=ws.toggleAmbient();Vd.setAttribute("aria-pressed",String(i))});const jM=xt("#expandBtn");jM.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():fn.classList.contains("expand-fallback")?fn.classList.remove("expand-fallback"):fn.requestFullscreen?await fn.requestFullscreen():fn.classList.add("expand-fallback")}catch{fn.classList.toggle("expand-fallback")}});function Ju(i){if(i){for(const{dialog:t}of qo)t.open&&t.close();no(!1)}fn.classList.toggle("immersive",i),(i?we:eo).focus({preventScroll:!0})}xt("#enterImmersiveBtn").addEventListener("click",()=>Ju(!0));xt("#immersiveToggle").addEventListener("click",()=>Ju(!fn.classList.contains("immersive")));xt("#stillAir");xt("#sideLight").addEventListener("change",i=>{ve.inspectionLight.value=Number(i.target.checked)});const Er=new Set,_o=new U;we.addEventListener("keydown",i=>{var t,e,n;if(we.classList.remove("pointer-focus"),!i.ctrlKey&&!i.metaKey&&Ze===null&&!Ci&&!cn&&(i.key==="+"||i.key==="="||i.key==="-"||i.key==="0")){i.preventDefault(),dc(i.key==="0"?1:Ei*(i.key==="-"?1/1.15:1.15));return}if(i.code==="Space"){if(i.preventDefault(),i.repeat||(t=be.getGrab())!=null&&t.held||Ue.pinch||Ze!==null)return;let s=null;for(const r of[-.03,-.21,-.33]){for(const o of[.18,-.18,0,.3,-.3]){di.setFromCamera(new qt(o,r),Ye);const a=fp();if((e=a==null?void 0:a.object)!=null&&e.userData.leg){s=a;break}}if(s)break}if(!s){ze("请先复原衣物或切换视角");return}Tr=!0,Ys.classList.add("gone"),be.beginGrab(s.object.userData.leg,s.uv,s.point,s.face),Ye.getWorldDirection(Qn),Ci=!0,_o.set(0,0,0),ns()}else i.code.startsWith("Arrow")&&Ci?(i.preventDefault(),Er.add(i.code)):i.code.startsWith("Arrow")&&!((n=be.getGrab())!=null&&n.held)&&!Ue.pinch&&(i.preventDefault(),Oo=-1,Zu(),i.code==="ArrowLeft"&&(_i-=Math.PI/18),i.code==="ArrowRight"&&(_i+=Math.PI/18),i.code==="ArrowUp"&&(jn=je(jn+.04,-.13,.17)),i.code==="ArrowDown"&&(jn=je(jn-.04,-.13,.17)))});window.addEventListener("keyup",i=>{var t;Er.delete(i.code),i.code==="Space"&&Ci&&!((t=be.getGrab())!=null&&t.pinned)&&Fn()});window.addEventListener("keydown",i=>{var e;const t=i.target.matches("input,textarea,select,[contenteditable=true]");if((i.ctrlKey||i.metaKey)&&!i.shiftKey&&i.code==="KeyZ"&&Wn.length&&!tr.open&&!t){i.preventDefault(),vp();return}if(i.key==="Escape"){if(fn.classList.contains("immersive"))i.preventDefault(),Ju(!1);else if(!Yr.hidden)no(!1),eo.focus();else for(const{dialog:n,btn:s}of qo)if(n.open&&!tr.open){n.close(),s.focus();break}return}if(!(tr.open||t||i.ctrlKey||i.metaKey||i.altKey||i.repeat)&&((i.code==="KeyR"||i.code==="Digit2")&&xp(),i.code==="Digit1"&&((e=be.getGrab())!=null&&e.held||Ue.pinch))){const n=be.getGrab();if(n!=null&&n.pinned||er){Fn();return}Ue.pinch?er=!0:n.pinned=!0;const s=Ze;Ze=null,Ci=!1,s!==null&&we.hasPointerCapture(s)&&we.releasePointerCapture(s),xt("#unpinBtn").hidden=!1,ns()}});const KM=performance.now();function _p(i){if(requestAnimationFrame(_p),document.hidden){yr=0;return}const t=yr?Math.min((i-yr)/1e3,.055):1/60,e=be.getGrab();if(yr&&!e&&!Ue.active&&!Rs&&!Qs&&!fi&&Math.abs(jn-Gn)<.001&&Math.abs(_i-en)<.001&&i-yr<32)return;yr=i,Od+=t,!js&&(e!=null&&e.held||Ue.pinch||Qs||Rs)&&Qf(t);const n=Co?1:1-Math.exp(-t*(fi?28:12));if(en+=(_i-en)*n,Gn+=(jn-Gn)*n,Yo(),Ci&&(e!=null&&e.held)){const l=(Er.has("ArrowRight")?1:0)-(Er.has("ArrowLeft")?1:0),u=(Er.has("ArrowUp")?1:0)-(Er.has("ArrowDown")?1:0);_o.x+=l*Math.cos(en)*t*.5,_o.z-=l*Math.sin(en)*t*.5,_o.y+=u*t*.5,be.updateTarget(_o,Qn,()=>{Fn(!0),Wn.push("stockings"),ze(Pi.isStockingsVanished()?"丝袜已损坏脱落":"丝袜已产生破口")})}be.tickReflex(t),Ta+=t;const s=1/90,r=(i-KM)*.001;for(;Ta>=s;)Jt.dressHull.clear(),be.stepPhysics(s),Ue.step(s,be.getGrab(),Math.max(0,r-Ta+s),0),$n.tick(s),vn.tick(s),Je.tick(s),Ta-=s;n1(t),CM(),hi(),Ue.flush();const o=be.getSwing(),a=be.getReflex();Jt.body.rotation.z=je(-o.x*.54+a.balance*.018,-.045,.045)+(Co?0:Math.sin(Od*.77)*.0022),Jt.body.position.x=Math.sin(Jt.body.rotation.z)*.22,Jt.body.updateMatrixWorld(!0);const c=be.getGrab();if(c){be.updateContactSkin(),be.updateMeshStrain();for(const l of c.meshLegs){const u=l.cloth.geometry;u.computeVertexNormals(),Ti(u,l.U,l.V)}Lr(Jt.joinedStitches,Jt.legs)}be.poseHand(t,en),XM(be.getTension()),ve.silkPhase.value=Co?0:i*68e-5%le,RM(),Kn.render($f,Ye),window.__stageState.ready||(window.__stageState.ready=!0,hi())}requestAnimationFrame(_p);const Lo=document.getElementById("tbSound"),gs=document.getElementById("soundOn");function al(){if(!Lo||!gs)return;const i=!!gs.checked;Lo.setAttribute("aria-pressed",String(i)),Lo.textContent=i?"声音开":"声音关"}Lo&&gs&&(Lo.addEventListener("click",()=>{gs.checked=!gs.checked,gs.dispatchEvent(new Event("change",{bubbles:!0})),gs.dispatchEvent(new Event("input",{bubbles:!0})),al()}),gs.addEventListener("change",al),al());const Hd=document.getElementById("stageToolbar"),Mr=document.getElementById("tbCollapse");Hd&&Mr&&Mr.addEventListener("click",()=>{const i=Hd.classList.toggle("tb-collapsed");Mr.setAttribute("aria-expanded",String(!i)),Mr.title=i?"展开工具栏":"收起工具栏",Mr.setAttribute("aria-label",Mr.title)});
