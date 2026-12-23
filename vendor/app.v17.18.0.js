/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var ud=1,Qd=2,Ei=3,Xi=0,vn=1,ti=2;var dd=0,us=1,mt=2;var ir=100;var Yl=204,Zl=205;var pd=0,$d=1,ep=2,Vi=0,tp=1,Qc=2,np=3,ip=4,rp=5,sp=6;var fd=300,qr=301,Yr=302,Jl=303,Kl=304,Fo=306,Xs=1e3,wi=1001,Ql=1002,xn=1003,Ph=1004;var hl=1005;var Nn=1006,ap=1007;var Zr=1008;var ar=1009;var $c=1012,md=1013,Hi=1014,Gi=1015,Qn=1016,gd=1017,vd=1018,or=1020;var ci=1023;var lr=1026,Jr=1027;var yd=1029;var _d=1031,xd=1033,ul=33776,dl=33777,pl=33778,fl=33779,Lh=35840,Ih=35841,Uh=35842,Dh=35843,Md=36196,Nh=37492,Oh=37496,Bh=37808,Fh=37809,zh=37810,Hh=37811,Gh=37812,kh=37813,Vh=37814,Wh=37815,Xh=37816,jh=37817,qh=37818,Yh=37819,Zh=37820,Jh=37821,ml=36492,Kh=36494,Qh=36495;var $h=36284,eu=36285,tu=36286;var so=2300,ao=2301,gl=2302,nu=2400,iu=2401,ru=2402;var bd=3e3,cr=3001;var hi="",Ht="srgb",Ai="srgb-linear",eh="display-p3",zo="display-p3-linear",oo="linear",Ft="srgb",lo="rec709",co="p3";var br=7680;var $l=35044,ni=35048;var su="300 es",ec=1035,Kr=2e3,ho=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,Wr=Math.PI/180,Qr=180/Math.PI;function di(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(mn[255&s]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[255&e]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[63&t|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[255&n]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function on(s,e,t){return Math.max(e,Math.min(t,s))}function tc(s,e){return(s%e+e)%e}function zs(s,e,t){return(1-t)*s+t*e}function nc(s){return(s&s-1)==0&&s!==0}function uo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Qt={DEG2RAD:Wr,RAD2DEG:Qr,generateUUID:di,clamp:on,euclideanModulo:tc,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:zs,damp:function(s,e,t,n){return zs(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(tc(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(au=s);let e=au+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*Wr},radToDeg:function(s){return s*Qr},isPowerOfTwo:nc,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:uo,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),u=a((e+n)/2),p=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*p,l*d,o*h);break;case"YZY":s.set(l*d,o*u,l*p,o*h);break;case"ZXZ":s.set(l*p,l*d,o*u,o*h);break;case"XZX":s.set(o*u,l*_,l*f,o*h);break;case"YXY":s.set(l*f,o*u,l*_,o*h);break;case"ZYZ":s.set(l*_,l*f,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Dt,denormalize:ui},Ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class s{constructor(e,t,n,i,r,a,o,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,h)}set(e,t,n,i,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],p=n[7],d=n[2],f=n[5],_=n[8],M=i[0],g=i[3],S=i[6],y=i[1],x=i[4],D=i[7],B=i[2],L=i[5],F=i[8];return r[0]=a*M+o*y+l*B,r[3]=a*g+o*x+l*L,r[6]=a*S+o*D+l*F,r[1]=h*M+u*y+p*B,r[4]=h*g+u*x+p*L,r[7]=h*S+u*D+p*F,r[2]=d*M+f*y+_*B,r[5]=d*g+f*x+_*L,r[8]=d*S+f*D+_*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*r*u+n*o*l+i*r*h-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],p=u*a-o*h,d=o*l-u*r,f=h*r-a*l,_=t*p+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=p*M,e[1]=(i*h-u*n)*M,e[2]=(o*n-i*a)*M,e[3]=d*M,e[4]=(u*t-i*l)*M,e[5]=(i*r-o*t)*M,e[6]=f*M,e[7]=(n*l-h*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-i*h,i*l,-i*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new Mt;function Sd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function op(){let s=po("canvas");return s.style.display="block",s}var ou={};function Hs(s){s in ou||(ou[s]=!0,console.warn(s))}var lu=new Mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cu=new Mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sa={[Ai]:{transfer:oo,primaries:lo,toReference:s=>s,fromReference:s=>s},[Ht]:{transfer:Ft,primaries:lo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[zo]:{transfer:oo,primaries:co,toReference:s=>s.applyMatrix3(cu),fromReference:s=>s.applyMatrix3(lu)},[eh]:{transfer:Ft,primaries:co,toReference:s=>s.convertSRGBToLinear().applyMatrix3(cu),fromReference:s=>s.applyMatrix3(lu).convertLinearToSRGB()}},lp=new Set([Ai,zo]),Nt={enabled:!0,_workingColorSpace:Ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!lp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Sa[e].toReference;return(0,Sa[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Sa[s].primaries},getTransfer:function(s){return s===hi?oo:Sa[s].transfer}};function Xr(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function yl(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Sr,fo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sr===void 0&&(Sr=po("canvas")),Sr.width=e.width,Sr.height=e.height;let n=Sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*Xr(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Xr(t[n]/255)):t[n]=Xr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=di(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_l(i[a].image)):r.push(_l(i[a]))}else r=_l(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,An=class s extends ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,l=1009,h=s.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=di(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===cr?Ht:hi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ht?cr:bd}set encoding(e){Hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===cr?Ht:hi}};An.DEFAULT_IMAGE=null,An.DEFAULT_MAPPING=fd,An.DEFAULT_ANISOTROPY=1;var Ut=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,h=l[0],u=l[4],p=l[8],d=l[1],f=l[5],_=l[9],M=l[2],g=l[6],S=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+M)<.1&&Math.abs(_+g)<.1&&Math.abs(h+f+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,D=(f+1)/2,B=(S+1)/2,L=(u+d)/4,F=(p+M)/4,j=(_+g)/4;return x>D&&x>B?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=L/n,r=F/n):D>B?D<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(D),n=L/i,r=j/i):B<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(B),n=F/r,i=j/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(p-M)*(p-M)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(p-M)/y,this.z=(d-u)/y,this.w=Math.acos((h+f+S-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Hs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===cr?Ht:hi),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new An(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends An{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rc=class extends An{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],h=n[i+1],u=n[i+2],p=n[i+3],d=r[a+0],f=r[a+1],_=r[a+2],M=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=h,e[t+2]=u,void(e[t+3]=p);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=_,void(e[t+3]=M);if(p!==M||l!==d||h!==f||u!==_){let g=1-o,S=l*d+h*f+u*_+p*M,y=S>=0?1:-1,x=1-S*S;if(x>Number.EPSILON){let B=Math.sqrt(x),L=Math.atan2(B,S*y);g=Math.sin(g*L)/B,o=Math.sin(o*L)/B}let D=o*y;if(l=l*g+d*D,h=h*g+f*D,u=u*g+_*D,p=p*g+M*D,g===1-o){let B=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=B,h*=B,u*=B,p*=B}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],h=n[i+2],u=n[i+3],p=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+u*p+l*f-h*d,e[t+1]=l*_+u*d+h*p-o*f,e[t+2]=h*_+u*f+o*d-l*p,e[t+3]=u*_-o*p-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(i/2),p=o(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*p+h*f*_,this._y=h*f*p-d*u*_,this._z=h*u*_+d*f*p,this._w=h*u*p-d*f*_;break;case"YXZ":this._x=d*u*p+h*f*_,this._y=h*f*p-d*u*_,this._z=h*u*_-d*f*p,this._w=h*u*p+d*f*_;break;case"ZXY":this._x=d*u*p-h*f*_,this._y=h*f*p+d*u*_,this._z=h*u*_+d*f*p,this._w=h*u*p-d*f*_;break;case"ZYX":this._x=d*u*p-h*f*_,this._y=h*f*p+d*u*_,this._z=h*u*_-d*f*p,this._w=h*u*p+d*f*_;break;case"YZX":this._x=d*u*p+h*f*_,this._y=h*f*p+d*u*_,this._z=h*u*_-d*f*p,this._w=h*u*p-d*f*_;break;case"XZY":this._x=d*u*p-h*f*_,this._y=h*f*p-d*u*_,this._z=h*u*_+d*f*p,this._w=h*u*p+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-h)*f,this._z=(a-i)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+h)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-h)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-i)/f,this._x=(r+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+i*h-r*l,this._y=i*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-i*o,this._w=a*u-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),p=Math.sin((1-t)*u)/h,d=Math.sin(t*u)/h;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=i*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*i-o*n),u=2*(o*t-r*i),p=2*(r*n-a*t);return this.x=t+l*h+a*p-o*u,this.y=n+l*u+o*h-r*p,this.z=i+l*p+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new P,hu=new On,$n=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Ta.subVectors(this.max,Rs),Er.subVectors(e.a,Rs),Tr.subVectors(e.b,Rs),wr.subVectors(e.c,Rs),Ni.subVectors(Tr,Er),Oi.subVectors(wr,Tr),Qi.subVectors(Er,wr);let t=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-Qi.y,Qi.x,0];return!!Ml(t,Er,Tr,wr,Ta)&&(t=[1,0,0,0,1,0,0,0,1],!!Ml(t,Er,Tr,wr,Ta)&&(wa.crossVectors(Ni,Oi),t=[wa.x,wa.y,wa.z],Ml(t,Er,Tr,wr,Ta)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,Ea=new $n,Er=new P,Tr=new P,wr=new P,Ni=new P,Oi=new P,Qi=new P,Rs=new P,Ta=new P,wa=new P,$i=new P;function Ml(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$i.fromArray(s,r);let o=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),l=e.dot($i),h=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var up=new $n,Cs=new P,bl=new P,ei=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(bl)),this.expandByPoint(Cs.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new P,Sl=new P,Aa=new P,Bi=new P,El=new P,Ra=new P,Tl=new P,$r=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sl.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Sl);let r=.5*e.distanceTo(t),a=-this.direction.dot(Aa),o=Bi.dot(this.direction),l=-Bi.dot(Aa),h=Bi.lengthSq(),u=Math.abs(1-a*a),p,d,f,_;if(u>0)if(p=a*l-o,d=a*o-l,_=r*u,p>=0)if(d>=-_)if(d<=_){let M=1/u;p*=M,d*=M,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+h}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+h;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+h;else d<=-_?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+h):d<=_?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+h);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Sl).addScaledVector(Aa,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,i=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,i=(e.min.x-d.x)*h),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){El.subVectors(t,e),Ra.subVectors(n,e),Tl.crossVectors(El,Ra);let a,o=this.direction.dot(Tl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Bi.subVectors(this.origin,e);let l=a*this.direction.dot(Ra.crossVectors(Bi,Ra));if(l<0)return null;let h=a*this.direction.dot(El.cross(Bi));if(h<0||l+h>o)return null;let u=-a*Bi.dot(Tl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class s{constructor(e,t,n,i,r,a,o,l,h,u,p,d,f,_,M,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,h,u,p,d,f,_,M,g)}set(e,t,n,i,r,a,o,l,h,u,p,d,f,_,M,g){let S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=i,S[1]=r,S[5]=a,S[9]=o,S[13]=l,S[2]=h,S[6]=u,S[10]=p,S[14]=d,S[3]=f,S[7]=_,S[11]=M,S[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*p,_=o*u,M=o*p;t[0]=l*u,t[4]=-l*p,t[8]=h,t[1]=f+_*h,t[5]=d-M*h,t[9]=-o*l,t[2]=M-d*h,t[6]=_+f*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*p,_=h*u,M=h*p;t[0]=d+M*o,t[4]=_*o-f,t[8]=a*h,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*p,_=h*u,M=h*p;t[0]=d-M*o,t[4]=-a*p,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=M-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*p,_=o*u,M=o*p;t[0]=l*u,t[4]=_*h-f,t[8]=d*h+M,t[1]=l*p,t[5]=M*h+d,t[9]=f*h-_,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*h,_=o*l,M=o*h;t[0]=l*u,t[4]=M-d*p,t[8]=_*p+f,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=f*p+_,t[10]=d-M*p}else if(e.order==="XZY"){let d=a*l,f=a*h,_=o*l,M=o*h;t[0]=l*u,t[4]=-p,t[8]=h*u,t[1]=d*p+M,t[5]=a*u,t[9]=f*p-_,t[2]=_*p-f,t[6]=o*u,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,pp)}lookAt(e,t,n){let i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Fi.crossVectors(n,Un),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Fi.crossVectors(n,Un)),Fi.normalize(),Ca.crossVectors(Un,Fi),i[0]=Fi.x,i[4]=Ca.x,i[8]=Un.x,i[1]=Fi.y,i[5]=Ca.y,i[9]=Un.y,i[2]=Fi.z,i[6]=Ca.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],p=n[5],d=n[9],f=n[13],_=n[2],M=n[6],g=n[10],S=n[14],y=n[3],x=n[7],D=n[11],B=n[15],L=i[0],F=i[4],j=i[8],k=i[12],J=i[1],le=i[5],G=i[9],ie=i[13],ae=i[2],be=i[6],Oe=i[10],_e=i[14],ce=i[3],Me=i[7],ee=i[11],he=i[15];return r[0]=a*L+o*J+l*ae+h*ce,r[4]=a*F+o*le+l*be+h*Me,r[8]=a*j+o*G+l*Oe+h*ee,r[12]=a*k+o*ie+l*_e+h*he,r[1]=u*L+p*J+d*ae+f*ce,r[5]=u*F+p*le+d*be+f*Me,r[9]=u*j+p*G+d*Oe+f*ee,r[13]=u*k+p*ie+d*_e+f*he,r[2]=_*L+M*J+g*ae+S*ce,r[6]=_*F+M*le+g*be+S*Me,r[10]=_*j+M*G+g*Oe+S*ee,r[14]=_*k+M*ie+g*_e+S*he,r[3]=y*L+x*J+D*ae+B*ce,r[7]=y*F+x*le+D*be+B*Me,r[11]=y*j+x*G+D*Oe+B*ee,r[15]=y*k+x*ie+D*_e+B*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],p=e[6],d=e[10],f=e[14];return e[3]*(+r*l*p-i*h*p-r*o*d+n*h*d+i*o*f-n*l*f)+e[7]*(+t*l*f-t*h*d+r*a*d-i*a*f+i*h*u-r*l*u)+e[11]*(+t*h*p-t*o*f-r*a*p+n*a*f+r*o*u-n*h*u)+e[15]*(-i*o*u-t*l*p+t*o*d+i*a*p-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],p=e[9],d=e[10],f=e[11],_=e[12],M=e[13],g=e[14],S=e[15],y=p*g*h-M*d*h+M*l*f-o*g*f-p*l*S+o*d*S,x=_*d*h-u*g*h-_*l*f+a*g*f+u*l*S-a*d*S,D=u*M*h-_*p*h+_*o*f-a*M*f-u*o*S+a*p*S,B=_*p*l-u*M*l-_*o*d+a*M*d+u*o*g-a*p*g,L=t*y+n*x+i*D+r*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=y*F,e[1]=(M*d*r-p*g*r-M*i*f+n*g*f+p*i*S-n*d*S)*F,e[2]=(o*g*r-M*l*r+M*i*h-n*g*h-o*i*S+n*l*S)*F,e[3]=(p*l*r-o*d*r-p*i*h+n*d*h+o*i*f-n*l*f)*F,e[4]=x*F,e[5]=(u*g*r-_*d*r+_*i*f-t*g*f-u*i*S+t*d*S)*F,e[6]=(_*l*r-a*g*r-_*i*h+t*g*h+a*i*S-t*l*S)*F,e[7]=(a*d*r-u*l*r+u*i*h-t*d*h-a*i*f+t*l*f)*F,e[8]=D*F,e[9]=(_*p*r-u*M*r-_*n*f+t*M*f+u*n*S-t*p*S)*F,e[10]=(a*M*r-_*o*r+_*n*h-t*M*h-a*n*S+t*o*S)*F,e[11]=(u*o*r-a*p*r-u*n*h+t*p*h+a*n*f-t*o*f)*F,e[12]=B*F,e[13]=(u*M*i-_*p*i+_*n*d-t*M*d-u*n*g+t*p*g)*F,e[14]=(_*o*i-a*M*i-_*n*l+t*M*l+a*n*g-t*o*g)*F,e[15]=(a*p*i-u*o*i+u*n*l-t*p*l-a*n*d+t*o*d)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,u*o+n,u*l-i*a,0,h*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,u=a+a,p=o+o,d=r*h,f=r*u,_=r*p,M=a*u,g=a*p,S=o*p,y=l*h,x=l*u,D=l*p,B=n.x,L=n.y,F=n.z;return i[0]=(1-(M+S))*B,i[1]=(f+D)*B,i[2]=(_-x)*B,i[3]=0,i[4]=(f-D)*L,i[5]=(1-(d+S))*L,i[6]=(g+y)*L,i[7]=0,i[8]=(_+x)*F,i[9]=(g-y)*F,i[10]=(1-(d+M))*F,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ar.set(i[0],i[1],i[2]).length(),a=Ar.set(i[4],i[5],i[6]).length(),o=Ar.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);let l=1/r,h=1/a,u=1/o;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2e3){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),p=(t+e)/(t-e),d=(n+i)/(n-i),f,_;if(o===Kr)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else{if(o!==ho)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),_=-a*r/(a-r)}return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3){let l=this.elements,h=1/(t-e),u=1/(n-i),p=1/(a-r),d=(t+e)*h,f=(n+i)*u,_,M;if(o===Kr)_=(a+r)*p,M=-2*p;else{if(o!==ho)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=r*p,M=-1*p}return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new P,Zn=new yt,dp=new P(0,0,0),pp=new P(1,1,1),Fi=new P,Ca=new P,Un=new P,uu=new yt,du=new On,vo=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],u=i[9],p=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vo.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},fp=0,pu=new P,Rr=new On,Mi=new yt,Pa=new P,Ps=new P,mp=new P,gp=new On,fu=new P(1,0,0),mu=new P(0,1,0),gu=new P(0,0,1),vp={type:"added"},yp={type:"removed"},Wt=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new vo,n=new On,i=new P(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new Mt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(fu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ps,Pa,this.up):Mi.lookAt(Pa,Ps,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),Rr.setFromRotationMatrix(Mi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(vp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Wt.DEFAULT_UP=new P(0,1,0),Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new P,bi=new P,wl=new P,Si=new P,Cr=new P,Pr=new P,vu=new P,Al=new P,Rl=new P,Cl=new P,La=!1,ki=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Jn.subVectors(i,t),bi.subVectors(n,t),wl.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(bi),l=Jn.dot(wl),h=bi.dot(bi),u=bi.dot(wl),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(h*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getUV(e,t,n,i,r,a,o,l){return La===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),La=!0),this.getInterpolation(e,t,n,i,r,a,o,l)}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),bi.subVectors(e,t),Jn.cross(bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),.5*Jn.cross(bi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return La===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),La=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Cr.subVectors(i,n),Pr.subVectors(r,n),Al.subVectors(e,n);let l=Cr.dot(Al),h=Pr.dot(Al);if(l<=0&&h<=0)return t.copy(n);Rl.subVectors(e,i);let u=Cr.dot(Rl),p=Pr.dot(Rl);if(u>=0&&p<=u)return t.copy(i);let d=l*p-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Cr,a);Cl.subVectors(e,r);let f=Cr.dot(Cl),_=Pr.dot(Cl);if(_>=0&&f<=_)return t.copy(r);let M=f*h-l*_;if(M<=0&&h>=0&&_<=0)return o=h/(h-_),t.copy(n).addScaledVector(Pr,o);let g=u*_-f*p;if(g<=0&&p-u>=0&&f-_>=0)return vu.subVectors(r,i),o=(p-u)/(p-u+(f-_)),t.copy(i).addScaledVector(vu,o);let S=1/(g+M+d);return a=M*S,o=d*S,t.copy(n).addScaledVector(Cr,a).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Pl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Nt.workingColorSpace){if(e=tc(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pl(a,r,e+1/3),this.g=Pl(a,r,e),this.b=Pl(a,r,e-1/3)}return Nt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}copyLinearToSRGB(e){return this.r=yl(e.r),this.g=yl(e.g),this.b=yl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Nt.fromWorkingColorSpace(gn.copy(this),e),65536*Math.round(on(255*gn.r,0,255))+256*Math.round(on(255*gn.g,0,255))+Math.round(on(255*gn.b,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,r=gn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-r)/p+(i<r?6:0);break;case i:l=(r-n)/p+2;break;case r:l=(n-i)/p+4}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Ht){Nt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ia);let n=zs(zi.h,Ia.h,t),i=zs(zi.s,Ia.s,t),r=zs(zi.l,Ia.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new je;je.NAMES=Ed;var _p=0,pi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=di(),this.name="",this.type="Material",this.blending=1,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Zl&&(n.blendDst=this.blendDst),this.blendEquation!==ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xm=xp();function xp(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):h<-14?(n[l]=1024>>-h-14,n[256|l]=1024>>-h-14|32768,i[l]=-h-1,i[256|l]=-h-1):h<=15?(n[l]=h+15<<10,n[256|l]=h+15<<10|32768,i[l]=13,i[256|l]=13):h<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(8388608&h)==0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}var Jt=new P,Ua=new Ee,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var _o=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Mp=0,Vn=new yt,Ll=new Wt,Lr=new P,Dn=new $n,Ls=new $n,an=new P,xt=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?xo:_o)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Dn.min,Ls.min),Dn.expandByPoint(an),an.addVectors(Dn.max,Ls.max),Dn.expandByPoint(an)):(Dn.expandByPoint(Ls.min),Dn.expandByPoint(Ls.max))}Dn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)an.fromBufferAttribute(o,h),l&&(Lr.fromBufferAttribute(e,h),an.add(Lr)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],u=[];for(let J=0;J<o;J++)h[J]=new P,u[J]=new P;let p=new P,d=new P,f=new P,_=new Ee,M=new Ee,g=new Ee,S=new P,y=new P;function x(J,le,G){p.fromArray(i,3*J),d.fromArray(i,3*le),f.fromArray(i,3*G),_.fromArray(a,2*J),M.fromArray(a,2*le),g.fromArray(a,2*G),d.sub(p),f.sub(p),M.sub(_),g.sub(_);let ie=1/(M.x*g.y-g.x*M.y);isFinite(ie)&&(S.copy(d).multiplyScalar(g.y).addScaledVector(f,-M.y).multiplyScalar(ie),y.copy(f).multiplyScalar(M.x).addScaledVector(d,-g.x).multiplyScalar(ie),h[J].add(S),h[le].add(S),h[G].add(S),u[J].add(y),u[le].add(y),u[G].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:n.length}]);for(let J=0,le=D.length;J<le;++J){let G=D[J],ie=G.start;for(let ae=ie,be=ie+G.count;ae<be;ae+=3)x(n[ae+0],n[ae+1],n[ae+2])}let B=new P,L=new P,F=new P,j=new P;function k(J){F.fromArray(r,3*J),j.copy(F);let le=h[J];B.copy(le),B.sub(F.multiplyScalar(F.dot(le))).normalize(),L.crossVectors(j,le);let G=L.dot(u[J])<0?-1:1;l[4*J]=B.x,l[4*J+1]=B.y,l[4*J+2]=B.z,l[4*J+3]=G}for(let J=0,le=D.length;J<le;++J){let G=D[J],ie=G.start;for(let ae=ie,be=ie+G.count;ae<be;ae+=3)k(n[ae+0]),k(n[ae+1]),k(n[ae+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,h=new P,u=new P,p=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),M=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),u.subVectors(a,r),p.subVectors(i,r),u.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(i,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,p=o.normalized,d=new h.constructor(l.length*u),f=0,_=0;for(let M=0,g=l.length;M<g;M++){f=o.isInterleavedBufferAttribute?l[M]*o.data.stride+o.offset:l[M]*u;for(let S=0;S<u;S++)d[_++]=h[f++]}return new _t(d,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,p=h.length;u<p;u++){let d=e(h[u],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,d=h.length;p<d;p++){let f=h[p];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let u=i[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],p=r[h];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new yt,er=new $r,Da=new ei,_u=new P,Ir=new P,Ur=new P,Dr=new P,Il=new P,Na=new P,Oa=new Ee,Ba=new Ee,Fa=new Ee,xu=new P,Mu=new P,bu=new P,za=new P,Ha=new P,lt=class extends Wt{constructor(e=new xt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],p=r[l];u!==0&&(Il.fromBufferAttribute(p,e),a?Na.addScaledVector(Il,u):Na.addScaledVector(Il.sub(t),u))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),er.copy(e.ray).recast(e.near),Da.containsPoint(er.origin)===!1&&(er.intersectSphere(Da,_u)===null||er.origin.distanceToSquared(_u)>(e.far-e.near)**2))return;yu.copy(r).invert(),er.copy(e.ray).applyMatrix4(yu),n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,er)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let g=d[_],S=a[g.materialIndex];for(let y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));y<x;y+=3)i=Ga(this,S,e,n,h,u,p,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let _=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);_<M;_+=3)i=Ga(this,a,e,n,h,u,p,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let g=d[_],S=a[g.materialIndex];for(let y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));y<x;y+=3)i=Ga(this,S,e,n,h,u,p,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let _=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);_<M;_+=3)i=Ga(this,a,e,n,h,u,p,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}};function Ga(s,e,t,n,i,r,a,o,l,h){s.getVertexPosition(o,Ir),s.getVertexPosition(l,Ur),s.getVertexPosition(h,Dr);let u=(function(p,d,f,_,M,g,S,y){let x;if(x=d.side===vn?_.intersectTriangle(S,g,M,!0,y):_.intersectTriangle(M,g,S,d.side===Xi,y),x===null)return null;Ha.copy(y),Ha.applyMatrix4(p.matrixWorld);let D=f.ray.origin.distanceTo(Ha);return D<f.near||D>f.far?null:{distance:D,point:Ha.clone(),object:p}})(s,e,t,n,Ir,Ur,Dr,za);if(u){i&&(Oa.fromBufferAttribute(i,o),Ba.fromBufferAttribute(i,l),Fa.fromBufferAttribute(i,h),u.uv=ki.getInterpolation(za,Ir,Ur,Dr,Oa,Ba,Fa,new Ee)),r&&(Oa.fromBufferAttribute(r,o),Ba.fromBufferAttribute(r,l),Fa.fromBufferAttribute(r,h),u.uv1=ki.getInterpolation(za,Ir,Ur,Dr,Oa,Ba,Fa,new Ee),u.uv2=u.uv1),a&&(xu.fromBufferAttribute(a,o),Mu.fromBufferAttribute(a,l),bu.fromBufferAttribute(a,h),u.normal=ki.getInterpolation(za,Ir,Ur,Dr,xu,Mu,bu,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new P,materialIndex:0};ki.getNormal(Ir,Ur,Dr,p.normal),u.face=p}return u}var Bn=class s extends xt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],p=[],d=0,f=0;function _(M,g,S,y,x,D,B,L,F,j,k){let J=D/F,le=B/j,G=D/2,ie=B/2,ae=L/2,be=F+1,Oe=j+1,_e=0,ce=0,Me=new P;for(let ee=0;ee<Oe;ee++){let he=ee*le-ie;for(let Be=0;Be<be;Be++){let U=Be*J-G;Me[M]=U*y,Me[g]=he*x,Me[S]=ae,h.push(Me.x,Me.y,Me.z),Me[M]=0,Me[g]=0,Me[S]=L>0?1:-1,u.push(Me.x,Me.y,Me.z),p.push(Be/F),p.push(1-ee/j),_e+=1}}for(let ee=0;ee<j;ee++)for(let he=0;he<F;he++){let Be=d+he+be*ee,U=d+he+be*(ee+1),I=d+(he+1)+be*(ee+1),K=d+(he+1)+be*ee;l.push(Be,U,K),l.push(U,I,K),ce+=6}o.addGroup(f,ce,k),f+=ce,d+=_e}_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=es(s[t]);for(let i in n)e[i]=n[i]}return e}function Td(s){return s.getRenderTarget()===null?s.outputColorSpace:Nt.workingColorSpace}var ds={clone:es,merge:_n},Kt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},js=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Kr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dn=class extends js{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Qr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Wr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Qr*Math.atan(Math.tan(.5*Wr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Wr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,sc=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(Nr,1,e,t);i.layers=this.layers,this.add(i);let r=new dn(Nr,1,e,t);r.layers=this.layers,this.add(r);let a=new dn(Nr,1,e,t);a.layers=this.layers,this.add(a);let o=new dn(Nr,1,e,t);o.layers=this.layers,this.add(o);let l=new dn(Nr,1,e,t);l.layers=this.layers,this.add(l);let h=new dn(Nr,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Kr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ho)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(p,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Mo=class extends An{constructor(e,t,n,i,r,a,o,l,h,u){super(e=e!==void 0?e:[],t=t!==void 0?t:qr,n,i,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Hs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===cr?Ht:hi),this.texture=new Mo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bn(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:0});r.uniforms.tEquirect.value=t;let a=new lt(i,r),o=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Nn),new sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Ul=new P,bp=new P,Sp=new Mt,Ti=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ul.subVectors(n,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),i=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new ei,ka=new P,ts=class{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],h=i[4],u=i[5],p=i[6],d=i[7],f=i[8],_=i[9],M=i[10],g=i[11],S=i[12],y=i[13],x=i[14],D=i[15];if(n[0].setComponents(l-r,d-h,g-f,D-S).normalize(),n[1].setComponents(l+r,d+h,g+f,D+S).normalize(),n[2].setComponents(l+a,d+u,g+_,D+y).normalize(),n[3].setComponents(l-a,d-u,g-_,D-y).normalize(),n[4].setComponents(l-o,d-p,g-M,D-x).normalize(),t===Kr)n[5].setComponents(l+o,d+p,g+M,D+x).normalize();else{if(t!==ho)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,M,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){return tr.center.set(0,0,0),tr.radius=.7071067811865476,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ka.x=i.normal.x>0?e.max.x:e.min.x,ka.y=i.normal.y>0?e.max.y:e.min.y,ka.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ep(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let h=o.array,u=o.usage,p=h.byteLength,d=s.createBuffer(),f;if(s.bindBuffer(l,d),s.bufferData(l,h,u),o.onUploadCallback(),h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=s.HALF_FLOAT}else f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else{if(!(h instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);f=s.UNSIGNED_BYTE}return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}})(i,r));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,h){let u=l.array,p=l._updateRange,d=l.updateRanges;if(s.bindBuffer(h,o),p.count===-1&&d.length===0&&s.bufferSubData(h,0,u),d.length!==0){for(let f=0,_=d.length;f<_;f++){let M=d[f];t?s.bufferSubData(h,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count):s.bufferSubData(h,M.start*u.BYTES_PER_ELEMENT,u.subarray(M.start,M.start+M.count))}l.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):s.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(a.buffer,i,r),a.version=i.version}}}}var Wn=class s extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),h=o+1,u=l+1,p=e/o,d=t/l,f=[],_=[],M=[],g=[];for(let S=0;S<u;S++){let y=S*d-a;for(let x=0;x<h;x++){let D=x*p-r;_.push(D,-y,0),M.push(0,0,1),g.push(x/o),g.push(1-S/l)}}for(let S=0;S<l;S++)for(let y=0;y<o;y++){let x=y+h*S,D=y+h*(S+1),B=y+1+h*(S+1),L=y+1+h*S;f.push(x,D,L),f.push(D,B,L)}this.setIndex(f),this.setAttribute("position",new tt(_,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ft={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},Ue={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},li={basic:{uniforms:_n([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:_n([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:_n([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:_n([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:_n([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:_n([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:_n([Ue.points,Ue.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:_n([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:_n([Ue.common,Ue.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:_n([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:_n([Ue.sprite,Ue.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:_n([Ue.common,Ue.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:_n([Ue.lights,Ue.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};li.physical={uniforms:_n([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Va={r:0,b:0,g:0};function Tp(s,e,t,n,i,r,a){let o=new je(0),l,h,u=r===!0?0:1,p=null,d=0,f=null;function _(M,g){M.getRGB(Va,Td(s)),n.buffers.color.setClear(Va.r,Va.g,Va.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(M,g=1){o.set(M),u=g,_(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,_(o,u)},render:function(M,g){let S=!1,y=g.isScene===!0?g.background:null;y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,u):y&&y.isColor&&(_(y,1),S=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Fo)?(h===void 0&&(h=new lt(new Bn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:es(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,B,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Ft,p===y&&d===y.version&&f===s.toneMapping||(h.material.needsUpdate=!0,p=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new lt(new Wn(2,2),new Kt({name:"BackgroundMaterial",uniforms:es(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),p===y&&d===y.version&&f===s.toneMapping||(l.material.needsUpdate=!0,p=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}}}function wp(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=f(null),h=l,u=!1;function p(B){return n.isWebGL2?s.bindVertexArray(B):r.bindVertexArrayOES(B)}function d(B){return n.isWebGL2?s.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function f(B){let L=[],F=[],j=[];for(let k=0;k<i;k++)L[k]=0,F[k]=0,j[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:j,object:B,attributes:{},index:null}}function _(){let B=h.newAttributes;for(let L=0,F=B.length;L<F;L++)B[L]=0}function M(B){g(B,0)}function g(B,L){let F=h.newAttributes,j=h.enabledAttributes,k=h.attributeDivisors;F[B]=1,j[B]===0&&(s.enableVertexAttribArray(B),j[B]=1),k[B]!==L&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,L),k[B]=L)}function S(){let B=h.newAttributes,L=h.enabledAttributes;for(let F=0,j=L.length;F<j;F++)L[F]!==B[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function y(B,L,F,j,k,J,le){le===!0?s.vertexAttribIPointer(B,L,F,k,J):s.vertexAttribPointer(B,L,F,j,k,J)}function x(){D(),u=!0,h!==l&&(h=l,p(h.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(B,L,F,j,k){let J=!1;if(a){let le=(function(G,ie,ae){let be=ae.wireframe===!0,Oe=o[G.id];Oe===void 0&&(Oe={},o[G.id]=Oe);let _e=Oe[ie.id];_e===void 0&&(_e={},Oe[ie.id]=_e);let ce=_e[be];return ce===void 0&&(ce=f(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),_e[be]=ce),ce})(j,F,L);h!==le&&(h=le,p(h.object)),J=(function(G,ie,ae,be){let Oe=h.attributes,_e=ie.attributes,ce=0,Me=ae.getAttributes();for(let ee in Me)if(Me[ee].location>=0){let he=Oe[ee],Be=_e[ee];if(Be===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(Be=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(Be=G.instanceColor)),he===void 0||he.attribute!==Be||Be&&he.data!==Be.data)return!0;ce++}return h.attributesNum!==ce||h.index!==be})(B,j,F,k),J&&(function(G,ie,ae,be){let Oe={},_e=ie.attributes,ce=0,Me=ae.getAttributes();for(let ee in Me)if(Me[ee].location>=0){let he=_e[ee];he===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(he=G.instanceColor));let Be={};Be.attribute=he,he&&he.data&&(Be.data=he.data),Oe[ee]=Be,ce++}h.attributes=Oe,h.attributesNum=ce,h.index=be})(B,j,F,k)}else{let le=L.wireframe===!0;h.geometry===j.id&&h.program===F.id&&h.wireframe===le||(h.geometry=j.id,h.program=F.id,h.wireframe=le,J=!0)}k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(J||u)&&(u=!1,(function(le,G,ie,ae){if(n.isWebGL2===!1&&(le.isInstancedMesh||ae.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let be=ae.attributes,Oe=ie.getAttributes(),_e=G.defaultAttributeValues;for(let ce in Oe){let Me=Oe[ce];if(Me.location>=0){let ee=be[ce];if(ee===void 0&&(ce==="instanceMatrix"&&le.instanceMatrix&&(ee=le.instanceMatrix),ce==="instanceColor"&&le.instanceColor&&(ee=le.instanceColor)),ee!==void 0){let he=ee.normalized,Be=ee.itemSize,U=t.get(ee);if(U===void 0)continue;let I=U.buffer,K=U.type,ue=U.bytesPerElement,V=n.isWebGL2===!0&&(K===s.INT||K===s.UNSIGNED_INT||ee.gpuType===md);if(ee.isInterleavedBufferAttribute){let ne=ee.data,X=ne.stride,q=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let Q=0;Q<Me.locationSize;Q++)g(Me.location+Q,ne.meshPerAttribute);le.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Q=0;Q<Me.locationSize;Q++)M(Me.location+Q);s.bindBuffer(s.ARRAY_BUFFER,I);for(let Q=0;Q<Me.locationSize;Q++)y(Me.location+Q,Be/Me.locationSize,K,he,X*ue,(q+Be/Me.locationSize*Q)*ue,V)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<Me.locationSize;ne++)g(Me.location+ne,ee.meshPerAttribute);le.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<Me.locationSize;ne++)M(Me.location+ne);s.bindBuffer(s.ARRAY_BUFFER,I);for(let ne=0;ne<Me.locationSize;ne++)y(Me.location+ne,Be/Me.locationSize,K,he,Be*ue,Be/Me.locationSize*ne*ue,V)}}else if(_e!==void 0){let he=_e[ce];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(Me.location,he);break;case 3:s.vertexAttrib3fv(Me.location,he);break;case 4:s.vertexAttrib4fv(Me.location,he);break;default:s.vertexAttrib1fv(Me.location,he)}}}}S()})(B,L,F,j),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))},reset:x,resetDefaultState:D,dispose:function(){x();for(let B in o){let L=o[B];for(let F in L){let j=L[F];for(let k in j)d(j[k].object),delete j[k];delete L[F]}delete o[B]}},releaseStatesOfGeometry:function(B){if(o[B.id]===void 0)return;let L=o[B.id];for(let F in L){let j=L[F];for(let k in j)d(j[k].object),delete j[k];delete L[F]}delete o[B.id]},releaseStatesOfProgram:function(B){for(let L in o){let F=o[L];if(F[B.id]===void 0)continue;let j=F[B.id];for(let k in j)d(j[k].object),delete j[k];delete F[B.id]}},initAttributes:_,enableAttribute:M,disableUnusedAttributes:S}}function Ap(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){s.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,l){if(l===0)return;let h,u;if(i)h=s,u="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",h===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](r,a,o,l),t.update(o,r,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<l;u++)this.render(a[u],o[u]);else{h.multiDrawArraysWEBGL(r,a,0,o,0,l);let u=0;for(let p=0;p<l;p++)u+=o[p];t.update(u,r,1)}}}function Rp(s,e,t){let n;function i(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=r||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,x=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:f,maxAttributes:_,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:S,vertexTextures:y,floatFragmentTextures:x,floatVertexTextures:y&&x,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function Cp(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Ti,o=new Mt,l={value:null,needsUpdate:!1};function h(u,p,d,f){let _=u!==null?u.length:0,M=null;if(_!==0){if(M=l.value,f!==!0||M===null){let g=d+4*_,S=p.matrixWorldInverse;o.getNormalMatrix(S),(M===null||M.length<g)&&(M=new Float32Array(g));for(let y=0,x=d;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(M,x),M[x+3]=a.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,M}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||i;return i=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,_=u.clipIntersection,M=u.clipShadows,g=s.get(u);if(!i||f===null||f.length===0||r&&!M)r?h(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let S=r?0:n,y=4*S,x=g.clippingState||null;l.value=x,x=h(f,p,y,d);for(let D=0;D!==y;++D)x[D]=t[D];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}}}function Pp(s){let e=new WeakMap;function t(i,r){return r===Jl?i.mapping=qr:r===Kl&&(i.mapping=Yr),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===Jl||r===Kl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ac(a.height/2);return o.fromEquirectangularTexture(s,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ns=class extends js{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=[.125,.215,.35,.446,.526,.582],Is=20,Dl=new ns,Eu=new je,Nl=null,Ol=0,Bl=0,nr=(1+Math.sqrt(5))/2,Or=1/nr,Tu=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,nr,Or),new P(0,nr,-Or),new P(Or,0,nr),new P(-Or,0,nr),new P(nr,Or,0),new P(-nr,Or,0)],is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nl,Ol,Bl),e.scissorTest=!1,Wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Qn,format:ci,colorSpace:Ai,depthBuffer:!1},i=wu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],h=[],u=a,p=a-4+1+Su.length;for(let d=0;d<p;d++){let f=Math.pow(2,u);l.push(f);let _=1/f;d>a-4?_=Su[d-a+4-1]:d===0&&(_=0),h.push(_);let M=1/(f-2),g=-M,S=1+M,y=[g,g,S,g,S,S,g,g,S,S,g,S],x=6,D=6,B=3,L=2,F=1,j=new Float32Array(B*D*x),k=new Float32Array(L*D*x),J=new Float32Array(F*D*x);for(let G=0;G<x;G++){let ie=G%3*2/3-1,ae=G>2?0:-1,be=[ie,ae,0,ie+2/3,ae,0,ie+2/3,ae+1,0,ie,ae,0,ie+2/3,ae+1,0,ie,ae+1,0];j.set(be,B*D*G),k.set(y,L*D*G);let Oe=[G,G,G,G,G,G];J.set(Oe,F*D*G)}let le=new xt;le.setAttribute("position",new _t(j,B)),le.setAttribute("uv",new _t(k,L)),le.setAttribute("faceIndex",new _t(J,F)),o.push(le),u>4&&u--}return{lodPlanes:o,sizeLods:l,sigmas:h}})(r)),this._blurMaterial=(function(a,o,l){let h=new Float32Array(Is),u=new P(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:th(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Dl)}_sceneToCubeUV(e,t,n,i){let r=new dn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Eu),l.toneMapping=Vi,l.autoClear=!1;let p=new Zt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),d=new lt(new Bn,p),f=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,f=!0):(p.color.copy(Eu),f=!0);for(let M=0;M<6;M++){let g=M%3;g===0?(r.up.set(0,a[M],0),r.lookAt(o[M],0,0)):g===1?(r.up.set(0,0,a[M]),r.lookAt(0,o[M],0)):(r.up.set(0,a[M],0),r.lookAt(0,0,o[M]));let S=this._cubeSize;Wa(i,g*S,M>2?S:0,S,S),l.setRenderTarget(i),f&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qr||e.mapping===Yr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Wa(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Dl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Tu[(i-1)%Tu.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new lt(this._lodPlanes[i],h),p=h.uniforms,d=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,_=r/f,M=isFinite(r)?1+Math.floor(3*_):Is;M>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to 20`);let g=[],S=0;for(let D=0;D<Is;++D){let B=D/_,L=Math.exp(-B*B/2);g.push(L),D===0?S+=L:D<M&&(S+=2*L)}for(let D=0;D<g.length;D++)g[D]=g[D]/S;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=f,p.mipInt.value=y-n;let x=this._sizeLods[i];Wa(t,3*x*(i>y-4?i-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(u,Dl)}};function wu(s,e,t){let n=new Mn(s,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Au(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ru(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function Lp(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,a=r===Jl||r===Kl,o=r===qr||r===Yr;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new is(s)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(h){let u=0,p=6;for(let d=0;d<p;d++)h[d]!==void 0&&u++;return u===p})(l)){t===null&&(t=new is(s));let h=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,h),i.addEventListener("dispose",n),h.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Ip(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Up(s,e,t,n){let i={},r=new WeakMap;function a(l){let h=l.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let d=h.morphAttributes[p];for(let f=0,_=d.length;f<_;f++)e.remove(d[f])}h.removeEventListener("dispose",a),delete i[h.id];let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(l){let h=[],u=l.index,p=l.attributes.position,d=0;if(u!==null){let M=u.array;d=u.version;for(let g=0,S=M.length;g<S;g+=3){let y=M[g+0],x=M[g+1],D=M[g+2];h.push(y,x,x,D,D,y)}}else{if(p===void 0)return;{let M=p.array;d=p.version;for(let g=0,S=M.length/3-1;g<S;g+=3){let y=g+0,x=g+1,D=g+2;h.push(y,x,x,D,D,y)}}}let f=new(Sd(h)?xo:_o)(h,1);f.version=d;let _=r.get(l);_&&e.remove(_),r.set(l,f)}return{get:function(l,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h},update:function(l){let h=l.attributes;for(let p in h)e.update(h[p],s.ARRAY_BUFFER);let u=l.morphAttributes;for(let p in u){let d=u[p];for(let f=0,_=d.length;f<_;f++)e.update(d[f],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let h=r.get(l);if(h){let u=l.index;u!==null&&h.version<u.version&&o(l)}else o(l);return r.get(l)}}}function Dp(s,e,t,n){let i=n.isWebGL2,r,a,o;this.setMode=function(l){r=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,h){s.drawElements(r,h,a,l*o),t.update(h,r,1)},this.renderInstances=function(l,h,u){if(u===0)return;let p,d;if(i)p=s,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[d](r,h,a,l*o,u),t.update(h,r,u)},this.renderMultiDraw=function(l,h,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u;d++)this.render(l[d]/o,h[d]);else{p.multiDrawElementsWEBGL(r,h,0,a,l,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];t.update(d,r,1)}}}function Np(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Op(s,e){return s[0]-e[0]}function Bp(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Fp(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new Ut,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,h,u){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==f){let ie=function(){le.dispose(),r.delete(h),h.removeEventListener("dispose",ie)};_!==void 0&&_.texture.dispose();let S=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,D=h.morphAttributes.position||[],B=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],F=0;S===!0&&(F=1),y===!0&&(F=2),x===!0&&(F=3);let j=h.attributes.position.count*F,k=1;j>e.maxTextureSize&&(k=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);let J=new Float32Array(j*k*4*f),le=new go(J,j,k,f);le.type=Gi,le.needsUpdate=!0;let G=4*F;for(let ae=0;ae<f;ae++){let be=D[ae],Oe=B[ae],_e=L[ae],ce=j*k*4*ae;for(let Me=0;Me<be.count;Me++){let ee=Me*G;S===!0&&(a.fromBufferAttribute(be,Me),J[ce+ee+0]=a.x,J[ce+ee+1]=a.y,J[ce+ee+2]=a.z,J[ce+ee+3]=0),y===!0&&(a.fromBufferAttribute(Oe,Me),J[ce+ee+4]=a.x,J[ce+ee+5]=a.y,J[ce+ee+6]=a.z,J[ce+ee+7]=0),x===!0&&(a.fromBufferAttribute(_e,Me),J[ce+ee+8]=a.x,J[ce+ee+9]=a.y,J[ce+ee+10]=a.z,J[ce+ee+11]=_e.itemSize===4?a.w:1)}}_={count:f,texture:le,size:new Ee(j,k)},r.set(h,_),h.addEventListener("dispose",ie)}let M=0;for(let S=0;S<p.length;S++)M+=p[S];let g=h.morphTargetsRelative?1:1-M;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",p),u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let d=p===void 0?0:p.length,f=n[h.id];if(f===void 0||f.length!==d){f=[];for(let y=0;y<d;y++)f[y]=[y,0];n[h.id]=f}for(let y=0;y<d;y++){let x=f[y];x[0]=y,x[1]=p[y]}f.sort(Bp);for(let y=0;y<8;y++)y<d&&f[y][1]?(o[y][0]=f[y][0],o[y][1]=f[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Op);let _=h.morphAttributes.position,M=h.morphAttributes.normal,g=0;for(let y=0;y<8;y++){let x=o[y],D=x[0],B=x[1];D!==Number.MAX_SAFE_INTEGER&&B?(_&&h.getAttribute("morphTarget"+y)!==_[D]&&h.setAttribute("morphTarget"+y,_[D]),M&&h.getAttribute("morphNormal"+y)!==M[D]&&h.setAttribute("morphNormal"+y,M[D]),i[y]=B,g+=B):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),M&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),i[y]=0)}let S=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",S),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function zp(s,e,t,n){let i=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,h=e.get(a,l);if(i.get(h)!==o&&(e.update(h),i.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),i.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let u=a.skeleton;i.get(u)!==o&&(u.update(),i.set(u,o))}return h},dispose:function(){i=new WeakMap}}}var bo=class extends An{constructor(e,t,n,i,r,a,o,l,h,u){if((u=u!==void 0?u:lr)!==lr&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===lr&&(n=Hi),n===void 0&&u===Jr&&(n=or),super(null,i,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ad=new An,Rd=new bo(1,1);Rd.compareFunction=515;var Cd=new go,Pd=new rc,Ld=new Mo,Cu=[],Pu=[],Lu=new Float32Array(16),Iu=new Float32Array(9),Uu=new Float32Array(4);function ps(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Cu[i];if(r===void 0&&(r=new Float32Array(i),Cu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ho(s,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Hp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Gp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function kp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function Vp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function Wp(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Uu.set(n),s.uniformMatrix2fv(this.addr,!1,Uu),nn(t,n)}}function Xp(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Iu.set(n),s.uniformMatrix3fv(this.addr,!1,Iu),nn(t,n)}}function jp(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Lu.set(n),s.uniformMatrix4fv(this.addr,!1,Lu),nn(t,n)}}function qp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function Zp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function Jp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function Kp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function $p(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function ef(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function tf(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Rd:Ad;t.setTexture2D(e||r,i)}function nf(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pd,i)}function rf(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ld,i)}function sf(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cd,i)}function af(s,e){s.uniform1fv(this.addr,e)}function of(s,e){let t=ps(e,this.size,2);s.uniform2fv(this.addr,t)}function lf(s,e){let t=ps(e,this.size,3);s.uniform3fv(this.addr,t)}function cf(s,e){let t=ps(e,this.size,4);s.uniform4fv(this.addr,t)}function hf(s,e){let t=ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function uf(s,e){let t=ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function df(s,e){let t=ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pf(s,e){s.uniform1iv(this.addr,e)}function ff(s,e){s.uniform2iv(this.addr,e)}function mf(s,e){s.uniform3iv(this.addr,e)}function gf(s,e){s.uniform4iv(this.addr,e)}function vf(s,e){s.uniform1uiv(this.addr,e)}function yf(s,e){s.uniform2uiv(this.addr,e)}function _f(s,e){s.uniform3uiv(this.addr,e)}function xf(s,e){s.uniform4uiv(this.addr,e)}function Mf(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ad,r[a])}function bf(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Pd,r[a])}function Sf(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ld,r[a])}function Ef(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Cd,r[a])}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Hp;case 35664:return Gp;case 35665:return kp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return jp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return Jp;case 5125:return Kp;case 36294:return Qp;case 36295:return $p;case 36296:return ef;case 35678:case 36198:case 36298:case 36306:case 35682:return tf;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return rf;case 36289:case 36303:case 36311:case 36292:return sf}})(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return hf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return ff;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return yf;case 36295:return _f;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return Ef}})(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Du(s,e){s.seq.push(e),s.map[e.id]=e}function Tf(s,e,t){let n=s.name,i=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),a=Fl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o|=0),h===void 0||h==="["&&a+2===i){Du(t,h===void 0?new oc(o,s,e):new lc(o,s,e));break}{let u=t.map[o];u===void 0&&(u=new cc(o),Du(t,u)),t=u}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);Tf(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Nu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var wf=37297,Af=0;function Ou(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let h=o.split(`
`),u=[],p=Math.max(l-6,0),d=Math.min(l+6,h.length);for(let f=p;f<d;f++){let _=f+1;u.push(`${_===l?">":" "} ${_}: ${h[f]}`)}return u.join(`
`)})(s.getShaderSource(e),a)}return i}function Rf(s,e){let t=(function(n){let i=Nt.getPrimaries(Nt.workingColorSpace),r=Nt.getPrimaries(n),a;switch(i===r?a="":i===co&&r===lo?a="LinearDisplayP3ToLinearSRGB":i===lo&&r===co&&(a="LinearSRGBToLinearDisplayP3"),n){case Ai:case zo:return[a,"LinearTransferOETF"];case Ht:case eh:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Cf(s,e){let t;switch(e){case tp:t="Linear";break;case Qc:t="Reinhard";break;case np:t="OptimizedCineon";break;case ip:t="ACESFilmic";break;case sp:t="AgX";break;case rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Br(s){return s!==""}function Bu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pf=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(s){return s.replace(Pf,If)}var Lf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function If(s,e){let t=ft[e];if(t===void 0){let n=Lf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return hc(t)}var Uf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(s){return s.replace(Uf,Df)}function Df(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hu(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nf(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(G){let ie="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===ud?ie="SHADOWMAP_TYPE_PCF":G.shadowMapType===Qd?ie="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===Ei&&(ie="SHADOWMAP_TYPE_VSM"),ie})(t),h=(function(G){let ie="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case qr:case Yr:ie="ENVMAP_TYPE_CUBE";break;case Fo:ie="ENVMAP_TYPE_CUBE_UV"}return ie})(t),u=(function(G){let ie="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Yr&&(ie="ENVMAP_MODE_REFRACTION"),ie})(t),p=(function(G){let ie="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case pd:ie="ENVMAP_BLENDING_MULTIPLY";break;case $d:ie="ENVMAP_BLENDING_MIX";break;case ep:ie="ENVMAP_BLENDING_ADD"}return ie})(t),d=(function(G){let ie=G.envMapCubeUVHeight;if(ie===null)return null;let ae=Math.log2(ie)-2,be=1/ie;return{texelWidth:1/(3*Math.max(Math.pow(2,ae),112)),texelHeight:be,maxMip:ae}})(t),f=t.isWebGL2?"":(function(G){return[G.extensionDerivatives||G.envMapCubeUVHeight||G.bumpMap||G.normalMapTangentSpace||G.clearcoatNormalMap||G.flatShading||G.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(G.extensionFragDepth||G.logarithmicDepthBuffer)&&G.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",G.extensionDrawBuffers&&G.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(G.extensionShaderTextureLOD||G.envMap||G.transmission)&&G.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Br).join(`
`)})(t),_=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Br).join(`
`)})(t),M=(function(G){let ie=[];for(let ae in G){let be=G[ae];be!==!1&&ie.push("#define "+ae+" "+be)}return ie.join(`
`)})(r),g=i.createProgram(),S,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Br).join(`
`),S.length>0&&(S+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Br).join(`
`),y.length>0&&(y+=`
`)):(S=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),y=[f,Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Cf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Rf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=hc(a),a=Bu(a,t),a=Fu(a,t),o=hc(o),o=Bu(o,t),o=Fu(o,t),a=zu(a),o=zu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let D=x+S+a,B=x+y+o,L=Nu(i,i.VERTEX_SHADER,D),F=Nu(i,i.FRAGMENT_SHADER,B);function j(G){if(s.debug.checkShaderErrors){let ie=i.getProgramInfoLog(g).trim(),ae=i.getShaderInfoLog(L).trim(),be=i.getShaderInfoLog(F).trim(),Oe=!0,_e=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,L,F);else{let ce=Ou(i,L,"vertex"),Me=Ou(i,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+ce+`
`+Me)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):ae!==""&&be!==""||(_e=!1);_e&&(G.diagnostics={runnable:Oe,programLog:ie,vertexShader:{log:ae,prefix:S},fragmentShader:{log:be,prefix:y}})}i.deleteShader(L),i.deleteShader(F),k=new jr(i,g),J=(function(ie,ae){let be={},Oe=ie.getProgramParameter(ae,ie.ACTIVE_ATTRIBUTES);for(let _e=0;_e<Oe;_e++){let ce=ie.getActiveAttrib(ae,_e),Me=ce.name,ee=1;ce.type===ie.FLOAT_MAT2&&(ee=2),ce.type===ie.FLOAT_MAT3&&(ee=3),ce.type===ie.FLOAT_MAT4&&(ee=4),be[Me]={type:ce.type,location:ie.getAttribLocation(ae,Me),locationSize:ee}}return be})(i,g)}let k,J;i.attachShader(g,L),i.attachShader(g,F),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return k===void 0&&j(this),k},this.getAttributes=function(){return J===void 0&&j(this),J};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=i.getProgramParameter(g,wf)),le},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Af++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=F,this}var Of=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=Of++,this.code=e,this.usedTimes=0}};function Bf(s,e,t,n,i,r,a){let o=new yo,l=new uc,h=[],u=i.isWebGL2,p=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(g){return g===0?"uv":`uv${g}`}return{getParameters:function(g,S,y,x,D){let B=x.fog,L=D.geometry,F=g.isMeshStandardMaterial?x.environment:null,j=(g.isMeshStandardMaterial?t:e).get(g.envMap||F),k=j&&j.mapping===Fo?j.image.height:null,J=_[g.type];g.precision!==null&&(f=i.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let le=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=le!==void 0?le.length:0,ie,ae,be,Oe,_e=0;if(L.morphAttributes.position!==void 0&&(_e=1),L.morphAttributes.normal!==void 0&&(_e=2),L.morphAttributes.color!==void 0&&(_e=3),J){let rn=li[J];ie=rn.vertexShader,ae=rn.fragmentShader}else ie=g.vertexShader,ae=g.fragmentShader,l.update(g),be=l.getVertexShaderID(g),Oe=l.getFragmentShaderID(g);let ce=s.getRenderTarget(),Me=D.isInstancedMesh===!0,ee=D.isBatchedMesh===!0,he=!!g.map,Be=!!g.matcap,U=!!j,I=!!g.aoMap,K=!!g.lightMap,ue=!!g.bumpMap,V=!!g.normalMap,ne=!!g.displacementMap,X=!!g.emissiveMap,q=!!g.metalnessMap,Q=!!g.roughnessMap,fe=g.anisotropy>0,me=g.clearcoat>0,C=g.iridescence>0,de=g.sheen>0,Z=g.transmission>0,$=fe&&!!g.anisotropyMap,Te=me&&!!g.clearcoatMap,Le=me&&!!g.clearcoatNormalMap,De=me&&!!g.clearcoatRoughnessMap,Ve=C&&!!g.iridescenceMap,Je=C&&!!g.iridescenceThicknessMap,We=de&&!!g.sheenColorMap,qe=de&&!!g.sheenRoughnessMap,ct=!!g.specularMap,jt=!!g.specularColorMap,Ke=!!g.specularIntensityMap,bt=Z&&!!g.transmissionMap,gt=Z&&!!g.thicknessMap,fr=!!g.gradientMap,ri=!!g.alphaMap,fi=g.alphaTest>0,bn=!!g.alphaHash,pn=!!g.extensions,He=!!L.attributes.uv1,oe=!!L.attributes.uv2,Yi=!!L.attributes.uv3,Cn=Vi;return g.toneMapped&&(ce!==null&&ce.isXRRenderTarget!==!0||(Cn=s.toneMapping)),{isWebGL2:u,shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:ie,fragmentShader:ae,defines:g.defines,customVertexShaderID:be,customFragmentShaderID:Oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:ee,instancing:Me,instancingColor:Me&&D.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ai,map:he,matcap:Be,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:k,aoMap:I,lightMap:K,bumpMap:ue,normalMap:V,displacementMap:d&&ne,emissiveMap:X,normalMapObjectSpace:V&&g.normalMapType===1,normalMapTangentSpace:V&&g.normalMapType===0,metalnessMap:q,roughnessMap:Q,anisotropy:fe,anisotropyMap:$,clearcoat:me,clearcoatMap:Te,clearcoatNormalMap:Le,clearcoatRoughnessMap:De,iridescence:C,iridescenceMap:Ve,iridescenceThicknessMap:Je,sheen:de,sheenColorMap:We,sheenRoughnessMap:qe,specularMap:ct,specularColorMap:jt,specularIntensityMap:Ke,transmission:Z,transmissionMap:bt,thicknessMap:gt,gradientMap:fr,opaque:g.transparent===!1&&g.blending===1,alphaMap:ri,alphaTest:fi,alphaHash:bn,combine:g.combine,mapUv:he&&M(g.map.channel),aoMapUv:I&&M(g.aoMap.channel),lightMapUv:K&&M(g.lightMap.channel),bumpMapUv:ue&&M(g.bumpMap.channel),normalMapUv:V&&M(g.normalMap.channel),displacementMapUv:ne&&M(g.displacementMap.channel),emissiveMapUv:X&&M(g.emissiveMap.channel),metalnessMapUv:q&&M(g.metalnessMap.channel),roughnessMapUv:Q&&M(g.roughnessMap.channel),anisotropyMapUv:$&&M(g.anisotropyMap.channel),clearcoatMapUv:Te&&M(g.clearcoatMap.channel),clearcoatNormalMapUv:Le&&M(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&M(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&M(g.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&M(g.iridescenceThicknessMap.channel),sheenColorMapUv:We&&M(g.sheenColorMap.channel),sheenRoughnessMapUv:qe&&M(g.sheenRoughnessMap.channel),specularMapUv:ct&&M(g.specularMap.channel),specularColorMapUv:jt&&M(g.specularColorMap.channel),specularIntensityMapUv:Ke&&M(g.specularIntensityMap.channel),transmissionMapUv:bt&&M(g.transmissionMap.channel),thicknessMapUv:gt&&M(g.thicknessMap.channel),alphaMapUv:ri&&M(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(V||fe),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:oe,vertexUv3s:Yi,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(he||ri),fog:!!B,useFog:g.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:_e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:Cn,useLegacyLights:s._useLegacyLights,decodeVideoTexture:he&&g.map.isVideoTexture===!0&&Nt.getTransfer(g.map.colorSpace)===Ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===vn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionDerivatives:pn&&g.extensions.derivatives===!0,extensionFragDepth:pn&&g.extensions.fragDepth===!0,extensionDrawBuffers:pn&&g.extensions.drawBuffers===!0,extensionShaderTextureLOD:pn&&g.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pn&&g.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()}},getProgramCacheKey:function(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let y in g.defines)S.push(y),S.push(g.defines[y]);return g.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(S,g),(function(y,x){o.disableAll(),x.isWebGL2&&o.enable(0),x.supportsVertexTextures&&o.enable(1),x.instancing&&o.enable(2),x.instancingColor&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.skinning&&o.enable(4),x.morphTargets&&o.enable(5),x.morphNormals&&o.enable(6),x.morphColors&&o.enable(7),x.premultipliedAlpha&&o.enable(8),x.shadowMapEnabled&&o.enable(9),x.useLegacyLights&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(S,g),S.push(s.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()},getUniforms:function(g){let S=_[g.type],y;if(S){let x=li[S];y=ds.clone(x.uniforms)}else y=g.uniforms;return y},acquireProgram:function(g,S){let y;for(let x=0,D=h.length;x<D;x++){let B=h[x];if(B.cacheKey===S){y=B,++y.usedTimes;break}}return y===void 0&&(y=new Nf(s,S,g,r),h.push(y)),y},releaseProgram:function(g){if(--g.usedTimes==0){let S=h.indexOf(g);h[S]=h[h.length-1],h.pop(),g.destroy()}},releaseShaderCache:function(g){l.remove(g)},programs:h,dispose:function(){l.dispose()}}}function Ff(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function zf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ku(){let s=[],e=0,t=[],n=[],i=[];function r(a,o,l,h,u,p){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:h,renderOrder:a.renderOrder,z:u,group:p},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=h,d.renderOrder=a.renderOrder,d.z=u,d.group=p),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,h,u,p){let d=r(a,o,l,h,u,p);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,h,u,p){let d=r(a,o,l,h,u,p);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||zf),n.length>1&&n.sort(o||Gu),i.length>1&&i.sort(o||Gu)}}}function Hf(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new ku,s.set(e,[i])):t>=n.length?(i=new ku,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Gf(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new je};break;case"SpotLight":t={position:new P,direction:new P,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new P,halfWidth:new P,halfHeight:new P}}return s[e.id]=t,t}}}var kf=0;function Vf(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Wf(s,e){let t=new Gf,n=(function(){let l={};return{get:function(h){if(l[h.id]!==void 0)return l[h.id];let u;switch(h.type){case"DirectionalLight":case"SpotLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":u={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3}}return l[h.id]=u,u}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let r=new P,a=new yt,o=new yt;return{setup:function(l,h){let u=0,p=0,d=0;for(let J=0;J<9;J++)i.probe[J].set(0,0,0);let f=0,_=0,M=0,g=0,S=0,y=0,x=0,D=0,B=0,L=0,F=0;l.sort(Vf);let j=h===!0?Math.PI:1;for(let J=0,le=l.length;J<le;J++){let G=l[J],ie=G.color,ae=G.intensity,be=G.distance,Oe=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)u+=ie.r*ae*j,p+=ie.g*ae*j,d+=ie.b*ae*j;else if(G.isLightProbe){for(let _e=0;_e<9;_e++)i.probe[_e].addScaledVector(G.sh.coefficients[_e],ae);F++}else if(G.isDirectionalLight){let _e=t.get(G);if(_e.color.copy(G.color).multiplyScalar(G.intensity*j),G.castShadow){let ce=G.shadow,Me=n.get(G);Me.shadowBias=ce.bias,Me.shadowNormalBias=ce.normalBias,Me.shadowRadius=ce.radius,Me.shadowMapSize=ce.mapSize,i.directionalShadow[f]=Me,i.directionalShadowMap[f]=Oe,i.directionalShadowMatrix[f]=G.shadow.matrix,y++}i.directional[f]=_e,f++}else if(G.isSpotLight){let _e=t.get(G);_e.position.setFromMatrixPosition(G.matrixWorld),_e.color.copy(ie).multiplyScalar(ae*j),_e.distance=be,_e.coneCos=Math.cos(G.angle),_e.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),_e.decay=G.decay,i.spot[M]=_e;let ce=G.shadow;if(G.map&&(i.spotLightMap[B]=G.map,B++,ce.updateMatrices(G),G.castShadow&&L++),i.spotLightMatrix[M]=ce.matrix,G.castShadow){let Me=n.get(G);Me.shadowBias=ce.bias,Me.shadowNormalBias=ce.normalBias,Me.shadowRadius=ce.radius,Me.shadowMapSize=ce.mapSize,i.spotShadow[M]=Me,i.spotShadowMap[M]=Oe,D++}M++}else if(G.isRectAreaLight){let _e=t.get(G);_e.color.copy(ie).multiplyScalar(ae),_e.halfWidth.set(.5*G.width,0,0),_e.halfHeight.set(0,.5*G.height,0),i.rectArea[g]=_e,g++}else if(G.isPointLight){let _e=t.get(G);if(_e.color.copy(G.color).multiplyScalar(G.intensity*j),_e.distance=G.distance,_e.decay=G.decay,G.castShadow){let ce=G.shadow,Me=n.get(G);Me.shadowBias=ce.bias,Me.shadowNormalBias=ce.normalBias,Me.shadowRadius=ce.radius,Me.shadowMapSize=ce.mapSize,Me.shadowCameraNear=ce.camera.near,Me.shadowCameraFar=ce.camera.far,i.pointShadow[_]=Me,i.pointShadowMap[_]=Oe,i.pointShadowMatrix[_]=G.shadow.matrix,x++}i.point[_]=_e,_++}else if(G.isHemisphereLight){let _e=t.get(G);_e.skyColor.copy(G.color).multiplyScalar(ae*j),_e.groundColor.copy(G.groundColor).multiplyScalar(ae*j),i.hemi[S]=_e,S++}}g>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let k=i.hash;k.directionalLength===f&&k.pointLength===_&&k.spotLength===M&&k.rectAreaLength===g&&k.hemiLength===S&&k.numDirectionalShadows===y&&k.numPointShadows===x&&k.numSpotShadows===D&&k.numSpotMaps===B&&k.numLightProbes===F||(i.directional.length=f,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=D,i.spotShadowMap.length=D,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=D+B-L,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=F,k.directionalLength=f,k.pointLength=_,k.spotLength=M,k.rectAreaLength=g,k.hemiLength=S,k.numDirectionalShadows=y,k.numPointShadows=x,k.numSpotShadows=D,k.numSpotMaps=B,k.numLightProbes=F,i.version=kf++)},setupView:function(l,h){let u=0,p=0,d=0,f=0,_=0,M=h.matrixWorldInverse;for(let g=0,S=l.length;g<S;g++){let y=l[g];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(M),u++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(M),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(M),d++}else if(y.isRectAreaLight){let x=i.rectArea[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(M),o.identity(),a.copy(y.matrixWorld),a.premultiply(M),o.extractRotation(a),x.halfWidth.set(.5*y.width,0,0),x.halfHeight.set(0,.5*y.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),f++}else if(y.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(M),p++}else if(y.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(M),_++}}},state:i}}function Vu(s,e){let t=new Wf(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function Xf(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),a;return r===void 0?(a=new Vu(s,e),t.set(n,[a])):i>=r.length?(a=new Vu(s,e),r.push(a)):a=r[i],a},dispose:function(){t=new WeakMap}}}var pc=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jf(s,e,t){let n=new ts,i=new Ee,r=new Ee,a=new Ut,o=new pc({depthPacking:3201}),l=new fc,h={},u=t.maxTextureSize,p={[Xi]:vn,[vn]:Xi,2:2},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new xt;_.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new lt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let S=this.type;function y(L,F){let j=e.update(M);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Mn(i.x,i.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(F,null,j,d,M,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(F,null,j,f,M,null)}function x(L,F,j,k){let J=null,le=j.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(le!==void 0)J=le;else if(J=j.isPointLight===!0?l:o,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let G=J.uuid,ie=F.uuid,ae=h[G];ae===void 0&&(ae={},h[G]=ae);let be=ae[ie];be===void 0&&(be=J.clone(),ae[ie]=be,F.addEventListener("dispose",B)),J=be}return J.visible=F.visible,J.wireframe=F.wireframe,J.side=k===Ei?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:p[F.side],J.alphaMap=F.alphaMap,J.alphaTest=F.alphaTest,J.map=F.map,J.clipShadows=F.clipShadows,J.clippingPlanes=F.clippingPlanes,J.clipIntersection=F.clipIntersection,J.displacementMap=F.displacementMap,J.displacementScale=F.displacementScale,J.displacementBias=F.displacementBias,J.wireframeLinewidth=F.wireframeLinewidth,J.linewidth=F.linewidth,j.isPointLight===!0&&J.isMeshDistanceMaterial===!0&&(s.properties.get(J).light=j),J}function D(L,F,j,k,J){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&J===Ei)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld);let G=e.update(L),ie=L.material;if(Array.isArray(ie)){let ae=G.groups;for(let be=0,Oe=ae.length;be<Oe;be++){let _e=ae[be],ce=ie[_e.materialIndex];if(ce&&ce.visible){let Me=x(L,ce,k,J);L.onBeforeShadow(s,L,F,j,G,Me,_e),s.renderBufferDirect(j,null,G,Me,L,_e),L.onAfterShadow(s,L,F,j,G,Me,_e)}}}else if(ie.visible){let ae=x(L,ie,k,J);L.onBeforeShadow(s,L,F,j,G,ae,null),s.renderBufferDirect(j,null,G,ae,L,null),L.onAfterShadow(s,L,F,j,G,ae,null)}}let le=L.children;for(let G=0,ie=le.length;G<ie;G++)D(le[G],F,j,k,J)}function B(L){L.target.removeEventListener("dispose",B);for(let F in h){let j=h[F],k=L.target.uuid;k in j&&(j[k].dispose(),delete j[k])}}this.render=function(L,F,j){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let k=s.getRenderTarget(),J=s.getActiveCubeFace(),le=s.getActiveMipmapLevel(),G=s.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ie=S!==Ei&&this.type===Ei,ae=S===Ei&&this.type!==Ei;for(let be=0,Oe=L.length;be<Oe;be++){let _e=L[be],ce=_e.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;i.copy(ce.mapSize);let Me=ce.getFrameExtents();if(i.multiply(Me),r.copy(ce.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Me.x),i.x=r.x*Me.x,ce.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Me.y),i.y=r.y*Me.y,ce.mapSize.y=r.y)),ce.map===null||ie===!0||ae===!0){let he=this.type!==Ei?{minFilter:xn,magFilter:xn}:{};ce.map!==null&&ce.map.dispose(),ce.map=new Mn(i.x,i.y,he),ce.map.texture.name=_e.name+".shadowMap",ce.camera.updateProjectionMatrix()}s.setRenderTarget(ce.map),s.clear();let ee=ce.getViewportCount();for(let he=0;he<ee;he++){let Be=ce.getViewport(he);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),G.viewport(a),ce.updateMatrices(_e,he),n=ce.getFrustum(),D(F,j,ce.camera,_e,this.type)}ce.isPointLightShadow!==!0&&this.type===Ei&&y(ce,j),ce.needsUpdate=!1}S=this.type,g.needsUpdate=!1,s.setRenderTarget(k,J,le)}}function qf(s,e,t){let n=t.isWebGL2,i=new function(){let C=!1,de=new Ut,Z=null,$=new Ut(0,0,0,0);return{setMask:function(Te){Z===Te||C||(s.colorMask(Te,Te,Te,Te),Z=Te)},setLocked:function(Te){C=Te},setClear:function(Te,Le,De,Ve,Je){Je===!0&&(Te*=Ve,Le*=Ve,De*=Ve),de.set(Te,Le,De,Ve),$.equals(de)===!1&&(s.clearColor(Te,Le,De,Ve),$.copy(de))},reset:function(){C=!1,Z=null,$.set(-1,0,0,0)}}},r=new function(){let C=!1,de=null,Z=null,$=null;return{setTest:function(Te){Te?ue(s.DEPTH_TEST):V(s.DEPTH_TEST)},setMask:function(Te){de===Te||C||(s.depthMask(Te),de=Te)},setFunc:function(Te){if(Z!==Te){switch(Te){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}Z=Te}},setLocked:function(Te){C=Te},setClear:function(Te){$!==Te&&(s.clearDepth(Te),$=Te)},reset:function(){C=!1,de=null,Z=null,$=null}}},a=new function(){let C=!1,de=null,Z=null,$=null,Te=null,Le=null,De=null,Ve=null,Je=null;return{setTest:function(We){C||(We?ue(s.STENCIL_TEST):V(s.STENCIL_TEST))},setMask:function(We){de===We||C||(s.stencilMask(We),de=We)},setFunc:function(We,qe,ct){Z===We&&$===qe&&Te===ct||(s.stencilFunc(We,qe,ct),Z=We,$=qe,Te=ct)},setOp:function(We,qe,ct){Le===We&&De===qe&&Ve===ct||(s.stencilOp(We,qe,ct),Le=We,De=qe,Ve=ct)},setLocked:function(We){C=We},setClear:function(We){Je!==We&&(s.clearStencil(We),Je=We)},reset:function(){C=!1,de=null,Z=null,$=null,Te=null,Le=null,De=null,Ve=null,Je=null}}},o=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],f=null,_=!1,M=null,g=null,S=null,y=null,x=null,D=null,B=null,L=new je(0,0,0),F=0,j=!1,k=null,J=null,le=null,G=null,ie=null,ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),be=!1,Oe=0,_e=s.getParameter(s.VERSION);_e.indexOf("WebGL")!==-1?(Oe=parseFloat(/^WebGL (\d)/.exec(_e)[1]),be=Oe>=1):_e.indexOf("OpenGL ES")!==-1&&(Oe=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),be=Oe>=2);let ce=null,Me={},ee=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),Be=new Ut().fromArray(ee),U=new Ut().fromArray(he);function I(C,de,Z,$){let Te=new Uint8Array(4),Le=s.createTexture();s.bindTexture(C,Le),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<Z;De++)!n||C!==s.TEXTURE_3D&&C!==s.TEXTURE_2D_ARRAY?s.texImage2D(de+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage3D(de,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Le}let K={};function ue(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function V(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}K[s.TEXTURE_2D]=I(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=I(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(K[s.TEXTURE_2D_ARRAY]=I(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=I(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ue(s.DEPTH_TEST),r.setFunc(3),Q(!1),fe(1),ue(s.CULL_FACE),q(0);let ne={[ir]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)ne[103]=s.MIN,ne[104]=s.MAX;else{let C=e.get("EXT_blend_minmax");C!==null&&(ne[103]=C.MIN_EXT,ne[104]=C.MAX_EXT)}let X={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Zl]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function q(C,de,Z,$,Te,Le,De,Ve,Je,We){if(C!==0){if(_===!1&&(ue(s.BLEND),_=!0),C===5)Te=Te||de,Le=Le||Z,De=De||$,de===g&&Te===x||(s.blendEquationSeparate(ne[de],ne[Te]),g=de,x=Te),Z===S&&$===y&&Le===D&&De===B||(s.blendFuncSeparate(X[Z],X[$],X[Le],X[De]),S=Z,y=$,D=Le,B=De),Ve.equals(L)!==!1&&Je===F||(s.blendColor(Ve.r,Ve.g,Ve.b,Je),L.copy(Ve),F=Je),M=C,j=!1;else if(C!==M||We!==j){if(g===ir&&x===ir||(s.blendEquation(s.FUNC_ADD),g=ir,x=ir),We)switch(C){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}S=null,y=null,D=null,B=null,L.set(0,0,0),F=0,M=C,j=We}}else _===!0&&(V(s.BLEND),_=!1)}function Q(C){k!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),k=C)}function fe(C){C!==0?(ue(s.CULL_FACE),C!==J&&(C===1?s.cullFace(s.BACK):C===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):V(s.CULL_FACE),J=C}function me(C,de,Z){C?(ue(s.POLYGON_OFFSET_FILL),G===de&&ie===Z||(s.polygonOffset(de,Z),G=de,ie=Z)):V(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:ue,disable:V,bindFramebuffer:function(C,de){return u[C]!==de&&(s.bindFramebuffer(C,de),u[C]=de,n&&(C===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=de),C===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=de)),!0)},drawBuffers:function(C,de){let Z=d,$=!1;if(C)if(Z=p.get(de),Z===void 0&&(Z=[],p.set(de,Z)),C.isWebGLMultipleRenderTargets){let Te=C.texture;if(Z.length!==Te.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,De=Te.length;Le<De;Le++)Z[Le]=s.COLOR_ATTACHMENT0+Le;Z.length=Te.length,$=!0}}else Z[0]!==s.COLOR_ATTACHMENT0&&(Z[0]=s.COLOR_ATTACHMENT0,$=!0);else Z[0]!==s.BACK&&(Z[0]=s.BACK,$=!0);$&&(t.isWebGL2?s.drawBuffers(Z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z))},useProgram:function(C){return f!==C&&(s.useProgram(C),f=C,!0)},setBlending:q,setMaterial:function(C,de){C.side===2?V(s.CULL_FACE):ue(s.CULL_FACE);let Z=C.side===vn;de&&(Z=!Z),Q(Z),C.blending===1&&C.transparent===!1?q(0):q(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),i.setMask(C.colorWrite);let $=C.stencilWrite;a.setTest($),$&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),me(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):V(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Q,setCullFace:fe,setLineWidth:function(C){C!==le&&(be&&s.lineWidth(C),le=C)},setPolygonOffset:me,setScissorTest:function(C){C?ue(s.SCISSOR_TEST):V(s.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=s.TEXTURE0+ae-1),ce!==C&&(s.activeTexture(C),ce=C)},bindTexture:function(C,de,Z){Z===void 0&&(Z=ce===null?s.TEXTURE0+ae-1:ce);let $=Me[Z];$===void 0&&($={type:void 0,texture:void 0},Me[Z]=$),$.type===C&&$.texture===de||(ce!==Z&&(s.activeTexture(Z),ce=Z),s.bindTexture(C,de||K[C]),$.type=C,$.texture=de)},unbindTexture:function(){let C=Me[ce];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,de){let Z=l.get(de);Z===void 0&&(Z=new WeakMap,l.set(de,Z));let $=Z.get(C);$===void 0&&($=s.getUniformBlockIndex(de,C.name),Z.set(C,$))},uniformBlockBinding:function(C,de){let Z=l.get(de).get(C);o.get(de)!==Z&&(s.uniformBlockBinding(de,Z,C.__bindingPointIndex),o.set(de,Z))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){Be.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),Be.copy(C))},viewport:function(C){U.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),U.copy(C))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,Me={},u={},p=new WeakMap,d=[],f=null,_=!1,M=null,g=null,S=null,y=null,x=null,D=null,B=null,L=new je(0,0,0),F=0,j=!1,k=null,J=null,le=null,G=null,ie=null,Be.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}}}function Yf(s,e,t,n,i,r,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,I){return f?new OffscreenCanvas(U,I):po("canvas")}function M(U,I,K,ue){let V=1;if((U.width>ue||U.height>ue)&&(V=ue/Math.max(U.width,U.height)),V<1||I===!0){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let ne=I?uo:Math.floor,X=ne(V*U.width),q=ne(V*U.height);p===void 0&&(p=_(X,q));let Q=K?_(X,q):p;return Q.width=X,Q.height=q,Q.getContext("2d").drawImage(U,0,0,X,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+X+"x"+q+")."),Q}return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),U}return U}function g(U){return nc(U.width)&&nc(U.height)}function S(U,I){return U.generateMipmaps&&I&&U.minFilter!==xn&&U.minFilter!==Nn}function y(U){s.generateMipmap(U)}function x(U,I,K,ue,V=!1){if(o===!1)return I;if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ne=I;if(I===s.RED&&(K===s.FLOAT&&(ne=s.R32F),K===s.HALF_FLOAT&&(ne=s.R16F),K===s.UNSIGNED_BYTE&&(ne=s.R8)),I===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ne=s.R8UI),K===s.UNSIGNED_SHORT&&(ne=s.R16UI),K===s.UNSIGNED_INT&&(ne=s.R32UI),K===s.BYTE&&(ne=s.R8I),K===s.SHORT&&(ne=s.R16I),K===s.INT&&(ne=s.R32I)),I===s.RG&&(K===s.FLOAT&&(ne=s.RG32F),K===s.HALF_FLOAT&&(ne=s.RG16F),K===s.UNSIGNED_BYTE&&(ne=s.RG8)),I===s.RGBA){let X=V?oo:Nt.getTransfer(ue);K===s.FLOAT&&(ne=s.RGBA32F),K===s.HALF_FLOAT&&(ne=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ne=X===Ft?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return ne!==s.R16F&&ne!==s.R32F&&ne!==s.RG16F&&ne!==s.RG32F&&ne!==s.RGBA16F&&ne!==s.RGBA32F||e.get("EXT_color_buffer_float"),ne}function D(U,I,K){return S(U,K)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==Nn?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function B(U){return U===xn||U===Ph||U===hl?s.NEAREST:s.LINEAR}function L(U){let I=U.target;I.removeEventListener("dispose",L),(function(K){let ue=n.get(K);if(ue.__webglInit===void 0)return;let V=K.source,ne=d.get(V);if(ne){let X=ne[ue.__cacheKey];X.usedTimes--,X.usedTimes===0&&j(K),Object.keys(ne).length===0&&d.delete(V)}n.remove(K)})(I),I.isVideoTexture&&u.delete(I)}function F(U){let I=U.target;I.removeEventListener("dispose",F),(function(K){let ue=K.texture,V=n.get(K),ne=n.get(ue);if(ne.__webglTexture!==void 0&&(s.deleteTexture(ne.__webglTexture),a.memory.textures--),K.depthTexture&&K.depthTexture.dispose(),K.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(V.__webglFramebuffer[X]))for(let q=0;q<V.__webglFramebuffer[X].length;q++)s.deleteFramebuffer(V.__webglFramebuffer[X][q]);else s.deleteFramebuffer(V.__webglFramebuffer[X]);V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer[X])}else{if(Array.isArray(V.__webglFramebuffer))for(let X=0;X<V.__webglFramebuffer.length;X++)s.deleteFramebuffer(V.__webglFramebuffer[X]);else s.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&s.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let X=0;X<V.__webglColorRenderbuffer.length;X++)V.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(V.__webglColorRenderbuffer[X]);V.__webglDepthRenderbuffer&&s.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(K.isWebGLMultipleRenderTargets)for(let X=0,q=ue.length;X<q;X++){let Q=n.get(ue[X]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(ue[X])}n.remove(ue),n.remove(K)})(I)}function j(U){let I=n.get(U);s.deleteTexture(I.__webglTexture);let K=U.source;delete d.get(K)[I.__cacheKey],a.memory.textures--}let k=0;function J(U,I){let K=n.get(U);if(U.isVideoTexture&&(function(ue){let V=a.render.frame;u.get(ue)!==V&&(u.set(ue,V),ue.update())})(U),U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){let ue=U.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ue.complete!==!1)return void Oe(K,U,I);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+I)}let le={[Xs]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Ql]:s.MIRRORED_REPEAT},G={[xn]:s.NEAREST,[Ph]:s.NEAREST_MIPMAP_NEAREST,[hl]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[ap]:s.LINEAR_MIPMAP_NEAREST,[Zr]:s.LINEAR_MIPMAP_LINEAR},ie={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function ae(U,I,K){if(K?(s.texParameteri(U,s.TEXTURE_WRAP_S,le[I.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,le[I.wrapT]),U!==s.TEXTURE_3D&&U!==s.TEXTURE_2D_ARRAY||s.texParameteri(U,s.TEXTURE_WRAP_R,le[I.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,G[I.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,G[I.minFilter])):(s.texParameteri(U,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(U,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),U!==s.TEXTURE_3D&&U!==s.TEXTURE_2D_ARRAY||s.texParameteri(U,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),I.wrapS===wi&&I.wrapT===wi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(U,s.TEXTURE_MAG_FILTER,B(I.magFilter)),s.texParameteri(U,s.TEXTURE_MIN_FILTER,B(I.minFilter)),I.minFilter!==xn&&I.minFilter!==Nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,ie[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ue=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===xn||I.minFilter!==hl&&I.minFilter!==Zr||I.type===Gi&&e.has("OES_texture_float_linear")===!1||o===!1&&I.type===Qn&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(s.texParameterf(U,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function be(U,I){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",L));let ue=I.source,V=d.get(ue);V===void 0&&(V={},d.set(ue,V));let ne=(function(X){let q=[];return q.push(X.wrapS),q.push(X.wrapT),q.push(X.wrapR||0),q.push(X.magFilter),q.push(X.minFilter),q.push(X.anisotropy),q.push(X.internalFormat),q.push(X.format),q.push(X.type),q.push(X.generateMipmaps),q.push(X.premultiplyAlpha),q.push(X.flipY),q.push(X.unpackAlignment),q.push(X.colorSpace),q.join()})(I);if(ne!==U.__cacheKey){V[ne]===void 0&&(V[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),V[ne].usedTimes++;let X=V[U.__cacheKey];X!==void 0&&(V[U.__cacheKey].usedTimes--,X.usedTimes===0&&j(I)),U.__cacheKey=ne,U.__webglTexture=V[ne].texture}return K}function Oe(U,I,K){let ue=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ue=s.TEXTURE_3D);let V=be(U,I),ne=I.source;t.bindTexture(ue,U.__webglTexture,s.TEXTURE0+K);let X=n.get(ne);if(ne.version!==X.__version||V===!0){t.activeTexture(s.TEXTURE0+K);let q=Nt.getPrimaries(Nt.workingColorSpace),Q=I.colorSpace===hi?null:Nt.getPrimaries(I.colorSpace),fe=I.colorSpace===hi||q===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let me=(function(qe){return!o&&(qe.wrapS!==wi||qe.wrapT!==wi||qe.minFilter!==xn&&qe.minFilter!==Nn)})(I)&&g(I.image)===!1,C=M(I.image,me,!1,i.maxTextureSize);C=Be(I,C);let de=g(C)||o,Z=r.convert(I.format,I.colorSpace),$,Te=r.convert(I.type),Le=x(I.internalFormat,Z,Te,I.colorSpace,I.isVideoTexture);ae(ue,I,de);let De=I.mipmaps,Ve=o&&I.isVideoTexture!==!0&&Le!==Md,Je=X.__version===void 0||V===!0,We=D(I,C,de);if(I.isDepthTexture)Le=s.DEPTH_COMPONENT,o?Le=I.type===Gi?s.DEPTH_COMPONENT32F:I.type===Hi?s.DEPTH_COMPONENT24:I.type===or?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:I.type===Gi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===lr&&Le===s.DEPTH_COMPONENT&&I.type!==$c&&I.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=Hi,Te=r.convert(I.type)),I.format===Jr&&Le===s.DEPTH_COMPONENT&&(Le=s.DEPTH_STENCIL,I.type!==or&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=or,Te=r.convert(I.type))),Je&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,Le,C.width,C.height):t.texImage2D(s.TEXTURE_2D,0,Le,C.width,C.height,0,Z,Te,null));else if(I.isDataTexture)if(De.length>0&&de){Ve&&Je&&t.texStorage2D(s.TEXTURE_2D,We,Le,De[0].width,De[0].height);for(let qe=0,ct=De.length;qe<ct;qe++)$=De[qe],Ve?t.texSubImage2D(s.TEXTURE_2D,qe,0,0,$.width,$.height,Z,Te,$.data):t.texImage2D(s.TEXTURE_2D,qe,Le,$.width,$.height,0,Z,Te,$.data);I.generateMipmaps=!1}else Ve?(Je&&t.texStorage2D(s.TEXTURE_2D,We,Le,C.width,C.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,Z,Te,C.data)):t.texImage2D(s.TEXTURE_2D,0,Le,C.width,C.height,0,Z,Te,C.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ve&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,Le,De[0].width,De[0].height,C.depth);for(let qe=0,ct=De.length;qe<ct;qe++)$=De[qe],I.format!==ci?Z!==null?Ve?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,qe,0,0,0,$.width,$.height,C.depth,Z,$.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,qe,Le,$.width,$.height,C.depth,0,$.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?t.texSubImage3D(s.TEXTURE_2D_ARRAY,qe,0,0,0,$.width,$.height,C.depth,Z,Te,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,qe,Le,$.width,$.height,C.depth,0,Z,Te,$.data)}else{Ve&&Je&&t.texStorage2D(s.TEXTURE_2D,We,Le,De[0].width,De[0].height);for(let qe=0,ct=De.length;qe<ct;qe++)$=De[qe],I.format!==ci?Z!==null?Ve?t.compressedTexSubImage2D(s.TEXTURE_2D,qe,0,0,$.width,$.height,Z,$.data):t.compressedTexImage2D(s.TEXTURE_2D,qe,Le,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?t.texSubImage2D(s.TEXTURE_2D,qe,0,0,$.width,$.height,Z,Te,$.data):t.texImage2D(s.TEXTURE_2D,qe,Le,$.width,$.height,0,Z,Te,$.data)}else if(I.isDataArrayTexture)Ve?(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,Le,C.width,C.height,C.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,Z,Te,C.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,C.width,C.height,C.depth,0,Z,Te,C.data);else if(I.isData3DTexture)Ve?(Je&&t.texStorage3D(s.TEXTURE_3D,We,Le,C.width,C.height,C.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,Z,Te,C.data)):t.texImage3D(s.TEXTURE_3D,0,Le,C.width,C.height,C.depth,0,Z,Te,C.data);else if(I.isFramebufferTexture){if(Je)if(Ve)t.texStorage2D(s.TEXTURE_2D,We,Le,C.width,C.height);else{let qe=C.width,ct=C.height;for(let jt=0;jt<We;jt++)t.texImage2D(s.TEXTURE_2D,jt,Le,qe,ct,0,Z,Te,null),qe>>=1,ct>>=1}}else if(De.length>0&&de){Ve&&Je&&t.texStorage2D(s.TEXTURE_2D,We,Le,De[0].width,De[0].height);for(let qe=0,ct=De.length;qe<ct;qe++)$=De[qe],Ve?t.texSubImage2D(s.TEXTURE_2D,qe,0,0,Z,Te,$):t.texImage2D(s.TEXTURE_2D,qe,Le,Z,Te,$);I.generateMipmaps=!1}else Ve?(Je&&t.texStorage2D(s.TEXTURE_2D,We,Le,C.width,C.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Z,Te,C)):t.texImage2D(s.TEXTURE_2D,0,Le,Z,Te,C);S(I,de)&&y(ue),X.__version=ne.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function _e(U,I,K,ue,V,ne){let X=r.convert(K.format,K.colorSpace),q=r.convert(K.type),Q=x(K.internalFormat,X,q,K.colorSpace);if(!n.get(I).__hasExternalTextures){let fe=Math.max(1,I.width>>ne),me=Math.max(1,I.height>>ne);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?t.texImage3D(V,ne,Q,fe,me,I.depth,0,X,q,null):t.texImage2D(V,ne,Q,fe,me,0,X,q,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),he(I)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,V,n.get(K).__webglTexture,0,ee(I)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,V,n.get(K).__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(U,I,K){if(s.bindRenderbuffer(s.RENDERBUFFER,U),I.depthBuffer&&!I.stencilBuffer){let ue=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(K||he(I)){let V=I.depthTexture;V&&V.isDepthTexture&&(V.type===Gi?ue=s.DEPTH_COMPONENT32F:V.type===Hi&&(ue=s.DEPTH_COMPONENT24));let ne=ee(I);he(I)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,ue,I.width,I.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,ue,I.width,I.height)}else s.renderbufferStorage(s.RENDERBUFFER,ue,I.width,I.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,U)}else if(I.depthBuffer&&I.stencilBuffer){let ue=ee(I);K&&he(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,s.DEPTH24_STENCIL8,I.width,I.height):he(I)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,s.DEPTH24_STENCIL8,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,U)}else{let ue=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let V=0;V<ue.length;V++){let ne=ue[V],X=r.convert(ne.format,ne.colorSpace),q=r.convert(ne.type),Q=x(ne.internalFormat,X,q,ne.colorSpace),fe=ee(I);K&&he(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,Q,I.width,I.height):he(I)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,Q,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Q,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(U){let I=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");(function(ue,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ue),!V.depthTexture||!V.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(V.depthTexture).__webglTexture&&V.depthTexture.image.width===V.width&&V.depthTexture.image.height===V.height||(V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0),J(V.depthTexture,0);let ne=n.get(V.depthTexture).__webglTexture,X=ee(V);if(V.depthTexture.format===lr)he(V)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else{if(V.depthTexture.format!==Jr)throw new Error("Unknown depthTexture format");he(V)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0)}})(I.__webglFramebuffer,U)}else if(K){I.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[ue]),I.__webglDepthbuffer[ue]=s.createRenderbuffer(),ce(I.__webglDepthbuffer[ue],U,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=s.createRenderbuffer(),ce(I.__webglDepthbuffer,U,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(U){return Math.min(i.maxSamples,U.samples)}function he(U){let I=n.get(U);return o&&U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Be(U,I){let K=U.colorSpace,ue=U.format,V=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===ec||K!==Ai&&K!==hi&&(Nt.getTransfer(K)===Ft?o===!1?e.has("EXT_sRGB")===!0&&ue===ci?(U.format=ec,U.minFilter=Nn,U.generateMipmaps=!1):I=fo.sRGBToLinear(I):ue===ci&&V===ar||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),I}this.allocateTextureUnit=function(){let U=k;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),k+=1,U},this.resetTextureUnits=function(){k=0},this.setTexture2D=J,this.setTexture2DArray=function(U,I){let K=n.get(U);U.version>0&&K.__version!==U.version?Oe(K,U,I):t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+I)},this.setTexture3D=function(U,I){let K=n.get(U);U.version>0&&K.__version!==U.version?Oe(K,U,I):t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+I)},this.setTextureCube=function(U,I){let K=n.get(U);U.version>0&&K.__version!==U.version?(function(ue,V,ne){if(V.image.length!==6)return;let X=be(ue,V),q=V.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture,s.TEXTURE0+ne);let Q=n.get(q);if(q.version!==Q.__version||X===!0){t.activeTexture(s.TEXTURE0+ne);let fe=Nt.getPrimaries(Nt.workingColorSpace),me=V.colorSpace===hi?null:Nt.getPrimaries(V.colorSpace),C=V.colorSpace===hi||fe===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,V.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,V.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let de=V.isCompressedTexture||V.image[0].isCompressedTexture,Z=V.image[0]&&V.image[0].isDataTexture,$=[];for(let Ke=0;Ke<6;Ke++)$[Ke]=de||Z?Z?V.image[Ke].image:V.image[Ke]:M(V.image[Ke],!1,!0,i.maxCubemapSize),$[Ke]=Be(V,$[Ke]);let Te=$[0],Le=g(Te)||o,De=r.convert(V.format,V.colorSpace),Ve=r.convert(V.type),Je=x(V.internalFormat,De,Ve,V.colorSpace),We=o&&V.isVideoTexture!==!0,qe=Q.__version===void 0||X===!0,ct,jt=D(V,Te,Le);if(ae(s.TEXTURE_CUBE_MAP,V,Le),de){We&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Je,Te.width,Te.height);for(let Ke=0;Ke<6;Ke++){ct=$[Ke].mipmaps;for(let bt=0;bt<ct.length;bt++){let gt=ct[bt];V.format!==ci?De!==null?We?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt,0,0,gt.width,gt.height,De,gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt,Je,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt,0,0,gt.width,gt.height,De,Ve,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt,Je,gt.width,gt.height,0,De,Ve,gt.data)}}}else{ct=V.mipmaps,We&&qe&&(ct.length>0&&jt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,jt,Je,$[0].width,$[0].height));for(let Ke=0;Ke<6;Ke++)if(Z){We?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,$[Ke].width,$[Ke].height,De,Ve,$[Ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,$[Ke].width,$[Ke].height,0,De,Ve,$[Ke].data);for(let bt=0;bt<ct.length;bt++){let gt=ct[bt].image[Ke].image;We?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt+1,0,0,gt.width,gt.height,De,Ve,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt+1,Je,gt.width,gt.height,0,De,Ve,gt.data)}}else{We?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,De,Ve,$[Ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,De,Ve,$[Ke]);for(let bt=0;bt<ct.length;bt++){let gt=ct[bt];We?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt+1,0,0,De,Ve,gt.image[Ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,bt+1,Je,De,Ve,gt.image[Ke])}}}S(V,Le)&&y(s.TEXTURE_CUBE_MAP),Q.__version=q.version,V.onUpdate&&V.onUpdate(V)}ue.__version=V.version})(K,U,I):t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+I)},this.rebindTextures=function(U,I,K){let ue=n.get(U);I!==void 0&&_e(ue.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Me(U)},this.setupRenderTarget=function(U){let I=U.texture,K=n.get(U),ue=n.get(I);U.addEventListener("dispose",F),U.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=I.version,a.memory.textures++);let V=U.isWebGLCubeRenderTarget===!0,ne=U.isWebGLMultipleRenderTargets===!0,X=g(U)||o;if(V){K.__webglFramebuffer=[];for(let q=0;q<6;q++)if(o&&I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer[q]=[];for(let Q=0;Q<I.mipmaps.length;Q++)K.__webglFramebuffer[q][Q]=s.createFramebuffer()}else K.__webglFramebuffer[q]=s.createFramebuffer()}else{if(o&&I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer=[];for(let q=0;q<I.mipmaps.length;q++)K.__webglFramebuffer[q]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(ne)if(i.drawBuffers){let q=U.texture;for(let Q=0,fe=q.length;Q<fe;Q++){let me=n.get(q[Q]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&U.samples>0&&he(U)===!1){let q=ne?I:[I];K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Q=0;Q<q.length;Q++){let fe=q[Q];K.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[Q]);let me=r.convert(fe.format,fe.colorSpace),C=r.convert(fe.type),de=x(fe.internalFormat,me,C,fe.colorSpace,U.isXRRenderTarget===!0),Z=ee(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,de,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,K.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),ae(s.TEXTURE_CUBE_MAP,I,X);for(let q=0;q<6;q++)if(o&&I.mipmaps&&I.mipmaps.length>0)for(let Q=0;Q<I.mipmaps.length;Q++)_e(K.__webglFramebuffer[q][Q],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Q);else _e(K.__webglFramebuffer[q],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);S(I,X)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){let q=U.texture;for(let Q=0,fe=q.length;Q<fe;Q++){let me=q[Q],C=n.get(me);t.bindTexture(s.TEXTURE_2D,C.__webglTexture),ae(s.TEXTURE_2D,me,X),_e(K.__webglFramebuffer,U,me,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),S(me,X)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let q=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(o?q=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(q,ue.__webglTexture),ae(q,I,X),o&&I.mipmaps&&I.mipmaps.length>0)for(let Q=0;Q<I.mipmaps.length;Q++)_e(K.__webglFramebuffer[Q],U,I,s.COLOR_ATTACHMENT0,q,Q);else _e(K.__webglFramebuffer,U,I,s.COLOR_ATTACHMENT0,q,0);S(I,X)&&y(q),t.unbindTexture()}U.depthBuffer&&Me(U)},this.updateRenderTargetMipmap=function(U){let I=g(U)||o,K=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let ue=0,V=K.length;ue<V;ue++){let ne=K[ue];if(S(ne,I)){let X=U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,q=n.get(ne).__webglTexture;t.bindTexture(X,q),y(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(U){if(o&&U.samples>0&&he(U)===!1){let I=U.isWebGLMultipleRenderTargets?U.texture:[U.texture],K=U.width,ue=U.height,V=s.COLOR_BUFFER_BIT,ne=[],X=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=n.get(U),Q=U.isWebGLMultipleRenderTargets===!0;if(Q)for(let fe=0;fe<I.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let fe=0;fe<I.length;fe++){ne.push(s.COLOR_ATTACHMENT0+fe),U.depthBuffer&&ne.push(X);let me=q.__ignoreDepthValues!==void 0&&q.__ignoreDepthValues;if(me===!1&&(U.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),Q&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,q.__webglColorRenderbuffer[fe]),me===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[X]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[X])),Q){let C=n.get(I[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,C,0)}s.blitFramebuffer(0,0,K,ue,0,0,K,ue,V,s.NEAREST),h&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<I.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,q.__webglColorRenderbuffer[fe]);let me=n.get(I[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,me,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=he}function Zf(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let a,o=Nt.getTransfer(r);if(i===ar)return s.UNSIGNED_BYTE;if(i===gd)return s.UNSIGNED_SHORT_4_4_4_4;if(i===vd)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===$c)return s.UNSIGNED_SHORT;if(i===md)return s.INT;if(i===Hi)return s.UNSIGNED_INT;if(i===Gi)return s.FLOAT;if(i===Qn)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===ci)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===lr)return s.DEPTH_COMPONENT;if(i===Jr)return s.DEPTH_STENCIL;if(i===ec)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===yd)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===_d)return s.RG_INTEGER;if(i===xd)return s.RGBA_INTEGER;if(i===ul||i===dl||i===pl||i===fl)if(o===Ft){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===ul)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===ul)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Lh||i===Ih||i===Uh||i===Dh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Lh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Md)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Nh||i===Oh){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Nh)return o===Ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Oh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===Bh||i===Fh||i===zh||i===Hh||i===Gh||i===kh||i===Vh||i===Wh||i===Xh||i===jh||i===qh||i===Yh||i===Zh||i===Jh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===Bh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ml||i===Kh||i===Qh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===ml)return o===Ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===$h||i===eu||i===tu){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===ml)return a.COMPRESSED_RED_RGTC1_EXT;if(i===$h)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===or?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var mc=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Yt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),S=this._getHandJoint(h,M);g!==null&&(S.matrix.fromArray(g.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=g.radius),S.visible=g!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,_=.005;h.inputState.pinching&&d>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gc=class extends ji{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,p=null,d=null,f=null,_=null,M=t.getContextAttributes(),g=null,S=null,y=[],x=[],D=new Ee,B=null,L=new dn;L.layers.enable(1),L.viewport=new Ut;let F=new dn;F.layers.enable(2),F.viewport=new Ut;let j=[L,F],k=new mc;k.layers.enable(1),k.layers.enable(2);let J=null,le=null;function G(ee){let he=x.indexOf(ee.inputSource);if(he===-1)return;let Be=y[he];Be!==void 0&&(Be.update(ee.inputSource,ee.frame,h||a),Be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ie(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",ie),i.removeEventListener("inputsourceschange",ae);for(let ee=0;ee<y.length;ee++){let he=x[ee];he!==null&&(x[ee]=null,y[ee].disconnect(he))}J=null,le=null,e.setRenderTarget(g),f=null,d=null,p=null,i=null,S=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function ae(ee){for(let he=0;he<ee.removed.length;he++){let Be=ee.removed[he],U=x.indexOf(Be);U>=0&&(x[U]=null,y[U].disconnect(Be))}for(let he=0;he<ee.added.length;he++){let Be=ee.added[he],U=x.indexOf(Be);if(U===-1){for(let K=0;K<y.length;K++){if(K>=x.length){x.push(Be),U=K;break}if(x[K]===null){x[K]=Be,U=K;break}}if(U===-1)break}let I=y[U];I&&I.connect(Be)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=y[ee];return he===void 0&&(he=new Gs,y[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=y[ee];return he===void 0&&(he=new Gs,y[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=y[ee];return he===void 0&&(he=new Gs,y[ee]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",ie),i.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(D),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:i.renderState.layers!==void 0||M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Mn(f.framebufferWidth,f.framebufferHeight,{format:ci,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let he=null,Be=null,U=null;M.depth&&(U=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?Jr:lr,Be=M.stencil?or:Hi);let I={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};p=new XRWebGLBinding(i,t),d=p.createProjectionLayer(I),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Mn(d.textureWidth,d.textureHeight,{format:ci,type:ar,depthTexture:new bo(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0}),e.properties.get(S).__ignoreDepthValues=d.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let be=new P,Oe=new P;function _e(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;k.near=F.near=L.near=ee.near,k.far=F.far=L.far=ee.far,J===k.near&&le===k.far||(i.updateRenderState({depthNear:k.near,depthFar:k.far}),J=k.near,le=k.far);let he=ee.parent,Be=k.cameras;_e(k,he);for(let U=0;U<Be.length;U++)_e(Be[U],he);Be.length===2?(function(U,I,K){be.setFromMatrixPosition(I.matrixWorld),Oe.setFromMatrixPosition(K.matrixWorld);let ue=be.distanceTo(Oe),V=I.projectionMatrix.elements,ne=K.projectionMatrix.elements,X=V[14]/(V[10]-1),q=V[14]/(V[10]+1),Q=(V[9]+1)/V[5],fe=(V[9]-1)/V[5],me=(V[8]-1)/V[0],C=(ne[8]+1)/ne[0],de=X*me,Z=X*C,$=ue/(-me+C),Te=$*-me;I.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Te),U.translateZ($),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();let Le=X+$,De=q+$,Ve=de-Te,Je=Z+(ue-Te),We=Q*q/De*Le,qe=fe*q/De*Le;U.projectionMatrix.makePerspective(Ve,Je,We,qe,Le,De),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()})(k,L,F):k.projectionMatrix.copy(L.projectionMatrix),(function(U,I,K){K===null?U.matrix.copy(I.matrixWorld):(U.matrix.copy(K.matrixWorld),U.matrix.invert(),U.matrix.multiply(I.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=2*Qr*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)})(ee,k,he)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)};let ce=null,Me=new wd;Me.setAnimationLoop((function(ee,he){if(u=he.getViewerPose(h||a),_=he,u!==null){let Be=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let U=!1;Be.length!==k.cameras.length&&(k.cameras.length=0,U=!0);for(let I=0;I<Be.length;I++){let K=Be[I],ue=null;if(f!==null)ue=f.getViewport(K);else{let ne=p.getViewSubImage(d,K);ue=ne.viewport,I===0&&(e.setRenderTargetTextures(S,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(S))}let V=j[I];V===void 0&&(V=new dn,V.layers.enable(I),V.viewport=new Ut,j[I]=V),V.matrix.fromArray(K.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(K.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ue.x,ue.y,ue.width,ue.height),I===0&&(k.matrix.copy(V.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),U===!0&&k.cameras.push(V)}}for(let Be=0;Be<y.length;Be++){let U=x[Be],I=y[Be];U!==null&&I!==void 0&&I.update(U,he,h||a)}ce&&ce(ee,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),_=null})),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}};function Kf(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===vn&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===vn&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let o=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,Td(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),e.get(u).envMap&&(h.envMapIntensity.value=u.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(h,u,p){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&h.clearcoatNormalScale.value.negate())),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))})(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),(function(h,u){u.matcap&&(h.matcap.value=u.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(h,u){let p=e.get(u).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale})(i,r)):r.isPointsMaterial?(function(h,u,p,d){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*p,h.scale.value=.5*d,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)})(i,r,a,o):r.isSpriteMaterial?(function(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qf(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,d,f,_){let M=p.value,g=d+"_"+f;if(_[g]===void 0)return _[g]=typeof M=="number"||typeof M=="boolean"?M:M.clone(),!0;{let S=_[g];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return _[g]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function h(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function u(p){let d=p.target;d.removeEventListener("dispose",u);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),s.deleteBuffer(i[d.id]),delete i[d.id],delete r[d.id]}return{bind:function(p,d){let f=d.program;n.uniformBlockBinding(p,f)},update:function(p,d){let f=i[p.id];f===void 0&&((function(g){let S=g.uniforms,y=0,x=16;for(let B=0,L=S.length;B<L;B++){let F=Array.isArray(S[B])?S[B]:[S[B]];for(let j=0,k=F.length;j<k;j++){let J=F[j],le=Array.isArray(J.value)?J.value:[J.value];for(let G=0,ie=le.length;G<ie;G++){let ae=h(le[G]),be=y%x;be!==0&&x-be<ae.boundary&&(y+=x-be),J.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=y,y+=ae.storage}}}let D=y%x;D>0&&(y+=x-D),g.__size=y,g.__cache={}})(p),f=(function(g){let S=(function(){for(let B=0;B<o;B++)if(a.indexOf(B)===-1)return a.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=S;let y=s.createBuffer(),x=g.__size,D=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y})(p),i[p.id]=f,p.addEventListener("dispose",u));let _=d.program;n.updateUBOMapping(p,_);let M=e.render.frame;r[p.id]!==M&&((function(g){let S=i[g.id],y=g.uniforms,x=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let D=0,B=y.length;D<B;D++){let L=Array.isArray(y[D])?y[D]:[y[D]];for(let F=0,j=L.length;F<j;F++){let k=L[F];if(l(k,D,F,x)===!0){let J=k.__offset,le=Array.isArray(k.value)?k.value:[k.value],G=0;for(let ie=0;ie<le.length;ie++){let ae=le[ie],be=h(ae);typeof ae=="number"||typeof ae=="boolean"?(k.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,J+G,k.__data)):ae.isMatrix3?(k.__data[0]=ae.elements[0],k.__data[1]=ae.elements[1],k.__data[2]=ae.elements[2],k.__data[3]=0,k.__data[4]=ae.elements[3],k.__data[5]=ae.elements[4],k.__data[6]=ae.elements[5],k.__data[7]=0,k.__data[8]=ae.elements[6],k.__data[9]=ae.elements[7],k.__data[10]=ae.elements[8],k.__data[11]=0):(ae.toArray(k.__data,G),G+=be.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(p),r[p.id]=M)},dispose:function(){for(let p in i)s.deleteBuffer(i[p]);a=[],i={},r={}}}}var qs=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let f=new Uint32Array(4),_=new Int32Array(4),M=null,g=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let x=this,D=!1,B=0,L=0,F=null,j=-1,k=null,J=new Ut,le=new Ut,G=null,ie=new je(0),ae=0,be=t.width,Oe=t.height,_e=1,ce=null,Me=null,ee=new Ut(0,0,be,Oe),he=new Ut(0,0,be,Oe),Be=!1,U=new ts,I=!1,K=!1,ue=null,V=new yt,ne=new Ee,X=new P,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Q(){return F===null?_e:1}let fe,me,C,de,Z,$,Te,Le,De,Ve,Je,We,qe,ct,jt,Ke,bt,gt,fr,ri,fi,bn,pn,He,oe=n;function Yi(z,se){for(let pe=0;pe<z.length;pe++){let we=z[pe],xe=t.getContext(we,se);if(xe!==null)return xe}return null}try{let z={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",sa,!1),t.addEventListener("webglcontextrestored",vs,!1),t.addEventListener("webglcontextcreationerror",ln,!1),oe===null){let se=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&se.shift(),oe=Yi(se,z),oe===null)throw Yi(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&oe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),oe.getShaderPrecisionFormat===void 0&&(oe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function Cn(){fe=new Ip(oe),me=new Rp(oe,fe,e),fe.init(me),bn=new Zf(oe,fe,me),C=new qf(oe,fe,me),de=new Np(oe),Z=new Ff,$=new Yf(oe,fe,C,Z,me,bn,de),Te=new Pp(x),Le=new Lp(x),De=new Ep(oe,me),pn=new wp(oe,fe,De,me),Ve=new Up(oe,De,de,pn),Je=new zp(oe,Ve,De,de),fr=new Fp(oe,me,$),Ke=new Cp(Z),We=new Bf(x,Te,Le,fe,me,pn,Ke),qe=new Kf(x,Z),ct=new Hf,jt=new Xf(fe,me),gt=new Tp(x,Te,Le,C,Je,d,l),bt=new jf(x,Je,me),He=new Qf(oe,de,me,C),ri=new Ap(oe,fe,de,me),fi=new Dp(oe,fe,de,me),de.programs=We.programs,x.capabilities=me,x.extensions=fe,x.properties=Z,x.renderLists=ct,x.shadowMap=bt,x.state=C,x.info=de}Cn();let rn=new gc(x,oe);function sa(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function vs(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let z=de.autoReset,se=bt.enabled,pe=bt.autoUpdate,we=bt.needsUpdate,xe=bt.type;Cn(),de.autoReset=z,bt.enabled=se,bt.autoUpdate=pe,bt.needsUpdate=we,bt.type=xe}function ln(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function mr(z){let se=z.target;se.removeEventListener("dispose",mr),(function(pe){(function(we){let xe=Z.get(we).programs;xe!==void 0&&(xe.forEach((function(ze){We.releaseProgram(ze)})),we.isShaderMaterial&&We.releaseShaderCache(we))})(pe),Z.remove(pe)})(se)}function aa(z,se,pe){z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,Ci(z,se,pe),z.side=Xi,z.needsUpdate=!0,Ci(z,se,pe),z.side=2):Ci(z,se,pe)}this.xr=rn,this.getContext=function(){return oe},this.getContextAttributes=function(){return oe.getContextAttributes()},this.forceContextLoss=function(){let z=fe.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=fe.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(z){z!==void 0&&(_e=z,this.setSize(be,Oe,!1))},this.getSize=function(z){return z.set(be,Oe)},this.setSize=function(z,se,pe=!0){rn.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(be=z,Oe=se,t.width=Math.floor(z*_e),t.height=Math.floor(se*_e),pe===!0&&(t.style.width=z+"px",t.style.height=se+"px"),this.setViewport(0,0,z,se))},this.getDrawingBufferSize=function(z){return z.set(be*_e,Oe*_e).floor()},this.setDrawingBufferSize=function(z,se,pe){be=z,Oe=se,_e=pe,t.width=Math.floor(z*pe),t.height=Math.floor(se*pe),this.setViewport(0,0,z,se)},this.getCurrentViewport=function(z){return z.copy(J)},this.getViewport=function(z){return z.copy(ee)},this.setViewport=function(z,se,pe,we){z.isVector4?ee.set(z.x,z.y,z.z,z.w):ee.set(z,se,pe,we),C.viewport(J.copy(ee).multiplyScalar(_e).floor())},this.getScissor=function(z){return z.copy(he)},this.setScissor=function(z,se,pe,we){z.isVector4?he.set(z.x,z.y,z.z,z.w):he.set(z,se,pe,we),C.scissor(le.copy(he).multiplyScalar(_e).floor())},this.getScissorTest=function(){return Be},this.setScissorTest=function(z){C.setScissorTest(Be=z)},this.setOpaqueSort=function(z){ce=z},this.setTransparentSort=function(z){Me=z},this.getClearColor=function(z){return z.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(z=!0,se=!0,pe=!0){let we=0;if(z){let xe=!1;if(F!==null){let ze=F.texture.format;xe=ze===xd||ze===_d||ze===yd}if(xe){let ze=F.texture.type,nt=ze===ar||ze===Hi||ze===$c||ze===or||ze===gd||ze===vd,it=gt.getClearColor(),pt=gt.getClearAlpha(),ut=it.r,ht=it.g,rt=it.b;nt?(f[0]=ut,f[1]=ht,f[2]=rt,f[3]=pt,oe.clearBufferuiv(oe.COLOR,0,f)):(_[0]=ut,_[1]=ht,_[2]=rt,_[3]=pt,oe.clearBufferiv(oe.COLOR,0,_))}else we|=oe.COLOR_BUFFER_BIT}se&&(we|=oe.DEPTH_BUFFER_BIT),pe&&(we|=oe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe.clear(we)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",sa,!1),t.removeEventListener("webglcontextrestored",vs,!1),t.removeEventListener("webglcontextcreationerror",ln,!1),ct.dispose(),jt.dispose(),Z.dispose(),Te.dispose(),Le.dispose(),Je.dispose(),pn.dispose(),He.dispose(),We.dispose(),rn.dispose(),rn.removeEventListener("sessionstart",oa),rn.removeEventListener("sessionend",Sn),ue&&(ue.dispose(),ue=null),zn.stop()},this.renderBufferDirect=function(z,se,pe,we,xe,ze){se===null&&(se=q);let nt=xe.isMesh&&xe.matrixWorld.determinant()<0,it=(function(Ct,Tn,sn,St,At){Tn.isScene!==!0&&(Tn=q),$.resetTextureUnits();let vr=Tn.fog,ys=St.isMeshStandardMaterial?Tn.environment:null,Yo=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ai,Pi=(St.isMeshStandardMaterial?Le:Te).get(St.envMap||ys),ua=St.vertexColors===!0&&!!sn.attributes.color&&sn.attributes.color.itemSize===4,da=!!sn.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),sh=!!sn.morphAttributes.position,ah=!!sn.morphAttributes.normal,Zo=!!sn.morphAttributes.color,pa=Vi;St.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(pa=x.toneMapping));let _s=sn.morphAttributes.position||sn.morphAttributes.normal||sn.morphAttributes.color,fa=_s!==void 0?_s.length:0,Pt=Z.get(St),yr=g.state.lights;if(I===!0&&(K===!0||Ct!==k)){let fn=Ct===k&&St.id===j;Ke.setState(St,Ct,fn)}let Hn=!1;St.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==yr.state.version||Pt.outputColorSpace!==Yo||At.isBatchedMesh&&Pt.batching===!1?Hn=!0:At.isBatchedMesh||Pt.batching!==!0?At.isInstancedMesh&&Pt.instancing===!1?Hn=!0:At.isInstancedMesh||Pt.instancing!==!0?At.isSkinnedMesh&&Pt.skinning===!1?Hn=!0:At.isSkinnedMesh||Pt.skinning!==!0?At.isInstancedMesh&&Pt.instancingColor===!0&&At.instanceColor===null||At.isInstancedMesh&&Pt.instancingColor===!1&&At.instanceColor!==null||Pt.envMap!==Pi||St.fog===!0&&Pt.fog!==vr?Hn=!0:Pt.numClippingPlanes===void 0||Pt.numClippingPlanes===Ke.numPlanes&&Pt.numIntersection===Ke.numIntersection?(Pt.vertexAlphas!==ua||Pt.vertexTangents!==da||Pt.morphTargets!==sh||Pt.morphNormals!==ah||Pt.morphColors!==Zo||Pt.toneMapping!==pa||me.isWebGL2===!0&&Pt.morphTargetsCount!==fa)&&(Hn=!0):Hn=!0:Hn=!0:Hn=!0:Hn=!0:(Hn=!0,Pt.__version=St.version);let ai=Pt.currentProgram;Hn===!0&&(ai=Ci(St,Tn,At));let ma=!1,cn=!1,hn=!1,$t=ai.getUniforms(),wn=Pt.uniforms;if(C.useProgram(ai.program)&&(ma=!0,cn=!0,hn=!0),St.id!==j&&(j=St.id,cn=!0),ma||k!==Ct){$t.setValue(oe,"projectionMatrix",Ct.projectionMatrix),$t.setValue(oe,"viewMatrix",Ct.matrixWorldInverse);let fn=$t.map.cameraPosition;fn!==void 0&&fn.setValue(oe,X.setFromMatrixPosition(Ct.matrixWorld)),me.logarithmicDepthBuffer&&$t.setValue(oe,"logDepthBufFC",2/(Math.log(Ct.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&$t.setValue(oe,"isOrthographic",Ct.isOrthographicCamera===!0),k!==Ct&&(k=Ct,cn=!0,hn=!0)}if(At.isSkinnedMesh){$t.setOptional(oe,At,"bindMatrix"),$t.setOptional(oe,At,"bindMatrixInverse");let fn=At.skeleton;fn&&(me.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),$t.setValue(oe,"boneTexture",fn.boneTexture,$)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}At.isBatchedMesh&&($t.setOptional(oe,At,"batchingTexture"),$t.setValue(oe,"batchingTexture",At._matricesTexture,$));let Zi=sn.morphAttributes;(Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0&&me.isWebGL2===!0)&&fr.update(At,sn,ai),(cn||Pt.receiveShadow!==At.receiveShadow)&&(Pt.receiveShadow=At.receiveShadow,$t.setValue(oe,"receiveShadow",At.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(wn.envMap.value=Pi,wn.flipEnvMap.value=Pi.isCubeTexture&&Pi.isRenderTargetTexture===!1?-1:1),cn&&($t.setValue(oe,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&(Vt=hn,(Ln=wn).ambientLightColor.needsUpdate=Vt,Ln.lightProbe.needsUpdate=Vt,Ln.directionalLights.needsUpdate=Vt,Ln.directionalLightShadows.needsUpdate=Vt,Ln.pointLights.needsUpdate=Vt,Ln.pointLightShadows.needsUpdate=Vt,Ln.spotLights.needsUpdate=Vt,Ln.spotLightShadows.needsUpdate=Vt,Ln.rectAreaLights.needsUpdate=Vt,Ln.hemisphereLights.needsUpdate=Vt),vr&&St.fog===!0&&qe.refreshFogUniforms(wn,vr),qe.refreshMaterialUniforms(wn,St,_e,Oe,ue),jr.upload(oe,ca(Pt),wn,$));var Ln,Vt;if(St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(jr.upload(oe,ca(Pt),wn,$),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&$t.setValue(oe,"center",At.center),$t.setValue(oe,"modelViewMatrix",At.modelViewMatrix),$t.setValue(oe,"normalMatrix",At.normalMatrix),$t.setValue(oe,"modelMatrix",At.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let fn=St.uniformsGroups;for(let Li=0,ga=fn.length;Li<ga;Li++)if(me.isWebGL2){let va=fn[Li];He.update(va,ai),He.bind(va,ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ai})(z,se,pe,we,xe);C.setMaterial(we,nt);let pt=pe.index,ut=1;if(we.wireframe===!0){if(pt=Ve.getWireframeAttribute(pe),pt===void 0)return;ut=2}let ht=pe.drawRange,rt=pe.attributes.position,Ot=ht.start*ut,Pn=(ht.start+ht.count)*ut;ze!==null&&(Ot=Math.max(Ot,ze.start*ut),Pn=Math.min(Pn,(ze.start+ze.count)*ut)),pt!==null?(Ot=Math.max(Ot,0),Pn=Math.min(Pn,pt.count)):rt!=null&&(Ot=Math.max(Ot,0),Pn=Math.min(Pn,rt.count));let jn=Pn-Ot;if(jn<0||jn===1/0)return;let mi;pn.setup(xe,we,it,pe,pt);let Bt=ri;if(pt!==null&&(mi=De.get(pt),Bt=fi,Bt.setIndex(mi)),xe.isMesh)we.wireframe===!0?(C.setLineWidth(we.wireframeLinewidth*Q()),Bt.setMode(oe.LINES)):Bt.setMode(oe.TRIANGLES);else if(xe.isLine){let Ct=we.linewidth;Ct===void 0&&(Ct=1),C.setLineWidth(Ct*Q()),xe.isLineSegments?Bt.setMode(oe.LINES):xe.isLineLoop?Bt.setMode(oe.LINE_LOOP):Bt.setMode(oe.LINE_STRIP)}else xe.isPoints?Bt.setMode(oe.POINTS):xe.isSprite&&Bt.setMode(oe.TRIANGLES);if(xe.isBatchedMesh)Bt.renderMultiDraw(xe._multiDrawStarts,xe._multiDrawCounts,xe._multiDrawCount);else if(xe.isInstancedMesh)Bt.renderInstances(Ot,jn,xe.count);else if(pe.isInstancedBufferGeometry){let Ct=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Tn=Math.min(pe.instanceCount,Ct);Bt.renderInstances(Ot,jn,Tn)}else Bt.render(Ot,jn)},this.compile=function(z,se,pe=null){pe===null&&(pe=z),g=jt.get(pe),g.init(),y.push(g),pe.traverseVisible((function(xe){xe.isLight&&xe.layers.test(se.layers)&&(g.pushLight(xe),xe.castShadow&&g.pushShadow(xe))})),z!==pe&&z.traverseVisible((function(xe){xe.isLight&&xe.layers.test(se.layers)&&(g.pushLight(xe),xe.castShadow&&g.pushShadow(xe))})),g.setupLights(x._useLegacyLights);let we=new Set;return z.traverse((function(xe){let ze=xe.material;if(ze)if(Array.isArray(ze))for(let nt=0;nt<ze.length;nt++){let it=ze[nt];aa(it,pe,xe),we.add(it)}else aa(ze,pe,xe),we.add(ze)})),y.pop(),g=null,we},this.compileAsync=function(z,se,pe=null){let we=this.compile(z,se,pe);return new Promise((xe=>{function ze(){we.forEach((function(nt){Z.get(nt).currentProgram.isReady()&&we.delete(nt)})),we.size!==0?setTimeout(ze,10):xe(z)}fe.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)}))};let si=null;function oa(){zn.stop()}function Sn(){zn.start()}let zn=new wd;function Lt(z,se,pe,we){if(z.visible===!1)return;if(z.layers.test(se.layers)){if(z.isGroup)pe=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(se);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||U.intersectsSprite(z)){we&&X.setFromMatrixPosition(z.matrixWorld).applyMatrix4(V);let ze=Je.update(z),nt=z.material;nt.visible&&M.push(z,ze,nt,pe,X.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||U.intersectsObject(z))){let ze=Je.update(z),nt=z.material;if(we&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),X.copy(z.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),X.copy(ze.boundingSphere.center)),X.applyMatrix4(z.matrixWorld).applyMatrix4(V)),Array.isArray(nt)){let it=ze.groups;for(let pt=0,ut=it.length;pt<ut;pt++){let ht=it[pt],rt=nt[ht.materialIndex];rt&&rt.visible&&M.push(z,ze,rt,pe,X.z,ht)}}else nt.visible&&M.push(z,ze,nt,pe,X.z,null)}}let xe=z.children;for(let ze=0,nt=xe.length;ze<nt;ze++)Lt(xe[ze],se,pe,we)}function gr(z,se,pe,we){let xe=z.opaque,ze=z.transmissive,nt=z.transparent;g.setupLightsView(pe),I===!0&&Ke.setGlobalState(x.clippingPlanes,pe),ze.length>0&&(function(it,pt,ut,ht){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;let Ot=me.isWebGL2;ue===null&&(ue=new Mn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?Qn:ar,minFilter:Zr,samples:Ot?4:0})),x.getDrawingBufferSize(ne),Ot?ue.setSize(ne.x,ne.y):ue.setSize(uo(ne.x),uo(ne.y));let Pn=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(ie),ae=x.getClearAlpha(),ae<1&&x.setClearColor(16777215,.5),x.clear();let jn=x.toneMapping;x.toneMapping=Vi,En(it,ut,ht),$.updateMultisampleRenderTarget(ue),$.updateRenderTargetMipmap(ue);let mi=!1;for(let Bt=0,Ct=pt.length;Bt<Ct;Bt++){let Tn=pt[Bt],sn=Tn.object,St=Tn.geometry,At=Tn.material,vr=Tn.group;if(At.side===2&&sn.layers.test(ht.layers)){let ys=At.side;At.side=vn,At.needsUpdate=!0,la(sn,ut,ht,St,At,vr),At.side=ys,At.needsUpdate=!0,mi=!0}}mi===!0&&($.updateMultisampleRenderTarget(ue),$.updateRenderTargetMipmap(ue)),x.setRenderTarget(Pn),x.setClearColor(ie,ae),x.toneMapping=jn})(xe,ze,se,pe),we&&C.viewport(J.copy(we)),xe.length>0&&En(xe,se,pe),ze.length>0&&En(ze,se,pe),nt.length>0&&En(nt,se,pe),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function En(z,se,pe){let we=se.isScene===!0?se.overrideMaterial:null;for(let xe=0,ze=z.length;xe<ze;xe++){let nt=z[xe],it=nt.object,pt=nt.geometry,ut=we===null?nt.material:we,ht=nt.group;it.layers.test(pe.layers)&&la(it,se,pe,pt,ut,ht)}}function la(z,se,pe,we,xe,ze){z.onBeforeRender(x,se,pe,we,xe,ze),z.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),xe.onBeforeRender(x,se,pe,we,z,ze),xe.transparent===!0&&xe.side===2&&xe.forceSinglePass===!1?(xe.side=vn,xe.needsUpdate=!0,x.renderBufferDirect(pe,se,we,xe,z,ze),xe.side=Xi,xe.needsUpdate=!0,x.renderBufferDirect(pe,se,we,xe,z,ze),xe.side=2):x.renderBufferDirect(pe,se,we,xe,z,ze),z.onAfterRender(x,se,pe,we,xe,ze)}function Ci(z,se,pe){se.isScene!==!0&&(se=q);let we=Z.get(z),xe=g.state.lights,ze=g.state.shadowsArray,nt=xe.state.version,it=We.getParameters(z,xe.state,ze,se,pe),pt=We.getProgramCacheKey(it),ut=we.programs;we.environment=z.isMeshStandardMaterial?se.environment:null,we.fog=se.fog,we.envMap=(z.isMeshStandardMaterial?Le:Te).get(z.envMap||we.environment),ut===void 0&&(z.addEventListener("dispose",mr),ut=new Map,we.programs=ut);let ht=ut.get(pt);if(ht!==void 0){if(we.currentProgram===ht&&we.lightsStateVersion===nt)return ha(z,it),ht}else it.uniforms=We.getUniforms(z),z.onBuild(pe,it,x),z.onBeforeCompile(it,x),ht=We.acquireProgram(it,pt),ut.set(pt,ht),we.uniforms=it.uniforms;let rt=we.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(rt.clippingPlanes=Ke.uniform),ha(z,it),we.needsLights=(function(Ot){return Ot.isMeshLambertMaterial||Ot.isMeshToonMaterial||Ot.isMeshPhongMaterial||Ot.isMeshStandardMaterial||Ot.isShadowMaterial||Ot.isShaderMaterial&&Ot.lights===!0})(z),we.lightsStateVersion=nt,we.needsLights&&(rt.ambientLightColor.value=xe.state.ambient,rt.lightProbe.value=xe.state.probe,rt.directionalLights.value=xe.state.directional,rt.directionalLightShadows.value=xe.state.directionalShadow,rt.spotLights.value=xe.state.spot,rt.spotLightShadows.value=xe.state.spotShadow,rt.rectAreaLights.value=xe.state.rectArea,rt.ltc_1.value=xe.state.rectAreaLTC1,rt.ltc_2.value=xe.state.rectAreaLTC2,rt.pointLights.value=xe.state.point,rt.pointLightShadows.value=xe.state.pointShadow,rt.hemisphereLights.value=xe.state.hemi,rt.directionalShadowMap.value=xe.state.directionalShadowMap,rt.directionalShadowMatrix.value=xe.state.directionalShadowMatrix,rt.spotShadowMap.value=xe.state.spotShadowMap,rt.spotLightMatrix.value=xe.state.spotLightMatrix,rt.spotLightMap.value=xe.state.spotLightMap,rt.pointShadowMap.value=xe.state.pointShadowMap,rt.pointShadowMatrix.value=xe.state.pointShadowMatrix),we.currentProgram=ht,we.uniformsList=null,ht}function ca(z){if(z.uniformsList===null){let se=z.currentProgram.getUniforms();z.uniformsList=jr.seqWithValue(se.seq,z.uniforms)}return z.uniformsList}function ha(z,se){let pe=Z.get(z);pe.outputColorSpace=se.outputColorSpace,pe.batching=se.batching,pe.instancing=se.instancing,pe.instancingColor=se.instancingColor,pe.skinning=se.skinning,pe.morphTargets=se.morphTargets,pe.morphNormals=se.morphNormals,pe.morphColors=se.morphColors,pe.morphTargetsCount=se.morphTargetsCount,pe.numClippingPlanes=se.numClippingPlanes,pe.numIntersection=se.numClipIntersection,pe.vertexAlphas=se.vertexAlphas,pe.vertexTangents=se.vertexTangents,pe.toneMapping=se.toneMapping}zn.setAnimationLoop((function(z){si&&si(z)})),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(z){si=z,rn.setAnimationLoop(z),z===null?zn.stop():zn.start()},rn.addEventListener("sessionstart",oa),rn.addEventListener("sessionend",Sn),this.render=function(z,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(D===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(se),se=rn.getCamera()),z.isScene===!0&&z.onBeforeRender(x,z,se,F),g=jt.get(z,y.length),g.init(),y.push(g),V.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),U.setFromProjectionMatrix(V),K=this.localClippingEnabled,I=Ke.init(this.clippingPlanes,K),M=ct.get(z,S.length),M.init(),S.push(M),Lt(z,se,0,x.sortObjects),M.finish(),x.sortObjects===!0&&M.sort(ce,Me),this.info.render.frame++,I===!0&&Ke.beginShadows();let pe=g.state.shadowsArray;if(bt.render(pe,z,se),I===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),gt.render(M,z),g.setupLights(x._useLegacyLights),se.isArrayCamera){let we=se.cameras;for(let xe=0,ze=we.length;xe<ze;xe++){let nt=we[xe];gr(M,z,nt,nt.viewport)}}else gr(M,z,se);F!==null&&($.updateMultisampleRenderTarget(F),$.updateRenderTargetMipmap(F)),z.isScene===!0&&z.onAfterRender(x,z,se),pn.resetDefaultState(),j=-1,k=null,y.pop(),g=y.length>0?y[y.length-1]:null,S.pop(),M=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(z,se,pe){Z.get(z.texture).__webglTexture=se,Z.get(z.depthTexture).__webglTexture=pe;let we=Z.get(z);we.__hasExternalTextures=!0,we.__hasExternalTextures&&(we.__autoAllocateDepthBuffer=pe===void 0,we.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),we.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,se){let pe=Z.get(z);pe.__webglFramebuffer=se,pe.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(z,se=0,pe=0){F=z,B=se,L=pe;let we=!0,xe=null,ze=!1,nt=!1;if(z){let it=Z.get(z);it.__useDefaultFramebuffer!==void 0?(C.bindFramebuffer(oe.FRAMEBUFFER,null),we=!1):it.__webglFramebuffer===void 0?$.setupRenderTarget(z):it.__hasExternalTextures&&$.rebindTextures(z,Z.get(z.texture).__webglTexture,Z.get(z.depthTexture).__webglTexture);let pt=z.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(nt=!0);let ut=Z.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(xe=Array.isArray(ut[se])?ut[se][pe]:ut[se],ze=!0):xe=me.isWebGL2&&z.samples>0&&$.useMultisampledRTT(z)===!1?Z.get(z).__webglMultisampledFramebuffer:Array.isArray(ut)?ut[pe]:ut,J.copy(z.viewport),le.copy(z.scissor),G=z.scissorTest}else J.copy(ee).multiplyScalar(_e).floor(),le.copy(he).multiplyScalar(_e).floor(),G=Be;if(C.bindFramebuffer(oe.FRAMEBUFFER,xe)&&me.drawBuffers&&we&&C.drawBuffers(z,xe),C.viewport(J),C.scissor(le),C.setScissorTest(G),ze){let it=Z.get(z.texture);oe.framebufferTexture2D(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,oe.TEXTURE_CUBE_MAP_POSITIVE_X+se,it.__webglTexture,pe)}else if(nt){let it=Z.get(z.texture),pt=se||0;oe.framebufferTextureLayer(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,it.__webglTexture,pe||0,pt)}j=-1},this.readRenderTargetPixels=function(z,se,pe,we,xe,ze,nt){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=Z.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&nt!==void 0&&(it=it[nt]),it){C.bindFramebuffer(oe.FRAMEBUFFER,it);try{let pt=z.texture,ut=pt.format,ht=pt.type;if(ut!==ci&&bn.convert(ut)!==oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let rt=ht===Qn&&(fe.has("EXT_color_buffer_half_float")||me.isWebGL2&&fe.has("EXT_color_buffer_float"));if(!(ht===ar||bn.convert(ht)===oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_TYPE)||ht===Gi&&(me.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float"))||rt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=z.width-we&&pe>=0&&pe<=z.height-xe&&oe.readPixels(se,pe,we,xe,bn.convert(ut),bn.convert(ht),ze)}finally{let pt=F!==null?Z.get(F).__webglFramebuffer:null;C.bindFramebuffer(oe.FRAMEBUFFER,pt)}}},this.copyFramebufferToTexture=function(z,se,pe=0){let we=Math.pow(2,-pe),xe=Math.floor(se.image.width*we),ze=Math.floor(se.image.height*we);$.setTexture2D(se,0),oe.copyTexSubImage2D(oe.TEXTURE_2D,pe,0,0,z.x,z.y,xe,ze),C.unbindTexture()},this.copyTextureToTexture=function(z,se,pe,we=0){let xe=se.image.width,ze=se.image.height,nt=bn.convert(pe.format),it=bn.convert(pe.type);$.setTexture2D(pe,0),oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,pe.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,pe.unpackAlignment),se.isDataTexture?oe.texSubImage2D(oe.TEXTURE_2D,we,z.x,z.y,xe,ze,nt,it,se.image.data):se.isCompressedTexture?oe.compressedTexSubImage2D(oe.TEXTURE_2D,we,z.x,z.y,se.mipmaps[0].width,se.mipmaps[0].height,nt,se.mipmaps[0].data):oe.texSubImage2D(oe.TEXTURE_2D,we,z.x,z.y,nt,it,se.image),we===0&&pe.generateMipmaps&&oe.generateMipmap(oe.TEXTURE_2D),C.unbindTexture()},this.copyTextureToTexture3D=function(z,se,pe,we,xe=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ze=z.max.x-z.min.x+1,nt=z.max.y-z.min.y+1,it=z.max.z-z.min.z+1,pt=bn.convert(we.format),ut=bn.convert(we.type),ht;if(we.isData3DTexture)$.setTexture3D(we,0),ht=oe.TEXTURE_3D;else{if(!we.isDataArrayTexture&&!we.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");$.setTexture2DArray(we,0),ht=oe.TEXTURE_2D_ARRAY}oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,we.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,we.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,we.unpackAlignment);let rt=oe.getParameter(oe.UNPACK_ROW_LENGTH),Ot=oe.getParameter(oe.UNPACK_IMAGE_HEIGHT),Pn=oe.getParameter(oe.UNPACK_SKIP_PIXELS),jn=oe.getParameter(oe.UNPACK_SKIP_ROWS),mi=oe.getParameter(oe.UNPACK_SKIP_IMAGES),Bt=pe.isCompressedTexture?pe.mipmaps[xe]:pe.image;oe.pixelStorei(oe.UNPACK_ROW_LENGTH,Bt.width),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Bt.height),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,z.min.x),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,z.min.y),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,z.min.z),pe.isDataTexture||pe.isData3DTexture?oe.texSubImage3D(ht,xe,se.x,se.y,se.z,ze,nt,it,pt,ut,Bt.data):pe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),oe.compressedTexSubImage3D(ht,xe,se.x,se.y,se.z,ze,nt,it,pt,Bt.data)):oe.texSubImage3D(ht,xe,se.x,se.y,se.z,ze,nt,it,pt,ut,Bt),oe.pixelStorei(oe.UNPACK_ROW_LENGTH,rt),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Ot),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,Pn),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,jn),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,mi),xe===0&&we.generateMipmaps&&oe.generateMipmap(ht),C.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?$.setTextureCube(z,0):z.isData3DTexture?$.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?$.setTexture2DArray(z,0):$.setTexture2D(z,0),C.unbindTexture()},this.resetState=function(){B=0,L=0,F=null,C.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===eh?"display-p3":"srgb",t.unpackColorSpace=Nt.workingColorSpace===zo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ht?cr:bd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===cr?Ht:Ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},vc=class extends qs{};vc.prototype.isWebGL1Renderer=!0;var So=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},yc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new P,Eo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kt=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Us=new P,zr=new P,Hr=new P,Gr=new Ee,Ds=new Ee,Id=new yt,Xa=new P,Ns=new P,ja=new P,Wu=new Ee,zl=new Ee,Xu=new Ee,Xt=class extends Wt{constructor(e=new kt){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yc(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Eo(n,3,0,!1)),Fr.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),Id.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Hr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;qa(Xa.set(-.5,-.5,0),Hr,a,zr,i,r),qa(Ns.set(.5,-.5,0),Hr,a,zr,i,r),qa(ja.set(.5,.5,0),Hr,a,zr,i,r),Wu.set(0,0),zl.set(1,0),Xu.set(1,1);let o=e.ray.intersectTriangle(Xa,Ns,ja,!1,Us);if(o===null&&(qa(Ns.set(-.5,.5,0),Hr,a,zr,i,r),zl.set(0,1),o=e.ray.intersectTriangle(Xa,ja,Ns,!1,Us),o===null))return;let l=e.ray.origin.distanceTo(Us);l<e.near||l>e.far||t.push({distance:l,point:Us.clone(),uv:ki.getInterpolation(Us,Xa,Ns,ja,Wu,zl,Xu,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qa(s,e,t,n,i,r){Gr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ds.x=r*Gr.x-i*Gr.y,Ds.y=i*Gr.x+r*Gr.y):Ds.copy(Gr),s.copy(e),s.x+=Ds.x,s.y+=Ds.y,s.applyMatrix4(Id)}var Mm=new P,bm=new P;var Sm=new P,Em=new Ut,Tm=new Ut,wm=new P,Am=new yt,Rm=new P,Cm=new ei,Pm=new yt,Lm=new $r;var Im=new yt,Um=new yt;var To=class extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new yt,ju=new yt,Ya=[],qu=new $n,$f=new yt,Os=new lt,Bs=new ei,Ys=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),qu.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Bs.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,kr),ju.multiplyMatrices(n,kr),Os.matrixWorld=ju,Os.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var _c=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var Dm=new yt,Nm=new yt,Om=new yt,Bm=new yt,Fm=new ts,zm=new $n,Hm=new ei,Gm=new P,km=new _c,Vm=new lt;var ss=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yu=new P,Zu=new P,Ju=new yt,Hl=new $r,Za=new ei,Zs=class extends Wt{constructor(e=new xt,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yu.fromBufferAttribute(t,i-1),Zu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yu.distanceTo(Zu);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Ju.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(Ju);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new P,u=new P,p=new P,d=new P,f=this.isLineSegments?2:1,_=n.index,M=n.attributes.position;if(_!==null)for(let g=Math.max(0,a.start),S=Math.min(_.count,a.start+a.count)-1;g<S;g+=f){let y=_.getX(g),x=_.getX(g+1);if(h.fromBufferAttribute(M,y),u.fromBufferAttribute(M,x),Hl.distanceSqToSegment(h,u,d,p)>l)continue;d.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(d);D<e.near||D>e.far||t.push({distance:D,point:p.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}else for(let g=Math.max(0,a.start),S=Math.min(M.count,a.start+a.count)-1;g<S;g+=f){if(h.fromBufferAttribute(M,g),u.fromBufferAttribute(M,g+1),Hl.distanceSqToSegment(h,u,d,p)>l)continue;d.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(d);y<e.near||y>e.far||t.push({distance:y,point:p.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},Ku=new P,Qu=new P,wo=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ku.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ku.distanceTo(Qu);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rn=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new yt,xc=new $r,Ja=new ei,Ka=new P,Fn=class extends Wt{constructor(e=new xt,t=new Rn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(i),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;$u.copy(i).invert(),xc.copy(e.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,u=n.attributes.position;if(h!==null)for(let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);p<d;p++){let f=h.getX(p);Ka.fromBufferAttribute(u,f),ed(Ka,f,l,i,e,t,this)}else for(let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);p<d;p++)Ka.fromBufferAttribute(u,p),ed(Ka,p,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function ed(s,e,t,n,i,r,a){let o=xc.distanceSqToPoint(s);if(o<t){let l=new P;xc.closestPointToPoint(s,l),l.applyMatrix4(n);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var hr=class extends An{constructor(e,t,n,i,r,a,o,l,h){super(e,t,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,h=r-1;for(;l<=h;)if(i=Math.floor(l+(h-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){h=i;break}h=i-1}if(i=h,n[i]===a)return i/(r-1);let u=n[i];return(i+(a-u)/(n[i+1]-u))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],a=[],o=new P,l=new yt;for(let f=0;f<=e;f++){let _=f/e;i[f]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let h=Number.MAX_VALUE,u=Math.abs(i[0].x),p=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=h&&(h=u,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(on(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(on(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),a[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends Xn{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Ee,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*u-f*p+this.aX,h=d*p+f*u+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends Js{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,p){let d=(a-r)/h-(o-r)/(h+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+p)+(l-o)/p;d*=u,f*=u,i(a,o,d,f)},calc:function(r){let a=r*r;return s+e*r+t*a+n*(a*r)}}}var Qa=new P,Gl=new nh,kl=new nh,Vl=new nh,ur=class extends Xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,l,h=Math.floor(a),u=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/r)+1)*r:u===0&&h===r-1&&(h=r-2,u=1),this.closed||h>0?o=i[(h-1)%r]:(Qa.subVectors(i[0],i[1]).add(i[0]),o=Qa);let p=i[h%r],d=i[(h+1)%r];if(this.closed||h+2<r?l=i[(h+2)%r]:(Qa.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(l),f);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),Gl.initNonuniformCatmullRom(o.x,p.x,d.x,l.x,_,M,g),kl.initNonuniformCatmullRom(o.y,p.y,d.y,l.y,_,M,g),Vl.initNonuniformCatmullRom(o.z,p.z,d.z,l.z,_,M,g)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(o.x,p.x,d.x,l.x,this.tension),kl.initCatmullRom(o.y,p.y,d.y,l.y,this.tension),Vl.initCatmullRom(o.z,p.z,d.z,l.z,this.tension));return n.set(Gl.calc(u),kl.calc(u),Vl.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(s,e,t,n,i){let r=.5*(n-e),a=.5*(i-t),o=s*s;return(2*t-2*n+r+a)*(s*o)+(-3*t+3*n-2*r-a)*o+r*s+t}function ks(s,e,t,n){return(function(i,r){let a=1-i;return a*a*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function Vs(s,e,t,n,i){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,n)+(function(r,a){return r*r*r*a})(s,i)}var Ao=class extends Xn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(e,i.x,r.x,a.x,o.x),Vs(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends Xn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(e,i.x,r.x,a.x,o.x),Vs(e,i.y,r.y,a.y,o.y),Vs(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends Xn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends Xn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Xn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ks(e,i.x,r.x,a.x),ks(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Xn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ks(e,i.x,r.x,a.x),ks(e,i.y,r.y,a.y),ks(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],u=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(td(o,l.x,h.x,u.x,p.x),td(o,l.y,h.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},Io=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:ur,CubicBezierCurve:Ao,CubicBezierCurve3:bc,EllipseCurve:Js,LineCurve:Ro,LineCurve3:Sc,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Po,SplineCurve:Lo}),Ec=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Io[i.type]().fromJSON(i))}return this}},Ks=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Co(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ao(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let h=new Js(e,t,n,i,r,a,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Uo=class s extends xt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=on(i,0,2*Math.PI);let r=[],a=[],o=[],l=[],h=[],u=1/t,p=new P,d=new Ee,f=new P,_=new P,M=new P,g=0,S=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,S=e[y+1].y-e[y].y,f.x=1*S,f.y=-g,f.z=0*S,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:g=e[y+1].x-e[y].x,S=e[y+1].y-e[y].y,f.x=1*S,f.y=-g,f.z=0*S,_.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(_)}for(let y=0;y<=t;y++){let x=n+y*u*i,D=Math.sin(x),B=Math.cos(x);for(let L=0;L<=e.length-1;L++){p.x=e[L].x*D,p.y=e[L].y,p.z=e[L].x*B,a.push(p.x,p.y,p.z),d.x=y/t,d.y=L/(e.length-1),o.push(d.x,d.y);let F=l[3*L+0]*D,j=l[3*L+1],k=l[3*L+0]*B;h.push(F,j,k)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let D=x+y*e.length,B=D,L=D+e.length,F=D+e.length+1,j=D+1;r.push(B,L,j),r.push(F,j,L)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Tc=class s extends Uo{constructor(e=1,t=1,n=4,i=8){let r=new Ks;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},wc=class s extends xt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new P,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=n+p/t*i;h.x=e*Math.cos(f),h.y=e*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Do=class s extends xt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let u=[],p=[],d=[],f=[],_=0,M=[],g=n/2,S=0;function y(x){let D=_,B=new Ee,L=new P,F=0,j=x===!0?e:t,k=x===!0?1:-1;for(let le=1;le<=i;le++)p.push(0,g*k,0),d.push(0,k,0),f.push(.5,.5),_++;let J=_;for(let le=0;le<=i;le++){let G=le/i*l+o,ie=Math.cos(G),ae=Math.sin(G);L.x=j*ae,L.y=g*k,L.z=j*ie,p.push(L.x,L.y,L.z),d.push(0,k,0),B.x=.5*ie+.5,B.y=.5*ae*k+.5,f.push(B.x,B.y),_++}for(let le=0;le<i;le++){let G=D+le,ie=J+le;x===!0?u.push(ie,ie+1,G):u.push(ie+1,ie,G),F+=3}h.addGroup(S,F,x===!0?1:2),S+=F}(function(){let x=new P,D=new P,B=0,L=(t-e)/n;for(let F=0;F<=r;F++){let j=[],k=F/r,J=k*(t-e)+e;for(let le=0;le<=i;le++){let G=le/i,ie=G*l+o,ae=Math.sin(ie),be=Math.cos(ie);D.x=J*ae,D.y=-k*n+g,D.z=J*be,p.push(D.x,D.y,D.z),x.set(ae,L,be).normalize(),d.push(x.x,x.y,x.z),f.push(G,1-k),j.push(_++)}M.push(j)}for(let F=0;F<i;F++)for(let j=0;j<r;j++){let k=M[j][F],J=M[j+1][F],le=M[j+1][F+1],G=M[j][F+1];u.push(k,J,G),u.push(J,le,G),B+=6}h.addGroup(S,B,0),S+=B})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ac=class s extends Do{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dr=class s extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function o(d,f,_,M){let g=M+1,S=[];for(let y=0;y<=g;y++){S[y]=[];let x=d.clone().lerp(_,y/g),D=f.clone().lerp(_,y/g),B=g-y;for(let L=0;L<=B;L++)S[y][L]=L===0&&y===g?x:x.clone().lerp(D,L/B)}for(let y=0;y<g;y++)for(let x=0;x<2*(g-y)-1;x++){let D=Math.floor(x/2);x%2==0?(l(S[y][D+1]),l(S[y+1][D]),l(S[y][D])):(l(S[y][D+1]),l(S[y+1][D+1]),l(S[y+1][D]))}}function l(d){r.push(d.x,d.y,d.z)}function h(d,f){let _=3*d;f.x=e[_+0],f.y=e[_+1],f.z=e[_+2]}function u(d,f,_,M){M<0&&d.x===1&&(a[f]=d.x-1),_.x===0&&_.z===0&&(a[f]=M/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new P,_=new P,M=new P;for(let g=0;g<t.length;g+=3)h(t[g+0],f),h(t[g+1],_),h(t[g+2],M),o(f,_,M,d)})(i),(function(d){let f=new P;for(let _=0;_<r.length;_+=3)f.x=r[_+0],f.y=r[_+1],f.z=r[_+2],f.normalize().multiplyScalar(d),r[_+0]=f.x,r[_+1]=f.y,r[_+2]=f.z})(n),(function(){let d=new P;for(let _=0;_<r.length;_+=3){d.x=r[_+0],d.y=r[_+1],d.z=r[_+2];let M=p(d)/2/Math.PI+.5,g=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(M,1-g)}var f;(function(){let _=new P,M=new P,g=new P,S=new P,y=new Ee,x=new Ee,D=new Ee;for(let B=0,L=0;B<r.length;B+=9,L+=6){_.set(r[B+0],r[B+1],r[B+2]),M.set(r[B+3],r[B+4],r[B+5]),g.set(r[B+6],r[B+7],r[B+8]),y.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),D.set(a[L+4],a[L+5]),S.copy(_).add(M).add(g).divideScalar(3);let F=p(S);u(y,L+0,_,F),u(x,L+2,M,F),u(D,L+4,g,F)}})(),(function(){for(let _=0;_<a.length;_+=6){let M=a[_+0],g=a[_+2],S=a[_+4],y=Math.max(M,g,S),x=Math.min(M,g,S);y>.9&&x<.1&&(M<.2&&(a[_+0]+=1),g<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}})()})(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Rc=class s extends dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},$a=new P,eo=new P,Wl=new P,to=new ki,Cc=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Wr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],u=["a","b","c"],p=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){a?(h[0]=a.getX(_),h[1]=a.getX(_+1),h[2]=a.getX(_+2)):(h[0]=_,h[1]=_+1,h[2]=_+2);let{a:M,b:g,c:S}=to;if(M.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),S.fromBufferAttribute(o,h[2]),to.getNormal(Wl),p[0]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,p[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,p[2]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let y=0;y<3;y++){let x=(y+1)%3,D=p[y],B=p[x],L=to[u[y]],F=to[u[x]],j=`${D}_${B}`,k=`${B}_${D}`;k in d&&d[k]?(Wl.dot(d[k].normal)<=r&&(f.push(L.x,L.y,L.z),f.push(F.x,F.y,F.z)),d[k]=null):j in d||(d[j]={index0:h[y],index1:h[x],normal:Wl.clone()})}}for(let _ in d)if(d[_]){let{index0:M,index1:g}=d[_];$a.fromBufferAttribute(o,M),eo.fromBufferAttribute(o,g),f.push($a.x,$a.y,$a.z),f.push(eo.x,eo.y,eo.z)}this.setAttribute("position",new tt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},No=class extends Ks{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ks().fromJSON(i))}return this}},em=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=nd(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,u,p,d,f;if(n&&(r=(function(_,M,g,S){let y=[],x,D,B,L,F;for(x=0,D=M.length;x<D;x++)B=M[x]*S,L=x<D-1?M[x+1]*S:_.length,F=nd(_,B,L,S,!1),F===F.next&&(F.steiner=!0),y.push(lm(F));for(y.sort(sm),x=0;x<y.length;x++)g=am(y[x],g);return g})(s,e,r,t)),s.length>80*t){o=h=s[0],l=u=s[1];for(let _=t;_<i;_+=t)p=s[_],d=s[_+1],p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d);f=Math.max(h-o,u-l),f=f!==0?32767/f:0}return Qs(r,a,t,o,l,f,0),a};function nd(s,e,t,n,i){let r,a;if(i===(function(o,l,h,u){let p=0;for(let d=l,f=h-u;d<h;d+=u)p+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return p})(s,e,t,n)>0)for(r=e;r<t;r+=n)a=id(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=id(r,s[r],s[r+1],a);return a&&Go(a,a.next)&&(ea(a),a=a.next),a}function pr(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!Go(n,n.next)&&Gt(n.prev,n,n.next)!==0)n=n.next;else{if(ea(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Qs(s,e,t,n,i,r,a){if(!s)return;!a&&r&&(function(u,p,d,f){let _=u;do _.z===0&&(_.z=Pc(_.x,_.y,p,d,f)),_.prevZ=_.prev,_.nextZ=_.next,_=_.next;while(_!==u);_.prevZ.nextZ=null,_.prevZ=null,(function(M){let g,S,y,x,D,B,L,F,j=1;do{for(S=M,M=null,D=null,B=0;S;){for(B++,y=S,L=0,g=0;g<j&&(L++,y=y.nextZ,y);g++);for(F=j;L>0||F>0&&y;)L!==0&&(F===0||!y||S.z<=y.z)?(x=S,S=S.nextZ,L--):(x=y,y=y.nextZ,F--),D?D.nextZ=x:M=x,x.prevZ=D,D=x;S=y}D.nextZ=null,j*=2}while(B>1)})(_)})(s,n,i,r);let o,l,h=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?nm(s,n,i,r):tm(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ea(s),s=l.next,h=l.next;else if((s=l)===h){a?a===1?Qs(s=im(pr(s),e,t),e,t,n,i,r,2):a===2&&rm(s,e,t,n,i,r):Qs(pr(s),e,t,n,i,r,1);break}}function tm(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,h=n.y,u=i<r?i<a?i:a:r<a?r:a,p=o<l?o<h?o:h:l<h?l:h,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>h?o:h:l>h?l:h,_=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=p&&_.y<=f&&Vr(i,o,r,l,a,h,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function nm(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Gt(i,r,a)>=0)return!1;let o=i.x,l=r.x,h=a.x,u=i.y,p=r.y,d=a.y,f=o<l?o<h?o:h:l<h?l:h,_=u<p?u<d?u:d:p<d?p:d,M=o>l?o>h?o:h:l>h?l:h,g=u>p?u>d?u:d:p>d?p:d,S=Pc(f,_,e,t,n),y=Pc(M,g,e,t,n),x=s.prevZ,D=s.nextZ;for(;x&&x.z>=S&&D&&D.z<=y;){if(x.x>=f&&x.x<=M&&x.y>=_&&x.y<=g&&x!==i&&x!==a&&Vr(o,u,l,p,h,d,x.x,x.y)&&Gt(x.prev,x,x.next)>=0||(x=x.prevZ,D.x>=f&&D.x<=M&&D.y>=_&&D.y<=g&&D!==i&&D!==a&&Vr(o,u,l,p,h,d,D.x,D.y)&&Gt(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;x&&x.z>=S;){if(x.x>=f&&x.x<=M&&x.y>=_&&x.y<=g&&x!==i&&x!==a&&Vr(o,u,l,p,h,d,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;D&&D.z<=y;){if(D.x>=f&&D.x<=M&&D.y>=_&&D.y<=g&&D!==i&&D!==a&&Vr(o,u,l,p,h,d,D.x,D.y)&&Gt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function im(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Go(i,r)&&Ud(i,n,n.next,r)&&$s(i,r)&&$s(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ea(n),ea(n.next),n=s=r),n=n.next}while(n!==s);return pr(n)}function rm(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cm(a,o)){let l=Dd(a,o);return a=pr(a,a.next),l=pr(l,l.next),Qs(a,e,t,n,i,r,0),void Qs(l,e,t,n,i,r,0)}o=o.next}a=a.next}while(a!==s)}function sm(s,e){return s.x-e.x}function am(s,e){let t=(function(i,r){let a,o=r,l=-1/0,h=i.x,u=i.y;do{if(u<=o.y&&u>=o.next.y&&o.next.y!==o.y){let g=o.x+(u-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(g<=h&&g>l&&(l=g,a=o.x<o.next.x?o:o.next,g===h))return a}o=o.next}while(o!==r);if(!a)return null;let p=a,d=a.x,f=a.y,_,M=1/0;o=a;do h>=o.x&&o.x>=d&&h!==o.x&&Vr(u<f?h:l,u,d,f,u<f?l:h,u,o.x,o.y)&&(_=Math.abs(u-o.y)/(h-o.x),$s(o,i)&&(_<M||_===M&&(o.x>a.x||o.x===a.x&&om(a,o)))&&(a=o,M=_)),o=o.next;while(o!==p);return a})(s,e);if(!t)return e;let n=Dd(t,s);return pr(n,n.next),pr(t,t.next)}function om(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function Pc(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function lm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Vr(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function cm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Ud(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&($s(s,e)&&$s(e,s)&&(function(t,n){let i=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||Go(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Go(s,e){return s.x===e.x&&s.y===e.y}function Ud(s,e,t,n){let i=io(Gt(s,e,t)),r=io(Gt(s,e,n)),a=io(Gt(t,n,s)),o=io(Gt(t,n,e));return i!==r&&a!==o||!(i!==0||!no(s,t,e))||!(r!==0||!no(s,n,e))||!(a!==0||!no(t,s,n))||!(o!==0||!no(t,e,n))}function no(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function io(s){return s>0?1:s<0?-1:0}function $s(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function Dd(s,e){let t=new Lc(s.i,s.x,s.y),n=new Lc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function id(s,e,t,n){let i=new Lc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Lc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Wi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];rd(e),sd(n,e);let a=e.length;t.forEach(rd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,sd(n,t[l]);let o=em(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function sd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ic=class s extends xt{constructor(e=new No([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:hm,x,D,B,L,F,j=!1;S&&(x=S.getSpacedPoints(u),j=!0,d=!1,D=S.computeFrenetFrames(u,!1),B=new P,L=new P,F=new P),d||(g=0,f=0,_=0,M=0);let k=o.extractPoints(h),J=k.shape,le=k.holes;if(!Wi.isClockWise(J)){J=J.reverse();for(let X=0,q=le.length;X<q;X++){let Q=le[X];Wi.isClockWise(Q)&&(le[X]=Q.reverse())}}let G=Wi.triangulateShape(J,le),ie=J;for(let X=0,q=le.length;X<q;X++){let Q=le[X];J=J.concat(Q)}function ae(X,q,Q){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,Q)}let be=J.length,Oe=G.length;function _e(X,q,Q){let fe,me,C,de=X.x-q.x,Z=X.y-q.y,$=Q.x-X.x,Te=Q.y-X.y,Le=de*de+Z*Z,De=de*Te-Z*$;if(Math.abs(De)>Number.EPSILON){let Ve=Math.sqrt(Le),Je=Math.sqrt($*$+Te*Te),We=q.x-Z/Ve,qe=q.y+de/Ve,ct=((Q.x-Te/Je-We)*Te-(Q.y+$/Je-qe)*$)/(de*Te-Z*$);fe=We+de*ct-X.x,me=qe+Z*ct-X.y;let jt=fe*fe+me*me;if(jt<=2)return new Ee(fe,me);C=Math.sqrt(jt/2)}else{let Ve=!1;de>Number.EPSILON?$>Number.EPSILON&&(Ve=!0):de<-Number.EPSILON?$<-Number.EPSILON&&(Ve=!0):Math.sign(Z)===Math.sign(Te)&&(Ve=!0),Ve?(fe=-Z,me=de,C=Math.sqrt(Le)):(fe=de,me=Z,C=Math.sqrt(Le/2))}return new Ee(fe/C,me/C)}let ce=[];for(let X=0,q=ie.length,Q=q-1,fe=X+1;X<q;X++,Q++,fe++)Q===q&&(Q=0),fe===q&&(fe=0),ce[X]=_e(ie[X],ie[Q],ie[fe]);let Me=[],ee,he=ce.concat();for(let X=0,q=le.length;X<q;X++){let Q=le[X];ee=[];for(let fe=0,me=Q.length,C=me-1,de=fe+1;fe<me;fe++,C++,de++)C===me&&(C=0),de===me&&(de=0),ee[fe]=_e(Q[fe],Q[C],Q[de]);Me.push(ee),he=he.concat(ee)}for(let X=0;X<g;X++){let q=X/g,Q=f*Math.cos(q*Math.PI/2),fe=_*Math.sin(q*Math.PI/2)+M;for(let me=0,C=ie.length;me<C;me++){let de=ae(ie[me],ce[me],fe);I(de.x,de.y,-Q)}for(let me=0,C=le.length;me<C;me++){let de=le[me];ee=Me[me];for(let Z=0,$=de.length;Z<$;Z++){let Te=ae(de[Z],ee[Z],fe);I(Te.x,Te.y,-Q)}}}let Be=_+M;for(let X=0;X<be;X++){let q=d?ae(J[X],he[X],Be):J[X];j?(L.copy(D.normals[0]).multiplyScalar(q.x),B.copy(D.binormals[0]).multiplyScalar(q.y),F.copy(x[0]).add(L).add(B),I(F.x,F.y,F.z)):I(q.x,q.y,0)}for(let X=1;X<=u;X++)for(let q=0;q<be;q++){let Q=d?ae(J[q],he[q],Be):J[q];j?(L.copy(D.normals[X]).multiplyScalar(Q.x),B.copy(D.binormals[X]).multiplyScalar(Q.y),F.copy(x[X]).add(L).add(B),I(F.x,F.y,F.z)):I(Q.x,Q.y,p/u*X)}for(let X=g-1;X>=0;X--){let q=X/g,Q=f*Math.cos(q*Math.PI/2),fe=_*Math.sin(q*Math.PI/2)+M;for(let me=0,C=ie.length;me<C;me++){let de=ae(ie[me],ce[me],fe);I(de.x,de.y,p+Q)}for(let me=0,C=le.length;me<C;me++){let de=le[me];ee=Me[me];for(let Z=0,$=de.length;Z<$;Z++){let Te=ae(de[Z],ee[Z],fe);j?I(Te.x,Te.y+x[u-1].y,x[u-1].x+Q):I(Te.x,Te.y,p+Q)}}}function U(X,q){let Q=X.length;for(;--Q>=0;){let fe=Q,me=Q-1;me<0&&(me=X.length-1);for(let C=0,de=u+2*g;C<de;C++){let Z=be*C,$=be*(C+1);ue(q+fe+Z,q+me+Z,q+me+$,q+fe+$)}}}function I(X,q,Q){l.push(X),l.push(q),l.push(Q)}function K(X,q,Q){V(X),V(q),V(Q);let fe=i.length/3,me=y.generateTopUV(n,i,fe-3,fe-2,fe-1);ne(me[0]),ne(me[1]),ne(me[2])}function ue(X,q,Q,fe){V(X),V(q),V(fe),V(q),V(Q),V(fe);let me=i.length/3,C=y.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);ne(C[0]),ne(C[1]),ne(C[3]),ne(C[1]),ne(C[2]),ne(C[3])}function V(X){i.push(l[3*X+0]),i.push(l[3*X+1]),i.push(l[3*X+2])}function ne(X){r.push(X.x),r.push(X.y)}(function(){let X=i.length/3;if(d){let q=0,Q=be*q;for(let fe=0;fe<Oe;fe++){let me=G[fe];K(me[2]+Q,me[1]+Q,me[0]+Q)}q=u+2*g,Q=be*q;for(let fe=0;fe<Oe;fe++){let me=G[fe];K(me[0]+Q,me[1]+Q,me[2]+Q)}}else{for(let q=0;q<Oe;q++){let Q=G[q];K(Q[2],Q[1],Q[0])}for(let q=0;q<Oe;q++){let Q=G[q];K(Q[0]+be*u,Q[1]+be*u,Q[2]+be*u)}}n.addGroup(X,i.length/3-X,0)})(),(function(){let X=i.length/3,q=0;U(ie,q),q+=ie.length;for(let Q=0,fe=le.length;Q<fe;Q++){let me=le[Q];U(me,q),q+=me.length}n.addGroup(X,i.length/3-X,1)})()}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Io[i.type]().fromJSON(i)),new s(n,e.options)}},hm={generateTopUV:function(s,e,t,n,i){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],h=e[3*i],u=e[3*i+1];return[new Ee(r,a),new Ee(o,l),new Ee(h,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],h=e[3*n],u=e[3*n+1],p=e[3*n+2],d=e[3*i],f=e[3*i+1],_=e[3*i+2],M=e[3*r],g=e[3*r+1],S=e[3*r+2];return Math.abs(o-u)<Math.abs(a-h)?[new Ee(a,1-l),new Ee(h,1-p),new Ee(d,1-_),new Ee(M,1-S)]:[new Ee(o,1-l),new Ee(u,1-p),new Ee(f,1-_),new Ee(g,1-S)]}},ta=class s extends dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Uc=class s extends dr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},as=class s extends xt{constructor(e=.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],h=[],u=[],p=e,d=(t-e)/(i=Math.max(1,i)),f=new P,_=new Ee;for(let M=0;M<=i;M++){for(let g=0;g<=n;g++){let S=r+g/n*a;f.x=p*Math.cos(S),f.y=p*Math.sin(S),l.push(f.x,f.y,f.z),h.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}p+=d}for(let M=0;M<i;M++){let g=M*(n+1);for(let S=0;S<n;S++){let y=S+g,x=y,D=y+n+1,B=y+n+2,L=y+1;o.push(x,D,L),o.push(D,B,L)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Dc=class s extends xt{constructor(e=new No([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let u=0;u<e.length;u++)h(e[u]),this.addGroup(o,l,u),o+=l,l=0;function h(u){let p=i.length/3,d=u.extractPoints(t),f=d.shape,_=d.holes;Wi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,S=_.length;g<S;g++){let y=_[g];Wi.isClockWise(y)===!0&&(_[g]=y.reverse())}let M=Wi.triangulateShape(f,_);for(let g=0,S=_.length;g<S;g++){let y=_[g];f=f.concat(y)}for(let g=0,S=f.length;g<S;g++){let y=f[g];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,S=M.length;g<S;g++){let y=M[g],x=y[0]+p,D=y[1]+p,B=y[2]+p;n.push(x,D,B),l+=3}}this.setIndex(n),this.setAttribute("position",new tt(i,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}},Nc=class s extends xt{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],p=new P,d=new P,f=[],_=[],M=[],g=[];for(let S=0;S<=n;S++){let y=[],x=S/n,D=0;S===0&&a===0?D=.5/t:S===n&&l===Math.PI&&(D=-.5/t);for(let B=0;B<=t;B++){let L=B/t;p.x=-e*Math.cos(i+L*r)*Math.sin(a+x*o),p.y=e*Math.cos(a+x*o),p.z=e*Math.sin(i+L*r)*Math.sin(a+x*o),_.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),g.push(L+D,1-x),y.push(h++)}u.push(y)}for(let S=0;S<n;S++)for(let y=0;y<t;y++){let x=u[S][y+1],D=u[S][y],B=u[S+1][y],L=u[S+1][y+1];(S!==0||a>0)&&f.push(x,D,L),(S!==n-1||l<Math.PI)&&f.push(D,B,L)}this.setIndex(f),this.setAttribute("position",new tt(_,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Oc=class s extends dr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Bc=class s extends xt{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],h=[],u=new P,p=new P,d=new P;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){let M=_/i*r,g=f/n*Math.PI*2;p.x=(e+t*Math.cos(g))*Math.cos(M),p.y=(e+t*Math.cos(g))*Math.sin(M),p.z=t*Math.sin(g),o.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),d.subVectors(p,u).normalize(),l.push(d.x,d.y,d.z),h.push(_/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){let M=(i+1)*f+_-1,g=(i+1)*(f-1)+_-1,S=(i+1)*(f-1)+_,y=(i+1)*f+_;a.push(M,g,y),a.push(g,S,y)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Fc=class s extends xt{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],h=[],u=[],p=new P,d=new P,f=new P,_=new P,M=new P,g=new P,S=new P;for(let x=0;x<=n;++x){let D=x/n*r*Math.PI*2;y(D,r,a,e,f),y(D+.01,r,a,e,_),g.subVectors(_,f),S.addVectors(_,f),M.crossVectors(g,S),S.crossVectors(M,g),M.normalize(),S.normalize();for(let B=0;B<=i;++B){let L=B/i*Math.PI*2,F=-t*Math.cos(L),j=t*Math.sin(L);p.x=f.x+(F*S.x+j*M.x),p.y=f.y+(F*S.y+j*M.y),p.z=f.z+(F*S.z+j*M.z),l.push(p.x,p.y,p.z),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(x/n),u.push(B/i)}}for(let x=1;x<=n;x++)for(let D=1;D<=i;D++){let B=(i+1)*(x-1)+(D-1),L=(i+1)*x+(D-1),F=(i+1)*x+D,j=(i+1)*(x-1)+D;o.push(B,L,j),o.push(L,F,j)}function y(x,D,B,L,F){let j=Math.cos(x),k=Math.sin(x),J=B/D*x,le=Math.cos(J);F.x=L*(2+le)*.5*j,F.y=L*(2+le)*k*.5,F.z=L*Math.sin(J)*.5}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},os=class s extends xt{constructor(e=new Po(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,h=new Ee,u=new P,p=[],d=[],f=[],_=[];function M(g){u=e.getPointAt(g/t,u);let S=a.normals[g],y=a.binormals[g];for(let x=0;x<=i;x++){let D=x/i*Math.PI*2,B=Math.sin(D),L=-Math.cos(D);l.x=L*S.x+B*y.x,l.y=L*S.y+B*y.y,l.z=L*S.z+B*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)M(g);M(r===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let S=0;S<=i;S++)h.x=g/t,h.y=S/i,f.push(h.x,h.y)})(),(function(){for(let g=1;g<=t;g++)for(let S=1;S<=i;S++){let y=(i+1)*(g-1)+(S-1),x=(i+1)*g+(S-1),D=(i+1)*g+S,B=(i+1)*(g-1)+S;_.push(y,x,B),_.push(x,D,B)}})()})(),this.setIndex(_),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},zc=class extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,u=l.length;h<u;++h){let p=l[h],d=p.start;for(let f=d,_=d+p.count;f<_;f+=3)for(let M=0;M<3;M++){let g=o.getX(f+M),S=o.getX(f+(M+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,S),ad(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let u=3*o+h,p=3*o+(h+1)%3;i.fromBufferAttribute(a,u),r.fromBufferAttribute(a,p),ad(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new tt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ad(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Wm=Object.freeze({__proto__:null,BoxGeometry:Bn,CapsuleGeometry:Tc,CircleGeometry:wc,ConeGeometry:Ac,CylinderGeometry:Do,DodecahedronGeometry:Rc,EdgesGeometry:Cc,ExtrudeGeometry:Ic,IcosahedronGeometry:ta,LatheGeometry:Uo,OctahedronGeometry:Uc,PlaneGeometry:Wn,PolyhedronGeometry:dr,RingGeometry:as,ShapeGeometry:Dc,SphereGeometry:Nc,TetrahedronGeometry:Oc,TorusGeometry:Bc,TorusKnotGeometry:Fc,TubeGeometry:os,WireframeGeometry:zc});var Ri=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ro(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function um(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ls=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends ls{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=e,o=2*t-n;break;case ru:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,l=2*n-t;break;case ru:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let h=.5*(n-t),u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(i-t),M=_*_,g=M*_,S=-d*g+2*d*M-d*_,y=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*_+1,x=(-1-f)*g+(1.5+f)*M+.5*_,D=f*g-f*M;for(let B=0;B!==o;++B)r[B]=S*a[u+B]+y*a[h+B]+x*a[l+B]+D*a[p+B];return r}},Gc=class extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(i-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*p+a[l+d]*u;return r}},kc=class extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&um(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(i)l=!0;else{let u=o*n,p=u-n,d=u+n;for(let f=0;f!==n;++f){let _=t[u+f];if(_!==t[p+f]||_!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Kn.prototype.TimeBufferType=Float32Array,Kn.prototype.ValueBufferType=Float32Array,Kn.prototype.DefaultInterpolation=ao;var rr=class extends Kn{};rr.prototype.ValueTypeName="bool",rr.prototype.ValueBufferType=Array,rr.prototype.DefaultInterpolation=so,rr.prototype.InterpolantFactoryMethodLinear=void 0,rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Kn{};Vc.prototype.ValueTypeName="color";var Wc=class extends Kn{};Wc.prototype.ValueTypeName="number";var Xc=class extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),h=e*o;for(let u=h+o;h!==u;h+=4)On.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ws=class extends Kn{InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion",Ws.prototype.DefaultInterpolation=ao,Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Kn{};sr.prototype.ValueTypeName="string",sr.prototype.ValueBufferType=Array,sr.prototype.DefaultInterpolation=so,sr.prototype.InterpolantFactoryMethodLinear=void 0,sr.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Kn{};jc.prototype.ValueTypeName="vector";var qc=class{constructor(e,t,n){let i=this,r,a=!1,o=0,l=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){l++,a===!1&&i.onStart!==void 0&&i.onStart(u,o,l),a=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return r?r(u):u},this.setURLModifier=function(u){return r=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=h.length;p<d;p+=2){let f=h[p],_=h[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}},dm=new qc,Yc=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var Xl=new yt,od=new P,ld=new P,na=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zc=class extends na{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Qr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;n===t.fov&&i===t.aspect&&r===t.far||(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ia=class extends cs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cd=new yt,Fs=new P,jl=new P,Jc=class extends na{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fs),jl.copy(n.position),jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jl),n.updateMatrixWorld(),i.makeTranslation(-Fs.x,-Fs.y,-Fs.z),cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd)}},qi=class extends cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kc=class extends na{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bo=class extends cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Xm=new yt,jm=new yt,qm=new yt;var hs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=hd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function hd(){return(typeof performance>"u"?Date:performance).now()}var Ym=new P,Zm=new On,Jm=new P,Km=new P;var Qm=new P,$m=new On,eg=new P,tg=new P;var ih="\\[\\]\\.:\\/",pm=new RegExp("["+ih+"]","g"),ql="[^"+ih+"]",fm="[^"+ih.replace("\\.","")+"]",mm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ql)+/(WCOD+)?/.source.replace("WCOD",fm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql)+"$"),gm=["material","materials","bones","map"],zt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let a=e[i];if(a===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=class{constructor(s,e,t){let n=t||zt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray],zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new Float32Array(1);var ig=new Ee;var rg=new P,sg=new P;var ag=new P;var og=new P,lg=new yt,cg=new yt;var hg=new P,ug=new je,dg=new je;var pg=new P,fg=new P,mg=new P;var gg=new P,vg=new js;var yg=new $n;var _g=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ko={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ym=new ns(-1,1,1,-1,0,1),rh=class extends xt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},_m=new rh,fs=class{constructor(e){this._mesh=new lt(_m,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ym)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vo=class extends ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ds.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new fs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ra=class extends ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Wo=class extends ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Xo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vo(ko),this.copyPass.material.blending=dd,this.clock=new hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(a instanceof ra?n=!0:a instanceof Wo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jo=class extends ii{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Nd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ms=class s extends ii{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new je(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,a,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let d=new Mn(r,a,{type:Qn});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Mn(r,a,{type:Qn});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Nd;this.highPassUniforms=ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=ko;this.copyUniforms=ds.clone(u.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:mt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new je,this.oldClearAlpha=1,this.basic=new Zt,this.fsQuad=new fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ms.BlurDirectionX=new Ee(1,0);ms.BlurDirectionY=new Ee(0,1);var qo=class extends rs{constructor(e=null){super();let t=new Bn;t.deleteAttribute("uv");let n=new Ri({side:vn}),i=new Ri,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new qi(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new lt(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new lt(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new lt(t,i);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let u=new lt(t,i);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let p=new lt(t,i);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let d=new lt(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new lt(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let _=new lt(t,gs(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);let M=new lt(t,gs(50));M.position.set(-16.109,18.021,-8.207),M.scale.set(.1,2.425,2.751),this.add(M);let g=new lt(t,gs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let S=new lt(t,gs(43));S.position.set(-.462,8.89,14.52),S.scale.set(4.38,5.441,.088),this.add(S);let y=new lt(t,gs(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let x=new lt(t,gs(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function gs(s){let e=new Zt;return e.color.setScalar(s),e}if(!window.__TREE_APP_BOOTED__){let h=function(){return n?Promise.resolve(null):new Promise(c=>{let v=indexedDB.open(t,1);v.onupgradeneeded=b=>{let E=b.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},v.onsuccess=b=>{l=b.target.result,c(l)},v.onerror=()=>c(null)})},u=function(c){if(!l)return null;let v=l.transaction("photos","readwrite"),b=Date.now()+Math.random().toString();return v.objectStore("photos").add({id:b,data:c}),b},p=function(){return n?Promise.resolve(n.photos||[]):l?new Promise(c=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=v=>c(v.target.result)}):Promise.resolve([])},d=function(c){l&&l.transaction("photos","readwrite").objectStore("photos").delete(c)},f=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},_=function(c){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:c})},M=function(){return n&&n.music?Promise.resolve(g(n.music)):l?new Promise(c=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=v=>c(v.target.result?v.target.result.data:null)}):Promise.resolve(null)},g=function(c){for(var v=c.split(","),b=v[0].match(/:(.*?);/)[1],E=atob(v[1]),w=E.length,m=new Uint8Array(w);w--;)m[w]=E.charCodeAt(w);return new Blob([m],{type:b})},oe=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=Xe?14e3:6e4,document.getElementById("slider-tree").value=i.particles.count,document.getElementById("slider-dust").value=i.particles.dustCount,document.getElementById("slider-snow-count").value=i.snow.count,document.getElementById("slider-snow-size").value=i.snow.sizeBase;let c=document.getElementById("input-line2");if(c.tagName==="INPUT"){let m=document.createElement("textarea");m.id="input-line2",m.className="input-glass",m.placeholder="第二行文字，可输入多行",m.setAttribute("oninput","updateTextConfig()"),c.replaceWith(m)}let v=document.getElementById("font-select");if(!v.querySelector('option[value="cyber"]')){let m=document.createElement("option");m.value="cyber",m.textContent="赛博浪漫",v.appendChild(m)}if(!document.getElementById("cyber-code")){let m=document.createElement("div");m.id="cyber-code",m.setAttribute("aria-hidden","true"),m.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(m)}let b=vs();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=b.line1,document.getElementById("display-line2").innerText=b.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let w=document.querySelector("#mb-grab span");w&&(w.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",m=>{Yi(m.target.files),m.target.value=""}),Xe||(r.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},Yi=function(c){Array.from(c||[]).forEach(v=>{if(!v.type.startsWith("image/"))return;let b=new FileReader;b.onload=E=>{let w=u(E.target.result);yr(E.target.result,w)},b.readAsDataURL(v)})},Cn=function(){let c=document.getElementById("photo-panel-list");if(!c)return;let v=L.filter(b=>b.type==="PHOTO");document.getElementById("photo-panel-count").textContent=v.length+" 张",c.innerHTML="",v.forEach((b,E)=>{let w=document.createElement("button");w.className="photo-list-button"+(r.focusTarget===b.mesh?" active":"");let m=document.createElement("img");m.alt="",m.src=b.source||b.roundTexture?.image?.toDataURL()||"";let A=document.createElement("span");A.textContent="回忆 "+String(E+1).padStart(2,"0"),w.append(m,A),w.addEventListener("click",()=>focusPhotoById(b.photoId)),c.appendChild(w)})},sa=function(){let c=document.getElementById("title-container"),v=!1,b=0,E=0,w=A=>{let T=c.getBoundingClientRect();v=!0,b=A.clientX-T.left,E=A.clientY-T.top,c.style.transform="none",c.style.right="auto",c.style.left=T.left+"px",c.style.top=T.top+"px"},m=A=>{if(!v)return;let T=window.innerWidth,R=window.innerHeight;c.style.left=Math.max(-30,Math.min(T-60,Math.round(A.clientX-b)))+"px",c.style.top=Math.max(0,Math.min(R-70,Math.round(A.clientY-E)))+"px"};c.addEventListener("pointerdown",A=>{try{c.setPointerCapture(A.pointerId)}catch{}w(A)}),c.addEventListener("pointermove",m),["pointerup","pointercancel","pointerleave"].forEach(A=>c.addEventListener(A,()=>{v=!1}))},vs=function(){return{line1:"Merry Christmas",line2:Xe?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},ln=function(c,v,b){let E=Qt.clamp((b-c)/(v-c),0,1);return E*E*(3-2*E)},mr=function(c){Q.forEach(v=>{let b=v.userData.introKind==="core"?v.geometry.index?.count||v.geometry.attributes.position.count:v.userData.count;if(!b)return;let E=Math.floor(b*c);v.geometry.setDrawRange(0,v.userData.introKind==="core"?Math.floor(E/3)*3:E)})},aa=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(He.active=!0,He.start=performance.now(),He.tree=0,He.ribbon=0,He.heart=0,He.ground=0,He.dust=0,He.photos=0,He.codeTyped=-1,He.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(c=>({element:c,html:c.innerHTML,text:c.textContent})),He.codeTotal=He.codeLines.reduce((c,v)=>c+v.text.length,0),He.line1=document.getElementById("display-line1").innerText,He.line2=document.getElementById("display-line2").innerText,He.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",mr(0))},si=function(){He.active&&(He.active=!1,He.tree=1,He.ribbon=1,He.heart=1,He.ground=1,He.dust=1,He.photos=1,He.codeLines.forEach(c=>{c.element.innerHTML=c.html}),document.getElementById("display-line1").innerText=He.line1,document.getElementById("display-line2").innerText=He.line2,document.getElementById("display-line2").style.opacity=He.line2Opacity,Z?.userData.lidGroup&&(Z.userData.lidGroup.position.y=0),Z?.userData.light&&(Z.userData.light.intensity=.6),mr(1))},oa=function(){if(!He.active)return;let c=(performance.now()-He.start)/1e3;if(c>=10){si();return}He.tree=ln(2.2,7,c),He.ribbon=ln(.6,3.8,c),He.heart=ln(6.7,7.7,c),He.ground=ln(2.6,4.4,c),He.dust=ln(3.8,7.8,c),He.photos=ln(4.8,6.5,c);let v=Math.floor(ln(0,6.4,c)*He.codeTotal);if(v!==He.codeTyped){He.codeTyped=v;let b=v,E=-1;He.codeLines.forEach((m,A)=>{let T=Math.max(0,Math.min(m.text.length,b));m.element.textContent=m.text.slice(0,T),b-=T,T<m.text.length&&E<0&&(E=A)}),E<0&&(E=He.codeLines.length-1);let w=He.codeLines[E];if(w){let m=document.createElement("span");m.className="code-cursor",m.textContent=w.element.textContent,w.element.replaceChildren(m)}}document.getElementById("display-line1").textContent=He.line1.slice(0,Math.floor(ln(7,8.7,c)*He.line1.length)),document.getElementById("display-line2").textContent=He.line2.slice(0,Math.floor(ln(8.1,9.8,c)*He.line2.length)),Z?.userData.lidGroup&&(Z.userData.lidGroup.position.y=.65*ln(.2,1.1,c)*(1-ln(3.8,5.4,c))),Z?.userData.light&&(Z.userData.light.intensity=.6+4*ln(.4,1.4,c)*(1-ln(4.5,7,c))),mr(He.ribbon)},gr=function(c,v,b){return c<v?v:c>b?b:c},En=function(c,v,b){let E=gr((b-c)/(v-c),0,1);return E*E*(3-2*E)},la=function(c){return 1-Math.pow(1-c,3)},Ci=function(c,v,b,E,w,m){m=Math.min(m,E/2,w/2),c.beginPath(),c.moveTo(v+m,b),c.arcTo(v+E,b,v+E,b+w,m),c.arcTo(v+E,b+w,v,b+w,m),c.arcTo(v,b+w,v,b,m),c.arcTo(v,b,v+E,b,m),c.closePath()},ca=function(){let c=Math.random();return c<.5?[255,238,214]:c<.8?[255,196,218]:c<.92?[255,218,158]:[172,214,255]},ha=function(){return zn.reduce((c,v)=>c+v.length,0)},z=function(c,v,b,E){let w=Xe?12:13,m=Xe?16:19,A=14,T=12,R=22,H=1-En(Lt.fade-.5,Lt.fadeEnd,v);if(H<=0)return;let N=Math.min(360,b*.62),O=R+zn.length*m+T*2;c.globalAlpha=H,c.fillStyle="rgba(7,13,23,0.72)",Ci(c,24,24,N,O,10),c.fill(),c.strokeStyle="rgba(140,190,255,0.18)",c.lineWidth=1,c.stroke(),c.font="700 "+(w+1)+"px Consolas,Menlo,monospace",c.fillStyle="#f2cf8a",c.textAlign="left",c.textBaseline="top",c.fillText("noel.js",24+A,24+T),c.font=w+"px Consolas,Menlo,monospace";let Y=ha(),te=Math.floor(En(0,Lt.code,v)*Y),ve=null;for(let ge=0;ge<zn.length;ge++){let Se=zn[ge],Re=Se.slice(0,Math.max(0,Math.min(Se.length,te)));te-=Se.length,Re&&(c.fillStyle=Se.trim().indexOf("//")===0?"#6f8aa8":"#cfe6ff",c.fillText(Re,24+A,24+T+R+ge*m)),te<0&&!ve&&(ve={x:24+A+(Re?c.measureText(Re).width:0),y:24+T+R+ge*m})}ve&&Math.floor(v*2.2)%2===0&&(c.fillStyle="#e8f4ff",c.fillText("|",ve.x,ve.y)),c.globalAlpha=1},se=function(c,v,b,E,w,m){let A=En(Lt.lidOpen,Lt.lidClose,v),T=En(.15,.55,v),R=m*.26,H=b-w/2,N=E-m/2;if(c.save(),c.globalAlpha=T,A>.02){let te=c.createRadialGradient(b,N+R*.3,0,b,N+R*.3,R*2.2);te.addColorStop(0,"rgba(255,224,240,"+.7*A+")"),te.addColorStop(1,"rgba(255,160,210,0)"),c.fillStyle=te,c.beginPath(),c.arc(b,N+R*.3,R*2.2,0,6.2832),c.fill()}let O=c.createLinearGradient(H,N,H,N+m);O.addColorStop(0,"#e78aa9"),O.addColorStop(.5,"#d26c8d"),O.addColorStop(1,"#b95378"),c.fillStyle=O,Ci(c,H,N,w,m,6),c.fill(),c.fillStyle="rgba(80,20,45,0.25)",c.fillRect(H+w*.82,N,w*.18,m);let Y=c.createLinearGradient(H,0,H+w,0);Y.addColorStop(0,"#f6dfa4"),Y.addColorStop(.5,"#e9c477"),Y.addColorStop(1,"#f6dfa4"),c.fillStyle=Y,c.fillRect(b-w*.055,N,w*.11,m),c.translate(H,N),c.rotate(-A*1.12);let W=c.createLinearGradient(0,-R,0,0);W.addColorStop(0,"#f09abc"),W.addColorStop(1,"#d97195"),c.fillStyle=W,Ci(c,0,-R,w,R,5),c.fill(),c.fillStyle=Y,c.fillRect(w*.445,-R,w*.11,R),c.restore(),c.globalAlpha=1},pe=function(c,v,b,E){if(E<=0)return;let w=16*(.5+.5*E)*(Xe?.8:1),m=c.createRadialGradient(v,b,0,v,b,w*2.2);m.addColorStop(0,"rgba(255,255,255,"+.95*E+")"),m.addColorStop(.3,"rgba(255,232,170,"+.8*E+")"),m.addColorStop(1,"rgba(255,200,120,0)"),c.fillStyle=m,c.beginPath(),c.arc(v,b,w*2.2,0,6.2832),c.fill(),c.fillStyle="rgba(255,255,255,"+E+")",c.save(),c.translate(v,b),c.rotate(Math.PI/4),c.fillRect(-w,-w*.16,w*2,w*.32),c.fillRect(-w*.16,-w,w*.32,w*2),c.restore()},we=function(){if(Sn||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let c=document.createElement("div");c.id="noel-intro",c.setAttribute("aria-hidden","true"),Object.assign(c.style,{position:"fixed",inset:"0",zIndex:"9999",background:"#020309",cursor:"pointer",overflow:"hidden"});let v=document.createElement("canvas");Object.assign(v.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),c.appendChild(v),document.body.appendChild(c);let b=v.getContext("2d"),E=Math.min(window.devicePixelRatio||1,2);function w(){v.width=Math.max(1,Math.floor(window.innerWidth*E)),v.height=Math.max(1,Math.floor(window.innerHeight*E))}w(),window.addEventListener("resize",w);let m=Xe?420:820,A=[];for(let H=0;H<m;H++){let N=Math.sqrt(Math.random()),O=Math.random()*Math.PI*2;A.push({t:N,angle:O,helixAngle:O+N*5.4,rFrac:N*Math.sqrt(Math.random())*(.94+.12*Math.random()),burstAngle:Math.random()*Math.PI*2,burstSpin:(Math.random()*1.6+.5)*(Math.random()<.5?-1:1),burstDist:.18+.82*Math.random(),size:(Xe?1.1:1.3)+Math.random()*(Xe?1.7:2.2),color:ca(),tw:Math.random()*Math.PI*2})}let T=[],R=[];for(let H=0;H<70;H++)R.push({x:Math.random(),y:Math.random()*.7,r:Math.random()*1.2+.3,a:Math.random()*.5+.08});Sn={active:!0,start:performance.now(),stage:c,ctx:b,dpr:E,parts:A,trail:T,bgStars:R},c.addEventListener("pointerdown",()=>ze(),{once:!0})},xe=function(){if(!Sn||!Sn.active)return;let c=(performance.now()-Sn.start)/1e3,{ctx:v,dpr:b,parts:E,trail:w,bgStars:m}=Sn,A=window.innerWidth,T=window.innerHeight;v.setTransform(b,0,0,b,0,0);let R=v.createLinearGradient(0,0,0,T);R.addColorStop(0,"#05070f"),R.addColorStop(1,"#020308"),v.fillStyle=R,v.fillRect(0,0,A,T),z(v,c,A,T),v.globalCompositeOperation="lighter",v.globalAlpha=1,m.forEach(re=>{v.globalAlpha=re.a*(.7+.3*Math.sin(c*2+re.x*9)),v.fillStyle="#9fb8d8",v.fillRect(re.x*A,re.y*T,re.r,re.r)}),v.globalAlpha=1;let H=A*.5,N=T*.15,O=T*.84,Y=O-N,W=Math.min(A,T)*.3,te=Math.max(4,Math.min(A,T)*.02),ve=A*.5,ge=T*.46,Se=A*(Xe?.5:.25),Re=T*(Xe?.72:.64),Ne=Math.min(A,T)*(Xe?.22:.17),Ze=Ne*.74;c>.15&&se(v,c,Se,Re,Ne,Ze);let Ce=null;if(c>=Lt.comet&&c<=Lt.cometEnd){let re=En(Lt.comet,Lt.cometEnd,c),ye=Se,Fe=Re-Ze*.55,st=ve,Pe=ge,et=Math.min(A,T)*.13*Math.sin(re*Math.PI);Ce={x:(1-re)*ye+re*st+Math.cos(re*Math.PI*2.5)*et,y:(1-re)*Fe+re*Pe+Math.sin(re*Math.PI*2.5)*et},w.push({x:Ce.x,y:Ce.y}),w.length>28&&w.shift()}else w.length&&c>Lt.cometEnd&&w.shift();for(let re=0;re<w.length;re++){let ye=w[re],Fe=(re+1)/w.length;v.globalAlpha=Fe*.5;let st=(.6+3.4*Fe)*(Xe?.7:1);v.fillStyle="#ffd9ec",v.beginPath(),v.arc(ye.x,ye.y,st,0,6.2832),v.fill()}if(v.globalAlpha=1,Ce){let re=v.createRadialGradient(Ce.x,Ce.y,0,Ce.x,Ce.y,26*(Xe?.7:1));re.addColorStop(0,"rgba(255,255,255,0.98)"),re.addColorStop(.25,"rgba(255,222,240,0.9)"),re.addColorStop(1,"rgba(255,160,210,0)"),v.fillStyle=re,v.beginPath(),v.arc(Ce.x,Ce.y,26*(Xe?.7:1),0,6.2832),v.fill()}if(c>=Lt.burst&&c<=Lt.burstEnd+.25){let re=Math.sin(gr((c-Lt.burst)/.25,0,1)*Math.PI),ye=v.createRadialGradient(ve,ge,0,ve,ge,Math.min(A,T)*.55);ye.addColorStop(0,"rgba(255,255,255,"+.9*re+")"),ye.addColorStop(.25,"rgba(255,214,236,"+.5*re+")"),ye.addColorStop(1,"rgba(255,160,210,0)"),v.fillStyle=ye,v.beginPath(),v.arc(ve,ge,Math.min(A,T)*.55,0,6.2832),v.fill()}for(let re=0;re<E.length;re++){let ye=E[re],Fe=H+Math.cos(ye.angle)*W*ye.rFrac,st=N+ye.t*Y,Pe=H+Math.cos(ye.helixAngle)*te,et=N+ye.t*Y,Tt=ve+Math.cos(ye.burstAngle+ye.burstSpin*c)*ye.burstDist*W*1.12,ke=ge+Math.sin(ye.burstAngle+ye.burstSpin*c)*ye.burstDist*W*.36,Rt,wt,at;if(c<Lt.burst)Rt=ve,wt=ge,at=0;else if(c<Lt.collapse){let Ae=gr((c-Lt.burst)/(Lt.burstEnd-Lt.burst),0,1),$e=la(Ae);Rt=ve+(Tt-ve)*$e,wt=ge+(ke-ge)*$e,at=$e}else if(c<Lt.expand){let Ae=En(Lt.collapse,Lt.collapseEnd,c);Rt=Tt+(Pe-Tt)*Ae,wt=ke+(et-ke)*Ae,at=.82}else{let Ae=ye.angle/(Math.PI*2)*.28+(1-ye.t)*.1,$e=En(Lt.expand+Ae,Lt.expandEnd,c);Rt=Pe+(Fe-Pe)*$e,wt=et+(st-et)*$e,at=.9+(.1+.22*Math.sin(c*3.1+ye.tw))*$e}if(at<=0)continue;let Qe=ye.size*(Xe?.9:1);v.globalAlpha=at>1?1:at,v.fillStyle="rgba("+ye.color[0]+","+ye.color[1]+","+ye.color[2]+","+v.globalAlpha+")",v.fillRect(Rt-Qe/2,wt-Qe/2,Qe,Qe)}if(v.globalAlpha=1,c>=Lt.expandEnd-.4){let re=En(Lt.expandEnd-.4,Lt.expandEnd+.3,c);pe(v,H,N-16*(Xe?.8:1),re)}v.globalCompositeOperation="source-over";let Ge=1-En(Lt.fade,Lt.fadeEnd,c);Sn.stage.style.opacity=String(Ge>0?Ge:0),c>=Lt.total&&ze()},ze=function(){if(!Sn||!Sn.active)return;Sn.active=!1;let c=Sn.stage;c&&(c.style.transition="opacity .45s ease",c.style.opacity="0",c.style.pointerEvents="none",setTimeout(()=>{c.remove()},480)),si()},nt=function(){let c=JSON.parse(localStorage.getItem("v16_text_config")),v=vs(),b=c&&c.line1==="把回忆，"&&c.line2==="藏进一树星光。"&&(c.fontKey||"style1")==="style1"||c&&c.line1==="Merry Christmas"&&typeof c.line2=="string"&&(c.line2.includes("折成一棵粉色的树")||c.line2.includes("极光与星海")||c.line2.includes("发光的树"));c&&!b?(document.getElementById("input-line1").value=c.line1||"",document.getElementById("input-line2").value=c.line2||"",document.getElementById("font-select").value=c.fontKey||"cyber",document.getElementById("slider-fontsize").value=c.size||100,document.getElementById("color-picker").value=c.color||"#ffd5ea",it(c.fontKey,c.line1,c.line2,c.size,c.color)):(b&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=v.line1,document.getElementById("input-line2").value=v.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",it("cyber",v.line1,v.line2,100,"#e8f3ff"))},it=function(c,v,b,E,w){let m=o[c]||o.style1,A=document.getElementById("display-line1"),T=document.getElementById("display-line2"),R=document.getElementById("title-container"),H=Number(E)||100;if(R.classList.toggle("cyber-copy",c==="cyber"),A.innerText=v,T.innerText=b,A.style.color=w,T.style.color=w,A.style.textTransform=m.transform,T.style.textTransform=m.transform,c==="cyber"){R.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",A.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",A.style.fontSize=(Xe?.37:.52)*H+"px",T.style.fontSize=(Xe?.17:.185)*H+"px",A.style.letterSpacing="1px",T.style.letterSpacing=Xe?"2px":"3px",A.style.lineHeight="1.15",T.style.lineHeight=Xe?"1.55":"1.75",A.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop=Xe?"8px":"20px",T.style.opacity=".88",A.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",T.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}R.style.fontFamily=m.font,A.style.fontFamily="inherit",T.style.fontFamily="inherit",A.style.letterSpacing=m.spacing,T.style.letterSpacing=m.spacing,A.style.textShadow=m.shadow,T.style.textShadow=m.shadow,A.style.lineHeight="1.45",T.style.lineHeight="1.45",A.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop="2px",T.style.opacity="1";let N=Xe?.34:.48;A.style.fontSize=N*H+"px",T.style.fontSize=N*H+"px"},pt=function(){if(!(De||!ne.src))try{Le||(Le=new(window.AudioContext||window.webkitAudioContext));let c=Le.createMediaElementSource(ne);De=Le.createAnalyser(),De.fftSize=256,De.smoothingTimeConstant=.78,c.connect(De),De.connect(Le.destination),Ve=new Uint8Array(De.frequencyBinCount)}catch(c){console.warn("audio analyser unavailable",c),De=null}},ut=function(){pt(),Le&&Le.state==="suspended"&&Le.resume()},ht=function(c){document.getElementById("play-btn").innerText=c?"⏸":"⏯"},rt=function(){let c=document.getElementById("gesture-hint");if(!c)return;let b={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[r.mode]||r.mode,E=typeof Xe<"u"&&Xe,w=window.__treeDebug&&window.__treeDebug.gestureState,m={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},A={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},T;if(r.gestureNotice&&performance.now()<r.gestureNoticeUntil)T=" · "+r.gestureNotice;else if(r.gestureLock){let N=w&&w.holdCandidate&&w.holdCandidate!==w.lockedMode&&w.holdMs>60?w.holdCandidate:null;if(N){let O=Math.min(99,Math.round(w.holdMs/Et.switchHoldMs*100)),Y=Math.max(0,(Et.switchHoldMs-w.holdMs)/1e3);T=E?" · 🔒 保持"+m[N]+" "+O+"% → "+A[N]:" · 🔒 保持「"+m[N]+"」"+O+"%（再保持 "+Y.toFixed(1)+" 秒 → "+A[N]+"）"}else{let O=r.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":r.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":r.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";T=E?r.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":r.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":r.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+b+O+" / 保持另一个手势约 1 秒直接切换"}}else r.mode==="FOCUS"?T=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":r.mode==="GALAXY"?T=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":r.mode==="SCATTER"?T=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":r.mode==="HEART"?T=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":T=E?" · 可做手势选择":" · 未锁定，可做手势选择";let R=typeof Ln=="function"?Ln():"",H="状态: "+b+T+R;c.innerText!==H&&(c.innerText=H)},Ot=function(){let c=document.getElementById("canvas-container");S=new rs;let v=document.createElement("canvas");v.width=768,v.height=768;let b=v.getContext("2d"),E=b.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),b.fillStyle=E,b.fillRect(0,0,768,768);let w=Ct(17170);for(let A=0;A<8200;A++){let T=w()*768,R=w()*768,H=.012+w()*.024;b.fillStyle=w()<.54?`rgba(214,238,226,${H})`:`rgba(8,30,27,${H})`,b.fillRect(T,R,1+w()*1.6,1+w()*1.6)}let m=new hr(v);m.colorSpace=Ht,S.background=m,S.fog=new So(1982779,.00125),y=new dn(42,window.innerWidth/window.innerHeight,.1,1e3),y.position.set(0,Xe?1:2,Xe?68:48),x=new qs({antialias:!Xe,alpha:!1,powerPreference:"high-performance"}),x.setSize(window.innerWidth,window.innerHeight),x.setPixelRatio(Math.min(window.devicePixelRatio,Xe?1.25:1.5)),x.toneMapping=Qc,x.toneMappingExposure=1.06,c.appendChild(x.domElement),B=new Yt,B.position.set(0,Xe?-2.2:2.35,0),S.add(B)},Pn=function(){let c=new is(x);S.environment=c.fromScene(new qo,.04).texture},jn=function(){S.add(new Bo(16773338,.88));let c=new qi(16763257,2.2,26);c.position.set(0,4,7),B.add(c);let v=new ia(16770227,720);v.position.set(26,36,42),v.angle=.52,v.penumbra=.55,S.add(v);let b=new ia(10999237,380);b.position.set(-28,16,22),S.add(b);let E=new Oo(16773595,.82);E.position.set(0,0,50),S.add(E)},mi=function(){let c=new jo(S,y),v=new ms(new Ee(window.innerWidth,window.innerHeight),1.5,.4,.85);v.threshold=.66,v.strength=Xe?.46:.6,v.radius=.58,D=new Xo(x),D.addPass(c),D.addPass(v)},Bt=function(){let c=(dt,un=!1)=>{let en=new hr(dt);return en.colorSpace=Ht,en.needsUpdate=!0,un&&(en.wrapS=en.wrapT=Xs),en},v=document.createElement("canvas");v.width=128,v.height=128;let b=v.getContext("2d");b.fillStyle="#ffffff",b.fillRect(0,0,128,128),b.fillStyle="#880000",b.beginPath();for(let dt=-128;dt<256;dt+=32)b.moveTo(dt,0),b.lineTo(dt+32,128),b.lineTo(dt+16,128),b.lineTo(dt-16,0);b.fill(),ae=c(v,!0),ae.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let w=E.getContext("2d"),m=w.createRadialGradient(128,128,0,128,128,128);m.addColorStop(0,"rgba(255,255,255,1)"),m.addColorStop(.15,"rgba(255,246,220,.68)"),m.addColorStop(.42,"rgba(255,205,125,.18)"),m.addColorStop(1,"rgba(255,177,82,0)"),w.fillStyle=m,w.fillRect(0,0,256,256),be=c(E);let A=document.createElement("canvas");A.width=128,A.height=128;let T=A.getContext("2d"),R=T.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.12,"rgba(255,247,226,.95)"),R.addColorStop(.34,"rgba(255,216,140,.30)"),R.addColorStop(1,"rgba(255,188,94,0)"),T.fillStyle=R,T.fillRect(0,0,128,128),Oe=c(A);let H=(dt,un,en,In,vi,yi,Ts)=>{dt.beginPath();for(let Di=0;Di<10;Di++){let xr=-Math.PI/2+Di*Math.PI/5,Mr=Di%2===0?In:vi,ws=un+Math.cos(xr)*Mr,As=en+Math.sin(xr)*Mr;Di===0?dt.moveTo(ws,As):dt.lineTo(ws,As)}dt.closePath(),dt.fillStyle=yi,Ts&&(dt.strokeStyle=Ts,dt.lineWidth=Math.max(2,In*.045),dt.stroke()),dt.fill()},N=document.createElement("canvas");N.width=256,N.height=256;let O=N.getContext("2d");O.drawImage(E,32,32,192,192),O.save(),O.shadowColor="#ffd47c",O.shadowBlur=26,H(O,128,128,78,32,"#fff1bd","#ffd37a"),O.restore(),H(O,128,128,43,18,"#ffffff",null),_e=c(N);let Y=document.createElement("canvas");Y.width=512,Y.height=512;let W=Y.getContext("2d"),te=W.createRadialGradient(256,256,0,256,256,256);te.addColorStop(0,"rgba(255,249,224,.96)"),te.addColorStop(.17,"rgba(255,214,120,.52)"),te.addColorStop(.48,"rgba(255,170,60,.13)"),te.addColorStop(1,"rgba(255,150,40,0)"),W.fillStyle=te,W.fillRect(0,0,512,512),W.save(),W.shadowColor="#ffce5a",W.shadowBlur=42;let ve=W.createRadialGradient(256,248,6,256,256,175);ve.addColorStop(0,"#fffbe8"),ve.addColorStop(.42,"#ffedaa"),ve.addColorStop(.74,"#f4c348"),ve.addColorStop(1,"#d3931d"),H(W,256,256,176,61,ve,"#ffe9a0"),W.restore(),W.save(),W.shadowColor="#fff6d0",W.shadowBlur=16,H(W,256,256,92,34,"rgba(255,250,226,.92)",null),W.restore(),Me=c(Y);let ge=document.createElement("canvas");ge.width=512,ge.height=128;let Se=ge.getContext("2d"),Re=Se.createLinearGradient(0,0,512,0);Re.addColorStop(0,"rgba(255,196,96,0)"),Re.addColorStop(.28,"rgba(255,211,126,.14)"),Re.addColorStop(.465,"rgba(255,239,197,.86)"),Re.addColorStop(.5,"rgba(255,255,255,1)"),Re.addColorStop(.535,"rgba(255,239,197,.86)"),Re.addColorStop(.72,"rgba(255,211,126,.14)"),Re.addColorStop(1,"rgba(255,196,96,0)"),Se.fillStyle=Re,Se.fillRect(0,58,512,12);let Ne=Se.createLinearGradient(0,0,0,128);Ne.addColorStop(0,"rgba(0,0,0,0)"),Ne.addColorStop(.43,"rgba(0,0,0,.16)"),Ne.addColorStop(.5,"rgba(0,0,0,1)"),Ne.addColorStop(.57,"rgba(0,0,0,.16)"),Ne.addColorStop(1,"rgba(0,0,0,0)"),Se.globalCompositeOperation="destination-in",Se.fillStyle=Ne,Se.fillRect(0,0,512,128),ee=c(ge);let Ze=document.createElement("canvas");Ze.width=256,Ze.height=256;let Ce=Ze.getContext("2d"),Ge=(dt,un,en)=>{Ce.save(),Ce.translate(128,128),Ce.strokeStyle=dt,Ce.lineWidth=un,Ce.lineCap="round",Ce.shadowColor="#cfe9df",Ce.shadowBlur=en;for(let In=0;In<6;In++)Ce.save(),Ce.rotate(In*Math.PI/3),Ce.beginPath(),Ce.moveTo(0,-106),Ce.lineTo(0,106),Ce.moveTo(0,-68),Ce.lineTo(-22,-88),Ce.moveTo(0,-68),Ce.lineTo(22,-88),Ce.moveTo(0,-40),Ce.lineTo(-17,-56),Ce.moveTo(0,-40),Ce.lineTo(17,-56),Ce.stroke(),Ce.restore();Ce.restore()};Ge("#b9dfd1",12,16),Ge("#ffffff",6,8),Ce.fillStyle="#ffffff",Ce.beginPath(),Ce.arc(128,128,11,0,Math.PI*2),Ce.fill(),he=c(Ze);let re=document.createElement("canvas");re.width=256,re.height=256;let ye=re.getContext("2d");ye.save(),ye.shadowColor="#ffd77d",ye.shadowBlur=20;let Fe=ye.createLinearGradient(66,75,190,210);Fe.addColorStop(0,"#fff3bd"),Fe.addColorStop(.38,"#e9b954"),Fe.addColorStop(.72,"#c7892d"),Fe.addColorStop(1,"#ffe29a"),ye.strokeStyle="#ffe4a0",ye.lineWidth=13,ye.beginPath(),ye.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),ye.stroke(),ye.fillStyle=Fe,ye.beginPath(),ye.moveTo(102,92),ye.bezierCurveTo(89,110,90,143,74,173),ye.quadraticCurveTo(60,185,52,185),ye.quadraticCurveTo(128,203,204,185),ye.quadraticCurveTo(196,185,182,173),ye.bezierCurveTo(166,143,167,110,154,92),ye.quadraticCurveTo(128,75,102,92),ye.closePath(),ye.fill(),ye.strokeStyle="rgba(255,244,197,.72)",ye.lineWidth=5,ye.beginPath(),ye.moveTo(88,170),ye.quadraticCurveTo(128,184,168,170),ye.stroke(),ye.restore(),ye.fillStyle="#f3bf5b",ye.beginPath(),ye.arc(128,199,13,0,Math.PI*2),ye.fill(),Be=c(re);let st=document.createElement("canvas");st.width=256,st.height=256;let Pe=st.getContext("2d");Pe.save(),Pe.shadowColor="rgba(255,228,176,.82)",Pe.shadowBlur=20;let et=Pe.createLinearGradient(70,45,190,225);et.addColorStop(0,"#fffdf5"),et.addColorStop(.38,"#fff2d6"),et.addColorStop(.72,"#e2c285"),et.addColorStop(1,"#a9864e"),Pe.fillStyle=et,Pe.beginPath(),Pe.moveTo(128,26),Pe.bezierCurveTo(154,70,198,112,193,164),Pe.bezierCurveTo(188,214,159,232,128,232),Pe.bezierCurveTo(97,232,68,214,63,164),Pe.bezierCurveTo(58,112,102,70,128,26),Pe.closePath(),Pe.fill(),Pe.restore(),Pe.fillStyle="rgba(255,255,255,.48)",Pe.beginPath(),Pe.moveTo(128,43),Pe.lineTo(151,112),Pe.lineTo(128,194),Pe.lineTo(108,112),Pe.closePath(),Pe.fill(),Pe.fillStyle="rgba(255,255,255,.22)",Pe.beginPath(),Pe.moveTo(75,151),Pe.lineTo(108,112),Pe.lineTo(128,194),Pe.lineTo(83,197),Pe.closePath(),Pe.fill(),Pe.fillStyle="rgba(86,61,28,.16)",Pe.beginPath(),Pe.moveTo(181,151),Pe.lineTo(151,112),Pe.lineTo(128,194),Pe.lineTo(173,197),Pe.closePath(),Pe.fill(),Pe.strokeStyle="rgba(255,255,255,.78)",Pe.lineWidth=5,Pe.beginPath(),Pe.moveTo(128,31),Pe.bezierCurveTo(154,72,194,114,190,164),Pe.stroke(),U=c(st);let Tt=document.createElement("canvas");Tt.width=256,Tt.height=256;let ke=Tt.getContext("2d");ke.save(),ke.shadowColor="rgba(255,255,255,.65)",ke.shadowBlur=14;let Rt=ke.createRadialGradient(102,92,10,128,132,102);Rt.addColorStop(0,"#ffffff"),Rt.addColorStop(.28,"#f2f2f2"),Rt.addColorStop(.62,"#b9b9b9"),Rt.addColorStop(1,"#6e6e6e"),ke.fillStyle=Rt,ke.beginPath(),ke.arc(128,136,94,0,Math.PI*2),ke.fill(),ke.restore(),ke.fillStyle="rgba(255,255,255,.85)",ke.beginPath(),ke.ellipse(98,98,26,16,-.6,0,Math.PI*2),ke.fill(),ke.fillStyle="rgba(255,255,255,.3)",ke.beginPath(),ke.ellipse(158,178,20,11,-.5,0,Math.PI*2),ke.fill(),ke.fillStyle="#d8d8d8",ke.fillRect(116,30,24,16),ke.strokeStyle="#a8a8a8",ke.lineWidth=3,ke.strokeRect(116,30,24,16),ke.strokeStyle="#e8e8e8",ke.lineWidth=5,ke.beginPath(),ke.arc(128,26,10,Math.PI,Math.PI*2),ke.stroke(),I=c(Tt);let wt=document.createElement("canvas");wt.width=256,wt.height=256;let at=wt.getContext("2d");at.save(),at.translate(148,128),at.shadowColor="rgba(255,220,220,.55)",at.shadowBlur=10,at.strokeStyle="#fdfdfd",at.lineWidth=32,at.lineCap="round",at.beginPath(),at.moveTo(0,96),at.lineTo(0,-52),at.arc(-44,-52,44,0,Math.PI,!0),at.stroke(),at.strokeStyle="#d92b1f",at.lineWidth=32,at.setLineDash([24,20]),at.beginPath(),at.moveTo(0,96),at.lineTo(0,-52),at.arc(-44,-52,44,0,Math.PI,!0),at.stroke(),at.restore(),K=c(wt);let Qe=document.createElement("canvas");Qe.width=128,Qe.height=128;let Ae=Qe.getContext("2d");Ae.fillStyle="#ffffff",Ae.strokeStyle="#b8b8b8",Ae.lineWidth=3,Ae.beginPath(),Ae.moveTo(64,58),Ae.bezierCurveTo(30,26,10,40,18,64),Ae.bezierCurveTo(22,82,44,84,64,62),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(64,58),Ae.bezierCurveTo(98,26,118,40,110,64),Ae.bezierCurveTo(106,82,84,84,64,62),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(58,66),Ae.lineTo(44,104),Ae.lineTo(56,100),Ae.lineTo(62,74),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(70,66),Ae.lineTo(84,104),Ae.lineTo(72,100),Ae.lineTo(66,74),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.arc(64,60,10,0,Math.PI*2),Ae.fillStyle="#f4f4f4",Ae.fill(),Ae.stroke(),ce=c(Qe);let $e=document.createElement("canvas");$e.width=512,$e.height=256;let Ie=$e.getContext("2d");Ie.clearRect(0,0,512,256);let Ye=Ct(17171);Ie.lineCap="round",Ie.lineJoin="round",Ie.strokeStyle="#263b2b",Ie.lineWidth=7,Ie.beginPath(),Ie.moveTo(7,130),Ie.bezierCurveTo(150,116,340,142,503,127),Ie.stroke(),Ie.strokeStyle="#61734a",Ie.lineWidth=2,Ie.beginPath(),Ie.moveTo(10,126),Ie.bezierCurveTo(154,112,340,137,500,123),Ie.stroke();let It=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let dt=.03;dt<1;dt+=.032){let un=20+dt*455,en=130+Math.sin(dt*4.1)*12,In=(22+Math.pow(Math.sin(Math.PI*Math.min(1,dt*1.02)),.68)*88)*(.76+Ye()*.28);for(let vi of[-1,1]){if(Ye()<.14)continue;let yi=In*(.62+Ye()*.38),Ts=un+yi*(.36+Ye()*.24),Di=en+vi*yi*(.68+Ye()*.2);Ie.strokeStyle=Ye()<.5?"#314a31":"#4a5d39",Ie.lineWidth=2.1+Ye()*1.3,Ie.beginPath(),Ie.moveTo(un,en),Ie.quadraticCurveTo(un+yi*.24,en+vi*yi*.35,Ts,Di),Ie.stroke();for(let xr=0;xr<11;xr++){let Mr=xr/10,ws=un+(Ts-un)*Mr,As=en+(Di-en)*Mr+vi*Math.sin(Mr*Math.PI)*5;for(let cl=0;cl<2;cl++){let Rh=(cl?.5:-.5)+(Ye()-.5)*.36,Ch=7+Ye()*15;Ie.strokeStyle=It[Math.min(It.length-1,Math.floor(Ye()*It.length))],Ie.globalAlpha=.72+Ye()*.25,Ie.lineWidth=1.1+Ye()*1.85,Ie.beginPath(),Ie.moveTo(ws,As),Ie.lineTo(ws+Math.cos(Rh)*Ch+(Ye()-.5)*3,As+Math.sin(Rh)*Ch+vi*2.5),Ie.stroke()}}Ie.globalAlpha=1}}for(let dt=0;dt<720;dt++){let un=10+Ye()*496,en=Math.sin(Math.PI*Math.min(1,un/512))*.68+.28,In=130+(Ye()-.5)*170*en,vi=-Math.PI*.5+(Ye()-.5)*2.75,yi=10+Ye()*20;Ie.strokeStyle=It[Math.floor(Ye()*It.length)],Ie.globalAlpha=.42+Ye()*.42,Ie.lineWidth=1.2+Ye()*2.1,Ie.beginPath(),Ie.moveTo(un,In),Ie.lineTo(un+Math.cos(vi)*yi,In+Math.sin(vi)*yi),Ie.stroke()}Ie.globalAlpha=1,ue=c($e);let ot=document.createElement("canvas");ot.width=512,ot.height=96;let vt=ot.getContext("2d"),qt=vt.createLinearGradient(0,0,0,96);qt.addColorStop(0,"#d9ccb0"),qt.addColorStop(.14,"#f7efdc"),qt.addColorStop(.5,"#f3ead5"),qt.addColorStop(.86,"#f7efdc"),qt.addColorStop(1,"#d2c3a6"),vt.fillStyle=qt,vt.fillRect(0,0,512,96);for(let dt=16;dt<82;dt+=5)vt.fillStyle=dt%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",vt.fillRect(0,dt,512,1);vt.fillStyle="#b82e28",vt.fillRect(0,0,512,13),vt.fillRect(0,83,512,13),vt.fillStyle="#8d1f1d",vt.fillRect(0,0,512,3),vt.fillRect(0,93,512,3),vt.fillStyle="#d7aa58",vt.fillRect(0,15,512,3),vt.fillRect(0,78,512,3),vt.fillStyle="rgba(255,255,255,.28)",vt.fillRect(0,22,512,2);for(let dt=32;dt<512;dt+=64)vt.fillStyle="rgba(115,89,56,.15)",vt.fillRect(dt,20,1,56),vt.fillStyle="rgba(255,255,255,.2)",vt.fillRect(dt+2,20,1,56);V=c(ot,!0)},Ct=function(c){let v=c>>>0;return()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296)},Tn=function(){return new Kt({transparent:!0,depthWrite:!1,blending:mt,side:ti,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uTime;varying vec2 vUv;
                    // v17.13: 分形噪声帘幕，去除规则正弦光柱的“AI感”
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    float vnoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i);float b=hash21(i+vec2(1.0,0.0));float c=hash21(i+vec2(0.0,1.0));float d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*vnoise(p);p=p*2.03+vec2(17.7,9.2);a*=0.5;}return v;}
                    void main(){
                        float t=uTime*0.045;
                        // v17.16: 参考视频极光——上紫红、下青绿的宽幅帷幔，叠加纵向光柱
                        float wave=fbm(vec2(vUv.x*2.0+t*0.42,vUv.y*0.85-t*0.08));
                        float curtain=fbm(vec2(vUv.x*3.6+t*0.6,vUv.y*1.15-t*0.13));
                        float rays=fbm(vec2(vUv.x*10.5-t*0.34,vUv.y*0.8+t*0.05));
                        float shape=smoothstep(0.30,0.74,wave*0.52+curtain*0.52);
                        float rayMask=0.5+0.5*smoothstep(0.2,0.8,rays);
                        // 下缘贴近山脊起伏，顶部自然消散
                        float base=0.30+0.075*fbm(vec2(vUv.x*2.3+t*0.26,3.7));
                        float vertFade=smoothstep(base-0.14,base+0.09,vUv.y)*(1.0-smoothstep(0.8,0.99,vUv.y));
                        float sideFade=1.0-smoothstep(0.88,1.0,abs(vUv.x*2.0-1.0));
                        // 色带：低处青绿 → 中部蓝青 → 高处紫红
                        float band=smoothstep(base,0.94,vUv.y);
                        vec3 teal=vec3(0.10,0.72,0.58);
                        vec3 cyan=vec3(0.14,0.48,0.80);
                        vec3 violet=vec3(0.60,0.24,0.80);
                        vec3 pink=vec3(0.86,0.30,0.60);
                        vec3 col=mix(teal,cyan,smoothstep(0.0,0.42,band));
                        col=mix(col,violet,smoothstep(0.4,0.78,band));
                        col=mix(col,pink,smoothstep(0.72,1.0,band)*0.8);
                        float shimmer=0.55+0.45*fbm(vec2(vUv.x*5.4-t*0.5,vUv.y*2.0+t*0.1));
                        float glow=shape*vertFade*sideFade*rayMask*shimmer;
                        gl_FragColor=vec4(col*glow*2.1,glow*0.85);
                    }`})},sn=function({z:c,baseY:v,width:b,maxPeak:E,seed:w,bottomColor:m,midColor:A,topColor:T,opacity:R}){let H=Ct(w),N=Xe?88:148,O=b/(N-1),Y=-b/2,W=[];for(let Qe of[-1,1])for(let Ae=0;Ae<6;Ae++){let $e=Qe*b*(.075+H()*.39),Ie=Ae===0?1:Ae===1?.82:.36+H()*.34;W.push({x:$e,h:E*Ie*(.76+H()*.25),w:E*(Ae<2?1.55+H()*.55:.88+H()*.5)})}W.push({x:-b*.035,h:E*.23,w:E*1.25},{x:b*.07,h:E*.19,w:E*1.05});let te=[];for(let Qe=0;Qe<N;Qe++){let Ae=Y+Qe*O,$e=Math.abs(Ae)/(b*.5),Ie=E*(.065+.045*Math.min(1,$e));for(let Ye of W){let It=Ye.h*Math.max(0,1-Math.abs(Ae-Ye.x)/Ye.w);It>Ie&&(Ie=It)}Ie*=.93+.055*Math.sin(Ae*1.17+w*.13)+.035*Math.sin(Ae*2.83+w*.07),Ie+=Math.abs(Math.sin(Ae*1.62+w))*E*.032*(.22+$e),Qe%3===0&&(Ie*=1.04+H()*.055),te.push(Math.max(E*.025,Ie))}let ve=[0,.3,.62,.86,1],ge=[],Se=[],Re=[],Ne=new je,Ze=new je(m),Ce=new je(A),Ge=new je(T);for(let Qe=0;Qe<N;Qe++){let Ae=Y+Qe*O,$e=te[Qe],Ie=Qt.clamp(($e/E-.18)/.58,0,1);for(let Ye=0;Ye<ve.length;Ye++){let It=ve[Ye],ot=Ye===3?Math.sin(Ae*2.1+w)*.22:Math.sin(Ae*1.13+w*.7+Ye)*.1;ge.push(Ae+Math.sin(Ae*1.7+Ye)*.18,v+$e*It+ot,c),Ye===0?Ne.copy(Ze):Ye===1?Ne.copy(Ze).lerp(Ce,.5):Ye===2?Ne.copy(Ce).lerp(Ge,.18):Ne.copy(Ce).lerp(Ge,.5+Ie*.38),Ne.offsetHSL(0,0,(H()-.5)*.035),Se.push(Ne.r,Ne.g,Ne.b)}}for(let Qe=0;Qe<N-1;Qe++)for(let Ae=0;Ae<ve.length-1;Ae++){let $e=Qe*5+Ae,Ie=(Qe+1)*5+Ae,Ye=Qe*5+Ae+1,It=(Qe+1)*5+Ae+1;(Qe+Ae)%2===0?Re.push($e,Ie,Ye,Ie,It,Ye):Re.push($e,Ie,It,$e,It,Ye)}let re=new xt;re.setAttribute("position",new tt(ge,3)),re.setAttribute("color",new tt(Se,3)),re.setIndex(Re);let ye=re.toNonIndexed();re.dispose();let Fe=ye.attributes.color;for(let Qe=0;Qe<Fe.count;Qe+=3){let Ae=.85+H()*.22;for(let $e=0;$e<3;$e++){let Ie=(Qe+$e)*3;Fe.array[Ie]*=Ae,Fe.array[Ie+1]*=Ae,Fe.array[Ie+2]*=Math.min(1.25,Ae*1.04)}}Fe.needsUpdate=!0;let st=new lt(ye,new Zt({vertexColors:!0,transparent:R<1,opacity:R,depthWrite:!0,toneMapped:!1,fog:!1,side:ti})),Pe=new Yt;Pe.add(st);let et=Xe?90:210,Tt=new Float32Array(et*3),ke=new Float32Array(et*3),Rt=new je;for(let Qe=0;Qe<et;Qe++){let Ae=Math.floor(H()*(N-1)),$e=.28+H()*.72,Ie=te[Ae]*$e,Ye=Y+Ae*O+(H()-.5)*O;Tt[Qe*3]=Ye,Tt[Qe*3+1]=v+Ie+.25,Tt[Qe*3+2]=c+.55+H()*.3,Rt.set(H()<.34?15398143:10274047).multiplyScalar(.58+H()*.34),ke[Qe*3]=Rt.r,ke[Qe*3+1]=Rt.g,ke[Qe*3+2]=Rt.b}let wt=new xt;wt.setAttribute("position",new _t(Tt,3)),wt.setAttribute("color",new _t(ke,3));let at=new Fn(wt,new Rn({map:Oe,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Pe.add(at),Pe},St=function(){return new Kt({depthWrite:!0,toneMapped:!1,side:ti,uniforms:{uTime:{value:0},uRippleA:{value:new Ut(0,0,9,0)},uRippleB:{value:new Ut(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
                    uniform float uTime;uniform vec4 uRippleA;uniform vec4 uRippleB;varying vec3 vWorld;
                    float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
                    float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i);float b=hash21(i+vec2(1.0,0.0));float c=hash21(i+vec2(0.0,1.0));float d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float ring(vec4 rp,vec2 p){if(rp.z>5.8)return 0.0;vec2 d=p-rp.xy;float dist=length(d);float front=rp.z*4.6+0.15;float delta=dist-front;float crest=exp(-(delta*delta)/0.42);float inner=sin(delta*2.7)*exp(-(delta*delta)/2.4);return (crest+inner*0.5)*exp(-rp.z*0.58)*rp.w;}
                    void main(){
                        float x=vWorld.x;float z=vWorld.z;float t=uTime;
                        float horizon=1.0-smoothstep(-105.0,30.0,z);
                        vec3 col=mix(vec3(0.010,0.018,0.044),vec3(0.024,0.044,0.094),smoothstep(0.0,0.48,horizon));
                        col=mix(col,vec3(0.050,0.090,0.180),smoothstep(0.62,1.0,horizon)*0.62);
                        // v17.13: 低频涌浪起伏 + 稀疏不规则碎光，替代密集正弦条纹
                        float swell=0.5+0.5*sin(z*0.5+sin(x*0.06+t*0.05)*1.5+t*0.1);
                        col+=vec3(0.020,0.036,0.070)*swell*swell*(0.10+0.32*horizon);
                        float g1=noise(vec2(x*0.5+t*0.05,z*1.5-t*0.045));
                        float g2=noise(vec2(x*0.21-t*0.03,z*0.65+t*0.055));
                        float glint=pow(max(0.0,g1*0.62+g2*0.48-0.40),7.0)*2.6;
                        col+=vec3(0.09,0.14,0.25)*glint*(0.15+0.5*horizon);
                        float span=smoothstep(-36.0,-8.0,z)*(1.0-smoothstep(14.0,47.0,z));
                        float shim=0.42+0.58*pow(0.5+0.5*sin(z*3.4+sin(x*2.2+t*0.55)*1.1+t*0.6),2.0);
                        float wobble=x+sin(z*1.25+t*0.85)*0.28;float width=1.8+max(0.0,z+10.0)*0.085;
                        float reflection=exp(-(wobble*wobble)/(width*width));
                        float warmMix=0.46+0.30*sin(z*0.56-t*0.24)+0.16*sin(x*1.1+t*0.2);
                        vec3 reflCol=mix(vec3(0.40,0.64,1.0),vec3(1.0,0.82,0.52),clamp(warmMix,0.0,1.0));
                        col+=reflCol*reflection*span*shim*0.72;
                        col+=vec3(0.80,0.62,0.34)*exp(-(x*x)/(1.2+max(0.0,z)*0.025))*span*shim*0.16;
                        float rings=ring(uRippleA,vec2(x,z))+ring(uRippleB,vec2(x,z));
                        col+=vec3(0.55,0.76,1.0)*rings*0.98;
                        gl_FragColor=vec4(col,1.0);
                    }`})},At=function(){let c=new Yt;c.name="ReferenceWinterScene",S.add(c);let v=Xe?-16:-13.65,b=Tn(),E=new lt(new Wn(Xe?270:235,96),b);E.position.set(0,Xe?26:25,-121),E.renderOrder=-8,c.add(E);let w=Xe?720:1750,m=new Float32Array(w*3),A=new Float32Array(w*3),T=new je,R=Ct(771877);for(let Ge=0;Ge<w;Ge++){m[Ge*3]=(R()-.5)*240,m[Ge*3+1]=v+12+Math.pow(R(),.72)*78,m[Ge*3+2]=-112+R()*4;let re=R();T.set(re<.5?14477823:re<.78?16777215:re<.92?10469618:16770736),T.multiplyScalar(.42+R()*.55),A[Ge*3]=T.r,A[Ge*3+1]=T.g,A[Ge*3+2]=T.b}let H=new xt;H.setAttribute("position",new _t(m,3)),H.setAttribute("color",new _t(A,3));let N=new Fn(H,new Rn({map:Oe,size:Xe?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));N.renderOrder=-7,c.add(N);let O=sn({z:-126,baseY:v,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});c.add(O);let Y=sn({z:-109,baseY:v,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});c.add(Y);let W=sn({z:-89,baseY:v,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});c.add(W);let te=new Xt(new kt({map:be,color:3102096,transparent:!0,opacity:.22,blending:mt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));te.scale.set(300,7,1),te.position.set(0,v+3.2,-104),te.renderOrder=-5,c.add(te);let ve=St(),ge=new lt(new Wn(320,210),ve);ge.rotation.x=-Math.PI/2,ge.position.set(0,v,-35),ge.renderOrder=-2,c.add(ge);let Se=new Xt(new kt({map:be,color:4157365,transparent:!0,opacity:.34,blending:mt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Se.scale.set(190,8,1),Se.position.set(0,v+2.2,-112),c.add(Se);let Re=new Yt;Re.visible=!1,c.add(Re);let Ne=new Xt(new kt({map:be,color:7913471,transparent:!0,opacity:.6,blending:mt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ne.scale.set(10,10,1),Re.add(Ne);let Ze=new Xt(new kt({map:Me,color:16777215,transparent:!0,opacity:1,blending:mt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ze.scale.set(4.2,4.2,1),Ze.renderOrder=4,Re.add(Ze);let Ce=[];for(let Ge=0;Ge<8;Ge++){let re=new Xt(new kt({map:Ge<2?_e:be,color:Ge<2?16770222:8043007,transparent:!0,opacity:0,blending:mt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));re.renderOrder=3,Re.add(re),Ce.push(re)}return{group:c,baseY:v,auroraMaterial:b,lakeMaterial:ve,fallingStar:Re,fallStarCore:Ze,fallStarGlow:Ne,fallTrail:Ce,rippleA:ve.uniforms.uRippleA.value,rippleB:ve.uniforms.uRippleB.value,lastImpactCycle:-1}},vr=function(c,v){let b=Te;if(!b)return;b.auroraMaterial.uniforms.uTime.value=c,b.lakeMaterial.uniforms.uTime.value=c,b.rippleA.z<6.5&&(b.rippleA.z+=v),b.rippleB.z<6.5&&(b.rippleB.z+=v);let E=14,w=(c-.8)/E,m=Math.floor(w),A=w-m,T=.15,R=3.65,H=m>=0&&A>=T&&A<=R+.08;if(b.fallingStar.visible=H,H){let N=Qt.clamp((A-T)/(R-T),0,1),O=Math.pow(N,1.55),Y=m%2===0?-1:1,W=Y*2.8,te=b.baseY+43,ve=-76,ge=Y*(Xe?10.5:14),Se=b.baseY+.25,Re=-22,Ne=(Ge,re,ye)=>{let Fe=Math.pow(re,1.55);Ge.position.set(Qt.lerp(W,ge,Fe),Qt.lerp(te,Se,Fe*Fe),Qt.lerp(ve,Re,Fe));let st=Math.sin(Math.min(1,re*1.15)*Math.PI);Ge.visible=Ge===b.fallStarCore||Ge===b.fallStarGlow?Ge!==b.fallStarGlow||re<.99:re>.015},Ze=O;b.fallStarCore.position.set(Qt.lerp(W,ge,Ze),Qt.lerp(te,Se,Ze*Ze),Qt.lerp(ve,Re,Ze)),b.fallStarGlow.position.copy(b.fallStarCore.position);let Ce=Qt.smoothstep(N,.76,1);b.fallStarCore.scale.setScalar(4.2*(1-.34*N)),b.fallStarCore.material.opacity=1-Ce*.65,b.fallStarGlow.scale.setScalar(10-2.5*N),b.fallStarGlow.material.opacity=.6*(1-Ce*.5),b.fallTrail.forEach((Ge,re)=>{let ye=Math.max(0,O-re*.028);Ne(Ge,ye,re);let Fe=Math.pow(ye,1.55);Ge.position.set(Qt.lerp(W,ge,Fe),Qt.lerp(te,Se,Fe*Fe),Qt.lerp(ve,Re,Fe)),Ge.scale.setScalar((re<2?2.2:4.2)-re*.38),Ge.material.opacity=Math.max(0,.55-re*.062)*(1-Ce*.55)})}if(m>=0&&A>=R&&b.lastImpactCycle!==m){b.lastImpactCycle=m;let N=m%2===0?-1:1,O=N*(Xe?10.5:14),Y=-22;m%2===0?b.rippleA.set(O,Y,0,1):b.rippleB.set(O,Y,0,1)}},ys=function(){let c=new Yt;c.name="WinterMemoriesBackground",S.add(c);let v=Ct(20261222),b=[],E=[],w=(W,te,ve,ge,Se,Re,Ne)=>{let Ze=new Xt(new kt({map:be,color:W,transparent:!0,opacity:ge,blending:mt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Ze.scale.set(te,ve,1),Ze.position.set(Se,Re,Ne),Ze.renderOrder=-7,c.add(Ze)};w(16762485,34,9,.24,0,-10.8,-22),w(15266527,20,8,.12,0,2,-58),w(16767128,14,5,.16,-14,-7,-28),w(16767128,12,4.5,.14,15,-6.5,-27);let m=Xe?34:82;for(let W=0;W<m;W++){let te=v(),ve=te<.62,ge=te>=.62&&te<.83,Se=te>=.83&&te<.94,Re=ve?v()<.48?16758878:16765057:ge?16772294:Se?13625565:16777215,Ne=new Xt(new kt({map:be,color:Re,transparent:!0,opacity:.05+v()*.12,blending:mt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Ze=(v()-.5)*82,Ce=-16+v()*46,Ge=-68+v()*46,re=1.1+Math.pow(v(),2.25)*6.4;Ne.position.set(Ze,Ce,Ge),Ne.scale.set(re,re,1),Ne.renderOrder=-6,c.add(Ne),b.push({sprite:Ne,baseX:Ze,baseY:Ce,baseOpacity:Ne.material.opacity,phase:v()*Math.PI*2,speed:.11+v()*.22,drift:.3+v()*.9,rise:.05+v()*.12})}let A=Xe?70:220,T=new Float32Array(A*3),R=new Float32Array(A*3),H=new je;for(let W=0;W<A;W++){T[W*3]=(v()-.5)*118,T[W*3+1]=-16+v()*48,T[W*3+2]=-76+v()*55;let te=v();H.set(te<.38?16777215:te<.68?16772552:te<.86?13757151:16761975).multiplyScalar(.58+v()*.38),R[W*3]=H.r,R[W*3+1]=H.g,R[W*3+2]=H.b}let N=new xt;N.setAttribute("position",new _t(T,3)),N.setAttribute("color",new _t(R,3));let O=new Fn(N,new Rn({map:Oe,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));O.renderOrder=-6,c.add(O);let Y=Xe?20:58;for(let W=0;W<Y;W++){let te=v()<.18,ve=te?.72+v()*.52:.26+v()*.56,ge=new Xt(new kt({map:he,color:v()<.24?14216932:16777215,transparent:!0,opacity:te?.25+v()*.24:.18+v()*.3,blending:us,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Se=(v()-.5)*92,Re=-16+v()*44,Ne=-56+v()*45;ge.position.set(Se,Re,Ne),ge.scale.set(ve,ve,1),ge.material.rotation=(v()-.5)*.9,ge.renderOrder=-5,c.add(ge),E.push({sprite:ge,baseX:Se,phase:v()*Math.PI*2,vy:.45+v()*1.05,sway:.22+v()*.65,rot:(v()-.5)*.25,baseOpacity:ge.material.opacity})}Te={group:c,bokeh:b,snowflakes:E,dots:O}},Yo=function(c,v){let b=Te;!b||!b.bokeh||(b.bokeh.forEach((E,w)=>{E.sprite.position.x=E.baseX+Math.sin(c*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(c*E.speed*.63+E.phase*1.7)*.42+E.rise*((c*.12+w*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(c*(.7+E.speed)+E.phase*2.1))}),b.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*v,E.sprite.position.x=E.baseX+Math.sin(c*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*v,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(c*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},Pi=function(){if(j&&(S.remove(j),j.geometry.dispose(),j.material.dispose(),j=null,J=[]),i.snow.count<=0)return;let c=new ta(i.snow.sizeBase,0),v=new Zt({color:14216703,transparent:!0,opacity:.72,blending:mt,depthWrite:!1,toneMapped:!1});j=new Ys(c,v,i.snow.count),j.instanceMatrix.setUsage(ni);for(let b=0;b<i.snow.count;b++){k.position.set((Math.random()-.5)*i.snow.range,Math.random()*i.snow.range,(Math.random()-.5)*i.snow.range),k.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*i.snow.sizeVar;k.scale.set(E,E,E),k.updateMatrix(),j.setMatrixAt(b,k.matrix),J.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}S.add(j)},da=function(c,v){let b=new Wn(1,1),E=new Zt({map:Oe,transparent:!0,opacity:v?.58:.76,depthWrite:!1,blending:mt,side:ti,toneMapped:!1}),w=new Ys(b,E,c);w.instanceMatrix.setUsage(ni),w.frustumCulled=!1;let m={mesh:w,particles:[],isDust:v,baseOpacity:E.opacity};q.push(m),B.add(w);let A=new je;for(let T=0;T<c;T++){let R=new Wt,H=new ua(R,v?"DUST":"SPARK",v);H.batch=m,H.instanceIndex=T;let N=v?.024+Math.random()*.065:H.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;R.scale.setScalar(N),H.baseScale=N,R.position.copy(v?H.posScatter:H.posTree),R.quaternion.copy(y.quaternion),R.updateMatrix(),w.setMatrixAt(T,R.matrix);let O=Math.random();v?A.set(O<.36?16770489:O<.61?14151395:O<.85?16777215:16762746):H.isRim?A.set(O<.3?16765820:O<.52?16770989:O<.72?16759904:O<.89?16774358:16751697):A.set(O<.17?1523503:O<.35?2119228:O<.53?2844743:O<.69?3700561:O<.82?4950364:O<.9?6919787:O<.96?14728310:16767377),A.multiplyScalar(v?.78:H.isRim?1.08:1),w.setColorAt(T,A),m.particles.push(H),L.push(H)}w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0)},sh=function(){let c=i.particles.treeHeight,v=i.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((O,Y)=>{let W=[];for(let Fe=0;Fe<=280;Fe++){let st=Fe/280,Pe=st*Math.PI*2*O.turns+O.phase,et=Math.max(.1,v*Math.pow(1-st,.87)*O.scale);W.push(new P(Math.cos(Pe)*et,-c/2+.62+st*(c-1.08)+Math.sin(Pe*1.9+O.phase)*O.wave,Math.sin(Pe)*et))}let te=new ur(W),ve=new Zt({color:O.core,transparent:!0,opacity:O.coreOpacity,blending:mt,depthWrite:!1,toneMapped:!1,fog:!1}),ge=new lt(new os(te,380,O.width,6,!1),ve);ge.userData.baseOpacity=O.coreOpacity,ge.userData.introKind="core",B.add(ge),Q.push(ge);let Se=Xe?Math.floor(O.dust*.42):O.dust,Re=new Float32Array(Se*3),Ne=new Float32Array(Se*3),Ze=new je,Ce=new P;for(let Fe=0;Fe<Se;Fe++){let st=Fe/(Se-1);te.getPoint(Qt.clamp(st+(Math.random()-.5)*.002,0,1),Ce);let Pe=Y===0?.13:.1;Ce.x+=(Math.random()-.5)*Pe,Ce.y+=(Math.random()-.5)*Pe*.8,Ce.z+=(Math.random()-.5)*Pe,Re.set([Ce.x,Ce.y,Ce.z],Fe*3);let et=Math.random();Ze.set(O.colors[et<.52?0:et<.84?1:2]).multiplyScalar(et<.84?1.08:1.2),Ne.set([Ze.r,Ze.g,Ze.b],Fe*3)}let Ge=new xt;Ge.setAttribute("position",new _t(Re,3)),Ge.setAttribute("color",new _t(Ne,3));let re=new Rn({map:Oe,size:O.size,vertexColors:!0,transparent:!0,opacity:.7,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),ye=new Fn(Ge,re);ye.userData.baseOpacity=.7,ye.userData.introKind="dust",ye.userData.count=Se,B.add(ye),Q.push(ye)}),de=new Yt,de.position.set(0,c/2+1.45,0);let E=(O,Y,W,te,ve,ge=0,Se=0)=>{let Re=new Xt(new kt({map:O,color:Y,transparent:!0,opacity:ve,blending:mt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:ge}));return Re.scale.set(W,te,1),Re.position.z=Se,Re.renderOrder=9,de.add(Re),Re},w=E(be,10471679,11.5,11.5,.66,0,-.15),m=E(Me,16777215,5.3,5.3,1,0,.12),A=E(ee,15004415,34,6.8,.98,0,.18);E(ee,13033727,21,4.6,.88,Math.PI/2,.16),E(ee,11128063,13,3.4,.46,.72,.1),E(ee,11128063,12,3.2,.4,-.72,.1),de.userData={halo:w,star:m,flareH:A};let T=new qi(13624319,3.1,12);de.add(T),B.add(de);let R=Ct(17120),H=[8378111,16747716,10466559,16765578];for(let O=1;O<=8;O++){let Y=O/8,W=-c/2+3.8+Y*(c-4.5),te=4-Y*1.1,ve=v*Math.pow(1-Y,.86)+.18,ge=O>=7?6:O>=4?8:9,Se=O*.73;for(let Re=0;Re<ge;Re++){let Ne=Re/ge*Math.PI*2+Se+(R()-.5)*.32,Ze=.88+.11*Math.sin(Ne*6+O*1.7)+.065*Math.sin(Ne*11-Y),Ce=ve*Ze*.95+.2,Ge=W-te*(.55+.11*Math.sin(Ne*3+O)),re=R(),ye,Fe=16777215,st,Pe=.97,et=!1;re<.3?(ye=Be,st=1.42):re<.56?(ye=he,Fe=15923455,st=1.78,Pe=.96):re<.78?(ye=_e,Fe=16769696,st=1.26,Pe=.98,et=!0):re<.94?(ye=U,Fe=H[Math.floor(R()*H.length)],st=1.2,Pe=.96):(ye=_e,Fe=16777215,st=.72,Pe=.9,et=!0),st*=.9+R()*.24;let Tt=new kt({map:ye,color:Fe,transparent:!0,opacity:Pe,blending:et?mt:us,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(R()-.5)*.22}),ke=new Xt(Tt);ke.position.set(Math.cos(Ne)*Ce,Ge,Math.sin(Ne)*Ce),ke.scale.set(st,st,1),ke.renderOrder=3,ke.userData={baseOpacity:Pe,baseY:Ge,phase:R()*Math.PI*2,baseRotation:Tt.rotation,spin:(R()-.5)*.08},B.add(ke),me.push(ke)}}let N=Xe?7:11;for(let O=0;O<N;O++){let Y=[16777215,12574975,16770216][O%3],W=new Xt(new kt({map:_e,color:Y,transparent:!0,opacity:.9,blending:mt,depthWrite:!1,toneMapped:!1,fog:!1})),te=(O+.5)/N;W.userData={radius:(v*Math.pow(1-te,.86)+.18)*(1.14+Math.random()*.3),height:-c/2+3.4+te*(c-4.2),speed:(.3+Math.random()*.32)*(O%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},W.renderOrder=4,B.add(W),C.push(W)}createGiftAndGround(c)},ah=function(c){let v=-c/2-1.3;for(let[H,N,O,Y]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let W=new Zt({color:Y,transparent:!0,opacity:O,blending:mt,depthWrite:!1,side:ti,toneMapped:!1,fog:!1}),te=new lt(new as(H,H+N,128),W);te.rotation.x=-Math.PI/2,te.position.y=v,te.userData.baseOpacity=O,B.add(te),fe.push(te)}let b=(H,N,O,Y,W,te,ve)=>{let ge=new Xt(new kt({map:be,color:H,transparent:!0,opacity:Y,blending:mt,depthWrite:!1,toneMapped:!1,fog:!1}));ge.scale.set(N,O,1),ge.position.set(W,te,ve),ge.userData.baseOpacity=Y,B.add(ge),fe.push(ge)};b(9419007,21,3.2,.32,0,v+.12,-.5),b(16769704,9,1.35,.26,.4,v+.18,.4);let E=Xe?560:1650,w=new Float32Array(E*3),m=new Float32Array(E*3),A=new je;for(let H=0;H<E;H++){let N=H%5,O=1.6+Math.pow(Math.random(),.72)*14.5,Y=N/5*Math.PI*2+O*.57+(Math.random()-.5)*.62;w[H*3]=Math.cos(Y)*O,w[H*3+1]=v+(Math.random()-.5)*.34+Math.sin(O*1.4)*.12,w[H*3+2]=Math.sin(Y)*O;let W=Math.random();A.set(W<.48?11128063:W<.74?16777215:W<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),m[H*3]=A.r,m[H*3+1]=A.g,m[H*3+2]=A.b}let T=new xt;T.setAttribute("position",new _t(w,3)),T.setAttribute("color",new _t(m,3));let R=new Fn(T,new Rn({map:Oe,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));R.userData.baseOpacity=.8,R.userData.spin=.15,B.add(R),fe.push(R),Z=null},Zo=function(){let c=i.particles.treeHeight,v=i.particles.treeRadius,b=new Zt({map:ue,color:9739917,transparent:!0,alphaTest:.12,side:ti,depthWrite:!0,toneMapped:!1,fog:!1}),E=Ct(17177);for(let re=0;re<=8;re++){let ye=re/8,Fe=-c/2+3.8+ye*(c-4.5),st=4-ye*1.1,Pe=v*Math.pow(1-ye,.86)+.18,et=re===8?10:re<2?18:16;for(let Tt=0;Tt<et;Tt++){let ke=Tt/et*Math.PI*2+re*.57+(E()-.5)*.22,Rt=.86+.12*Math.sin(ke*6+re*1.7)+.06*Math.sin(ke*11-ye),wt=Pe*Rt*(.92+E()*.12)+.34,at=Math.max(2.15,wt*(.48+E()*.07)),Qe=new Wn(wt,at);Qe.translate(wt/2,0,0);let Ae=new lt(Qe,b);Ae.rotation.order="YXZ",Ae.rotation.y=-ke;let $e=-.075-E()*.075-(1-ye)*.03;Ae.rotation.z=$e,Ae.position.set(0,Fe-st*(.3+E()*.07),0),Ae.renderOrder=-2,Ae.userData={bough:!0,baseOpacity:.95,baseTilt:$e,phase:E()*Math.PI*2},B.add(Ae),Q.push(Ae)}}let w=[],m=4.6,A=.66;for(let re=0;re<=420;re++){let ye=re/420,Fe=ye*Math.PI*2*m+A,st=Math.max(.42,v*Math.pow(1-ye,.87)*.82+.34);w.push(new P(Math.cos(Fe)*st,-c/2+1.25+ye*(c-3.42)+Math.sin(Fe*1.85+A)*.16,Math.sin(Fe)*st))}let T=new ur(w),R=460,H=new Float32Array((R+1)*6),N=new Float32Array((R+1)*4),O=[],Y=.64;for(let re=0;re<=R;re++){let ye=re/R,Fe=T.getPoint(ye),st=T.getTangent(ye).normalize(),Pe=new P(Fe.x,0,Fe.z).normalize(),et=new P().crossVectors(st,Pe);et.lengthSq()<1e-5?et.set(0,1,0):et.normalize(),et.y<0&&et.negate();let Tt=Fe.clone().addScaledVector(Pe,.27),ke=Tt.clone().addScaledVector(et,Y*.5),Rt=Tt.clone().addScaledVector(et,-Y*.5);if(H.set([ke.x,ke.y,ke.z,Rt.x,Rt.y,Rt.z],re*6),N.set([ye*6.2,0,ye*6.2,1],re*4),re<R){let wt=re*2;O.push(wt,wt+1,wt+2,wt+1,wt+3,wt+2)}}let W=new xt;W.setAttribute("position",new _t(H,3)),W.setAttribute("uv",new _t(N,2)),W.setIndex(O),W.computeVertexNormals();let te=new lt(W,new Zt({map:V,color:12103320,transparent:!0,opacity:.99,side:ti,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:us}));te.renderOrder=1,te.userData={baseOpacity:.99,introKind:"core"},B.add(te),Q.push(te),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((re,ye)=>{let Fe=[];for(let Ie=0;Ie<=280;Ie++){let Ye=Ie/280,It=Ye*Math.PI*2*re.turns+re.phase,ot=Math.max(.12,v*Math.pow(1-Ye,.87)*re.scale+.25);Fe.push(new P(Math.cos(It)*ot,-c/2+.62+Ye*(c-1.08)+Math.sin(It*1.9+re.phase)*re.wave,Math.sin(It)*ot))}let st=new ur(Fe),Pe=new Zt({color:re.core,transparent:!0,opacity:re.coreOpacity,blending:mt,depthWrite:!1,toneMapped:!1,fog:!1}),et=new lt(new os(st,380,re.width,6,!1),Pe);et.userData.baseOpacity=re.coreOpacity,et.userData.introKind="core",B.add(et),Q.push(et);let Tt=Xe?Math.floor(re.dust*.42):re.dust,ke=new Float32Array(Tt*3),Rt=new Float32Array(Tt*3),wt=new je,at=new P;for(let Ie=0;Ie<Tt;Ie++){let Ye=Ie/(Tt-1);st.getPoint(Qt.clamp(Ye+(Math.random()-.5)*.002,0,1),at);let It=ye===0?.095:.08;at.x+=(Math.random()-.5)*It,at.y+=(Math.random()-.5)*It*.8,at.z+=(Math.random()-.5)*It,ke.set([at.x,at.y,at.z],Ie*3);let ot=Math.random();wt.set(re.colors[Math.floor(ot*re.colors.length)]).multiplyScalar(.92+Math.random()*.24),Rt.set([wt.r,wt.g,wt.b],Ie*3)}let Qe=new xt;Qe.setAttribute("position",new _t(ke,3)),Qe.setAttribute("color",new _t(Rt,3));let Ae=new Rn({map:Oe,size:re.size,vertexColors:!0,transparent:!0,opacity:.64,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),$e=new Fn(Qe,Ae);$e.userData.baseOpacity=.64,$e.userData.introKind="dust",$e.userData.count=Tt,B.add($e),Q.push($e)}),de=new Yt,de.position.set(0,c/2+1.45,0);let ge=(re,ye,Fe,st,Pe,et=0,Tt=0)=>{let ke=new Xt(new kt({map:re,color:ye,transparent:!0,opacity:Pe,blending:mt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:et}));return ke.scale.set(Fe,st,1),ke.position.z=Tt,ke.renderOrder=9,de.add(ke),ke},Se=ge(be,16762484,7.2,7.2,.25,0,-.15),Re=ge(Me,13021563,4.5,4.5,1,0,.12),Ne=ge(ee,16767377,11.2,2.5,.28,0,.18);ge(ee,16762997,7.6,2,.2,Math.PI/2,.16),ge(ee,16766086,5.4,1.55,.12,.72,.1),ge(ee,16766086,5,1.45,.1,-.72,.1),de.userData={halo:Se,star:Re,flareH:Ne};let Ze=new qi(16761966,2.2,13);de.add(Ze),B.add(de);let Ce=Ct(17120);for(let re=1;re<=8;re++){let ye=re/8,Fe=-c/2+3.8+ye*(c-4.5),st=4-ye*1.1,Pe=v*Math.pow(1-ye,.86)+.18,et=re>=7?8:re>=4?9:10,Tt=re*.73;for(let ke=0;ke<et;ke++){let Rt=ke/et*Math.PI*2+Tt+(Ce()-.5)*.32,wt=.88+.11*Math.sin(Rt*6+re*1.7)+.065*Math.sin(Rt*11-ye),at=Pe*wt+.4,Qe=Fe-st*(.49+.11*Math.sin(Rt*3+re)),Ae=Ce(),$e,Ie=16777215,Ye,It=.97,ot=!1;Ae<.25?($e=I,Ie=13185577,Ye=1.34):Ae<.47?($e=I,Ie=15053895,Ye=1.26):Ae<.55?($e=I,Ie=15783316,Ye=1.22):Ae<.6?($e=I,Ie=2058312,Ye=1.2):Ae<.74?($e=K,Ye=1.48):Ae<.83?($e=Be,Ye=1.58):Ae<.92?($e=_e,Ie=16765562,Ye=1.42,It=.98,ot=!0):Ae<.98?($e=U,Ie=16770738,Ye=1.54,It=.97):($e=he,Ie=16774365,Ye=1.75,It=.92),Ye*=1.02+Ce()*.24;let vt=new kt({map:$e,color:Ie,transparent:!0,opacity:It,blending:ot?mt:us,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ce()-.5)*.22}),qt=new Xt(vt);qt.position.set(Math.cos(Rt)*at,Qe,Math.sin(Rt)*at),qt.scale.set(Ye,Ye,1),qt.renderOrder=3,qt.userData={baseOpacity:It,baseY:Qe,phase:Ce()*Math.PI*2,baseRotation:vt.rotation,spin:(Ce()-.5)*.08},B.add(qt),me.push(qt)}}let Ge=Xe?8:13;for(let re=0;re<Ge;re++){let ye=[16768928,16773063,16777215][re%3],Fe=new Xt(new kt({map:_e,color:ye,transparent:!0,opacity:.9,blending:mt,depthWrite:!1,toneMapped:!1,fog:!1})),st=(re+.5)/Ge;Fe.userData={radius:(v*Math.pow(1-st,.86)+.18)*(1.04+Math.random()*.24),height:-c/2+3.4+st*(c-4.2),speed:(.26+Math.random()*.28)*(re%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},Fe.renderOrder=4,B.add(Fe),C.push(Fe)}pa(c)},pa=function(c){let v=-c/2-.55;for(let[N,O,Y,W]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let te=new Zt({color:W,transparent:!0,opacity:Y,blending:mt,depthWrite:!1,side:ti,toneMapped:!1,fog:!1}),ve=new lt(new as(N,N+O,128),te);ve.rotation.x=-Math.PI/2,ve.position.y=v,ve.userData.baseOpacity=Y,B.add(ve),fe.push(ve)}let b=(N,O,Y,W,te,ve,ge)=>{let Se=new Xt(new kt({map:be,color:N,transparent:!0,opacity:W,blending:mt,depthWrite:!1,toneMapped:!1,fog:!1}));Se.scale.set(O,Y,1),Se.position.set(te,ve,ge),Se.userData.baseOpacity=W,B.add(Se),fe.push(Se)};b(16762228,25,4.6,.32,0,v+.15,-.8),b(16772559,11,2,.2,.2,v+.2,.3);let E=Xe?480:1350,w=new Float32Array(E*3),m=new Float32Array(E*3),A=new je;for(let N=0;N<E;N++){let O=N%5,Y=1.6+Math.pow(Math.random(),.72)*13.5,W=O/5*Math.PI*2+Y*.57+(Math.random()-.5)*.62;w[N*3]=Math.cos(W)*Y,w[N*3+1]=v+(Math.random()-.5)*.34+Math.sin(Y*1.4)*.12,w[N*3+2]=Math.sin(W)*Y;let te=Math.random();A.set(te<.52?16769704:te<.76?16774364:te<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),m[N*3]=A.r,m[N*3+1]=A.g,m[N*3+2]=A.b}let T=new xt;T.setAttribute("position",new _t(w,3)),T.setAttribute("color",new _t(m,3));let R=new Fn(T,new Rn({map:Oe,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:mt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));R.userData.baseOpacity=.58,R.userData.spin=.11,B.add(R),fe.push(R),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(N=>{let O=new Yt,Y=v+N.s/2-.05,W=new Ri({color:N.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),te=new lt(new Bn(N.s,N.s,N.s),W);O.add(te);let ve=new Ri({color:new je(N.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),ge=N.s*.155;O.add(new lt(new Bn(ge,N.s+.025,N.s+.025),ve)),O.add(new lt(new Bn(N.s+.025,N.s+.025,ge),ve));let Se=new lt(new Bn(N.s+.03,N.s*.12,N.s+.03),new Ri({color:new je(N.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));Se.position.y=N.s*.44,O.add(Se);let Re=new Xt(new kt({map:ce,color:new je(N.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Re.scale.set(N.s*.72,N.s*.72,1),Re.position.y=N.s/2+N.s*.18,O.add(Re),O.position.set(N.x,Y,N.z),O.rotation.y=N.r,O.userData.baseOpacity=1,B.add(O),fe.push(O)}),Z=null},_s=function(){da(i.particles.count,!1),Zo(),F.parent!==B&&B.add(F)},fa=function(){da(i.particles.dustCount,!0)},Pt=function(){let c=(m,A,T,R,H,N)=>{let O=Ct(N);for(let Y=0;Y<R;Y++){let W=O()*A,te=O()*T,ve=3+Math.pow(O(),1.8)*Math.min(A,T)*.085,ge=m.createRadialGradient(W,te,0,W,te,ve);ge.addColorStop(0,H[Math.floor(O()*H.length)]),ge.addColorStop(.34,H[Math.floor(O()*H.length)]),ge.addColorStop(1,"rgba(255,255,255,0)"),m.globalAlpha=.17+O()*.48,m.fillStyle=ge,m.beginPath(),m.arc(W,te,ve,0,Math.PI*2),m.fill()}m.globalAlpha=1},v=(m,A,T,R,H)=>{let N=Ct(H);for(let O=0;O<R;O++){let Y=N()*A,W=N()*T,te=.8+N()*3.4;m.fillStyle=`rgba(255,255,255,${.28+N()*.6})`,m.beginPath(),m.arc(Y,W,te,0,Math.PI*2),m.fill()}},b=(m,A,T,R,H)=>{m.fillStyle=H;for(let N=0;N<4;N++){let O=T-R*(N/4),Y=R*(.46-N*.065);m.beginPath(),m.moveTo(A,O-R*.32),m.lineTo(A-Y*.46,O+Y*.23),m.lineTo(A+Y*.46,O+Y*.23),m.closePath(),m.fill()}m.fillStyle="#3a3028",m.fillRect(A-3,T-2,6,R*.15)},E=(m,A,T,R,H,N)=>{let O=116*R,Y=62*R;m.fillStyle=H,m.fillRect(A-O/2,T-Y,O,Y),m.fillStyle="#4d2d24",m.beginPath(),m.moveTo(A-O*.58,T-Y),m.lineTo(A,T-Y-48*R),m.lineTo(A+O*.58,T-Y),m.closePath(),m.fill(),m.fillStyle="rgba(250,252,251,.94)",m.beginPath(),m.moveTo(A-O*.59,T-Y+3),m.lineTo(A,T-Y-50*R),m.lineTo(A+O*.59,T-Y+3),m.lineTo(A+O*.44,T-Y-4),m.lineTo(A,T-Y-34*R),m.lineTo(A-O*.44,T-Y-4),m.closePath(),m.fill(),m.fillStyle=N,m.fillRect(A-9*R,T-Y+8*R,18*R,Y-8*R),m.fillRect(A-O*.42,T-Y*.56,O*.84,8*R)},w=(m,A)=>{let T=document.createElement("canvas");T.width=512,T.height=384;let R=T.getContext("2d");A(R,512,384);let H=R.createRadialGradient(256,180,70,256,192,350);H.addColorStop(.5,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(8,18,16,.42)"),R.fillStyle=H,R.fillRect(0,0,512,384);let N=Ct(Number(m.slice(-2))||1);for(let O=0;O<1300;O++)R.fillStyle=N()<.5?`rgba(255,255,255,${.018+N()*.035})`:`rgba(0,0,0,${.018+N()*.03})`,R.fillRect(N()*512,N()*384,1+N()*1.3,1+N()*1.3);yr(T.toDataURL("image/jpeg",.92),m)};w("memory-01",(m,A,T)=>{let R=m.createLinearGradient(0,0,0,T);R.addColorStop(0,"#29395f"),R.addColorStop(.46,"#805c65"),R.addColorStop(.65,"#e3aa7d"),R.addColorStop(1,"#e9e7df"),m.fillStyle=R,m.fillRect(0,0,A,T),m.fillStyle="#3a4055",m.beginPath(),m.moveTo(0,250),m.lineTo(85,168),m.lineTo(150,222),m.lineTo(242,146),m.lineTo(326,232),m.lineTo(414,174),m.lineTo(512,250),m.lineTo(512,310),m.lineTo(0,310),m.fill(),m.fillStyle="rgba(255,245,228,.76)",m.beginPath(),m.moveTo(242,146),m.lineTo(270,186),m.lineTo(244,199),m.lineTo(218,182),m.closePath(),m.fill(),m.beginPath(),m.moveTo(85,168),m.lineTo(112,199),m.lineTo(85,211),m.lineTo(60,194),m.closePath(),m.fill(),R=m.createLinearGradient(0,255,0,384),R.addColorStop(0,"#dce5e4"),R.addColorStop(1,"#f8f7f2"),m.fillStyle=R,m.beginPath(),m.moveTo(0,292),m.quadraticCurveTo(130,268,250,286),m.quadraticCurveTo(388,250,512,288),m.lineTo(512,384),m.lineTo(0,384),m.fill(),E(m,305,295,.68,"#6c3d2d","#d5a54d"),m.fillStyle="#ffd77f",m.fillRect(274,256,14,18),m.fillRect(324,256,14,18),b(m,64,308,126,"#263d34"),b(m,116,304,92,"#30483d"),b(m,446,305,116,"#273d35"),c(m,A,T,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),v(m,A,T,44,12)}),w("memory-02",(m,A,T)=>{let R=m.createLinearGradient(0,0,0,T);R.addColorStop(0,"#6f6045"),R.addColorStop(.5,"#c99a5e"),R.addColorStop(.72,"#e8c995"),R.addColorStop(1,"#f3e8d4"),m.fillStyle=R,m.fillRect(0,0,A,T),c(m,A,T,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let H=Ct(22);for(let N=0;N<11;N++){let O=20+N*46+H()*18,Y=6+H()*8;m.fillStyle="rgba(241,226,198,.88)",m.fillRect(O,86+H()*25,Y,238);for(let W=0;W<5;W++)m.fillStyle="rgba(58,48,40,.46)",m.fillRect(O-2,110+H()*190,Y+4,5+H()*6)}R=m.createLinearGradient(0,285,0,384),R.addColorStop(0,"rgba(246,235,213,.85)"),R.addColorStop(1,"#fbf7ed"),m.fillStyle=R,m.fillRect(0,300,A,84),v(m,A,T,36,23)}),w("memory-03",(m,A,T)=>{let R=m.createRadialGradient(252,170,16,252,180,285);R.addColorStop(0,"#315d4a"),R.addColorStop(.52,"#17382f"),R.addColorStop(1,"#081b19"),m.fillStyle=R,m.fillRect(0,0,A,T),m.strokeStyle="#1f4d36",m.lineCap="round";for(let H=0;H<20;H++)m.lineWidth=3+H*7%8,m.beginPath(),m.moveTo(H<10?-10:522,H<10?30+H*28:360-H*24),m.quadraticCurveTo(H%2?420:90,90+H%5*32,140+H*29%260,160+H*17%150),m.stroke();c(m,A,T,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),R=m.createRadialGradient(226,152,10,262,184,110),R.addColorStop(0,"#ffab91"),R.addColorStop(.26,"#e24332"),R.addColorStop(.72,"#a91f20"),R.addColorStop(1,"#5e1118"),m.fillStyle=R,m.beginPath(),m.arc(256,188,92,0,Math.PI*2),m.fill(),m.fillStyle="rgba(255,255,255,.38)",m.beginPath(),m.ellipse(222,149,29,15,-.55,0,Math.PI*2),m.fill(),m.fillStyle="#d8a64d",m.fillRect(237,82,38,24),m.fillStyle="#f4d58c",m.fillRect(244,76,24,8),v(m,A,T,28,32)}),w("memory-04",(m,A,T)=>{let R=m.createLinearGradient(0,0,0,T);R.addColorStop(0,"#ab3d31"),R.addColorStop(.5,"#7e2023"),R.addColorStop(1,"#2c0b10"),m.fillStyle=R,m.fillRect(0,0,A,T),c(m,A,T,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),m.save(),m.translate(256,214),m.rotate(-.07),m.fillStyle="#c9342b",m.fillRect(-124,-86,248,172),m.fillStyle="#e54a35",m.fillRect(-124,-86,248,18),m.fillStyle="#f3e4c5",m.fillRect(-18,-88,36,176),m.fillRect(-126,-10,252,34),m.fillStyle="#d9ad58",m.fillRect(-8,-88,5,176),m.fillRect(-126,-3,252,5),m.strokeStyle="#f3e4c5",m.lineWidth=18,m.lineCap="round",m.beginPath(),m.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),m.stroke(),m.beginPath(),m.ellipse(38,-103,31,22,.38,0,Math.PI*2),m.stroke(),m.restore(),v(m,A,T,18,42)}),w("memory-05",(m,A,T)=>{let R=m.createLinearGradient(0,0,0,T);R.addColorStop(0,"#6d8390"),R.addColorStop(.56,"#b8c8ca"),R.addColorStop(1,"#f2f3ef"),m.fillStyle=R,m.fillRect(0,0,A,T),m.fillStyle="#eef2ef",m.beginPath(),m.moveTo(0,256),m.quadraticCurveTo(130,232,260,254),m.quadraticCurveTo(384,224,512,252),m.lineTo(512,384),m.lineTo(0,384),m.fill(),b(m,58,278,138,"#2a443b"),b(m,112,280,102,"#355045"),b(m,462,278,134,"#2c443d"),b(m,410,282,92,"#3c554b"),E(m,260,278,1,"#744938","#a8362d"),m.fillStyle="#ffd982",m.fillRect(220,234,24,25),m.fillRect(284,234,24,25),m.fillStyle="#f5efe0",m.fillRect(246,252,28,26),v(m,A,T,92,51)}),w("memory-06",(m,A,T)=>{let R=m.createLinearGradient(0,0,0,T);R.addColorStop(0,"#334962"),R.addColorStop(.45,"#b98167"),R.addColorStop(.68,"#edc391"),R.addColorStop(1,"#f0e9da"),m.fillStyle=R,m.fillRect(0,0,A,T),m.fillStyle="#364255",m.beginPath(),m.moveTo(0,238),m.lineTo(112,170),m.lineTo(208,226),m.lineTo(318,154),m.lineTo(400,222),m.lineTo(512,180),m.lineTo(512,296),m.lineTo(0,296),m.fill(),m.fillStyle="rgba(248,245,236,.84)",m.beginPath(),m.moveTo(0,292),m.quadraticCurveTo(120,260,260,286),m.quadraticCurveTo(400,260,512,290),m.lineTo(512,384),m.lineTo(0,384),m.fill(),E(m,142,306,1.08,"#a53c2d","#f1dec0"),m.fillStyle="#ffd884",m.fillRect(98,266,25,23),m.fillRect(164,266,25,23);for(let H=292;H<500;H+=38)m.fillStyle="#6f5543",m.fillRect(H,280,5,60),m.fillRect(H,290,38,5);b(m,458,312,120,"#293e37"),c(m,A,T,12,["rgba(255,221,153,.7)"],61),v(m,A,T,30,62)}),w("memory-07",(m,A,T)=>{let R=m.createRadialGradient(256,180,20,256,190,290);R.addColorStop(0,"#2d5b45"),R.addColorStop(.65,"#14372e"),R.addColorStop(1,"#061715"),m.fillStyle=R,m.fillRect(0,0,A,T),c(m,A,T,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let H=Ct(72);for(let N=0;N<22;N++)m.save(),m.translate(40+H()*432,50+H()*280),m.rotate(H()*Math.PI*2),m.fillStyle=N%3?"#235b3d":"#37744d",m.beginPath(),m.ellipse(0,0,34+H()*16,11+H()*7,0,0,Math.PI*2),m.fill(),m.strokeStyle="rgba(170,203,156,.34)",m.lineWidth=2,m.beginPath(),m.moveTo(-24,0),m.lineTo(24,0),m.stroke(),m.restore();for(let N=0;N<36;N++){let O=48+H()*416,Y=55+H()*270,W=7+H()*9,te=m.createRadialGradient(O-3,Y-4,1,O,Y,W);te.addColorStop(0,"#ff9c82"),te.addColorStop(.35,"#d93932"),te.addColorStop(1,"#76171d"),m.fillStyle=te,m.beginPath(),m.arc(O,Y,W,0,Math.PI*2),m.fill()}v(m,A,T,42,73)}),w("memory-08",(m,A,T)=>{let R=m.createLinearGradient(0,0,0,T);R.addColorStop(0,"#1f4840"),R.addColorStop(.55,"#163a35"),R.addColorStop(1,"#0c2524"),m.fillStyle=R,m.fillRect(0,0,A,T),c(m,A,T,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),m.fillStyle="rgba(13,41,34,.8)";for(let N=0;N<6;N++){let O=250+N*21;m.beginPath(),m.moveTo(256,O-225),m.lineTo(256-(38+N*27),O),m.lineTo(256+(38+N*27),O),m.closePath(),m.fill()}let H=Ct(82);for(let N=0;N<48;N++){let O=256+(H()-.5)*(90+H()*90),Y=100+H()*210,W=2+H()*7,te=m.createRadialGradient(O,Y,0,O,Y,W);te.addColorStop(0,"rgba(255,250,220,.95)"),te.addColorStop(.35,"rgba(255,211,115,.62)"),te.addColorStop(1,"rgba(255,180,80,0)"),m.fillStyle=te,m.beginPath(),m.arc(O,Y,W,0,Math.PI*2),m.fill()}v(m,A,T,34,83)})},yr=function(c,v){let b=new Image;b.decoding="async",b.onload=()=>{try{let w=b.naturalWidth||b.width||1,m=b.naturalHeight||b.height||1,A=Math.min(1,1024/Math.max(w,m)),T=Math.max(2,Math.round(w*A)),R=Math.max(2,Math.round(m*A)),H=document.createElement("canvas");H.width=T,H.height=R;let N=H.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});N.imageSmoothingEnabled=!0,N.imageSmoothingQuality="high",N.fillStyle="#000",N.fillRect(0,0,T,R),N.drawImage(b,0,0,T,R);let O=new hr(H);O.colorSpace=Ht,O.magFilter=Nn,O.minFilter=Zr,O.generateMipmaps=!0,O.anisotropy=Math.min(8,x&&x.capabilities?x.capabilities.getMaxAnisotropy():1),O.needsUpdate=!0,ai(O,v,{width:T,height:R},c)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let w=new An(b);w.colorSpace=Ht,w.needsUpdate=!0,ai(w,v,b,c)}},b.onerror=()=>console.warn("photo decode failed",v),b.src=c},Hn=function(c){let v=document.createElement("canvas");v.width=384,v.height=384;let b=v.getContext("2d"),E=c.naturalWidth||c.width,w=c.naturalHeight||c.height,m=Math.min(E,w),A=(E-m)/2,T=(w-m)/2;b.beginPath(),b.arc(192,192,190,0,Math.PI*2),b.clip(),b.drawImage(c,A,T,m,m,0,0,384,384);let R=new hr(v);return R.colorSpace=Ht,R.anisotropy=Math.min(8,x.capabilities.getMaxAnisotropy()),R},ai=function(c,v,b,E){let w=b.width/b.height,m=4.9,A=4.9;w>1?A=m/w:m=A*w;let T=new Yt,R=new Yt,H=new Yt,N=(Y,W,te,ve,ge,Se)=>{let Re=new Yt,Ne=Y+te*2,Ze=W+te+ve,Ce=new lt(new Wn(Ne,Ze),new Zt({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ce.position.set(.055,-.06,-.03),Re.add(Ce);let Ge=new lt(new Wn(Ne,Ze),new Zt({color:12827819,toneMapped:!1,side:ti}));Re.add(Ge);let re=new lt(new Wn(Y,W),new Zt({map:c,color:14209733,toneMapped:!1,side:ti}));re.position.set(0,(ve-te)/2,.02),Re.add(re);let ye=new Xt(new kt({map:be,color:ge,transparent:!0,opacity:Se,blending:mt,depthWrite:!1}));return ye.scale.set(Ne*2.3,Ze*2.3,1),ye.position.z=-.12,Re.add(ye),Re};R.add(N(m*.78,A*.78,m*.045,A*.2,16770749,.05)),H.add(N(m,A,m*.075,A*.22,16769966,.07)),H.visible=!1,T.add(R,H),T.userData={circle:R,focus:H,tilt:(Math.random()-.5)*.17},T.scale.setScalar(.9),F.add(T);let O=new ua(T,"PHOTO",!1);O.photoId=v,O.texture=c,O.source=E,T.position.copy(O.posTree),L.push(O),Cn()},ma=function(){q.forEach(c=>{B.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose()}),q=[],Q.forEach(c=>{B.remove(c),c.geometry.dispose(),c.material.dispose()}),Q=[],fe.forEach(c=>{B.remove(c),c.traverse?c.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}):(c.geometry?.dispose(),c.material?.dispose())}),fe=[],me.forEach(c=>{B.remove(c),c.material?.dispose()}),me=[],C.forEach(c=>{B.remove(c),c.material?.dispose()}),C=[],de&&(B.remove(de),de.traverse(c=>{c.material&&c.material.dispose()}),de=null),Z&&(B.remove(Z),Z.traverse(c=>{c.geometry?.dispose(),c.material?.dispose()}),Z=null),L=L.filter(c=>c.type==="PHOTO")},Ln=function(){if(cn==="live"){if(hn==="loading")return" · "+(Ms||"手势模型加载中…");if(hn==="error")return" · 手势模型加载失败：点『重试』"}switch(cn){case"live":return r.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},Vt=function(c,v){cn=c,window.CAM_STATE=c;let b=document.getElementById("cam-status");if(b){b.classList.toggle("active",c==="live");let A=c==="live"?"#00ff00":c==="requesting"?"#ffcc00":"#ff3333";b.style.background=A,b.style.boxShadow="0 0 6px "+A}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},w=document.getElementById("cam-msg");if(w){let A=v?(E[c]||c)+" · "+v:E[c]||c;hn==="loading"?A+=" · "+(Ms||"模型加载中"):hn==="error"?A+=" · 手势模型失败":hn==="ready"&&c==="live"&&(A+=" · 手势就绪"),w.innerText=A}let m=document.getElementById("cam-retry");m&&m.classList.toggle("show",c!=="live"&&c!=="requesting"||hn==="error"),rt(),fn()},fn=function(){let c=document.getElementById("gesture-start");if(!c)return;let v=cn!=="live"||hn==="error"||hn==="idle";c.classList.toggle("show",v),cn!=="live"?c.innerText="✋ 开启手势识别":hn==="error"&&(c.innerText="⟳ 重试手势模型")},Jo=function(){try{return JSON.parse(localStorage.getItem(ga)||"null")||{}}catch{return{}}},Ko=function(c){try{localStorage.setItem(ga,JSON.stringify(Object.assign(Jo(),c)))}catch{}},_a=function(c,v,b){let E=b&&b[v],w=E?c.findIndex(m=>m.key===E):-1;return w<=0?c.slice():[c[w],...c.slice(0,w),...c.slice(w+1)]},Qo=function(c,v,b){let E=null,w=new Promise((m,A)=>{E=setTimeout(()=>A(new Error((b||"操作")+"超时")),v)});return Promise.race([c,w]).finally(()=>{E&&clearTimeout(E)})},Ii=function(c){Ms=c||"",hn==="loading"&&(Vt(cn,""),rt())},xa=function(c,v){hn=c,$t=v||"",window.MODEL_STATE=c,Vt(cn,"")},Hd=function(){let c=document.getElementById("webcam-canvas"),v=c.getContext("2d",{willReadFrequently:!0});function b(){ie.readyState>=2&&v.drawImage(ie,0,0,c.width,c.height),requestAnimationFrame(b)}b()},uh=function(c,v,b){let E=c.x-v.x,w=c.y-v.y,m=(c.z||0)-(v.z||0),A=b.x-v.x,T=b.y-v.y,R=(b.z||0)-(v.z||0),H=Math.hypot(E,w,m)||1e-6,N=Math.hypot(A,T,R)||1e-6,O=(E*A+w*T+m*R)/(H*N);return Math.acos(Math.max(-1,Math.min(1,O)))*180/Math.PI},kd=function(c){if(typeof c=="string")return c;let v=Array.isArray(c)?c[0]:c;return String(v&&(v.name||v.categoryName||v.label||v.displayName)||"")},rl=function(c,v,b){if(!c||c.length<21)return v!=null&&(nl[v]=null),null;let E=(ot,vt)=>Math.hypot(ot.x-vt.x,ot.y-vt.y,(ot.z||0)-(vt.z||0)),w=E(c[0],c[9]),m=E(c[5],c[17]),A=Math.max(w,m*.9,1e-4),T=Gd.map(ot=>{let vt=uh(c[ot.tip],c[ot.pip],c[ot.mcp]),qt=E(c[ot.tip],c[ot.mcp])/A,dt=E(c[ot.tip],c[0])/Math.max(E(c[ot.pip],c[0]),1e-4),un=il((vt-60)/105),en=il((qt-.4)/.85),In=il((dt-.95)/.55);return .5*un+.3*en+.2*In}),R=T;if(v!=null){let ot=nl[v];ot&&(R=T.map((vt,qt)=>ot[qt]*.4+vt*.6)),nl[v]=R}let H=R.reduce((ot,vt)=>ot+vt,0)/R.length,N=R.filter(ot=>ot<Et.foldedFinger).length,O=R.filter(ot=>ot>Et.openFinger).length,Y=E(c[4],c[8])/A,W=uh(c[4],c[3],c[2]),te=E(c[4],c[5])/A,ve=Math.min(E(c[4],c[7]),E(c[8],c[3]),E(c[4],c[8]))/A,ge=[4,8,12,16,20],Se=0,Re=0,Ne=0;for(let ot of ge)Se+=c[ot].x,Re+=c[ot].y,Ne+=c[ot].z||0;Se/=5,Re/=5,Ne/=5;let Ze=0,Ce=0,Ge=0;for(let ot=0;ot<5;ot++){let vt=c[ge[ot]];Ze+=Math.hypot(vt.x-Se,vt.y-Re,(vt.z||0)-Ne),Ce+=E(vt,c[0]);for(let qt=ot+1;qt<5;qt++)Ge=Math.max(Ge,E(vt,c[ge[qt]]))}let re=Ze/5/A,ye=Ce/5/A,Fe=Ge/A,st=re<=Et.fivePinchMaxSpread&&Fe<=Et.fivePinchMaxPair&&ye>=Et.fivePinchMinReach,Pe=c[5].x-c[0].x,et=c[5].y-c[0].y,Tt=c[17].x-c[0].x,ke=c[17].y-c[0].y,Rt=(Pe*ke-et*Tt)/Math.max(1e-6,Math.hypot(Pe,et)*Math.hypot(Tt,ke)),wt=kd(b),at=wt==="Right"&&Rt>Et.palmFacingMin||wt==="Left"&&Rt<-Et.palmFacingMin,Qe=!st&&R[0]>.5&&R[1]<.68&&R[2]<.25&&R[3]<.3&&ve<.72&&Y<.95,Ae=R.filter(ot=>ot>.78).length,$e=W>Et.thumbUpMinAngle&&te>Et.thumbUpMinReach,Ie=N>=3&&Ae===0&&R[0]<Et.fistIndexMax&&!Qe&&!st&&!$e&&ye<Et.fistMaxReach,Ye=Ie&&N>=4&&H<.3,It=O>=3&&H>Et.openAverage;return{fist:Ie,fistStrong:Ye,fivePinch:st,thumbUp:$e,open:It,palmFacing:at,palmSin:Rt,handedness:wt,tipSpread:re,tipReach:ye,tipMaxPair:Fe,pinch:Y<Et.pinchStartRatio,fingerHeart:Qe,pinchRatio:Y,tipNear:ve,thumbAngle:W,thumbReach:te,extension:R,extensions:R,curls:R,average:H}},dh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Ss=function(c){c.fistFrames=0,c.openFrames=0,c.pinchFrames=0,c.pinchReleaseFrames=0,c.pinchLatched=!1,c.heartFrames=0,c.galaxyFrames=0,c.lostFrames=0,c.holdCandidate=null,c.holdMs=0,c.lastT=0},ph=function(c){if(!c||!c.extension)return!1;let v=c.extension;return v[0]>Et.fistIndexMax&&v[1]<qn.otherFolded&&v[2]<qn.otherFolded&&v[3]<qn.otherFolded&&c.pinchRatio>qn.notPinching},fh=function(c,v){return r.mode!=="GALAXY"||r.dragging?!1:[c,v].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Et.pinchEndRatio).length===1},sl=function(){let c=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[c(),c()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Vd=function(c){let v=sl();c.slots=v.slots,c.lastTrigger=-1e9,c.lastDirection=null,c.movingSlot=-1,c.poseActive=!1},Wd=function(c){return(c[0].x+c[5].x+c[9].x+c[13].x+c[17].x)/5},Xd=function(c){return(c[0].y+c[5].y+c[9].y+c[13].y+c[17].y)/5},al=function(c,v){return!!c&&!!v&&v.length>=21&&!!c.open&&!!c.palmFacing&&!c.fivePinch&&!(typeof c.pinchRatio=="number"&&c.pinchRatio<Et.pinchEndRatio)},mh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},gh=function(c){c.active=!1,c.lastX=[null,null],c.lastY=[null,null],c.driver=-1,c.cands=[],c.moved=!1,c.lastMoveAt=-1e9},vh=function(c,v,b,E,w,m){let A=!!v!=!!b,T=[];if(r.mode==="GALAXY"&&!r.dragging&&A&&(al(v,E)&&T.push(0),al(b,w)&&T.push(1)),!T.length)return gh(c),!1;let R=[null,null],H=[null,null];for(let Re of T){let Ne=Re===0?E:w;R[Re]=Wd(Ne),H[Re]=Xd(Ne)}if(!(c.active&&c.cands.length===T.length&&c.cands.every((Re,Ne)=>Re===T[Ne])))return c.active=!0,c.cands=T.slice(),c.lastX=R.slice(),c.lastY=H.slice(),c.driver=T.length===1?T[0]:-1,c.moved=!1,!1;let O=T[0],Y=R[O]-c.lastX[O],W=H[O]-c.lastY[O];if(c.moved=!1,Math.hypot(Y,W)<oi.startDelta)return!1;if(Math.abs(Y)>oi.maxStep||Math.abs(W)>oi.maxStep)return c.lastX=R.slice(),c.lastY=H.slice(),c.driver=-1,!1;c.lastX=R.slice(),c.lastY=H.slice(),c.driver=O;let te=Number.isFinite(r.camX)?r.camX:0,ve=Number.isFinite(r.camY)?r.camY:0,ge=Math.max(-oi.maxOffset,Math.min(oi.maxOffset,te+Y*oi.gain)),Se=Math.max(-oi.maxOffset,Math.min(oi.maxOffset,ve+W*oi.gain));return r.camX=ge,r.camY=Se,c.moved=ge!==te||Se!==ve,c.moved&&(c.lastMoveAt=typeof m=="number"?m:performance.now()),c.moved},yh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},ol=function(c){c.active=!1,c.spread=null,c.zone="",c.moved=!1,c.lastMoveAt=-1e9},_h=function(c,v,b,E,w,m,A){let T=!!v!=!!b,R=T?v||b:null,H=T?v?E:w:null;if(!((r.mode==="SCATTER"||r.mode==="HEART")&&!r.dragging&&T&&!!R&&!!H&&H.length>=21))return ol(c),!1;if(R.fist||R.fingerHeart)return c.active=!1,c.spread=null,c.zone="",c.moved=!1,!1;let O=typeof R.tipSpread=="number"&&Number.isFinite(R.tipSpread)?R.tipSpread:null;if(O==null)return ol(c),!1;let Y=Ui.smooth;c.spread=c.spread==null?O:c.spread*(1-Y)+O*Y;let W=Ui.openSpread-Ui.pinchSpread,te=(c.spread-Ui.pinchSpread)/W;te=Math.max(0,Math.min(1,te)),te=te*te*(3-2*te);let ve=Ui.maxZ+(Ui.minZ-Ui.maxZ)*te,ge=Number.isFinite(r.camZ)?r.camZ:Number.isFinite(m)?m:48;return c.zone=te<.35?"out":te>.65?"in":"mid",c.moved=Math.abs(ve-ge)>.3,c.active=c.zone!=="in"||c.moved||Number.isFinite(m)&&Math.abs(ve-m)>.8,r.camZ=ve,c.moved&&(c.lastMoveAt=typeof A=="number"?A:performance.now()),c.moved},xh=function(c,v,b,E,w,m){let A=typeof m=="number"?m:performance.now(),T=r.mode==="FOCUS"||r.mode==="GALAXY",R=!!v!=!!b,H=!(typeof L<"u"&&Array.isArray(L))||L.some(Y=>Y.type==="PHOTO"),N=T&&R&&!r.dragging&&H,O=null;c.movingSlot=-1,c.poseActive=!1;for(let Y=0;Y<2;Y++){let W=c.slots[Y],te=Y===0?v:b,ve=Y===0?E:w;if(!(N&&!!te&&!!ve&&ve.length>=21&&ph(te))){W.missed++,W.moved=!1,W.missed>=2&&(W.active=!1,W.triggered=!1,W.anchorT=0,W.lastSeen=0,W.lastDx=0);continue}W.missed=0,c.poseActive=!0;let Se=1-ve[8].x,Re=ve[8].y;if(W.triggered){W.lastSeen=A;continue}if(!W.active){W.active=!0,W.anchorX=Se,W.anchorY=Re,W.anchorT=A,W.lastSeen=A,W.moved=!1,W.lastDx=0;continue}if(A-W.lastSeen>qn.gapResetMs){W.anchorX=Se,W.anchorY=Re,W.anchorT=A,W.lastSeen=A,W.moved=!1,W.lastDx=0;continue}W.lastSeen=A;let Ne=Se-W.anchorX,Ze=Re-W.anchorY,Ce=A-W.anchorT;if(Ce>qn.maxDurationMs||Math.abs(W.lastDx)>.03&&W.lastDx*Ne<0){W.anchorX=Se,W.anchorY=Re,W.anchorT=A,W.moved=!1,W.lastDx=0;continue}if(W.lastDx=Ne,Math.abs(Ne)>=qn.startDistance&&Math.abs(Ne)>=Math.abs(Ze)*1.25&&(W.moved=!0),!!W.moved&&(c.movingSlot=Y,Math.abs(Ne)>=qn.triggerDistance&&Math.abs(Ne)>=Math.abs(Ze)*qn.horizontalRatio)){W.triggered=!0,W.moved=!1,W.lastDx=0;let Ge=Ne<0?"NEXT":"PREV";A-c.lastTrigger>=qn.cooldownMs&&(c.lastTrigger=A,c.lastDirection=Ge,O={direction:Ge,slot:Y,dx:Ne,dy:Ze,dt:Ce});break}}return O},ll=function(c,v,b,E){let w=typeof E=="number"?E:performance.now(),m=c.lastT?Math.min(90,Math.max(0,w-c.lastT)):33;if(c.lastT=w,!v&&!b)return c.lostFrames++,c.lostFrames<Et.lostFrames?(c.lockedMode&&c.holdMs>0&&(c.holdMs=Math.max(0,c.holdMs-m*.3),c.holdMs===0&&(c.holdCandidate=null)),null):(Ss(c),c.lockedMode=r.gestureLock||c.lockedMode,"HANDS_LOST");c.lostFrames=0;let A=!!(v&&v.fivePinch||b&&b.fivePinch),T=!!(v&&v.fist&&!v.fivePinch&&v.average<.4||b&&b.fist&&!b.fivePinch&&b.average<.4),R=!T&&!!(v&&v.fingerHeart||b&&b.fingerHeart),H=!!(v&&b&&v.open&&b.open),N=!!(v&&v.open||b&&b.open),O=!!v!=!!b&&!!(v&&v.open&&v.palmFacing||b&&b.open&&b.palmFacing),Y=[v&&v.pinchRatio,b&&b.pinchRatio].filter(Se=>typeof Se=="number"),W=Y.some(Se=>Se<Et.pinchStartRatio),te=Y.some(Se=>Se<Et.pinchEndRatio),ve=(c.pinchLatched?te:W)&&!T&&!R&&!A;if(c.pinchLatched){if(ve)c.pinchReleaseFrames=0;else if(c.pinchReleaseFrames++,c.pinchReleaseFrames>=Et.pinchReleaseFrames)return c.pinchLatched=!1,c.pinchFrames=0,c.pinchReleaseFrames=0,c.holdCandidate=null,c.holdMs=0,"PINCH_END"}if(ve&&!c.pinchLatched){if(c.pinchFrames++,c.pinchFrames>=Et.pinchFrames)return c.pinchLatched=!0,c.pinchFrames=0,c.pinchReleaseFrames=0,c.holdCandidate=null,c.holdMs=0,"PINCH_START"}else ve||(c.pinchFrames=0);if(c.lockedMode){let Se=null;if(T?Se="TREE":H?Se="GALAXY":R?Se="HEART":N&&r.mode!=="HEART"&&!(r.mode==="GALAXY"&&O)&&(Se="SCATTER"),ve||c.pinchLatched||!T&&A||!Se||Se===c.lockedMode)return c.holdMs=Math.max(0,c.holdMs-m*1.8),c.holdMs===0&&(c.holdCandidate=null),null;if(c.holdCandidate!==Se&&(c.holdCandidate=Se,c.holdMs=0),c.holdMs=Math.min(Et.switchHoldMs,c.holdMs+m),c.holdMs>=Et.switchHoldMs){let Re=Se;return c.lockedMode=Re,r.gestureLock=Re,c.holdCandidate=null,c.holdMs=0,r.gestureNotice="已切换到“"+(jd[Re]||Re)+"”",r.gestureNoticeUntil=performance.now()+1600,Re}return null}if(ve||c.pinchLatched)return null;if(A&&!T)return c.fistFrames=Math.max(0,c.fistFrames-1),c.openFrames=0,c.heartFrames=0,c.galaxyFrames=0,null;let ge=Se=>(c.lockedMode=Se,r.gestureLock=Se,c.holdCandidate=null,c.holdMs=0,r.gestureNotice="",r.gestureNoticeUntil=0,Se);if(T)return c.fistFrames=Math.min(Et.fistFrames+1,c.fistFrames+1),c.openFrames=0,c.heartFrames=0,c.galaxyFrames=0,c.fistFrames>=Et.fistFrames?ge("TREE"):null;if(c.fistFrames=Math.max(0,c.fistFrames-1),R)return c.heartFrames++,c.openFrames=0,c.galaxyFrames=0,c.heartFrames>=Et.heartFrames?(c.pinchLatched=!1,ge("HEART")):null;if(c.heartFrames=0,H)return c.galaxyFrames++,c.openFrames=0,c.galaxyFrames>=Et.galaxyFrames?ge("GALAXY"):null;if(c.galaxyFrames=0,N&&r.mode==="HEART")return c.openFrames=0,null;if(N&&!(r.mode==="GALAXY"&&O)){if(c.openFrames++,c.openFrames>=Et.openFrames)return c.pinchLatched=!1,ge("SCATTER")}else c.openFrames=0;return null},bh=function(c,v){return Mh.set(1-2*c.x,1-2*c.y,.5).unproject(y).sub(y.position).normalize(),v.copy(y.position).addScaledVector(Mh,kn.depth)},Yd=function(c,v,b){let E,w,m;return c===2?(E=b?1:0,w=b?.86:0,m=b?.55:0):c===1?(E=b?1:.86,w=b?.72:.68,m=b?.3:.42):(E=b?.48:.42,w=b?.72:.66,m=b?1:.98),[E*v,w*v,m*v]},Zd=function(){if(kn.group)return;let c=new Yt;for(let T of qd){let R=new xt;R.setAttribute("position",new _t(new Float32Array(kn.max*3),3).setUsage(ni)),R.setAttribute("color",new _t(new Float32Array(kn.max*3),3).setUsage(ni)),R.setDrawRange(0,0);let H=new Zs(R,new ss({vertexColors:!0,transparent:!0,opacity:.55,blending:mt,depthTest:!1,depthWrite:!1,toneMapped:!1})),N=new Fn(R,new Rn({size:.3,map:be,vertexColors:!0,transparent:!0,blending:mt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));H.frustumCulled=N.frustumCulled=!1,H.renderOrder=901,N.renderOrder=901;let O=new Xt(new kt({map:be,color:12181247,transparent:!0,opacity:.8,blending:mt,depthTest:!1,depthWrite:!1,toneMapped:!1}));O.renderOrder=902,O.visible=!1,c.add(H,N,O),kn.traces.push({tip:T,geo:R,line:H,dots:N,halo:O,pts:[]})}let v=new xt;v.setAttribute("position",new _t(new Float32Array(gi.length*6),3).setUsage(ni)),v.setAttribute("color",new _t(new Float32Array(gi.length*6),3).setUsage(ni));let b=new wo(v,new ss({vertexColors:!0,transparent:!0,opacity:.3,blending:mt,depthTest:!1,depthWrite:!1,toneMapped:!1}));b.frustumCulled=!1,b.renderOrder=901,b.visible=!1,c.add(b);let E=new xt;E.setAttribute("position",new _t(new Float32Array(gi.length*Es*3),3).setUsage(ni)),E.setAttribute("color",new _t(new Float32Array(gi.length*Es*3),3).setUsage(ni));let w=new Fn(E,new Rn({size:.12,map:be,vertexColors:!0,transparent:!0,blending:mt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));w.frustumCulled=!1,w.renderOrder=902,w.visible=!1,c.add(w);let m=new xt;m.setAttribute("position",new _t(new Float32Array(63),3).setUsage(ni)),m.setAttribute("color",new _t(new Float32Array(63),3).setUsage(ni));let A=new Fn(m,new Rn({size:.24,map:be,vertexColors:!0,transparent:!0,blending:mt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));A.frustumCulled=!1,A.renderOrder=902,A.visible=!1,c.add(A),S.add(c),kn.group=c,kn.bones=b,kn.beads=w,kn.joints=A,window.LIGHT_PAINT=kn},Sh=function(c,v){let b=kn;if(!b.group)return;if(!c){b.lastSeen=0;return}let E=performance.now();b.lastSeen=E,b.fingerHeart=!!(v&&v.fingerHeart),v&&v.extension&&(b.ext=v.extension);let w=Math.hypot((c[5].x-c[17].x)*2,(c[5].y-c[17].y)*2);b.palm=Math.max(.5,w*b.depth*Math.tan(y.fov*Math.PI/360));let m=b.joints.geometry.attributes.position.array;for(let A=0;A<21;A++)bh(c[A],Ji),m[A*3]=Ji.x,m[A*3+1]=Ji.y,m[A*3+2]=Ji.z;b.joints.geometry.attributes.position.needsUpdate=!0;for(let A of b.traces){bh(c[A.tip],Ji);let T=A.pts[A.pts.length-1];(!T||T.p.distanceToSquared(Ji)>.004)&&(A.pts.push({p:Ji.clone(),t:E}),A.pts.length>b.max&&A.pts.shift())}},Jd=function(){let c=kn;if(!c.group)return;let v=performance.now(),b=v-c.lastSeen<160,E=c.life*1e3;for(let N of c.traces){for(;N.pts.length&&v-N.pts[0].t>E;)N.pts.shift();let O=N.pts.length,Y=N.geo.attributes.position.array,W=N.geo.attributes.color.array;for(let ve=0;ve<O;ve++){let ge=N.pts[ve],Se=Math.pow(Math.max(0,1-(v-ge.t)/E),1.6);Y[ve*3]=ge.p.x,Y[ve*3+1]=ge.p.y,Y[ve*3+2]=ge.p.z,W[ve*3]=.52*Se,W[ve*3+1]=.76*Se,W[ve*3+2]=Se}N.geo.setDrawRange(0,O),N.geo.attributes.position.needsUpdate=!0,N.geo.attributes.color.needsUpdate=!0,N.dots.material.size=Math.max(.04,c.palm*.07);let te=N.pts[O-1];if(N.halo.visible=b&&!!te,te){N.halo.position.copy(te.p);let ve=c.palm*.26;N.halo.scale.set(ve,ve,1)}}if(c.bones.visible=c.beads.visible=c.joints.visible=b,!b)return;let w=c.joints.geometry.attributes.position.array,m=c.bones.geometry.attributes.position.array,A=c.bones.geometry.attributes.color.array,T=c.beads.geometry.attributes.position.array,R=c.beads.geometry.attributes.color.array;for(let N=0;N<gi.length;N++){let O=gi[N][0],Y=gi[N][1],W=gi[N][2],te=gi[N][3],ve=w[O*3],ge=w[O*3+1],Se=w[O*3+2],Re=w[Y*3],Ne=w[Y*3+1],Ze=w[Y*3+2],Ce=te>=0?.25+.75*Math.min(1,Math.max(0,c.ext[te]||0)):c.fingerHeart?1:.55,Ge=Yd(W,Ce,c.fingerHeart);m[N*6]=ve,m[N*6+1]=ge,m[N*6+2]=Se,m[N*6+3]=Re,m[N*6+4]=Ne,m[N*6+5]=Ze;for(let re=0;re<2;re++)A[N*6+re*3]=Ge[0],A[N*6+re*3+1]=Ge[1],A[N*6+re*3+2]=Ge[2];for(let re=1;re<=Es;re++){let ye=re/(Es+1),Fe=(N*Es+(re-1))*3;T[Fe]=ve+(Re-ve)*ye,T[Fe+1]=ge+(Ne-ge)*ye,T[Fe+2]=Se+(Ze-Se)*ye,R[Fe]=Ge[0],R[Fe+1]=Ge[1],R[Fe+2]=Ge[2]}}c.bones.geometry.attributes.position.needsUpdate=!0,c.bones.geometry.attributes.color.needsUpdate=!0,c.beads.geometry.attributes.position.needsUpdate=!0,c.beads.geometry.attributes.color.needsUpdate=!0;let H=c.joints.geometry.attributes.color.array;for(let N=0;N<21;N++){let O=N===4||N===8||N===12||N===16||N===20?1:.7;H[N*3]=O,H[N*3+1]=(c.fingerHeart?.74:.5)*O,H[N*3+2]=(c.fingerHeart?.36:.66)*O}c.joints.geometry.attributes.color.needsUpdate=!0,c.joints.material.size=Math.max(.05,c.palm*(c.fingerHeart?.1:.09)),c.beads.material.size=Math.max(.03,c.palm*.055)},Eh=function(){let c=null,v=1/0,b=r.hand.detected?r.hand.sx:0,E=r.hand.detected?r.hand.sy:0;return L.filter(w=>w.type==="PHOTO").forEach(w=>{w.mesh.updateMatrixWorld();let m=new P;w.mesh.getWorldPosition(m);let A=m.project(y),T=Math.hypot(A.x-b,A.y+E);A.z>-1&&A.z<1&&T<v&&(v=T,c=w.mesh)}),c},Kd=function(){if(r.dragging||r.mode!=="GALAXY")return!1;let c=Eh();return c?(r.focusTarget===c&&(r.focusTarget=null),r.dragging=!0,r.dragMesh=c,r.dragStart=performance.now(),r.dragStartX=r.hand.sx,r.dragStartY=r.hand.sy,r.dragMoved=0,!0):!1},Ki=function(c){if(!r.dragging)return;r.dragging=!1;let v=r.dragMesh;r.dragMesh=null;let E=performance.now()-r.dragStart<450||r.dragMoved<.12;c&&v&&E?(setMode("FOCUS"),r.focusType=0,r.focusTarget=v,Cn(),rt()):v&&r.mode==="FOCUS"&&setMode("SCATTER")},Th=function(c,v){let b=document.getElementById("gesture-badge");if(!b)return;let E="未检测到手",w=_r.movingSlot>=0,m=_r.poseActive,A=c&&c.fingerHeart||v&&v.fingerHeart,T=r.mode==="GALAXY"&&Ma.active&&performance.now()-Ma.lastMoveAt<260,R=r.mode==="GALAXY"&&!!c!=!!v&&!!(c&&c.open&&c.palmFacing||v&&v.open&&v.palmFacing),H=r.mode==="SCATTER"||r.mode==="HEART"?ba.zone:"";if(w?E="☝ 左右滑动换照片":(r.mode==="FOCUS"||r.mode==="GALAXY")&&m&&(!A||r.mode==="FOCUS")?E="☝ 食指左右滑":T?E="✋ 手心上下左右移画面":R?E="✋ 掌心朝镜头 · 上下左右移画面":H==="out"?E="🤏 五指捏合 · 缩小":H==="in"?E="🖐 五指张开 · 放大":H==="mid"?E="🤏 五指开合缩放":c&&c.fist||v&&v.fist?E="握拳":c&&v&&c.open&&v.open?E="双手张开":A?E="比心 🫰":c&&c.pinchRatio<Et.pinchStartRatio||v&&v.pinchRatio<Et.pinchStartRatio?E="捏合":c&&c.open||v&&v.open?E="张手":(c||v)&&(E="手掌"),r.gestureLock&&E!=="未检测到手"){let N=Gn,O="";N&&N.holdCandidate&&N.holdCandidate!==N.lockedMode&&N.holdMs>60&&(O=" "+Math.min(99,Math.round(N.holdMs/Et.switchHoldMs*100))+"%"),E="🔒 "+E+O}b.innerText!==E&&(b.innerText=E),b.classList.toggle("show",hn==="ready")},wh=function(c){let v=c.landmarks&&c.landmarks[0],b=c.landmarks&&c.landmarks[1],E=rl(v,0,c.handednesses&&c.handednesses[0]),w=rl(b,1,c.handednesses&&c.handednesses[1]),m=performance.now();vh(Ma,E,w,v,b,m),_h(ba,E,w,v,b,y.position.z,m);let A=xh(_r,E,w,v,b,m);if(Th(E,w),A&&(A.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(r.gestureNotice=A.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",r.gestureNoticeUntil=performance.now()+1500,Ss(Gn),rt()),!E&&!w){ll(Gn,null,null)==="HANDS_LOST"&&(r.hand.detected=!1,r.hand2.detected=!1,r.hand2.span=0,r.hand2.pinchSpan=0,r.hand.smoothInit=!1,Ki(!1),Sh(null));return}r.hand.detected=!0,r.hand2.detected=!!(E&&w);let T=r.dragging?Et.pinchEndRatio:Et.pinchStartRatio,R=E&&E.pinchRatio<T?v:w&&w.pinchRatio<T?b:null,H=R||v||b,N=R?R===v?E:w:E||w,O=R?{x:(H[4].x+H[8].x)/2,y:(H[4].y+H[8].y)/2}:H[9];if(r.hand.x=(O.x-.5)*2,r.hand.y=(O.y-.5)*2,r.hand.smoothInit||(r.hand.sx=r.hand.x,r.hand.sy=r.hand.y,r.hand.smoothInit=!0),r.hand.sx+=(r.hand.x-r.hand.sx)*.35,r.hand.sy+=(r.hand.y-r.hand.sy)*.35,r.mode==="HEART"&&!r.dragging&&fi.set(r.hand.sx*10,-r.hand.sy*6,0),r.dragging){let te=r.hand.sx-r.dragStartX,ve=r.hand.sy-r.dragStartY;r.dragMoved=Math.max(r.dragMoved,Math.hypot(te,ve))}let Y=r.mode==="FOCUS"&&_r.poseActive||r.mode==="GALAXY"&&(_r.movingSlot>=0||!!(A&&A.direction));if(Y){let te=Gn.lockedMode||r.gestureLock;Ss(Gn),Gn.lockedMode=te}let W=Y?null:ll(Gn,E,w);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),W||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,w?[+w.average.toFixed(2),w.fist?1:0,w.open?1:0,w.fingerHeart?1:0]:null,Gn.fistFrames,Gn.openFrames,Math.round(Gn.holdMs),Gn.lostFrames,r.mode,r.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),W==="HANDS_LOST"?Ki(!1):W==="TREE"?(Ki(!1),r.mode!=="TREE"&&setMode("TREE",!0),r.lastSwitch=m,rt()):W==="SCATTER"?(Ki(!1),r.mode!=="SCATTER"&&setMode("SCATTER",!0),r.lastSwitch=m,rt()):W==="HEART"?(Ki(!1),r.mode!=="HEART"&&setMode("HEART",!0),r.lastSwitch=m,rt()):W==="GALAXY"?(Ki(!1),r.mode!=="GALAXY"&&setMode("GALAXY",!0),r.lastSwitch=m,rt()):W==="PINCH_START"?fh(E,w)&&Kd():W==="PINCH_END"&&r.dragging&&Ki(!0),E&&w&&(r.mode==="GALAXY"||r.mode==="HEART")){let te=Math.abs(v[0].x-b[0].x),ve=E.pinchRatio<.58,ge=w.pinchRatio<.58,Se=r.mode==="HEART"&&Xe?20:16,Re=r.mode==="HEART"?Xe?88:90:Xe?88:80;if(ve&&ge){r.hand2.span=0;let Ne={x:(v[4].x+v[8].x)/2,y:(v[4].y+v[8].y)/2},Ze={x:(b[4].x+b[8].x)/2,y:(b[4].y+b[8].y)/2},Ce=Math.hypot(Ne.x-Ze.x,Ne.y-Ze.y);r.hand2.pinchSpan>0&&(r.camZ=Math.max(Se,Math.min(Re,(r.camZ!=null?r.camZ:y.position.z)-(Ce-r.hand2.pinchSpan)*60))),r.hand2.pinchSpan=Ce}else if(r.mode==="GALAXY"&&E.open&&w.open){if(r.hand2.pinchSpan=0,r.hand2.span>0){let Ne=te-r.hand2.span;r.camZ=Math.max(Se,Math.min(Re,(r.camZ!=null?r.camZ:y.position.z)-Ne*52))}r.hand2.span=te}else r.hand2.pinchSpan=0,r.hand2.span=0}else r.hand2.span=0,r.hand2.pinchSpan=0;Sh(H,N)},Ah=function(){requestAnimationFrame(Ah);let c=Math.min(le.getDelta(),.05),v=le.getElapsedTime();if(oa(),xe(),Yo(v,c),De&&X){De.getByteFrequencyData(Ve);let T=0;for(let H=2;H<14;H++)T+=Ve[H];let R=Math.min(1,T/12/150);Je+=(R-Je)*Math.min(1,c*6)}else Je+=(0-Je)*Math.min(1,c*2.5);if(j&&r.mode==="TREE"){j.visible=!0;for(let T=0;T<i.snow.count;T++){j.getMatrixAt(T,k.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);let R=J[T];k.position.y-=R.vy*i.snow.speed*c,k.position.x+=Math.sin(v*.5+T)*2.5*c,k.position.z+=Math.cos(v*.3+T)*1.5*c,k.rotation.x+=R.rx*c,k.rotation.y+=R.ry*c,k.rotation.z+=R.rz*c,k.position.y<-25&&(k.position.y=40,k.position.x=(Math.random()-.5)*i.snow.range,k.position.z=(Math.random()-.5)*i.snow.range),k.updateMatrix(),j.setMatrixAt(T,k.matrix)}j.instanceMatrix.needsUpdate=!0}else j&&(j.visible=!1);if(a.x!==0||a.y!==0){let T=i.interaction.rotationSpeed*2;r.rotation.x+=a.x*T*c,r.rotation.y+=a.y*T*c}else if(r.mode==="SCATTER"&&r.hand.detected&&!r.dragging&&!ba.active){let R=i.interaction.rotationSpeed;r.hand.x>.3?r.rotation.y-=R*c*(r.hand.x-.3):r.hand.x<-.3&&(r.rotation.y-=R*c*(r.hand.x+.3)),r.hand.y<-.3?r.rotation.x+=R*c*(-r.hand.y-.3):r.hand.y>.3&&(r.rotation.x-=R*c*(r.hand.y-.3))}else r.mode==="TREE"?(r.rotation.y+=.3*c,r.rotation.x+=(0-r.rotation.x)*2*c):r.mode==="GALAXY"?r.rotation.y+=.06*c:r.rotation.y+=.1*c;r.mode==="HEART"&&ri.lerp(fi,1-Math.exp(-4*c));let b=r.mode==="TREE"?"tree":r.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==b&&(window.__particleBlendMode=b,q.forEach(T=>{if(T.isDust)return;let R=T.mesh.material,H=b!=="glow";R.blending=H?us:mt,R.opacity=H?T.baseOpacity*(b==="heart"?.9:.96):T.baseOpacity,R.needsUpdate=!0}));let E=Xe?68:48,w=E;r.mode==="GALAXY"&&(w=E*.62),r.camZ!=null&&(w=r.camZ),y.position.z+=(w-y.position.z)*(1-Math.exp(-2.4*c));let m=Number.isFinite(r.camX)?r.camX:0;y.position.x+=(m-y.position.x)*(1-Math.exp(-3.2*c));let A=(Xe?1:2)+(Number.isFinite(r.camY)?r.camY:0);y.position.y+=(A-y.position.y)*(1-Math.exp(-3.2*c)),B.rotation.y=r.rotation.y,B.rotation.x=r.rotation.x,B.updateMatrixWorld(!0),y.updateMatrixWorld(),B.getWorldQuaternion(qe).invert(),We.copy(qe).multiply(y.quaternion),$=Qt.lerp($,r.mode==="TREE"?1:0,1-Math.exp(-5*c)),Q.forEach(T=>{T.visible=$>.01,T.material.opacity=T.userData.baseOpacity*$*(1+Je*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(v*1.45+T.userData.phase)*.01+Je*(.022*Math.sin(v*3.1+T.userData.phase)+.01))}),fe.forEach(T=>{T.visible=$>.01&&He.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*$*He.ground),T.userData.spin&&(T.rotation.y=v*T.userData.spin)}),de&&(de.visible=$>.01&&He.heart>.01,de.scale.setScalar($*He.heart*(1+.05*Math.sin(v*2.2)))),me.forEach(T=>{let R=T.userData,H=$>.01&&He.heart>.01;T.visible=H,H&&(T.material.opacity=R.baseOpacity*$*He.heart*(.92+.08*Math.sin(v*1.8+R.phase)),T.position.y=R.baseY+Math.sin(v*1.15+R.phase)*.07,T.material.rotation=R.baseRotation+Math.sin(v*.75+R.phase)*.045)}),C.forEach(T=>{let R=T.userData,H=$>.01&&He.heart>.01;if(T.visible=H,!H)return;let N=v*R.speed+R.phase;T.position.set(Math.cos(N)*R.radius,R.height+Math.sin(v*.9+R.tw)*.32,Math.sin(N)*R.radius);let O=.78+.22*Math.sin(v*2.6+R.tw)+Je*.3;T.scale.set(R.baseScale*O,R.baseScale*O,1),T.material.opacity=.9*$*He.heart*(.72+.28*Math.sin(v*3.1+R.tw*2))}),Z&&(Z.visible=$>.01,Z.scale.setScalar(1.05*$)),L.forEach(T=>T.update(c,r.mode,r.focusTarget)),q.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0,T.mesh.material.opacity=T.baseOpacity*(T.isDust?He.dust:1)*(r.mode==="TREE"&&!T.isDust?1.06:r.mode==="HEART"&&!T.isDust?.9:1)}),Jd(),D.render()};window.__TREE_APP_BOOTED__=!0;let s=null,e=null,t="GrandTreeDB_v17_Clean",n=null,i={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},r={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},a={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,S,y,x,D,B,L=[],F=new Yt,j,k=new Wt,J=[],le=new hs,G,ie,ae,be,Oe,_e,ce,Me,ee,he,Be,U,I,K,ue,V,ne=new Audio;ne.loop=!0;let X=!1,q=[],Q=[],fe=[],me=[],C=[],de,Z,$=1,Te=null,Le=null,De=null,Ve=null,Je=0,We=new On,qe=new On,ct=new P,jt=new P,Ke=new P,bt=new P,gt=new P,fr=new P,ri=new P,fi=new P,bn=new P,pn=new P,He={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88};window.focusPhotoById=c=>{let v=L.find(b=>b.type==="PHOTO"&&String(b.photoId)===String(c));return v?(setMode("FOCUS"),r.focusType=0,r.focusTarget=v.mesh,Cn(),rt(),!0):!1},window.focusNextPhoto=()=>{let c=L.filter(b=>b.type==="PHOTO");if(!c.length)return!1;let v=c.findIndex(b=>b.mesh===r.focusTarget);return focusPhotoById(c[(v+1)%c.length].photoId)},window.focusPrevPhoto=()=>{let c=L.filter(E=>E.type==="PHOTO");if(!c.length)return!1;let v=c.findIndex(E=>E.mesh===r.focusTarget),b=v<0?c.length-1:(v-1+c.length)%c.length;return focusPhotoById(c[b].photoId)};async function rn(){n&&(document.body.classList.add("exported-mode"),i=n.config,setTimeout(()=>it(n.text.fontKey,n.text.line1,n.text.line2,n.text.size,n.text.color),100)),oe(),Ot(),Pn(),jn(),Bt(),ys(),Zd(),_s(),fa(),Pi(),Pt(),mi(),setupEvents(),Ah(),we();let c=document.getElementById("loader");c&&(c.style.opacity=0,setTimeout(()=>c.remove(),500));try{await h(),n||nt();let v=await p();v?.length>0&&(F.clear(),L=L.filter(E=>E.type!=="PHOTO"),v.forEach(E=>yr(E.data,E.id)));let b=await M();b&&(ne.src=URL.createObjectURL(b),n&&document.body.addEventListener("click",()=>{X||toggleMusicPlay()},{once:!0}),ht(!1))}catch(v){console.warn(v)}Xe?fn():setTimeout(()=>{cn==="idle"&&el()},700),sa(),setMode("TREE"),aa()}window.toggleUI=()=>{r.uiVisible=!r.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!r.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!r.uiVisible),document.getElementById("toggle-ui-btn").textContent=r.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",r.uiVisible)},window.toggleCameraDisplay=()=>{r.cameraVisible=!r.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!r.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=si;let Sn=null,zn=["// noel.js - make a wish","const gift = { wish: true };","","function light(t) {","  if (!gift.wish) return null;","  return { t, orbit: t * Math.PI * 2 };","}","","const tree = [];","for (let i = 0; i < 360; i++) {","  tree.push(light(i / 360));","}","","tree.forEach(star => glow(star));"],Lt={code:1.9,lidOpen:1.05,lidClose:1.55,comet:1.15,cometEnd:2.7,burst:2.7,burstEnd:3.55,collapse:3.55,collapseEnd:4.35,expand:4.35,expandEnd:6.35,fade:6.7,fadeEnd:7.45,total:7.5};window.updateTextConfig=()=>{let c=document.getElementById("font-select").value,v=document.getElementById("input-line1").value,b=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,w=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:c,line1:v,line2:b,size:E,color:w})),it(c,v,b,E,w)},window.toggleMusicPlay=()=>{if(!ne.src)return alert("请先上传音乐");X?(ne.pause(),X=!1):(ut(),ne.play(),X=!0),ht(X)},window.replayMusic=()=>{ne.src&&(ut(),ne.currentTime=0,ne.play(),X=!0,ht(!0))},window.updateVolume=c=>{ne.volume=c/100},window.updateRotationSpeed=c=>{i.interaction.rotationSpeed=parseFloat(c)},window.setMode=function(c,v=!1){if(He.active&&si(),!v){r.gestureLock=null,r.gestureNotice="",r.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,Ss(E))}let b=r.mode;r.mode=c,r.focusTarget=null,r.camX=0,r.camY=0,r.camZ=null,r.hand2.span=0,r.hand2.pinchSpan=0,r.dragging=!1,r.dragMesh=null,c==="HEART"&&(ri.set(0,0,0),fi.set(0,0,0),b!=="HEART"&&(r.rotation.x=0,r.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",c==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",c==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",c==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",c==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",c==="FOCUS"),Cn(),rt()},window.triggerPhotoGrab=()=>{He.active&&si(),r.focusType=Math.floor(Math.random()*4);let c=Eh();return c?(setMode("FOCUS"),r.focusTarget=c,Cn(),!0):!1},window.startRotate=c=>{c==="up"&&(a.x=-1),c==="down"&&(a.x=1),c==="left"&&(a.y=-1),c==="right"&&(a.y=1)},window.stopRotate=()=>{a={x:0,y:0}},window.resetRotation=()=>{r.rotation={x:0,y:0},r.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),x.setSize(window.innerWidth,window.innerHeight),D.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",c=>{let v=c.target.files;v.length&&Array.from(v).forEach(b=>{let E=new FileReader;E.onload=w=>{let m=w.target.result,A=u(m);yr(m,A)},E.readAsDataURL(b)})}),document.getElementById("music-input").addEventListener("change",c=>{let v=c.target.files[0];v&&(_(v),ne.src=URL.createObjectURL(v),ut(),ne.play().then(()=>{X=!0,ht(!0)}).catch(console.error))}),window.addEventListener("keydown",c=>{if(c.target.tagName==="INPUT"||c.target.tagName==="TEXTAREA"||c.target.tagName==="SELECT")return;let v=c.key.toLowerCase(),b=c.code;v==="h"&&window.toggleUI(),b==="Space"&&(c.preventDefault(),setMode("TREE")),v==="z"&&setMode("SCATTER"),v==="x"&&triggerPhotoGrab(),v==="c"&&setMode("HEART"),v==="v"&&setMode("GALAXY"),b==="ArrowUp"&&(a.x=-1),b==="ArrowDown"&&(a.x=1),b==="ArrowLeft"&&(a.y=-1),b==="ArrowRight"&&(a.y=1)}),window.addEventListener("keyup",c=>{let v=c.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(v)&&(a={x:0,y:0})})},window.updateSnowSettings=()=>{i.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),i.snow.count=parseInt(document.getElementById("slider-snow-count").value),Pi()},window.updateSnowSpeed=c=>{i.snow.speed=parseFloat(c)};class ua{constructor(v,b,E=!1){this.mesh=v,this.type=b,this.isDust=E,this.posTree=new P,this.posScatter=new P,this.posHeart=new P,this.posGalaxy=new P,this.baseScale=v.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let w=b==="PHOTO"?.3:2;this.spinSpeed=new P((Math.random()-.5)*w,(Math.random()-.5)*w,(Math.random()-.5)*w),this.calcPos()}calcPos(){let v=i.particles.treeHeight;if(this.type==="PHOTO"){let E=L.filter(T=>T.type==="PHOTO").length,w=.12+E%8*.108,m=E*2.399+.58,A=i.particles.treeRadius*Math.pow(1-w,.82)+.95;this.posTree.set(Math.cos(m)*A,(w-.5)*v,Math.sin(m)*A)}else{let w=Array.from({length:9},(Ce,Ge)=>Math.pow(.12+.88*(1-Ge/8),1.3)),m=w.reduce((Ce,Ge)=>Ce+Ge,0),A=this.seed*m,T=0;for(;T<8&&(A-=w[T])>0;)T++;let R=T/8,H=-v/2+3.8+R*(v-4.5),N=4-R*1.1,O=Math.random()<.36;this.isRim=O;let Y=Math.random()*Math.PI*2,W=i.particles.treeRadius*Math.pow(1-R,.86)+.18,te=.86+.13*Math.sin(Y*6+T*1.7)+.075*Math.sin(Y*11-T),ve=Math.random()<.62,ge=O?.88+Math.random()*.16:ve?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,Se=W*ge*te,Re=(Math.sin(Y*6+T*1.7)*.3+Math.sin(Y*11-T)*.13)*ge,Ne=O?Math.abs(Math.sin(Y*6+T*1.7))*N*.14:0,Ze=O?H-N*(.94+Math.random()*.13)+Re-Ne:H-N*ge*(.82+Math.random()*.18)+Re+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(Y)*Se,Ze,Math.sin(Y)*Se),!O&&Math.random()<.24){let Ce=Math.pow(Math.random(),1.35),Ge=Math.random()*Math.PI*2,re=i.particles.treeRadius*Math.pow(1-Ce,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Ge)*re,-v/2+Ce*v,Math.sin(Ge)*re)}}let b=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(b)*E,Math.sin(b)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,w=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(w)*Math.cos(b),E*Math.sin(w)*Math.sin(b),E*Math.cos(w))}if(this.type==="PHOTO"){let w=L.filter(A=>A.type==="PHOTO").length*2.4+.6,m=i.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(w)*m,Math.sin(w*1.3)*3.2+1.6,Math.sin(w)*m)}else{let E=i.particles.treeHeight/3.35,w=(W,te,ve)=>{let ge=W*W+2.25*ve*ve+te*te-1;return ge*ge*ge-W*W*te*te*te-.1125*ve*ve*te*te*te},m=0,A=0,T=0,R=0;do m=Math.random()*2-1,A=Math.random()*2-1,T=Math.random()*2-1,R=m*m+A*A+T*T;while(R>1||R<1e-6);let H=1/Math.sqrt(R);m*=H,A*=H,T*=H;let N=.02,O=2;for(let W=0;W<16;W++){let te=(N+O)*.5;w(m*te,A*te,T*te)<=0?N=te:O=te}let Y=N*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(m*Y*E,A*Y*E+2.2,T*Y*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let w=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*w,(Math.random()-.5)*24,Math.sin(E)*w*.6-8)}else if(this.type==="PHOTO"){let w=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*w,(Math.random()-.5)*15,Math.sin(E)*w*.72-4)}else{let w=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*w,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*w*.8-6)}}}update(v,b,E){let w=r.dragMesh===this.mesh,m=!w&&b==="FOCUS"&&this.mesh===E,A=1,T=this.posTree;if(this.isDust?T=b==="GALAXY"?this.posGalaxy:this.posScatter:w?(Ke.set(r.hand.sx,-r.hand.sy,.5).unproject(y).sub(y.position).normalize(),bt.copy(y.position).addScaledVector(Ke,Xe?16:21),T=B.worldToLocal(bt)):b==="HEART"?T=bn.copy(this.posHeart).add(ri):b==="GALAXY"?T=this.posGalaxy:(b==="SCATTER"||b==="FOCUS"&&!m)&&(T=this.posScatter),m&&(ct.set(0,.4,-13.5),y.localToWorld(ct),T=B.worldToLocal(ct)),b==="TREE"&&!He.active&&!this.isDust&&this.type!=="PHOTO"&&!w){let N=i.particles.treeHeight,O=Qt.clamp((this.posTree.y+N/2)/N,0,1),Y=le.elapsedTime,W=(.05+Je*.5)*(.25+O*.75);pn.set(this.posTree.x+Math.sin(Y*2.1+this.twinkle*4+O*3)*W,this.posTree.y+Math.sin(Y*1.6+this.twinkle*2.6)*W*.35,this.posTree.z+Math.cos(Y*1.7+this.twinkle*3+O*2.2)*W*.7),T=pn}if(He.active&&b==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let N=i.particles.treeHeight,O=Qt.clamp((this.posTree.y+N/2)/N,0,1),Y=-N/2-.95;A=ln(O,O+.12,He.tree*1.12),jt.set(this.posTree.x*A,Y+(this.posTree.y-Y)*A,this.posTree.z*A),T=jt}if(this.type==="PHOTO"&&!w&&!m&&(b==="SCATTER"||b==="GALAXY"||b==="HEART")){let N=le.elapsedTime,O=b==="GALAXY"?1.6:1;gt.set(Math.sin(N*.4*O+this.twinkle*3)*.95*O,Math.cos(N*.33*O+this.twinkle*2)*.75*O,Math.sin(N*.29*O+this.twinkle)*.6*O),T=fr.copy(T).add(gt)}let R=1-Math.exp(-(m?8:w?11:4.2)*v);this.mesh.position.lerp(T,R);let H=this.baseScale;this.isDust?H=this.baseScale*(.78+.3*Math.sin(le.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!m,this.mesh.userData.focus.visible=m,this.mesh.lookAt(y.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(m?.3:1)),m?(H=Xe?1.42:1.95,this.mesh.rotateZ(Math.sin(le.elapsedTime*.7)*.012)):w?(H=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(le.elapsedTime*1.6)*.05)):b==="SCATTER"?H=this.baseScale*1.28:b==="GALAXY"?H=this.baseScale*1.18:b==="HEART"?H=this.baseScale*1.06:b==="FOCUS"?H=this.baseScale*.62:H=this.baseScale*(1+.035*Math.sin(le.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(We),H=this.baseScale*(.86+.22*Math.sin(le.elapsedTime*3+this.twinkle)),b==="TREE"&&(H*=1+Je*.22*Math.sin(le.elapsedTime*3.2+this.twinkle*2)),b==="FOCUS"?H*=.6:b==="GALAXY"&&(H*=1.15)),He.active&&b==="TREE"&&(this.type==="PHOTO"?H*=He.photos:this.isDust||(H*=A)),this.mesh.scale.setScalar(Qt.lerp(this.mesh.scale.x,H,1-Math.exp(-7*v))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{ma(),i.particles.count=parseInt(document.getElementById("slider-tree").value),i.particles.dustCount=parseInt(document.getElementById("slider-dust").value),_s(),fa(),Pi()};let cn="idle",hn="idle",$t="",wn=null,Zi=!1;async function Li(){if(Zi)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Vt("no-device"),!1;Zi=!0;try{wn&&(wn.getTracks().forEach(b=>{try{b.stop()}catch{}}),wn=null),Vt("requesting");let c=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});wn=c,ie=document.getElementById("webcam-video"),ie.srcObject=c,await ie.play().catch(()=>{}),Hd();let v=c.getVideoTracks()[0];return v&&v.addEventListener("ended",()=>Vt("ended")),Vt("live"),!0}catch(c){let v=c&&c.name||"";return v==="NotAllowedError"||v==="SecurityError"||v==="PermissionDeniedError"?Vt("denied","在地址栏摄像头图标里允许"):v==="NotReadableError"||v==="TrackStartError"||v==="AbortError"?(Vt("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{cn==="busy"&&Li()},4e3)):v==="NotFoundError"||v==="DevicesNotFoundError"||v==="OverconstrainedError"?Vt("no-device"):Vt("error",v||String(c)),console.warn("camera unavailable",c),!1}finally{Zi=!1}}let ga="grand_tree_gesture_loader_v177",va=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],Od=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],oh=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],ya=null,xs=null,Ms="",Bd=0;async function Fd(c,v,b){let E=new AbortController,w=null,m=()=>{w&&clearTimeout(w),w=setTimeout(()=>E.abort(),v||8e3)};m();try{let A=await fetch(c,{cache:"force-cache",signal:E.signal});if(!A.ok)throw new Error("HTTP "+A.status);if(A.body&&A.body.getReader){let R=A.body.getReader(),H=[],N=0,O=Number(A.headers.get("content-length"))||7819105,Y=b?"（"+b+"）":"",W=-1;for(;;){m();let ge=await R.read();if(ge.done)break;H.push(ge.value),N+=ge.value.length;let Se=Math.min(99,Math.round(N/O*100));Bd=Se,(Se===99||Se-W>=3)&&(W=Se,Ii("下载手部模型"+Y+" "+Se+"%"))}if(N<1e6)throw new Error("模型文件不完整");let te=new Uint8Array(N),ve=0;for(let ge of H)te.set(ge,ve),ve+=ge.length;return te}let T=new Uint8Array(await A.arrayBuffer());if(T.length<1e6)throw new Error("模型文件不完整");return T}catch(A){throw A&&A.name==="AbortError"?new Error("下载超时"+(b?"（"+b+"）":"")):A}finally{w&&clearTimeout(w)}}async function lh(c,v){let b=new AbortController,E=null,w=()=>{E&&clearTimeout(E),E=setTimeout(()=>b.abort(),7e3)};w();try{let m=await fetch(c,{cache:"force-cache",signal:b.signal});if(!m.ok)return!1;let A=m.body&&m.body.getReader?m.body.getReader():null;if(!A)return!0;let T=Number(m.headers.get("content-length"))||0,R=0,H=-1;for(;;){w();let N=await A.read();if(N.done)break;if(R+=N.value.length,v&&T>0){let O=Math.min(99,Math.round(R/T*100));(O-H>=2||O===99)&&(H=O,v(O))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function zd(c,v){try{let E=await s.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([lh(c.base+"/vision_"+E+".js"),lh(c.base+"/vision_"+E+".wasm",v)])}catch{}}async function $o(){if(G)return G;if(xs)return xs;xa("loading"),xs=(async()=>{let c=null,v=Jo();if(!e){let w=!1;for(let m of _a(va,"bundle",v))try{Ii("加载识别组件（"+m.label+"）");let A=await Qo(import(m.url),15e3,"识别组件加载");if(!A.FilesetResolver||!A.HandLandmarker)throw new Error("识别组件内容异常");s=A.FilesetResolver,e=A.HandLandmarker,Ko({bundle:m.key}),w=!0;break}catch(A){c=A,console.warn("vision bundle failed:",m.key,A)}if(!w)throw c||new Error("识别组件加载失败")}if(!ya){let w=_a(Od,"model",v),m=_a(oh,"wasm",v),A=!1,T=!1,R=0,H=zd(m[0],O=>{R=O,A&&O<99&&Ii("预载识别引擎（"+m[0].label+"） "+O+"%")}).then(()=>{T=!0}),N=null;for(let O of w)try{if(Ii("下载手部模型（"+O.label+"）"),N=await Fd(O.url,8e3,O.label),N){Ko({model:O.key});break}}catch(Y){c=Y,console.warn("hand model source failed:",O.key,Y)}if(!N)throw H.catch(()=>{}),c||new Error("手部模型下载失败");A=!0,!T&&R<99&&Ii("预载识别引擎（"+m[0].label+"） "+R+"%"),await H,ya=N}Ii("启动识别引擎");let b=w=>({baseOptions:{modelAssetBuffer:ya.slice(),delegate:w},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=_a(oh,"wasm",Jo());for(let w of E)try{Ii("启动 GPU 识别引擎（"+w.label+"）");let m=await s.forVisionTasks(w.base);if(w.bust){let T="?v="+w.bust;m.wasmLoaderPath+=T,m.wasmBinaryPath+=T}let A=null;try{A=await Qo(e.createFromOptions(m,b("GPU")),9e3,"GPU 识别引擎")}catch(T){console.warn("GPU delegate failed/timeout, retry CPU:",w.key,T),Ii("切换 CPU 识别引擎（"+w.label+"）"),A=await Qo(e.createFromOptions(m,b("CPU")),12e3,"CPU 识别引擎")}return G=A,Ko({wasm:w.key}),xa("ready"),Ms="",G}catch(m){c=m,console.warn("hand model load failed on:",w.key,m)}throw xa("error",String(c&&c.message||c||"unknown")),c||new Error("hand model failed")})();try{return await xs}finally{xs=null,Ms="",rt()}}async function el(){if(!(!await Li()&&cn!=="live"))try{await $o(),bs()}catch(v){console.warn("hand model failed",v)}}(function(){let v=document.getElementById("cam-retry");v&&v.addEventListener("click",async()=>{if(cn!=="live"&&await Li(),!G)try{await $o(),bs()}catch{}})})(),(function(){let v=document.getElementById("gesture-start");v&&v.addEventListener("click",async()=>{v.innerText="正在开启…";try{await el()}catch(b){console.warn(b)}fn()})})(),window.addEventListener("pagehide",()=>{wn&&wn.getTracks().forEach(c=>{try{c.stop()}catch{}})});let ch=-1,hh=0,tl=0;async function bs(){if(bs.running)return;bs.running=!0;function c(){if(ie&&G&&ie.readyState>=2&&ie.currentTime!==ch){let v=performance.now();if(v-hh>=(Xe?66:33)){hh=v,ch=ie.currentTime;try{let b=G.detectForVideo(ie,v);tl=0,wh(b),rt(),document.getElementById("cam-status").classList.toggle("active",b.landmarks.length>0)}catch{++tl>=8&&(tl=0,G=null,xa("error","detect"))}}}requestAnimationFrame(c)}c()}let Et=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),Gd=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],nl=[null,null],il=c=>c<0?0:c>1?1:c,qn=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),_r=sl(),oi=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),Ma=mh(),Ui=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),ba=yh(),jd={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Gn=dh();window.__treeDebug={analyzeHand:rl,processGestures:wh,advanceGesture:ll,createGestureState:dh,resetGestureState:Ss,refreshHint:rt,updateGestureBadge:Th,GESTURE_TUNING:Et,PHOTO_SWIPE_TUNING:qn,GALAXY_PAN_TUNING:oi,SCATTER_PINCH_ZOOM_TUNING:Ui,STATE:r,getMusicBeat:()=>Je,gestureState:Gn,photoSwipeState:_r,galaxyPanState:Ma,scatterPinchZoomState:ba,createPhotoSwipeState:sl,resetPhotoSwipeState:Vd,updatePhotoSwipe:xh,createGalaxyPanState:mh,resetGalaxyPanState:gh,updateGalaxyPan:vh,isGalaxyPanHand:al,createScatterPinchZoomState:yh,resetScatterPinchZoomState:ol,updateScatterPinchZoom:_h,isIndexOnlySwipePose:ph,canPinchGrabPhoto:fh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:fi,HandLandmarker:e,FilesetResolver:s,loadHandModel:$o,startCamera:Li,initMediaPipe:el,predictWebcam:bs,get modelState(){return hn},get modelError(){return $t},get modelBytes(){return ya},get cameraX(){return y?y.position.x:null},get cameraY(){return y?y.position.y:null},get cameraZ(){return y?y.position.z:null}};let kn={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},gi=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Es=4,qd=[4,8,12,16,20],Mh=new P,Ji=new P;window.setupEvents=()=>{window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),x.setSize(window.innerWidth,window.innerHeight),D.setSize(window.innerWidth,window.innerHeight)});let c=v=>{if(r.mode!=="GALAXY"&&r.mode!=="HEART")return!1;let b=r.camZ!=null?r.camZ:y.position.z,E=r.mode==="HEART"&&Xe?20:16;return r.camZ=Math.max(E,Math.min(Xe?88:90,b+v)),!0};window.addEventListener("wheel",v=>{r.mode!=="GALAXY"&&r.mode!=="HEART"||v.target&&v.target.closest&&v.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(v.preventDefault(),c(v.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{He.active&&si()},{capture:!0}),document.getElementById("file-input").addEventListener("change",v=>{Yi(v.target.files),v.target.value=""}),document.getElementById("music-input").addEventListener("change",v=>{let b=v.target.files[0];b&&(_(b),ne.src=URL.createObjectURL(b),ut(),ne.play().then(()=>{X=!0,ht(!0)}).catch(console.error))}),window.addEventListener("keydown",v=>{if(v.target.tagName==="INPUT"||v.target.tagName==="TEXTAREA"||v.target.tagName==="SELECT")return;let b=v.code,E=v.key.toLowerCase();E==="h"&&window.toggleUI(),b==="Space"&&(v.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&c(-5),(E==="-"||E==="_")&&c(5),b==="ArrowUp"&&(a.x=-1),b==="ArrowDown"&&(a.x=1),b==="ArrowLeft"&&(a.y=-1),b==="ArrowRight"&&(a.y=1)}),window.addEventListener("keyup",v=>{let b=v.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(b)&&(a={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let c=document.getElementById("photo-grid");c.innerHTML="";let v=await p();!v||v.length===0?c.innerHTML='<div style="color:#888;">暂无照片</div>':v.forEach(b=>{let E=document.createElement("div");E.className="photo-item";let w=document.createElement("img");w.className="photo-thumb",w.src=b.data;let m=document.createElement("div");m.className="delete-x",m.innerText="X",m.onclick=A=>{A.stopPropagation(),confirmDelete(b.id,E)},E.appendChild(w),E.appendChild(m),c.appendChild(E)})},window.confirmDelete=(c,v)=>{d(c),v.remove();let b=L.find(E=>E.photoId===c);b&&(r.focusTarget===b.mesh&&setMode("TREE"),F.remove(b.mesh),L.splice(L.indexOf(b),1),Cn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),L.filter(c=>c.type==="PHOTO").forEach(c=>F.remove(c.mesh)),L=L.filter(c=>c.type!=="PHOTO"),setMode("TREE"),Cn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let Xe=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=Xe,Xe){i.particles.count=9e3,i.particles.dustCount=1e3,i.snow.count=0;let c=(E,w,m)=>{let A=document.getElementById(E);A&&(m&&(A.max=m),A.value=w)};c("slider-tree",9e3,14e3),c("slider-dust",1e3,3e3),c("slider-snow-count",0,1500);let v=document.getElementById("left-sidebar"),b=document.querySelector(".bottom-left-panel");v&&b&&(v.appendChild(b),v.classList.remove("panel-hidden"),b.classList.remove("panel-hidden")),window.__sheet=function(E){let w=document.getElementById("left-sidebar");if(!w)return;w.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",w.style.transform=E?"none":"translateY(calc(100% + 130px))",w.style.opacity=E?"1":"0",w.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,r.uiVisible=!!E;let m=document.getElementById("mb-settings");m&&(m.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let c=document.documentElement,v=c.requestFullscreen||c.webkitRequestFullscreen,b=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(b)try{b.call(document)}catch{}}else{if(!v){window.toggleUI();return}try{let w=v.call(c);w&&w.catch&&w.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let v=document.getElementById("canvas-container");if(v){v.style.touchAction="none";let w=new Map,m=0;v.addEventListener("pointerdown",T=>{w.set(T.pointerId,{x:T.clientX,y:T.clientY});try{v.setPointerCapture(T.pointerId)}catch{}}),v.addEventListener("pointermove",T=>{let R=w.get(T.pointerId);if(!R)return;let H=T.clientX-R.x,N=T.clientY-R.y;if(R.x=T.clientX,R.y=T.clientY,w.size===1)r.rotation.y+=H*.006,r.rotation.x=Math.max(-1,Math.min(1,r.rotation.x+N*.004)),a={x:0,y:0};else if(w.size===2){let O=[...w.values()],Y=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y);if(m&&y){let W=r.mode==="HEART"?20:26;y.position.z=Math.max(W,Math.min(88,y.position.z-(Y-m)*.22)),r.camZ=y.position.z}m=Y}},{passive:!0});let A=T=>{w.delete(T.pointerId),w.size<2&&(m=0)};["pointerup","pointercancel","pointerleave"].forEach(T=>v.addEventListener(T,A))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(w=>{let m=(w.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!m)return;let A=m[1];w.onmousedown=null,w.onmouseup=null,w.onmouseleave=null,w.addEventListener("pointerdown",T=>{T.preventDefault(),window.startRotate(A)}),["pointerup","pointercancel","pointerleave"].forEach(T=>w.addEventListener(T,()=>window.stopRotate()))});let b=(w,m)=>{let A=document.getElementById(w);A&&A.addEventListener("click",m)};b("mb-tree",()=>window.setMode("TREE")),b("mb-scatter",()=>window.setMode("SCATTER")),b("mb-heart",()=>window.setMode("HEART")),b("mb-galaxy",()=>window.setMode("GALAXY")),b("mb-grab",()=>window.triggerPhotoGrab()),b("mb-cam",()=>window.toggleCameraDisplay()),b("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{ne&&ne.src&&ne.play().then(()=>{X=!0,ht(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),rn()}})();
