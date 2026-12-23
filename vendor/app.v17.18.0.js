/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var Hu=1,Np=2,Pn=3,Qn=0,xi=1,Pi=2;var zu=0,ba=1,at=2;var fr=100;var gc=204,vc=205;var ku=0,Bp=1,Fp=2,Jn=0,Hp=1,xh=2,zp=3,kp=4,Gp=5,Vp=6;var Gu=300,ra=301,aa=302,yc=303,_c=304,Ko=306,ns=1e3,In=1001,xc=1002,wi=1003,rd=1004;var Il=1005;var Bi=1006,Wp=1007;var sa=1008;var vr=1009;var bh=1012,Vu=1013,Yn=1014,qn=1015,$i=1016,Wu=1017,Xu=1018,yr=1020;var pn=1023;var _r=1026,oa=1027;var ju=1029;var Yu=1031,qu=1033,Ul=33776,Dl=33777,Ol=33778,Nl=33779,ad=35840,sd=35841,od=35842,ld=35843,Zu=36196,cd=37492,hd=37496,dd=37808,ud=37809,pd=37810,fd=37811,md=37812,gd=37813,vd=37814,yd=37815,_d=37816,xd=37817,bd=37818,Md=37819,Sd=37820,Ed=37821,Bl=36492,wd=36494,Td=36495;var Ad=36284,Rd=36285,Cd=36286;var xo=2300,bo=2301,Fl=2302,Pd=2400,Ld=2401,Id=2402;var Ju=3e3,xr=3001;var fn="",jt="srgb",Un="srgb-linear",Mh="display-p3",Qo="display-p3-linear",Mo="linear",Xt="srgb",So="rec709",Eo="p3";var Ur=7680;var bc=35044,Gt=35048;var Ud="300 es",Mc=1035,la=2e3,wo=2001,$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,ta=Math.PI/180,ca=180/Math.PI;function gn(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(yi[255&n]+yi[n>>8&255]+yi[n>>16&255]+yi[n>>24&255]+"-"+yi[255&e]+yi[e>>8&255]+"-"+yi[e>>16&15|64]+yi[e>>24&255]+"-"+yi[63&t|128]+yi[t>>8&255]+"-"+yi[t>>16&255]+yi[t>>24&255]+yi[255&i]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toLowerCase()}function ui(n,e,t){return Math.max(e,Math.min(t,n))}function Sc(n,e){return(n%e+e)%e}function Ka(n,e,t){return(1-t)*n+t*e}function Ec(n){return(n&n-1)==0&&n!==0}function To(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Bt={DEG2RAD:ta,RAD2DEG:ca,generateUUID:gn,clamp:ui,euclideanModulo:Sc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Ka,damp:function(n,e,t,i){return Ka(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Sc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Dd=n);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ta},radToDeg:function(n){return n*ca},isPowerOfTwo:Ec,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:To,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),h=a((e+i)/2),d=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),f=a((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":n.set(o*d,c*p,c*u,o*h);break;case"YZY":n.set(c*u,o*d,c*p,o*h);break;case"ZXZ":n.set(c*p,c*u,o*d,o*h);break;case"XZX":n.set(o*d,c*_,c*f,o*h);break;case"YXY":n.set(c*f,o*d,c*_,o*h);break;case"ZYZ":n.set(c*_,c*f,o*d,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ht,denormalize:mn},Re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ui(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,r,a,s,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,h)}set(e,t,i,r,a,s,o,c,h){let d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],h=i[1],d=i[4],p=i[7],u=i[2],f=i[5],_=i[8],S=r[0],m=r[3],E=r[6],y=r[1],v=r[4],C=r[7],L=r[2],P=r[5],H=r[8];return a[0]=s*S+o*y+c*L,a[3]=s*m+o*v+c*P,a[6]=s*E+o*C+c*H,a[1]=h*S+d*y+p*L,a[4]=h*m+d*v+p*P,a[7]=h*E+d*C+p*H,a[2]=u*S+f*y+_*L,a[5]=u*m+f*v+_*P,a[8]=u*E+f*C+_*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],h=e[7],d=e[8];return t*s*d-t*o*h-i*a*d+i*o*c+r*a*h-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],h=e[7],d=e[8],p=d*s-o*h,u=o*c-d*a,f=h*a-s*c,_=t*p+i*u+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=p*S,e[1]=(r*h-d*i)*S,e[2]=(o*i-r*s)*S,e[3]=u*S,e[4]=(d*t-r*c)*S,e[5]=(r*a-o*t)*S,e[6]=f*S,e[7]=(i*c-h*t)*S,e[8]=(s*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),h=Math.sin(a);return this.set(i*c,i*h,-i*(c*s+h*o)+s+e,-r*h,r*c,-r*(-h*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new At;function Ku(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){let n=Ao("canvas");return n.style.display="block",n}var Od={};function Qa(n){n in Od||(Od[n]=!0,console.warn(n))}var Nd=new At().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bd=new At().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bs={[Un]:{transfer:Mo,primaries:So,toReference:n=>n,fromReference:n=>n},[jt]:{transfer:Xt,primaries:So,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Qo]:{transfer:Mo,primaries:Eo,toReference:n=>n.applyMatrix3(Bd),fromReference:n=>n.applyMatrix3(Nd)},[Mh]:{transfer:Xt,primaries:Eo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Bd),fromReference:n=>n.applyMatrix3(Nd).convertLinearToSRGB()}},jp=new Set([Un,Qo]),zt={enabled:!0,_workingColorSpace:Un,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!jp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Bs[e].toReference;return(0,Bs[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Bs[n].primaries},getTransfer:function(n){return n===fn?Mo:Bs[n].transfer}};function ia(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function zl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Dr,Ro=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dr===void 0&&(Dr=Ao("canvas")),Dr.width=e.width,Dr.height=e.height;let i=Dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ia(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ia(t[i]/255)):t[i]=ia(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=gn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(kl(r[s].image)):a.push(kl(r[s]))}else a=kl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,Ci=class n extends $n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,h=n.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=gn(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(Qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===xr?jt:fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===jt?xr:Ju}set encoding(e){Qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xr?jt:fn}};Ci.DEFAULT_IMAGE=null,Ci.DEFAULT_MAPPING=Gu,Ci.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,h=c[0],d=c[4],p=c[8],u=c[1],f=c[5],_=c[9],S=c[2],m=c[6],E=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(_+m)<.1&&Math.abs(h+f+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,C=(f+1)/2,L=(E+1)/2,P=(d+u)/4,H=(p+S)/4,q=(_+m)/4;return v>C&&v>L?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=P/i,a=H/i):C>L?C<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(C),i=P/r,a=q/r):L<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),i=H/a,r=q/a),this.set(i,r,a,t),this}let y=Math.sqrt((m-_)*(m-_)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(p-S)/y,this.z=(u-d)/y,this.w=Math.acos((h+f+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends $n{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Qa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===xr?jt:fn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ci(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends wc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Po=class extends Ci{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=wi,this.minFilter=wi,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tc=class extends Ci{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=wi,this.minFilter=wi,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],h=i[r+1],d=i[r+2],p=i[r+3],u=a[s+0],f=a[s+1],_=a[s+2],S=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=h,e[t+2]=d,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=f,e[t+2]=_,void(e[t+3]=S);if(p!==S||c!==u||h!==f||d!==_){let m=1-o,E=c*u+h*f+d*_+p*S,y=E>=0?1:-1,v=1-E*E;if(v>Number.EPSILON){let L=Math.sqrt(v),P=Math.atan2(L,E*y);m=Math.sin(m*P)/L,o=Math.sin(o*P)/L}let C=o*y;if(c=c*m+u*C,h=h*m+f*C,d=d*m+_*C,p=p*m+S*C,m===1-o){let L=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=L,h*=L,d*=L,p*=L}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],h=i[r+2],d=i[r+3],p=a[s],u=a[s+1],f=a[s+2],_=a[s+3];return e[t]=o*_+d*p+c*f-h*u,e[t+1]=c*_+d*u+h*p-o*f,e[t+2]=h*_+d*f+o*u-c*p,e[t+3]=d*_-o*p-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,h=o(i/2),d=o(r/2),p=o(a/2),u=c(i/2),f=c(r/2),_=c(a/2);switch(s){case"XYZ":this._x=u*d*p+h*f*_,this._y=h*f*p-u*d*_,this._z=h*d*_+u*f*p,this._w=h*d*p-u*f*_;break;case"YXZ":this._x=u*d*p+h*f*_,this._y=h*f*p-u*d*_,this._z=h*d*_-u*f*p,this._w=h*d*p+u*f*_;break;case"ZXY":this._x=u*d*p-h*f*_,this._y=h*f*p+u*d*_,this._z=h*d*_+u*f*p,this._w=h*d*p-u*f*_;break;case"ZYX":this._x=u*d*p-h*f*_,this._y=h*f*p+u*d*_,this._z=h*d*_-u*f*p,this._w=h*d*p+u*f*_;break;case"YZX":this._x=u*d*p+h*f*_,this._y=h*f*p+u*d*_,this._z=h*d*_-u*f*p,this._w=h*d*p-u*f*_;break;case"XZY":this._x=u*d*p-h*f*_,this._y=h*f*p-u*d*_,this._z=h*d*_+u*f*p,this._w=h*d*p+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],h=t[2],d=t[6],p=t[10],u=i+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-h)*f,this._z=(s-r)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(d-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+h)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(a-h)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(s-r)/f,this._x=(a+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ui(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+s*o+r*h-a*c,this._y=r*d+s*c+a*o-i*h,this._z=a*d+s*h+i*c-r*o,this._w=s*d-i*o-r*c-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,o),p=Math.sin((1-t)*d)/h,u=Math.sin(t*d)/h;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,h=2*(s*r-o*i),d=2*(o*t-a*r),p=2*(a*i-s*t);return this.x=t+c*h+s*p-o*d,this.y=i+c*d+o*h-a*p,this.z=r+c*p+a*d-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ui(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new N,Fd=new Fi,en=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Zi):Zi.fromBufferAttribute(a,s),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fs.copy(i.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Hs.subVectors(this.max,za),Or.subVectors(e.a,za),Nr.subVectors(e.b,za),Br.subVectors(e.c,za),Gn.subVectors(Nr,Or),Vn.subVectors(Br,Nr),cr.subVectors(Or,Br);let t=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-cr.z,cr.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,cr.z,0,-cr.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-cr.y,cr.x,0];return!!Vl(t,Or,Nr,Br,Hs)&&(t=[1,0,0,0,1,0,0,0,1],!!Vl(t,Or,Nr,Br,Hs)&&(zs.crossVectors(Gn,Vn),t=[zs.x,zs.y,zs.z],Vl(t,Or,Nr,Br,Hs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Zi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wn=[new N,new N,new N,new N,new N,new N,new N,new N],Zi=new N,Fs=new en,Or=new N,Nr=new N,Br=new N,Gn=new N,Vn=new N,cr=new N,za=new N,Hs=new N,zs=new N,hr=new N;function Vl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){hr.fromArray(n,a);let o=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),c=e.dot(hr),h=t.dot(hr),d=i.dot(hr);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>o)return!1}return!0}var Zp=new en,ka=new N,Wl=new N,tn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(Wl)),this.expandByPoint(ka.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new N,Xl=new N,ks=new N,Wn=new N,jl=new N,Gs=new N,Yl=new N,ha=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xl.copy(e).add(t).multiplyScalar(.5),ks.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Xl);let a=.5*e.distanceTo(t),s=-this.direction.dot(ks),o=Wn.dot(this.direction),c=-Wn.dot(ks),h=Wn.lengthSq(),d=Math.abs(1-s*s),p,u,f,_;if(d>0)if(p=s*c-o,u=s*o-c,_=a*d,p>=0)if(u>=-_)if(u<=_){let S=1/d;p*=S,u*=S,f=p*(p+s*u+2*o)+u*(s*p+u+2*c)+h}else u=a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*c)+h;else u=-a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*c)+h;else u<=-_?(p=Math.max(0,-(-s*a+o)),u=p>0?-a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h):u<=_?(p=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+h):(p=Math.max(0,-(s*a+o)),u=p>0?a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h);else u=s>0?-a:a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Xl).addScaledVector(ks,u),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let i=Tn.dot(this.direction),r=Tn.dot(Tn)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,i,r,a){jl.subVectors(t,e),Gs.subVectors(i,e),Yl.crossVectors(jl,Gs);let s,o=this.direction.dot(Yl);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Wn.subVectors(this.origin,e);let c=s*this.direction.dot(Gs.crossVectors(Wn,Gs));if(c<0)return null;let h=s*this.direction.dot(jl.cross(Wn));if(h<0||c+h>o)return null;let d=-s*Wn.dot(Yl);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,r,a,s,o,c,h,d,p,u,f,_,S,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,h,d,p,u,f,_,S,m)}set(e,t,i,r,a,s,o,c,h,d,p,u,f,_,S,m){let E=this.elements;return E[0]=e,E[4]=t,E[8]=i,E[12]=r,E[1]=a,E[5]=s,E[9]=o,E[13]=c,E[2]=h,E[6]=d,E[10]=p,E[14]=u,E[3]=f,E[7]=_,E[11]=S,E[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),a=1/Fr.setFromMatrixColumn(e,1).length(),s=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*d,f=s*p,_=o*d,S=o*p;t[0]=c*d,t[4]=-c*p,t[8]=h,t[1]=f+_*h,t[5]=u-S*h,t[9]=-o*c,t[2]=S-u*h,t[6]=_+f*h,t[10]=s*c}else if(e.order==="YXZ"){let u=c*d,f=c*p,_=h*d,S=h*p;t[0]=u+S*o,t[4]=_*o-f,t[8]=s*h,t[1]=s*p,t[5]=s*d,t[9]=-o,t[2]=f*o-_,t[6]=S+u*o,t[10]=s*c}else if(e.order==="ZXY"){let u=c*d,f=c*p,_=h*d,S=h*p;t[0]=u-S*o,t[4]=-s*p,t[8]=_+f*o,t[1]=f+_*o,t[5]=s*d,t[9]=S-u*o,t[2]=-s*h,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let u=s*d,f=s*p,_=o*d,S=o*p;t[0]=c*d,t[4]=_*h-f,t[8]=u*h+S,t[1]=c*p,t[5]=S*h+u,t[9]=f*h-_,t[2]=-h,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,f=s*h,_=o*c,S=o*h;t[0]=c*d,t[4]=S-u*p,t[8]=_*p+f,t[1]=p,t[5]=s*d,t[9]=-o*d,t[2]=-h*d,t[6]=f*p+_,t[10]=u-S*p}else if(e.order==="XZY"){let u=s*c,f=s*h,_=o*c,S=o*h;t[0]=c*d,t[4]=-p,t[8]=h*d,t[1]=u*p+S,t[5]=s*d,t[9]=f*p-_,t[2]=_*p-f,t[6]=o*d,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Kp)}lookAt(e,t,i){let r=this.elements;return Oi.subVectors(e,t),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),Xn.crossVectors(i,Oi),Xn.lengthSq()===0&&(Math.abs(i.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),Xn.crossVectors(i,Oi)),Xn.normalize(),Vs.crossVectors(Oi,Xn),r[0]=Xn.x,r[4]=Vs.x,r[8]=Oi.x,r[1]=Xn.y,r[5]=Vs.y,r[9]=Oi.y,r[2]=Xn.z,r[6]=Vs.z,r[10]=Oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],h=i[12],d=i[1],p=i[5],u=i[9],f=i[13],_=i[2],S=i[6],m=i[10],E=i[14],y=i[3],v=i[7],C=i[11],L=i[15],P=r[0],H=r[4],q=r[8],W=r[12],Q=r[1],ae=r[5],k=r[9],$=r[13],re=r[2],we=r[6],Ue=r[10],ve=r[14],pe=r[3],Se=r[7],ee=r[11],he=r[15];return a[0]=s*P+o*Q+c*re+h*pe,a[4]=s*H+o*ae+c*we+h*Se,a[8]=s*q+o*k+c*Ue+h*ee,a[12]=s*W+o*$+c*ve+h*he,a[1]=d*P+p*Q+u*re+f*pe,a[5]=d*H+p*ae+u*we+f*Se,a[9]=d*q+p*k+u*Ue+f*ee,a[13]=d*W+p*$+u*ve+f*he,a[2]=_*P+S*Q+m*re+E*pe,a[6]=_*H+S*ae+m*we+E*Se,a[10]=_*q+S*k+m*Ue+E*ee,a[14]=_*W+S*$+m*ve+E*he,a[3]=y*P+v*Q+C*re+L*pe,a[7]=y*H+v*ae+C*we+L*Se,a[11]=y*q+v*k+C*Ue+L*ee,a[15]=y*W+v*$+C*ve+L*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],h=e[13],d=e[2],p=e[6],u=e[10],f=e[14];return e[3]*(+a*c*p-r*h*p-a*o*u+i*h*u+r*o*f-i*c*f)+e[7]*(+t*c*f-t*h*u+a*s*u-r*s*f+r*h*d-a*c*d)+e[11]*(+t*h*p-t*o*f-a*s*p+i*s*f+a*o*d-i*h*d)+e[15]*(-r*o*d-t*c*p+t*o*u+r*s*p-i*s*u+i*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],h=e[7],d=e[8],p=e[9],u=e[10],f=e[11],_=e[12],S=e[13],m=e[14],E=e[15],y=p*m*h-S*u*h+S*c*f-o*m*f-p*c*E+o*u*E,v=_*u*h-d*m*h-_*c*f+s*m*f+d*c*E-s*u*E,C=d*S*h-_*p*h+_*o*f-s*S*f-d*o*E+s*p*E,L=_*p*c-d*S*c-_*o*u+s*S*u+d*o*m-s*p*m,P=t*y+i*v+r*C+a*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=y*H,e[1]=(S*u*a-p*m*a-S*r*f+i*m*f+p*r*E-i*u*E)*H,e[2]=(o*m*a-S*c*a+S*r*h-i*m*h-o*r*E+i*c*E)*H,e[3]=(p*c*a-o*u*a-p*r*h+i*u*h+o*r*f-i*c*f)*H,e[4]=v*H,e[5]=(d*m*a-_*u*a+_*r*f-t*m*f-d*r*E+t*u*E)*H,e[6]=(_*c*a-s*m*a-_*r*h+t*m*h+s*r*E-t*c*E)*H,e[7]=(s*u*a-d*c*a+d*r*h-t*u*h-s*r*f+t*c*f)*H,e[8]=C*H,e[9]=(_*p*a-d*S*a-_*i*f+t*S*f+d*i*E-t*p*E)*H,e[10]=(s*S*a-_*o*a+_*i*h-t*S*h-s*i*E+t*o*E)*H,e[11]=(d*o*a-s*p*a-d*i*h+t*p*h+s*i*f-t*o*f)*H,e[12]=L*H,e[13]=(d*S*r-_*p*r+_*i*u-t*S*u-d*i*m+t*p*m)*H,e[14]=(_*o*r-s*S*r-_*i*c+t*S*c+s*i*m-t*o*m)*H,e[15]=(s*p*r-d*o*r+d*i*c-t*p*c-s*i*u+t*o*u)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,h=a*s,d=a*o;return this.set(h*s+i,h*o-r*c,h*c+r*o,0,h*o+r*c,d*o+i,d*c-r*s,0,h*c-r*o,d*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,h=a+a,d=s+s,p=o+o,u=a*h,f=a*d,_=a*p,S=s*d,m=s*p,E=o*p,y=c*h,v=c*d,C=c*p,L=i.x,P=i.y,H=i.z;return r[0]=(1-(S+E))*L,r[1]=(f+C)*L,r[2]=(_-v)*L,r[3]=0,r[4]=(f-C)*P,r[5]=(1-(u+E))*P,r[6]=(m+y)*P,r[7]=0,r[8]=(_+v)*H,r[9]=(m-y)*H,r[10]=(1-(u+S))*H,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Fr.set(r[0],r[1],r[2]).length(),s=Fr.set(r[4],r[5],r[6]).length(),o=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Ji.copy(this);let c=1/a,h=1/s,d=1/o;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=d,Ji.elements[9]*=d,Ji.elements[10]*=d,t.setFromRotationMatrix(Ji),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let c=this.elements,h=2*a/(t-e),d=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),f,_;if(o===la)f=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(o!==wo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),_=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let c=this.elements,h=1/(t-e),d=1/(i-r),p=1/(s-a),u=(t+e)*h,f=(i+r)*d,_,S;if(o===la)_=(s+a)*p,S=-2*p;else{if(o!==wo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=a*p,S=-1*p}return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fr=new N,Ji=new Et,Jp=new N(0,0,0),Kp=new N(1,1,1),Xn=new N,Vs=new N,Oi=new N,Hd=new Et,zd=new Fi,Lo=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],h=r[5],d=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ui(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ui(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ui(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ui(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(ui(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ui(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lo.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Qp=0,kd=new N,Hr=new Fi,An=new Et,Ws=new N,Ga=new N,$p=new N,ef=new Fi,Gd=new N(1,0,0),Vd=new N(0,1,0),Wd=new N(0,0,1),tf={type:"added"},nf={type:"removed"},$t=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Lo,i=new Fi,r=new N(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new At}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ws.copy(e):Ws.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ga,Ws,this.up):An.lookAt(Ws,Ga,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(An),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(tf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let p=c[h];a(e.shapes,p)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),h=s(e.textures),d=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),_=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(o){let c=[];for(let h in o){let d=o[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};$t.DEFAULT_UP=new N(0,1,0),$t.DEFAULT_MATRIX_AUTO_UPDATE=!0,$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new N,Rn=new N,ql=new N,Cn=new N,zr=new N,kr=new N,Xd=new N,Zl=new N,Jl=new N,Kl=new N,Xs=!1,Zn=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ki.subVectors(e,t),r.cross(Ki);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Ki.subVectors(r,t),Rn.subVectors(i,t),ql.subVectors(e,t);let s=Ki.dot(Ki),o=Ki.dot(Rn),c=Ki.dot(ql),h=Rn.dot(Rn),d=Rn.dot(ql),p=s*h-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(h*c-o*d)*u,_=(s*d-o*c)*u;return a.set(1-f-_,_,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getUV(e,t,i,r,a,s,o,c){return Xs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xs=!0),this.getInterpolation(e,t,i,r,a,s,o,c)}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Cn.x),c.addScaledVector(s,Cn.y),c.addScaledVector(o,Cn.z),c)}static isFrontFacing(e,t,i,r){return Ki.subVectors(i,t),Rn.subVectors(e,t),Ki.cross(Rn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),.5*Ki.cross(Rn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return Xs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xs=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;zr.subVectors(r,i),kr.subVectors(a,i),Zl.subVectors(e,i);let c=zr.dot(Zl),h=kr.dot(Zl);if(c<=0&&h<=0)return t.copy(i);Jl.subVectors(e,r);let d=zr.dot(Jl),p=kr.dot(Jl);if(d>=0&&p<=d)return t.copy(r);let u=c*p-d*h;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(zr,s);Kl.subVectors(e,a);let f=zr.dot(Kl),_=kr.dot(Kl);if(_>=0&&f<=_)return t.copy(a);let S=f*h-c*_;if(S<=0&&h>=0&&_<=0)return o=h/(h-_),t.copy(i).addScaledVector(kr,o);let m=d*_-f*p;if(m<=0&&p-d>=0&&f-_>=0)return Xd.subVectors(a,r),o=(p-d)/(p-d+(f-_)),t.copy(r).addScaledVector(Xd,o);let E=1/(m+S+u);return s=S*E,o=u*E,t.copy(i).addScaledVector(zr,s).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},js={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,zt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=i,zt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=zt.workingColorSpace){if(e=Sc(e,1),t=ui(t,0,1),i=ui(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ql(s,a,e+1/3),this.g=Ql(s,a,e),this.b=Ql(s,a,e-1/3)}return zt.toWorkingColorSpace(this,r),this}setStyle(e,t=jt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=Qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}copyLinearToSRGB(e){return this.r=zl(e.r),this.g=zl(e.g),this.b=zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return zt.fromWorkingColorSpace(_i.copy(this),e),65536*Math.round(ui(255*_i.r,0,255))+256*Math.round(ui(255*_i.g,0,255))+Math.round(ui(255*_i.b,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.fromWorkingColorSpace(_i.copy(this),t);let i=_i.r,r=_i.g,a=_i.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,h,d=(o+s)/2;if(o===s)c=0,h=0;else{let p=s-o;switch(h=d<=.5?p/(s+o):p/(2-s-o),s){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=zt.workingColorSpace){return zt.fromWorkingColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=jt){zt.fromWorkingColorSpace(_i.copy(this),e);let t=_i.r,i=_i.g,r=_i.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(js);let i=Ka(jn.h,js.h,t),r=Ka(jn.s,js.s,t),a=Ka(jn.l,js.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new Xe;Xe.NAMES=Qu;var rf=0,vn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=1,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gc&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ii=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},I0=af();function af(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):h<-14?(i[c]=1024>>-h-14,i[256|c]=1024>>-h-14|32768,r[c]=-h-1,r[256|c]=-h-1):h<=15?(i[c]=h+15<<10,i[256|c]=h+15<<10|32768,r[c]=13,r[256|c]=13):h<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,d=0;for(;(8388608&h)==0;)h<<=1,d-=8388608;h&=-8388609,d+=947912704,a[c]=h|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var ni=new N,Ys=new Re,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix3(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array),a=Ht(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bc&&(e.usage=this.usage),e}};var Uo=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Do=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}};var sf=0,Wi=new Et,$l=new $t,Gr=new N,Ni=new en,Va=new en,di=new N,ht=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ku(e)?Do:Uo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new At().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(di.addVectors(Ni.min,Va.min),Ni.expandByPoint(di),di.addVectors(Ni.max,Va.max),Ni.expandByPoint(di)):(Ni.expandByPoint(Va.min),Ni.expandByPoint(Va.max))}Ni.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)di.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(di));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)di.fromBufferAttribute(o,h),c&&(Gr.fromBufferAttribute(e,h),di.add(Gr)),r=Math.max(r,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],d=[];for(let Q=0;Q<o;Q++)h[Q]=new N,d[Q]=new N;let p=new N,u=new N,f=new N,_=new Re,S=new Re,m=new Re,E=new N,y=new N;function v(Q,ae,k){p.fromArray(r,3*Q),u.fromArray(r,3*ae),f.fromArray(r,3*k),_.fromArray(s,2*Q),S.fromArray(s,2*ae),m.fromArray(s,2*k),u.sub(p),f.sub(p),S.sub(_),m.sub(_);let $=1/(S.x*m.y-m.x*S.y);isFinite($)&&(E.copy(u).multiplyScalar(m.y).addScaledVector(f,-S.y).multiplyScalar($),y.copy(f).multiplyScalar(S.x).addScaledVector(u,-m.x).multiplyScalar($),h[Q].add(E),h[ae].add(E),h[k].add(E),d[Q].add(y),d[ae].add(y),d[k].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:i.length}]);for(let Q=0,ae=C.length;Q<ae;++Q){let k=C[Q],$=k.start;for(let re=$,we=$+k.count;re<we;re+=3)v(i[re+0],i[re+1],i[re+2])}let L=new N,P=new N,H=new N,q=new N;function W(Q){H.fromArray(a,3*Q),q.copy(H);let ae=h[Q];L.copy(ae),L.sub(H.multiplyScalar(H.dot(ae))).normalize(),P.crossVectors(q,ae);let k=P.dot(d[Q])<0?-1:1;c[4*Q]=L.x,c[4*Q+1]=L.y,c[4*Q+2]=L.z,c[4*Q+3]=k}for(let Q=0,ae=C.length;Q<ae;++Q){let k=C[Q],$=k.start;for(let re=$,we=$+k.count;re<we;re+=3)W(i[re+0]),W(i[re+1]),W(i[re+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new N,a=new N,s=new N,o=new N,c=new N,h=new N,d=new N,p=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,S),s.fromBufferAttribute(t,m),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,m),o.add(d),c.add(d),h.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(o,c){let h=o.array,d=o.itemSize,p=o.normalized,u=new h.constructor(c.length*d),f=0,_=0;for(let S=0,m=c.length;S<m;S++){f=o.isInterleavedBufferAttribute?c[S]*o.data.stride+o.offset:c[S]*d;for(let E=0;E<d;E++)u[_++]=h[f++]}return new it(u,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],h=a[o];for(let d=0,p=h.length;d<p;d++){let u=e(h[d],i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let h=s[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let p=0,u=h.length;p<u;p++){let f=h[p];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let d=r[h];this.setAttribute(h,d.clone(t))}let a=e.morphAttributes;for(let h in a){let d=[],p=a[h];for(let u=0,f=p.length;u<f;u++)d.push(p[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let h=0,d=s.length;h<d;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jd=new Et,dr=new ha,qs=new tn,Yd=new N,Vr=new N,Wr=new N,Xr=new N,ec=new N,Zs=new N,Js=new Re,Ks=new Re,Qs=new Re,qd=new N,Zd=new N,Jd=new N,$s=new N,eo=new N,ct=class extends $t{constructor(e=new ht,t=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Zs.set(0,0,0);for(let c=0,h=a.length;c<h;c++){let d=o[c],p=a[c];d!==0&&(ec.fromBufferAttribute(p,e),s?Zs.addScaledVector(ec,d):Zs.addScaledVector(ec.sub(t),d))}t.add(Zs)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(a),dr.copy(e.ray).recast(e.near),qs.containsPoint(dr.origin)===!1&&(dr.intersectSphere(qs,Yd)===null||dr.origin.distanceToSquared(Yd)>(e.far-e.near)**2))return;jd.copy(a).invert(),dr.copy(e.ray).applyMatrix4(jd),i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,dr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,S=u.length;_<S;_++){let m=u[_],E=s[m.materialIndex];for(let y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));y<v;y+=3)r=to(this,E,e,i,h,d,p,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);_<S;_+=3)r=to(this,s,e,i,h,d,p,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let _=0,S=u.length;_<S;_++){let m=u[_],E=s[m.materialIndex];for(let y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));y<v;y+=3)r=to(this,E,e,i,h,d,p,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let _=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);_<S;_+=3)r=to(this,s,e,i,h,d,p,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}};function to(n,e,t,i,r,a,s,o,c,h){n.getVertexPosition(o,Vr),n.getVertexPosition(c,Wr),n.getVertexPosition(h,Xr);let d=(function(p,u,f,_,S,m,E,y){let v;if(v=u.side===xi?_.intersectTriangle(E,m,S,!0,y):_.intersectTriangle(S,m,E,u.side===Qn,y),v===null)return null;eo.copy(y),eo.applyMatrix4(p.matrixWorld);let C=f.ray.origin.distanceTo(eo);return C<f.near||C>f.far?null:{distance:C,point:eo.clone(),object:p}})(n,e,t,i,Vr,Wr,Xr,$s);if(d){r&&(Js.fromBufferAttribute(r,o),Ks.fromBufferAttribute(r,c),Qs.fromBufferAttribute(r,h),d.uv=Zn.getInterpolation($s,Vr,Wr,Xr,Js,Ks,Qs,new Re)),a&&(Js.fromBufferAttribute(a,o),Ks.fromBufferAttribute(a,c),Qs.fromBufferAttribute(a,h),d.uv1=Zn.getInterpolation($s,Vr,Wr,Xr,Js,Ks,Qs,new Re),d.uv2=d.uv1),s&&(qd.fromBufferAttribute(s,o),Zd.fromBufferAttribute(s,c),Jd.fromBufferAttribute(s,h),d.normal=Zn.getInterpolation($s,Vr,Wr,Xr,qd,Zd,Jd,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new N,materialIndex:0};Zn.getNormal(Vr,Wr,Xr,p.normal),d.face=p}return d}var Hi=class n extends ht{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],p=[],u=0,f=0;function _(S,m,E,y,v,C,L,P,H,q,W){let Q=C/H,ae=L/q,k=C/2,$=L/2,re=P/2,we=H+1,Ue=q+1,ve=0,pe=0,Se=new N;for(let ee=0;ee<Ue;ee++){let he=ee*ae-$;for(let Ne=0;Ne<we;Ne++){let F=Ne*Q-k;Se[S]=F*y,Se[m]=he*v,Se[E]=re,h.push(Se.x,Se.y,Se.z),Se[S]=0,Se[m]=0,Se[E]=P>0?1:-1,d.push(Se.x,Se.y,Se.z),p.push(Ne/H),p.push(1-ee/q),ve+=1}}for(let ee=0;ee<q;ee++)for(let he=0;he<H;he++){let Ne=u+he+we*ee,F=u+he+we*(ee+1),B=u+(he+1)+we*(ee+1),Y=u+(he+1)+we*ee;c.push(Ne,F,Y),c.push(F,B,Y),pe+=6}o.addGroup(f,pe,W),f+=pe,u+=ve}_("z","y","x",-1,-1,i,t,e,s,a,0),_("z","y","x",1,-1,i,t,-e,s,a,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,a,4),_("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function da(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ei(n){let e={};for(let t=0;t<n.length;t++){let i=da(n[t]);for(let r in i)e[r]=i[r]}return e}function $u(n){return n.getRenderTarget()===null?n.outputColorSpace:zt.workingColorSpace}var Ma={clone:da,merge:Ei},Vt=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rs=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=la}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=class extends rs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ca*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ta*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ca*Math.atan(Math.tan(.5*ta*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ta*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,h=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/h,r*=s.width/c,i*=s.height/h}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Ac=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mi(jr,1,e,t);r.layers=this.layers,this.add(r);let a=new mi(jr,1,e,t);a.layers=this.layers,this.add(a);let s=new mi(jr,1,e,t);s.layers=this.layers,this.add(s);let o=new mi(jr,1,e,t);o.layers=this.layers,this.add(o);let c=new mi(jr,1,e,t);c.layers=this.layers,this.add(c);let h=new mi(jr,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let h of t)this.remove(h);if(e===la)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==wo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,h,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(p,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Oo=class extends Ci{constructor(e,t,i,r,a,s,o,c,h,d){super(e=e!==void 0?e:[],t=t!==void 0?t:ra,i,r,a,s,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rc=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Qa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xr?jt:fn),this.texture=new Oo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hi(5,5,5),a=new Vt({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:0});a.uniforms.tEquirect.value=t;let s=new ct(r,a),o=t.minFilter;return t.minFilter===sa&&(t.minFilter=Bi),new Ac(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},tc=new N,of=new N,lf=new At,Ln=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=tc.subVectors(i,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(tc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lf.getNormalMatrix(e),r=this.coplanarPoint(tc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new tn,io=new N,ua=class{constructor(e=new Ln,t=new Ln,i=new Ln,r=new Ln,a=new Ln,s=new Ln){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],_=r[9],S=r[10],m=r[11],E=r[12],y=r[13],v=r[14],C=r[15];if(i[0].setComponents(c-a,u-h,m-f,C-E).normalize(),i[1].setComponents(c+a,u+h,m+f,C+E).normalize(),i[2].setComponents(c+s,u+d,m+_,C+y).normalize(),i[3].setComponents(c-s,u-d,m-_,C-y).normalize(),i[4].setComponents(c-o,u-p,m-S,C-v).normalize(),t===la)i[5].setComponents(c+o,u+p,m+S,C+v).normalize();else{if(t!==wo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,S,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(io.x=r.normal.x>0?e.max.x:e.min.x,io.y=r.normal.y>0?e.max.y:e.min.y,io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ep(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function cf(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(o,c){let h=o.array,d=o.usage,p=h.byteLength,u=n.createBuffer(),f;if(n.bindBuffer(c,u),n.bufferData(c,h,d),o.onUploadCallback(),h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=n.HALF_FLOAT}else f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else{if(!(h instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);f=n.UNSIGNED_BYTE}return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,h){let d=c.array,p=c._updateRange,u=c.updateRanges;if(n.bindBuffer(h,o),p.count===-1&&u.length===0&&n.bufferSubData(h,0,d),u.length!==0){for(let f=0,_=u.length;f<_;f++){let S=u[f];t?n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count):n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d.subarray(S.start,S.start+S.count))}c.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var bi=class n extends ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),h=o+1,d=c+1,p=e/o,u=t/c,f=[],_=[],S=[],m=[];for(let E=0;E<d;E++){let y=E*u-s;for(let v=0;v<h;v++){let C=v*p-a;_.push(C,-y,0),S.push(0,0,1),m.push(v/o),m.push(1-E/c)}}for(let E=0;E<c;E++)for(let y=0;y<o;y++){let v=y+h*E,C=y+h*(E+1),L=y+1+h*(E+1),P=y+1+h*E;f.push(v,C,P),f.push(C,L,P)}this.setIndex(f),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},bt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},un={basic:{uniforms:Ei([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Ei([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Ei([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Ei([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Ei([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Ei([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Ei([Ve.points,Ve.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Ei([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Ei([Ve.common,Ve.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Ei([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Ei([Ve.sprite,Ve.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Ei([Ve.common,Ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Ei([Ve.lights,Ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};un.physical={uniforms:Ei([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var no={r:0,b:0,g:0};function hf(n,e,t,i,r,a,s){let o=new Xe(0),c,h,d=a===!0?0:1,p=null,u=0,f=null;function _(S,m){S.getRGB(no,$u(n)),i.buffers.color.setClear(no.r,no.g,no.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(S,m=1){o.set(S),d=m,_(o,d)},getClearAlpha:function(){return d},setClearAlpha:function(S){d=S,_(o,d)},render:function(S,m){let E=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,d):y&&y.isColor&&(_(y,1),E=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ko)?(h===void 0&&(h=new ct(new Hi(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:da(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=zt.getTransfer(y.colorSpace)!==Xt,p===y&&u===y.version&&f===n.toneMapping||(h.material.needsUpdate=!0,p=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ct(new bi(2,2),new Vt({name:"BackgroundMaterial",uniforms:da(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=zt.getTransfer(y.colorSpace)!==Xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),p===y&&u===y.version&&f===n.toneMapping||(c.material.needsUpdate=!0,p=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}}}function df(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,o={},c=f(null),h=c,d=!1;function p(L){return i.isWebGL2?n.bindVertexArray(L):a.bindVertexArrayOES(L)}function u(L){return i.isWebGL2?n.deleteVertexArray(L):a.deleteVertexArrayOES(L)}function f(L){let P=[],H=[],q=[];for(let W=0;W<r;W++)P[W]=0,H[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:q,object:L,attributes:{},index:null}}function _(){let L=h.newAttributes;for(let P=0,H=L.length;P<H;P++)L[P]=0}function S(L){m(L,0)}function m(L,P){let H=h.newAttributes,q=h.enabledAttributes,W=h.attributeDivisors;H[L]=1,q[L]===0&&(n.enableVertexAttribArray(L),q[L]=1),W[L]!==P&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,P),W[L]=P)}function E(){let L=h.newAttributes,P=h.enabledAttributes;for(let H=0,q=P.length;H<q;H++)P[H]!==L[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function y(L,P,H,q,W,Q,ae){ae===!0?n.vertexAttribIPointer(L,P,H,W,Q):n.vertexAttribPointer(L,P,H,q,W,Q)}function v(){C(),d=!0,h!==c&&(h=c,p(h.object))}function C(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(L,P,H,q,W){let Q=!1;if(s){let ae=(function(k,$,re){let we=re.wireframe===!0,Ue=o[k.id];Ue===void 0&&(Ue={},o[k.id]=Ue);let ve=Ue[$.id];ve===void 0&&(ve={},Ue[$.id]=ve);let pe=ve[we];return pe===void 0&&(pe=f(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),ve[we]=pe),pe})(q,H,P);h!==ae&&(h=ae,p(h.object)),Q=(function(k,$,re,we){let Ue=h.attributes,ve=$.attributes,pe=0,Se=re.getAttributes();for(let ee in Se)if(Se[ee].location>=0){let he=Ue[ee],Ne=ve[ee];if(Ne===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(Ne=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(Ne=k.instanceColor)),he===void 0||he.attribute!==Ne||Ne&&he.data!==Ne.data)return!0;pe++}return h.attributesNum!==pe||h.index!==we})(L,q,H,W),Q&&(function(k,$,re,we){let Ue={},ve=$.attributes,pe=0,Se=re.getAttributes();for(let ee in Se)if(Se[ee].location>=0){let he=ve[ee];he===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(he=k.instanceColor));let Ne={};Ne.attribute=he,he&&he.data&&(Ne.data=he.data),Ue[ee]=Ne,pe++}h.attributes=Ue,h.attributesNum=pe,h.index=we})(L,q,H,W)}else{let ae=P.wireframe===!0;h.geometry===q.id&&h.program===H.id&&h.wireframe===ae||(h.geometry=q.id,h.program=H.id,h.wireframe=ae,Q=!0)}W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,(function(ae,k,$,re){if(i.isWebGL2===!1&&(ae.isInstancedMesh||re.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let we=re.attributes,Ue=$.getAttributes(),ve=k.defaultAttributeValues;for(let pe in Ue){let Se=Ue[pe];if(Se.location>=0){let ee=we[pe];if(ee===void 0&&(pe==="instanceMatrix"&&ae.instanceMatrix&&(ee=ae.instanceMatrix),pe==="instanceColor"&&ae.instanceColor&&(ee=ae.instanceColor)),ee!==void 0){let he=ee.normalized,Ne=ee.itemSize,F=t.get(ee);if(F===void 0)continue;let B=F.buffer,Y=F.type,se=F.bytesPerElement,X=i.isWebGL2===!0&&(Y===n.INT||Y===n.UNSIGNED_INT||ee.gpuType===Vu);if(ee.isInterleavedBufferAttribute){let oe=ee.data,Z=oe.stride,K=ee.offset;if(oe.isInstancedInterleavedBuffer){for(let ne=0;ne<Se.locationSize;ne++)m(Se.location+ne,oe.meshPerAttribute);ae.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ne=0;ne<Se.locationSize;ne++)S(Se.location+ne);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ne=0;ne<Se.locationSize;ne++)y(Se.location+ne,Ne/Se.locationSize,Y,he,Z*se,(K+Ne/Se.locationSize*ne)*se,X)}else{if(ee.isInstancedBufferAttribute){for(let oe=0;oe<Se.locationSize;oe++)m(Se.location+oe,ee.meshPerAttribute);ae.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<Se.locationSize;oe++)S(Se.location+oe);n.bindBuffer(n.ARRAY_BUFFER,B);for(let oe=0;oe<Se.locationSize;oe++)y(Se.location+oe,Ne/Se.locationSize,Y,he,Ne*se,Ne/Se.locationSize*oe*se,X)}}else if(ve!==void 0){let he=ve[pe];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Se.location,he);break;case 3:n.vertexAttrib3fv(Se.location,he);break;case 4:n.vertexAttrib4fv(Se.location,he);break;default:n.vertexAttrib1fv(Se.location,he)}}}}E()})(L,P,H,q),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))},reset:v,resetDefaultState:C,dispose:function(){v();for(let L in o){let P=o[L];for(let H in P){let q=P[H];for(let W in q)u(q[W].object),delete q[W];delete P[H]}delete o[L]}},releaseStatesOfGeometry:function(L){if(o[L.id]===void 0)return;let P=o[L.id];for(let H in P){let q=P[H];for(let W in q)u(q[W].object),delete q[W];delete P[H]}delete o[L.id]},releaseStatesOfProgram:function(L){for(let P in o){let H=o[P];if(H[L.id]===void 0)continue;let q=H[L.id];for(let W in q)u(q[W].object),delete q[W];delete H[L.id]}},initAttributes:_,enableAttribute:S,disableUnusedAttributes:E}}function uf(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){n.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,c){if(c===0)return;let h,d;if(r)h=n,d="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",h===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](a,s,o,c),t.update(o,a,c)},this.renderMultiDraw=function(s,o,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c;d++)this.render(s[d],o[d]);else{h.multiDrawArraysWEBGL(a,s,0,o,0,c);let d=0;for(let p=0;p<c;p++)d+=o[p];t.update(d,a,1)}}}function pf(n,e,t){let i;function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,v=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:f,maxAttributes:_,maxVertexUniforms:S,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:y&&v,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function ff(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ln,o=new At,c={value:null,needsUpdate:!1};function h(d,p,u,f){let _=d!==null?d.length:0,S=null;if(_!==0){if(S=c.value,f!==!0||S===null){let m=u+4*_,E=p.matrixWorldInverse;o.getNormalMatrix(E),(S===null||S.length<m)&&(S=new Float32Array(m));for(let y=0,v=u;y!==_;++y,v+=4)s.copy(d[y]).applyMatrix4(E,o),s.normal.toArray(S,v),S[v+3]=s.constant}c.value=S,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,S}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||r;return r=p,i=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,_=d.clipIntersection,S=d.clipShadows,m=n.get(d);if(!r||f===null||f.length===0||a&&!S)a?h(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let E=a?0:i,y=4*E,v=m.clippingState||null;c.value=v,v=h(f,p,y,u);for(let C=0;C!==y;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}}}function mf(n){let e=new WeakMap;function t(r,a){return a===yc?r.mapping=ra:a===_c&&(r.mapping=aa),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===yc||a===_c){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Rc(s.height/2);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var pa=class extends rs{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,s=a+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kd=[.125,.215,.35,.446,.526,.582],Wa=20,ic=new pa,Qd=new Xe,nc=null,rc=0,ac=0,pr=(1+Math.sqrt(5))/2,Yr=1/pr,$d=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,pr,Yr),new N(0,pr,-Yr),new N(Yr,0,pr),new N(-Yr,0,pr),new N(pr,Yr,0),new N(-pr,Yr,0)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){nc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,rc,ac),e.scissorTest=!1,ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ra||e.mapping===aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:$i,format:pn,colorSpace:Un,depthBuffer:!1},r=eu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],h=[],d=s,p=s-4+1+Kd.length;for(let u=0;u<p;u++){let f=Math.pow(2,d);c.push(f);let _=1/f;u>s-4?_=Kd[u-s+4-1]:u===0&&(_=0),h.push(_);let S=1/(f-2),m=-S,E=1+S,y=[m,m,E,m,E,E,m,m,E,E,m,E],v=6,C=6,L=3,P=2,H=1,q=new Float32Array(L*C*v),W=new Float32Array(P*C*v),Q=new Float32Array(H*C*v);for(let k=0;k<v;k++){let $=k%3*2/3-1,re=k>2?0:-1,we=[$,re,0,$+2/3,re,0,$+2/3,re+1,0,$,re,0,$+2/3,re+1,0,$,re+1,0];q.set(we,L*C*k),W.set(y,P*C*k);let Ue=[k,k,k,k,k,k];Q.set(Ue,H*C*k)}let ae=new ht;ae.setAttribute("position",new it(q,L)),ae.setAttribute("uv",new it(W,P)),ae.setAttribute("faceIndex",new it(Q,H)),o.push(ae),d>4&&d--}return{lodPlanes:o,sizeLods:c,sigmas:h}})(a)),this._blurMaterial=(function(s,o,c){let h=new Float32Array(Wa),d=new N(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Wa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:d}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,i,r){let a=new mi(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(Qd),c.toneMapping=Jn,c.autoClear=!1;let p=new ii({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1}),u=new ct(new Hi,p),f=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,f=!0):(p.color.copy(Qd),f=!0);for(let S=0;S<6;S++){let m=S%3;m===0?(a.up.set(0,s[S],0),a.lookAt(o[S],0,0)):m===1?(a.up.set(0,0,s[S]),a.lookAt(0,o[S],0)):(a.up.set(0,s[S],0),a.lookAt(0,0,o[S]));let E=this._cubeSize;ro(r,m*E,S>2?E:0,E,E),c.setRenderTarget(r),f&&c.render(u,a),c.render(e,a)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ra||e.mapping===aa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new ct(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;ro(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,ic)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=$d[(r-1)%$d.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=new ct(this._lodPlanes[r],h),p=h.uniforms,u=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,_=a/f,S=isFinite(a)?1+Math.floor(3*_):Wa;S>Wa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to 20`);let m=[],E=0;for(let C=0;C<Wa;++C){let L=C/_,P=Math.exp(-L*L/2);m.push(P),C===0?E+=P:C<S&&(E+=2*P)}for(let C=0;C<m.length;C++)m[C]=m[C]/E;p.envMap.value=e.texture,p.samples.value=S,p.weights.value=m,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=f,p.mipInt.value=y-i;let v=this._sizeLods[r];ro(t,3*v*(r>y-4?r-y+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(d,ic)}};function eu(n,e,t){let i=new Ti(n,e,t);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ro(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function tu(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function iu(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function gf(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===yc||a===_c,o=a===ra||a===aa;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new fa(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(s&&c&&c.height>0||o&&c&&(function(h){let d=0,p=6;for(let u=0;u<p;u++)h[u]!==void 0&&d++;return d===p})(c)){t===null&&(t=new fa(n));let h=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",i),h.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function vf(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function yf(n,e,t,i){let r={},a=new WeakMap;function s(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let u=h.morphAttributes[p];for(let f=0,_=u.length;f<_;f++)e.remove(u[f])}h.removeEventListener("dispose",s),delete r[h.id];let d=a.get(h);d&&(e.remove(d),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(c){let h=[],d=c.index,p=c.attributes.position,u=0;if(d!==null){let S=d.array;u=d.version;for(let m=0,E=S.length;m<E;m+=3){let y=S[m+0],v=S[m+1],C=S[m+2];h.push(y,v,v,C,C,y)}}else{if(p===void 0)return;{let S=p.array;u=p.version;for(let m=0,E=S.length/3-1;m<E;m+=3){let y=m+0,v=m+1,C=m+2;h.push(y,v,v,C,C,y)}}}let f=new(Ku(h)?Do:Uo)(h,1);f.version=u;let _=a.get(c);_&&e.remove(_),a.set(c,f)}return{get:function(c,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h},update:function(c){let h=c.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let p in d){let u=d[p];for(let f=0,_=u.length;f<_;f++)e.update(u[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let h=a.get(c);if(h){let d=c.index;d!==null&&h.version<d.version&&o(c)}else o(c);return a.get(c)}}}function _f(n,e,t,i){let r=i.isWebGL2,a,s,o;this.setMode=function(c){a=c},this.setIndex=function(c){s=c.type,o=c.bytesPerElement},this.render=function(c,h){n.drawElements(a,h,s,c*o),t.update(h,a,1)},this.renderInstances=function(c,h,d){if(d===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,h,s,c*o,d),t.update(h,a,d)},this.renderMultiDraw=function(c,h,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d;u++)this.render(c[u]/o,h[u]);else{p.multiDrawElementsWEBGL(a,h,0,s,c,0,d);let u=0;for(let f=0;f<d;f++)u+=h[f];t.update(u,a,1)}}}function xf(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function bf(n,e){return n[0]-e[0]}function Mf(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Sf(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new Nt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,h,d){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=u!==void 0?u.length:0,_=a.get(h);if(_===void 0||_.count!==f){let $=function(){ae.dispose(),a.delete(h),h.removeEventListener("dispose",$)};_!==void 0&&_.texture.dispose();let E=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],H=0;E===!0&&(H=1),y===!0&&(H=2),v===!0&&(H=3);let q=h.attributes.position.count*H,W=1;q>e.maxTextureSize&&(W=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);let Q=new Float32Array(q*W*4*f),ae=new Po(Q,q,W,f);ae.type=qn,ae.needsUpdate=!0;let k=4*H;for(let re=0;re<f;re++){let we=C[re],Ue=L[re],ve=P[re],pe=q*W*4*re;for(let Se=0;Se<we.count;Se++){let ee=Se*k;E===!0&&(s.fromBufferAttribute(we,Se),Q[pe+ee+0]=s.x,Q[pe+ee+1]=s.y,Q[pe+ee+2]=s.z,Q[pe+ee+3]=0),y===!0&&(s.fromBufferAttribute(Ue,Se),Q[pe+ee+4]=s.x,Q[pe+ee+5]=s.y,Q[pe+ee+6]=s.z,Q[pe+ee+7]=0),v===!0&&(s.fromBufferAttribute(ve,Se),Q[pe+ee+8]=s.x,Q[pe+ee+9]=s.y,Q[pe+ee+10]=s.z,Q[pe+ee+11]=ve.itemSize===4?s.w:1)}}_={count:f,texture:ae,size:new Re(q,W)},a.set(h,_),h.addEventListener("dispose",$)}let S=0;for(let E=0;E<p.length;E++)S+=p[E];let m=h.morphTargetsRelative?1:1-S;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",p),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let u=p===void 0?0:p.length,f=i[h.id];if(f===void 0||f.length!==u){f=[];for(let y=0;y<u;y++)f[y]=[y,0];i[h.id]=f}for(let y=0;y<u;y++){let v=f[y];v[0]=y,v[1]=p[y]}f.sort(Mf);for(let y=0;y<8;y++)y<u&&f[y][1]?(o[y][0]=f[y][0],o[y][1]=f[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(bf);let _=h.morphAttributes.position,S=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=o[y],C=v[0],L=v[1];C!==Number.MAX_SAFE_INTEGER&&L?(_&&h.getAttribute("morphTarget"+y)!==_[C]&&h.setAttribute("morphTarget"+y,_[C]),S&&h.getAttribute("morphNormal"+y)!==S[C]&&h.setAttribute("morphNormal"+y,S[C]),r[y]=L,m+=L):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),S&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),r[y]=0)}let E=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",E),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function Ef(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,h=e.get(s,c);if(r.get(h)!==o&&(e.update(h),r.set(h,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let d=s.skeleton;r.get(d)!==o&&(d.update(),r.set(d,o))}return h},dispose:function(){r=new WeakMap}}}var No=class extends Ci{constructor(e,t,i,r,a,s,o,c,h,d){if((d=d!==void 0?d:_r)!==_r&&d!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===_r&&(i=Yn),i===void 0&&d===oa&&(i=yr),super(null,r,a,s,o,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wi,this.minFilter=c!==void 0?c:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tp=new Ci,ip=new No(1,1);ip.compareFunction=515;var np=new Po,rp=new Tc,ap=new Oo,nu=[],ru=[],au=new Float32Array(16),su=new Float32Array(9),ou=new Float32Array(4);function Sa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=nu[r];if(a===void 0&&(a=new Float32Array(r),nu[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function oi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function li(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $o(n,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;n.uniform2fv(this.addr,e),li(t,e)}}function Af(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(oi(t,e))return;n.uniform3fv(this.addr,e),li(t,e)}}function Rf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;n.uniform4fv(this.addr,e),li(t,e)}}function Cf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(oi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(oi(t,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),li(t,i)}}function Pf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(oi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(oi(t,i))return;su.set(i),n.uniformMatrix3fv(this.addr,!1,su),li(t,i)}}function Lf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(oi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(oi(t,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),li(t,i)}}function If(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;n.uniform2iv(this.addr,e),li(t,e)}}function Df(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(oi(t,e))return;n.uniform3iv(this.addr,e),li(t,e)}}function Of(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;n.uniform4iv(this.addr,e),li(t,e)}}function Nf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;n.uniform2uiv(this.addr,e),li(t,e)}}function Ff(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(oi(t,e))return;n.uniform3uiv(this.addr,e),li(t,e)}}function Hf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;n.uniform4uiv(this.addr,e),li(t,e)}}function zf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?ip:tp;t.setTexture2D(e||a,r)}function kf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rp,r)}function Gf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ap,r)}function Vf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||np,r)}function Wf(n,e){n.uniform1fv(this.addr,e)}function Xf(n,e){let t=Sa(e,this.size,2);n.uniform2fv(this.addr,t)}function jf(n,e){let t=Sa(e,this.size,3);n.uniform3fv(this.addr,t)}function Yf(n,e){let t=Sa(e,this.size,4);n.uniform4fv(this.addr,t)}function qf(n,e){let t=Sa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zf(n,e){let t=Sa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jf(n,e){let t=Sa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kf(n,e){n.uniform1iv(this.addr,e)}function Qf(n,e){n.uniform2iv(this.addr,e)}function $f(n,e){n.uniform3iv(this.addr,e)}function em(n,e){n.uniform4iv(this.addr,e)}function tm(n,e){n.uniform1uiv(this.addr,e)}function im(n,e){n.uniform2uiv(this.addr,e)}function nm(n,e){n.uniform3uiv(this.addr,e)}function rm(n,e){n.uniform4uiv(this.addr,e)}function am(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||tp,a[s])}function sm(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||rp,a[s])}function om(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||ap,a[s])}function lm(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||np,a[s])}var Cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return wf;case 35664:return Tf;case 35665:return Af;case 35666:return Rf;case 35674:return Cf;case 35675:return Pf;case 35676:return Lf;case 5124:case 35670:return If;case 35667:case 35671:return Uf;case 35668:case 35672:return Df;case 35669:case 35673:return Of;case 5125:return Nf;case 36294:return Bf;case 36295:return Ff;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return kf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Vf}})(t.type)}},Pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Wf;case 35664:return Xf;case 35665:return jf;case 35666:return Yf;case 35674:return qf;case 35675:return Zf;case 35676:return Jf;case 5124:case 35670:return Kf;case 35667:case 35671:return Qf;case 35668:case 35672:return $f;case 35669:case 35673:return em;case 5125:return tm;case 36294:return im;case 36295:return nm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}})(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function lu(n,e){n.seq.push(e),n.map[e.id]=e}function cm(n,e,t){let i=n.name,r=i.length;for(sc.lastIndex=0;;){let a=sc.exec(i),s=sc.lastIndex,o=a[1],c=a[2]==="]",h=a[3];if(c&&(o|=0),h===void 0||h==="["&&s+2===r){lu(t,h===void 0?new Cc(o,n,e):new Pc(o,n,e));break}{let d=t.map[o];d===void 0&&(d=new Lc(o),lu(t,d)),t=d}}}var na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);cm(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function cu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hm=37297,dm=0;function hu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let h=o.split(`
`),d=[],p=Math.max(c-6,0),u=Math.min(c+6,h.length);for(let f=p;f<u;f++){let _=f+1;d.push(`${_===c?">":" "} ${_}: ${h[f]}`)}return d.join(`
`)})(n.getShaderSource(e),s)}return r}function um(n,e){let t=(function(i){let r=zt.getPrimaries(zt.workingColorSpace),a=zt.getPrimaries(i),s;switch(r===a?s="":r===Eo&&a===So?s="LinearDisplayP3ToLinearSRGB":r===So&&a===Eo&&(s="LinearSRGBToLinearDisplayP3"),i){case Un:case Qo:return[s,"LinearTransferOETF"];case jt:case Mh:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function pm(n,e){let t;switch(e){case Hp:t="Linear";break;case xh:t="Reinhard";break;case zp:t="OptimizedCineon";break;case kp:t="ACESFilmic";break;case Vp:t="AgX";break;case Gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qr(n){return n!==""}function du(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(fm,gm)}var mm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function gm(n,e){let t=bt[e];if(t===void 0){let i=mm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ic(t)}var vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(vm,ym)}function ym(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function fu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _m(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(k){let $="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===Hu?$="SHADOWMAP_TYPE_PCF":k.shadowMapType===Np?$="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Pn&&($="SHADOWMAP_TYPE_VSM"),$})(t),h=(function(k){let $="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case ra:case aa:$="ENVMAP_TYPE_CUBE";break;case Ko:$="ENVMAP_TYPE_CUBE_UV"}return $})(t),d=(function(k){let $="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===aa&&($="ENVMAP_MODE_REFRACTION"),$})(t),p=(function(k){let $="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case ku:$="ENVMAP_BLENDING_MULTIPLY";break;case Bp:$="ENVMAP_BLENDING_MIX";break;case Fp:$="ENVMAP_BLENDING_ADD"}return $})(t),u=(function(k){let $=k.envMapCubeUVHeight;if($===null)return null;let re=Math.log2($)-2,we=1/$;return{texelWidth:1/(3*Math.max(Math.pow(2,re),112)),texelHeight:we,maxMip:re}})(t),f=t.isWebGL2?"":(function(k){return[k.extensionDerivatives||k.envMapCubeUVHeight||k.bumpMap||k.normalMapTangentSpace||k.clearcoatNormalMap||k.flatShading||k.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(k.extensionFragDepth||k.logarithmicDepthBuffer)&&k.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",k.extensionDrawBuffers&&k.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(k.extensionShaderTextureLOD||k.envMap||k.transmission)&&k.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qr).join(`
`)})(t),_=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qr).join(`
`)})(t),S=(function(k){let $=[];for(let re in k){let we=k[re];we!==!1&&$.push("#define "+re+" "+we)}return $.join(`
`)})(a),m=r.createProgram(),E,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(qr).join(`
`),E.length>0&&(E+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(qr).join(`
`),y.length>0&&(y+=`
`)):(E=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),y=[f,fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?bt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?pm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,um("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),s=Ic(s),s=du(s,t),s=uu(s,t),o=Ic(o),o=du(o,t),o=uu(o,t),s=pu(s),o=pu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,E=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let C=v+E+s,L=v+y+o,P=cu(r,r.VERTEX_SHADER,C),H=cu(r,r.FRAGMENT_SHADER,L);function q(k){if(n.debug.checkShaderErrors){let $=r.getProgramInfoLog(m).trim(),re=r.getShaderInfoLog(P).trim(),we=r.getShaderInfoLog(H).trim(),Ue=!0,ve=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Ue=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,P,H);else{let pe=hu(r,P,"vertex"),Se=hu(r,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+pe+`
`+Se)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):re!==""&&we!==""||(ve=!1);ve&&(k.diagnostics={runnable:Ue,programLog:$,vertexShader:{log:re,prefix:E},fragmentShader:{log:we,prefix:y}})}r.deleteShader(P),r.deleteShader(H),W=new na(r,m),Q=(function($,re){let we={},Ue=$.getProgramParameter(re,$.ACTIVE_ATTRIBUTES);for(let ve=0;ve<Ue;ve++){let pe=$.getActiveAttrib(re,ve),Se=pe.name,ee=1;pe.type===$.FLOAT_MAT2&&(ee=2),pe.type===$.FLOAT_MAT3&&(ee=3),pe.type===$.FLOAT_MAT4&&(ee=4),we[Se]={type:pe.type,location:$.getAttribLocation(re,Se),locationSize:ee}}return we})(r,m)}let W,Q;r.attachShader(m,P),r.attachShader(m,H),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return W===void 0&&q(this),W},this.getAttributes=function(){return Q===void 0&&q(this),Q};let ae=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ae===!1&&(ae=r.getProgramParameter(m,hm)),ae},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=H,this}var xm=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dc(e),t.set(e,i)),i}},Dc=class{constructor(e){this.id=xm++,this.code=e,this.usedTimes=0}};function bm(n,e,t,i,r,a,s){let o=new Io,c=new Uc,h=[],d=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,E,y,v,C){let L=v.fog,P=C.geometry,H=m.isMeshStandardMaterial?v.environment:null,q=(m.isMeshStandardMaterial?t:e).get(m.envMap||H),W=q&&q.mapping===Ko?q.image.height:null,Q=_[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let ae=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,k=ae!==void 0?ae.length:0,$,re,we,Ue,ve=0;if(P.morphAttributes.position!==void 0&&(ve=1),P.morphAttributes.normal!==void 0&&(ve=2),P.morphAttributes.color!==void 0&&(ve=3),Q){let hi=un[Q];$=hi.vertexShader,re=hi.fragmentShader}else $=m.vertexShader,re=m.fragmentShader,c.update(m),we=c.getVertexShaderID(m),Ue=c.getFragmentShaderID(m);let pe=n.getRenderTarget(),Se=C.isInstancedMesh===!0,ee=C.isBatchedMesh===!0,he=!!m.map,Ne=!!m.matcap,F=!!q,B=!!m.aoMap,Y=!!m.lightMap,se=!!m.bumpMap,X=!!m.normalMap,oe=!!m.displacementMap,Z=!!m.emissiveMap,K=!!m.metalnessMap,ne=!!m.roughnessMap,ye=m.anisotropy>0,Me=m.clearcoat>0,O=m.iridescence>0,_e=m.sheen>0,te=m.transmission>0,ie=ye&&!!m.anisotropyMap,Ce=Me&&!!m.clearcoatMap,ze=Me&&!!m.clearcoatNormalMap,je=Me&&!!m.clearcoatRoughnessMap,Be=O&&!!m.iridescenceMap,st=O&&!!m.iridescenceThicknessMap,Je=_e&&!!m.sheenColorMap,Ze=_e&&!!m.sheenRoughnessMap,dt=!!m.specularMap,Ft=!!m.specularColorMap,rt=!!m.specularIntensityMap,pt=te&&!!m.transmissionMap,Mt=te&&!!m.thicknessMap,ir=!!m.gradientMap,rn=!!m.alphaMap,nr=m.alphaTest>0,Mi=!!m.alphaHash,gi=!!m.extensions,_n=!!P.attributes.uv1,me=!!P.attributes.uv2,Nn=!!P.attributes.uv3,an=Jn;return m.toneMapped&&(pe!==null&&pe.isXRRenderTarget!==!0||(an=n.toneMapping)),{isWebGL2:d,shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:re,defines:m.defines,customVertexShaderID:we,customFragmentShaderID:Ue,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ee,instancing:Se,instancingColor:Se&&C.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Un,map:he,matcap:Ne,envMap:F,envMapMode:F&&q.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:Y,bumpMap:se,normalMap:X,displacementMap:u&&oe,emissiveMap:Z,normalMapObjectSpace:X&&m.normalMapType===1,normalMapTangentSpace:X&&m.normalMapType===0,metalnessMap:K,roughnessMap:ne,anisotropy:ye,anisotropyMap:ie,clearcoat:Me,clearcoatMap:Ce,clearcoatNormalMap:ze,clearcoatRoughnessMap:je,iridescence:O,iridescenceMap:Be,iridescenceThicknessMap:st,sheen:_e,sheenColorMap:Je,sheenRoughnessMap:Ze,specularMap:dt,specularColorMap:Ft,specularIntensityMap:rt,transmission:te,transmissionMap:pt,thicknessMap:Mt,gradientMap:ir,opaque:m.transparent===!1&&m.blending===1,alphaMap:rn,alphaTest:nr,alphaHash:Mi,combine:m.combine,mapUv:he&&S(m.map.channel),aoMapUv:B&&S(m.aoMap.channel),lightMapUv:Y&&S(m.lightMap.channel),bumpMapUv:se&&S(m.bumpMap.channel),normalMapUv:X&&S(m.normalMap.channel),displacementMapUv:oe&&S(m.displacementMap.channel),emissiveMapUv:Z&&S(m.emissiveMap.channel),metalnessMapUv:K&&S(m.metalnessMap.channel),roughnessMapUv:ne&&S(m.roughnessMap.channel),anisotropyMapUv:ie&&S(m.anisotropyMap.channel),clearcoatMapUv:Ce&&S(m.clearcoatMap.channel),clearcoatNormalMapUv:ze&&S(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&S(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&S(m.iridescenceMap.channel),iridescenceThicknessMapUv:st&&S(m.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&S(m.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&S(m.sheenRoughnessMap.channel),specularMapUv:dt&&S(m.specularMap.channel),specularColorMapUv:Ft&&S(m.specularColorMap.channel),specularIntensityMapUv:rt&&S(m.specularIntensityMap.channel),transmissionMapUv:pt&&S(m.transmissionMap.channel),thicknessMapUv:Mt&&S(m.thicknessMap.channel),alphaMapUv:rn&&S(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(X||ye),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:_n,vertexUv2s:me,vertexUv3s:Nn,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(he||rn),fog:!!L,useFog:m.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:C.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ve,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:an,useLegacyLights:n._useLegacyLights,decodeVideoTexture:he&&m.map.isVideoTexture===!0&&zt.getTransfer(m.map.colorSpace)===Xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===xi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:gi&&m.extensions.derivatives===!0,extensionFragDepth:gi&&m.extensions.fragDepth===!0,extensionDrawBuffers:gi&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:gi&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gi&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)E.push(y),E.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)})(E,m),(function(y,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(E,m),E.push(n.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()},getUniforms:function(m){let E=_[m.type],y;if(E){let v=un[E];y=Ma.clone(v.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,E){let y;for(let v=0,C=h.length;v<C;v++){let L=h[v];if(L.cacheKey===E){y=L,++y.usedTimes;break}}return y===void 0&&(y=new _m(n,E,m,a),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let E=h.indexOf(m);h[E]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function Mm(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Sm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gu(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,h,d,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:c,groupOrder:h,renderOrder:s.renderOrder,z:d,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=c,u.groupOrder=h,u.renderOrder=s.renderOrder,u.z=d,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,h,d,p){let u=a(s,o,c,h,d,p);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,c,h,d,p){let u=a(s,o,c,h,d,p);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Sm),i.length>1&&i.sort(o||mu),r.length>1&&r.sort(o||mu)}}}function Em(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new gu,n.set(e,[r])):t>=i.length?(r=new gu,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function wm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N}}return n[e.id]=t,t}}}var Tm=0;function Am(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rm(n,e){let t=new wm,i=(function(){let c={};return{get:function(h){if(c[h.id]!==void 0)return c[h.id];let d;switch(h.type){case"DirectionalLight":case"SpotLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3}}return c[h.id]=d,d}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new N);let a=new N,s=new Et,o=new Et;return{setup:function(c,h){let d=0,p=0,u=0;for(let Q=0;Q<9;Q++)r.probe[Q].set(0,0,0);let f=0,_=0,S=0,m=0,E=0,y=0,v=0,C=0,L=0,P=0,H=0;c.sort(Am);let q=h===!0?Math.PI:1;for(let Q=0,ae=c.length;Q<ae;Q++){let k=c[Q],$=k.color,re=k.intensity,we=k.distance,Ue=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=$.r*re*q,p+=$.g*re*q,u+=$.b*re*q;else if(k.isLightProbe){for(let ve=0;ve<9;ve++)r.probe[ve].addScaledVector(k.sh.coefficients[ve],re);H++}else if(k.isDirectionalLight){let ve=t.get(k);if(ve.color.copy(k.color).multiplyScalar(k.intensity*q),k.castShadow){let pe=k.shadow,Se=i.get(k);Se.shadowBias=pe.bias,Se.shadowNormalBias=pe.normalBias,Se.shadowRadius=pe.radius,Se.shadowMapSize=pe.mapSize,r.directionalShadow[f]=Se,r.directionalShadowMap[f]=Ue,r.directionalShadowMatrix[f]=k.shadow.matrix,y++}r.directional[f]=ve,f++}else if(k.isSpotLight){let ve=t.get(k);ve.position.setFromMatrixPosition(k.matrixWorld),ve.color.copy($).multiplyScalar(re*q),ve.distance=we,ve.coneCos=Math.cos(k.angle),ve.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ve.decay=k.decay,r.spot[S]=ve;let pe=k.shadow;if(k.map&&(r.spotLightMap[L]=k.map,L++,pe.updateMatrices(k),k.castShadow&&P++),r.spotLightMatrix[S]=pe.matrix,k.castShadow){let Se=i.get(k);Se.shadowBias=pe.bias,Se.shadowNormalBias=pe.normalBias,Se.shadowRadius=pe.radius,Se.shadowMapSize=pe.mapSize,r.spotShadow[S]=Se,r.spotShadowMap[S]=Ue,C++}S++}else if(k.isRectAreaLight){let ve=t.get(k);ve.color.copy($).multiplyScalar(re),ve.halfWidth.set(.5*k.width,0,0),ve.halfHeight.set(0,.5*k.height,0),r.rectArea[m]=ve,m++}else if(k.isPointLight){let ve=t.get(k);if(ve.color.copy(k.color).multiplyScalar(k.intensity*q),ve.distance=k.distance,ve.decay=k.decay,k.castShadow){let pe=k.shadow,Se=i.get(k);Se.shadowBias=pe.bias,Se.shadowNormalBias=pe.normalBias,Se.shadowRadius=pe.radius,Se.shadowMapSize=pe.mapSize,Se.shadowCameraNear=pe.camera.near,Se.shadowCameraFar=pe.camera.far,r.pointShadow[_]=Se,r.pointShadowMap[_]=Ue,r.pointShadowMatrix[_]=k.shadow.matrix,v++}r.point[_]=ve,_++}else if(k.isHemisphereLight){let ve=t.get(k);ve.skyColor.copy(k.color).multiplyScalar(re*q),ve.groundColor.copy(k.groundColor).multiplyScalar(re*q),r.hemi[E]=ve,E++}}m>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ve.LTC_FLOAT_1,r.rectAreaLTC2=Ve.LTC_FLOAT_2):(r.rectAreaLTC1=Ve.LTC_HALF_1,r.rectAreaLTC2=Ve.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ve.LTC_FLOAT_1,r.rectAreaLTC2=Ve.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ve.LTC_HALF_1,r.rectAreaLTC2=Ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=u;let W=r.hash;W.directionalLength===f&&W.pointLength===_&&W.spotLength===S&&W.rectAreaLength===m&&W.hemiLength===E&&W.numDirectionalShadows===y&&W.numPointShadows===v&&W.numSpotShadows===C&&W.numSpotMaps===L&&W.numLightProbes===H||(r.directional.length=f,r.spot.length=S,r.rectArea.length=m,r.point.length=_,r.hemi.length=E,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=C+L-P,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=H,W.directionalLength=f,W.pointLength=_,W.spotLength=S,W.rectAreaLength=m,W.hemiLength=E,W.numDirectionalShadows=y,W.numPointShadows=v,W.numSpotShadows=C,W.numSpotMaps=L,W.numLightProbes=H,r.version=Tm++)},setupView:function(c,h){let d=0,p=0,u=0,f=0,_=0,S=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let y=c[m];if(y.isDirectionalLight){let v=r.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(S),d++}else if(y.isSpotLight){let v=r.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(S),v.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(S),u++}else if(y.isRectAreaLight){let v=r.rectArea[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(S),o.identity(),s.copy(y.matrixWorld),s.premultiply(S),o.extractRotation(s),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),f++}else if(y.isPointLight){let v=r.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(S),p++}else if(y.isHemisphereLight){let v=r.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(S),_++}}},state:r}}function vu(n,e){let t=new Rm(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function Cm(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new vu(n,e),t.set(i,[s])):r>=a.length?(s=new vu(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Oc=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pm(n,e,t){let i=new ua,r=new Re,a=new Re,s=new Nt,o=new Oc({depthPacking:3201}),c=new Nc,h={},d=t.maxTextureSize,p={[Qn]:xi,[xi]:Qn,2:2},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new ht;_.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ct(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let E=this.type;function y(P,H){let q=e.update(S);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ti(r.x,r.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(H,null,q,u,S,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(H,null,q,f,S,null)}function v(P,H,q,W){let Q=null,ae=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(ae!==void 0)Q=ae;else if(Q=q.isPointLight===!0?c:o,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){let k=Q.uuid,$=H.uuid,re=h[k];re===void 0&&(re={},h[k]=re);let we=re[$];we===void 0&&(we=Q.clone(),re[$]=we,H.addEventListener("dispose",L)),Q=we}return Q.visible=H.visible,Q.wireframe=H.wireframe,Q.side=W===Pn?H.shadowSide!==null?H.shadowSide:H.side:H.shadowSide!==null?H.shadowSide:p[H.side],Q.alphaMap=H.alphaMap,Q.alphaTest=H.alphaTest,Q.map=H.map,Q.clipShadows=H.clipShadows,Q.clippingPlanes=H.clippingPlanes,Q.clipIntersection=H.clipIntersection,Q.displacementMap=H.displacementMap,Q.displacementScale=H.displacementScale,Q.displacementBias=H.displacementBias,Q.wireframeLinewidth=H.wireframeLinewidth,Q.linewidth=H.linewidth,q.isPointLight===!0&&Q.isMeshDistanceMaterial===!0&&(n.properties.get(Q).light=q),Q}function C(P,H,q,W,Q){if(P.visible===!1)return;if(P.layers.test(H.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Q===Pn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);let k=e.update(P),$=P.material;if(Array.isArray($)){let re=k.groups;for(let we=0,Ue=re.length;we<Ue;we++){let ve=re[we],pe=$[ve.materialIndex];if(pe&&pe.visible){let Se=v(P,pe,W,Q);P.onBeforeShadow(n,P,H,q,k,Se,ve),n.renderBufferDirect(q,null,k,Se,P,ve),P.onAfterShadow(n,P,H,q,k,Se,ve)}}}else if($.visible){let re=v(P,$,W,Q);P.onBeforeShadow(n,P,H,q,k,re,null),n.renderBufferDirect(q,null,k,re,P,null),P.onAfterShadow(n,P,H,q,k,re,null)}}let ae=P.children;for(let k=0,$=ae.length;k<$;k++)C(ae[k],H,q,W,Q)}function L(P){P.target.removeEventListener("dispose",L);for(let H in h){let q=h[H],W=P.target.uuid;W in q&&(q[W].dispose(),delete q[W])}}this.render=function(P,H,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let W=n.getRenderTarget(),Q=n.getActiveCubeFace(),ae=n.getActiveMipmapLevel(),k=n.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let $=E!==Pn&&this.type===Pn,re=E===Pn&&this.type!==Pn;for(let we=0,Ue=P.length;we<Ue;we++){let ve=P[we],pe=ve.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",ve,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;r.copy(pe.mapSize);let Se=pe.getFrameExtents();if(r.multiply(Se),a.copy(pe.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/Se.x),r.x=a.x*Se.x,pe.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/Se.y),r.y=a.y*Se.y,pe.mapSize.y=a.y)),pe.map===null||$===!0||re===!0){let he=this.type!==Pn?{minFilter:wi,magFilter:wi}:{};pe.map!==null&&pe.map.dispose(),pe.map=new Ti(r.x,r.y,he),pe.map.texture.name=ve.name+".shadowMap",pe.camera.updateProjectionMatrix()}n.setRenderTarget(pe.map),n.clear();let ee=pe.getViewportCount();for(let he=0;he<ee;he++){let Ne=pe.getViewport(he);s.set(a.x*Ne.x,a.y*Ne.y,a.x*Ne.z,a.y*Ne.w),k.viewport(s),pe.updateMatrices(ve,he),i=pe.getFrustum(),C(H,q,pe.camera,ve,this.type)}pe.isPointLightShadow!==!0&&this.type===Pn&&y(pe,q),pe.needsUpdate=!1}E=this.type,m.needsUpdate=!1,n.setRenderTarget(W,Q,ae)}}function Lm(n,e,t){let i=t.isWebGL2,r=new function(){let O=!1,_e=new Nt,te=null,ie=new Nt(0,0,0,0);return{setMask:function(Ce){te===Ce||O||(n.colorMask(Ce,Ce,Ce,Ce),te=Ce)},setLocked:function(Ce){O=Ce},setClear:function(Ce,ze,je,Be,st){st===!0&&(Ce*=Be,ze*=Be,je*=Be),_e.set(Ce,ze,je,Be),ie.equals(_e)===!1&&(n.clearColor(Ce,ze,je,Be),ie.copy(_e))},reset:function(){O=!1,te=null,ie.set(-1,0,0,0)}}},a=new function(){let O=!1,_e=null,te=null,ie=null;return{setTest:function(Ce){Ce?se(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(Ce){_e===Ce||O||(n.depthMask(Ce),_e=Ce)},setFunc:function(Ce){if(te!==Ce){switch(Ce){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}te=Ce}},setLocked:function(Ce){O=Ce},setClear:function(Ce){ie!==Ce&&(n.clearDepth(Ce),ie=Ce)},reset:function(){O=!1,_e=null,te=null,ie=null}}},s=new function(){let O=!1,_e=null,te=null,ie=null,Ce=null,ze=null,je=null,Be=null,st=null;return{setTest:function(Je){O||(Je?se(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(Je){_e===Je||O||(n.stencilMask(Je),_e=Je)},setFunc:function(Je,Ze,dt){te===Je&&ie===Ze&&Ce===dt||(n.stencilFunc(Je,Ze,dt),te=Je,ie=Ze,Ce=dt)},setOp:function(Je,Ze,dt){ze===Je&&je===Ze&&Be===dt||(n.stencilOp(Je,Ze,dt),ze=Je,je=Ze,Be=dt)},setLocked:function(Je){O=Je},setClear:function(Je){st!==Je&&(n.clearStencil(Je),st=Je)},reset:function(){O=!1,_e=null,te=null,ie=null,Ce=null,ze=null,je=null,Be=null,st=null}}},o=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,u=[],f=null,_=!1,S=null,m=null,E=null,y=null,v=null,C=null,L=null,P=new Xe(0,0,0),H=0,q=!1,W=null,Q=null,ae=null,k=null,$=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),we=!1,Ue=0,ve=n.getParameter(n.VERSION);ve.indexOf("WebGL")!==-1?(Ue=parseFloat(/^WebGL (\d)/.exec(ve)[1]),we=Ue>=1):ve.indexOf("OpenGL ES")!==-1&&(Ue=parseFloat(/^OpenGL ES (\d)/.exec(ve)[1]),we=Ue>=2);let pe=null,Se={},ee=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Ne=new Nt().fromArray(ee),F=new Nt().fromArray(he);function B(O,_e,te,ie){let Ce=new Uint8Array(4),ze=n.createTexture();n.bindTexture(O,ze),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<te;je++)!i||O!==n.TEXTURE_3D&&O!==n.TEXTURE_2D_ARRAY?n.texImage2D(_e+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage3D(_e,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return ze}let Y={};function se(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function X(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}Y[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Y[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),se(n.DEPTH_TEST),a.setFunc(3),ne(!1),ye(1),se(n.CULL_FACE),K(0);let oe={[fr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)oe[103]=n.MIN,oe[104]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(oe[103]=O.MIN_EXT,oe[104]=O.MAX_EXT)}let Z={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[gc]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function K(O,_e,te,ie,Ce,ze,je,Be,st,Je){if(O!==0){if(_===!1&&(se(n.BLEND),_=!0),O===5)Ce=Ce||_e,ze=ze||te,je=je||ie,_e===m&&Ce===v||(n.blendEquationSeparate(oe[_e],oe[Ce]),m=_e,v=Ce),te===E&&ie===y&&ze===C&&je===L||(n.blendFuncSeparate(Z[te],Z[ie],Z[ze],Z[je]),E=te,y=ie,C=ze,L=je),Be.equals(P)!==!1&&st===H||(n.blendColor(Be.r,Be.g,Be.b,st),P.copy(Be),H=st),S=O,q=!1;else if(O!==S||Je!==q){if(m===fr&&v===fr||(n.blendEquation(n.FUNC_ADD),m=fr,v=fr),Je)switch(O){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}else switch(O){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}E=null,y=null,C=null,L=null,P.set(0,0,0),H=0,S=O,q=Je}}else _===!0&&(X(n.BLEND),_=!1)}function ne(O){W!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),W=O)}function ye(O){O!==0?(se(n.CULL_FACE),O!==Q&&(O===1?n.cullFace(n.BACK):O===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),Q=O}function Me(O,_e,te){O?(se(n.POLYGON_OFFSET_FILL),k===_e&&$===te||(n.polygonOffset(_e,te),k=_e,$=te)):X(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:se,disable:X,bindFramebuffer:function(O,_e){return d[O]!==_e&&(n.bindFramebuffer(O,_e),d[O]=_e,i&&(O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_e),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_e)),!0)},drawBuffers:function(O,_e){let te=u,ie=!1;if(O)if(te=p.get(_e),te===void 0&&(te=[],p.set(_e,te)),O.isWebGLMultipleRenderTargets){let Ce=O.texture;if(te.length!==Ce.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,je=Ce.length;ze<je;ze++)te[ze]=n.COLOR_ATTACHMENT0+ze;te.length=Ce.length,ie=!0}}else te[0]!==n.COLOR_ATTACHMENT0&&(te[0]=n.COLOR_ATTACHMENT0,ie=!0);else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&(t.isWebGL2?n.drawBuffers(te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(te))},useProgram:function(O){return f!==O&&(n.useProgram(O),f=O,!0)},setBlending:K,setMaterial:function(O,_e){O.side===2?X(n.CULL_FACE):se(n.CULL_FACE);let te=O.side===xi;_e&&(te=!te),ne(te),O.blending===1&&O.transparent===!1?K(0):K(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ie=O.stencilWrite;s.setTest(ie),ie&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:ye,setLineWidth:function(O){O!==ae&&(we&&n.lineWidth(O),ae=O)},setPolygonOffset:Me,setScissorTest:function(O){O?se(n.SCISSOR_TEST):X(n.SCISSOR_TEST)},activeTexture:function(O){O===void 0&&(O=n.TEXTURE0+re-1),pe!==O&&(n.activeTexture(O),pe=O)},bindTexture:function(O,_e,te){te===void 0&&(te=pe===null?n.TEXTURE0+re-1:pe);let ie=Se[te];ie===void 0&&(ie={type:void 0,texture:void 0},Se[te]=ie),ie.type===O&&ie.texture===_e||(pe!==te&&(n.activeTexture(te),pe=te),n.bindTexture(O,_e||Y[O]),ie.type=O,ie.texture=_e)},unbindTexture:function(){let O=Se[pe];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},updateUBOMapping:function(O,_e){let te=c.get(_e);te===void 0&&(te=new WeakMap,c.set(_e,te));let ie=te.get(O);ie===void 0&&(ie=n.getUniformBlockIndex(_e,O.name),te.set(O,ie))},uniformBlockBinding:function(O,_e){let te=c.get(_e).get(O);o.get(_e)!==te&&(n.uniformBlockBinding(_e,te,O.__bindingPointIndex),o.set(_e,te))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},scissor:function(O){Ne.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ne.copy(O))},viewport:function(O){F.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),F.copy(O))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pe=null,Se={},d={},p=new WeakMap,u=[],f=null,_=!1,S=null,m=null,E=null,y=null,v=null,C=null,L=null,P=new Xe(0,0,0),H=0,q=!1,W=null,Q=null,ae=null,k=null,$=null,Ne.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function Im(n,e,t,i,r,a,s){let o=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,B){return f?new OffscreenCanvas(F,B):Ao("canvas")}function S(F,B,Y,se){let X=1;if((F.width>se||F.height>se)&&(X=se/Math.max(F.width,F.height)),X<1||B===!0){if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let oe=B?To:Math.floor,Z=oe(X*F.width),K=oe(X*F.height);p===void 0&&(p=_(Z,K));let ne=Y?_(Z,K):p;return ne.width=Z,ne.height=K,ne.getContext("2d").drawImage(F,0,0,Z,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Z+"x"+K+")."),ne}return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F}return F}function m(F){return Ec(F.width)&&Ec(F.height)}function E(F,B){return F.generateMipmaps&&B&&F.minFilter!==wi&&F.minFilter!==Bi}function y(F){n.generateMipmap(F)}function v(F,B,Y,se,X=!1){if(o===!1)return B;if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let oe=B;if(B===n.RED&&(Y===n.FLOAT&&(oe=n.R32F),Y===n.HALF_FLOAT&&(oe=n.R16F),Y===n.UNSIGNED_BYTE&&(oe=n.R8)),B===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.R8UI),Y===n.UNSIGNED_SHORT&&(oe=n.R16UI),Y===n.UNSIGNED_INT&&(oe=n.R32UI),Y===n.BYTE&&(oe=n.R8I),Y===n.SHORT&&(oe=n.R16I),Y===n.INT&&(oe=n.R32I)),B===n.RG&&(Y===n.FLOAT&&(oe=n.RG32F),Y===n.HALF_FLOAT&&(oe=n.RG16F),Y===n.UNSIGNED_BYTE&&(oe=n.RG8)),B===n.RGBA){let Z=X?Mo:zt.getTransfer(se);Y===n.FLOAT&&(oe=n.RGBA32F),Y===n.HALF_FLOAT&&(oe=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(oe=Z===Xt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return oe!==n.R16F&&oe!==n.R32F&&oe!==n.RG16F&&oe!==n.RG32F&&oe!==n.RGBA16F&&oe!==n.RGBA32F||e.get("EXT_color_buffer_float"),oe}function C(F,B,Y){return E(F,Y)===!0||F.isFramebufferTexture&&F.minFilter!==wi&&F.minFilter!==Bi?Math.log2(Math.max(B.width,B.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?B.mipmaps.length:1}function L(F){return F===wi||F===rd||F===Il?n.NEAREST:n.LINEAR}function P(F){let B=F.target;B.removeEventListener("dispose",P),(function(Y){let se=i.get(Y);if(se.__webglInit===void 0)return;let X=Y.source,oe=u.get(X);if(oe){let Z=oe[se.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&q(Y),Object.keys(oe).length===0&&u.delete(X)}i.remove(Y)})(B),B.isVideoTexture&&d.delete(B)}function H(F){let B=F.target;B.removeEventListener("dispose",H),(function(Y){let se=Y.texture,X=i.get(Y),oe=i.get(se);if(oe.__webglTexture!==void 0&&(n.deleteTexture(oe.__webglTexture),s.memory.textures--),Y.depthTexture&&Y.depthTexture.dispose(),Y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(X.__webglFramebuffer[Z]))for(let K=0;K<X.__webglFramebuffer[Z].length;K++)n.deleteFramebuffer(X.__webglFramebuffer[Z][K]);else n.deleteFramebuffer(X.__webglFramebuffer[Z]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[Z])}else{if(Array.isArray(X.__webglFramebuffer))for(let Z=0;Z<X.__webglFramebuffer.length;Z++)n.deleteFramebuffer(X.__webglFramebuffer[Z]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let Z=0;Z<X.__webglColorRenderbuffer.length;Z++)X.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[Z]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(Y.isWebGLMultipleRenderTargets)for(let Z=0,K=se.length;Z<K;Z++){let ne=i.get(se[Z]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),s.memory.textures--),i.remove(se[Z])}i.remove(se),i.remove(Y)})(B)}function q(F){let B=i.get(F);n.deleteTexture(B.__webglTexture);let Y=F.source;delete u.get(Y)[B.__cacheKey],s.memory.textures--}let W=0;function Q(F,B){let Y=i.get(F);if(F.isVideoTexture&&(function(se){let X=s.render.frame;d.get(se)!==X&&(d.set(se,X),se.update())})(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let se=F.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(se.complete!==!1)return void Ue(Y,F,B);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+B)}let ae={[ns]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},k={[wi]:n.NEAREST,[rd]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[Bi]:n.LINEAR,[Wp]:n.LINEAR_MIPMAP_NEAREST,[sa]:n.LINEAR_MIPMAP_LINEAR},$={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function re(F,B,Y){if(Y?(n.texParameteri(F,n.TEXTURE_WRAP_S,ae[B.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ae[B.wrapT]),F!==n.TEXTURE_3D&&F!==n.TEXTURE_2D_ARRAY||n.texParameteri(F,n.TEXTURE_WRAP_R,ae[B.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,k[B.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,k[B.minFilter])):(n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),F!==n.TEXTURE_3D&&F!==n.TEXTURE_2D_ARRAY||n.texParameteri(F,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),B.wrapS===In&&B.wrapT===In||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(F,n.TEXTURE_MAG_FILTER,L(B.magFilter)),n.texParameteri(F,n.TEXTURE_MIN_FILTER,L(B.minFilter)),B.minFilter!==wi&&B.minFilter!==Bi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),B.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,$[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(B.magFilter===wi||B.minFilter!==Il&&B.minFilter!==sa||B.type===qn&&e.has("OES_texture_float_linear")===!1||o===!1&&B.type===$i&&e.has("OES_texture_half_float_linear")===!1)return;(B.anisotropy>1||i.get(B).__currentAnisotropy)&&(n.texParameterf(F,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,r.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy)}}function we(F,B){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,B.addEventListener("dispose",P));let se=B.source,X=u.get(se);X===void 0&&(X={},u.set(se,X));let oe=(function(Z){let K=[];return K.push(Z.wrapS),K.push(Z.wrapT),K.push(Z.wrapR||0),K.push(Z.magFilter),K.push(Z.minFilter),K.push(Z.anisotropy),K.push(Z.internalFormat),K.push(Z.format),K.push(Z.type),K.push(Z.generateMipmaps),K.push(Z.premultiplyAlpha),K.push(Z.flipY),K.push(Z.unpackAlignment),K.push(Z.colorSpace),K.join()})(B);if(oe!==F.__cacheKey){X[oe]===void 0&&(X[oe]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),X[oe].usedTimes++;let Z=X[F.__cacheKey];Z!==void 0&&(X[F.__cacheKey].usedTimes--,Z.usedTimes===0&&q(B)),F.__cacheKey=oe,F.__webglTexture=X[oe].texture}return Y}function Ue(F,B,Y){let se=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(se=n.TEXTURE_3D);let X=we(F,B),oe=B.source;t.bindTexture(se,F.__webglTexture,n.TEXTURE0+Y);let Z=i.get(oe);if(oe.version!==Z.__version||X===!0){t.activeTexture(n.TEXTURE0+Y);let K=zt.getPrimaries(zt.workingColorSpace),ne=B.colorSpace===fn?null:zt.getPrimaries(B.colorSpace),ye=B.colorSpace===fn||K===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Me=(function(Ze){return!o&&(Ze.wrapS!==In||Ze.wrapT!==In||Ze.minFilter!==wi&&Ze.minFilter!==Bi)})(B)&&m(B.image)===!1,O=S(B.image,Me,!1,r.maxTextureSize);O=Ne(B,O);let _e=m(O)||o,te=a.convert(B.format,B.colorSpace),ie,Ce=a.convert(B.type),ze=v(B.internalFormat,te,Ce,B.colorSpace,B.isVideoTexture);re(se,B,_e);let je=B.mipmaps,Be=o&&B.isVideoTexture!==!0&&ze!==Zu,st=Z.__version===void 0||X===!0,Je=C(B,O,_e);if(B.isDepthTexture)ze=n.DEPTH_COMPONENT,o?ze=B.type===qn?n.DEPTH_COMPONENT32F:B.type===Yn?n.DEPTH_COMPONENT24:B.type===yr?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:B.type===qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),B.format===_r&&ze===n.DEPTH_COMPONENT&&B.type!==bh&&B.type!==Yn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),B.type=Yn,Ce=a.convert(B.type)),B.format===oa&&ze===n.DEPTH_COMPONENT&&(ze=n.DEPTH_STENCIL,B.type!==yr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),B.type=yr,Ce=a.convert(B.type))),st&&(Be?t.texStorage2D(n.TEXTURE_2D,1,ze,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,ze,O.width,O.height,0,te,Ce,null));else if(B.isDataTexture)if(je.length>0&&_e){Be&&st&&t.texStorage2D(n.TEXTURE_2D,Je,ze,je[0].width,je[0].height);for(let Ze=0,dt=je.length;Ze<dt;Ze++)ie=je[Ze],Be?t.texSubImage2D(n.TEXTURE_2D,Ze,0,0,ie.width,ie.height,te,Ce,ie.data):t.texImage2D(n.TEXTURE_2D,Ze,ze,ie.width,ie.height,0,te,Ce,ie.data);B.generateMipmaps=!1}else Be?(st&&t.texStorage2D(n.TEXTURE_2D,Je,ze,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,O.width,O.height,te,Ce,O.data)):t.texImage2D(n.TEXTURE_2D,0,ze,O.width,O.height,0,te,Ce,O.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Be&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ze,je[0].width,je[0].height,O.depth);for(let Ze=0,dt=je.length;Ze<dt;Ze++)ie=je[Ze],B.format!==pn?te!==null?Be?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ze,0,0,0,ie.width,ie.height,O.depth,te,ie.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ze,ze,ie.width,ie.height,O.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ze,0,0,0,ie.width,ie.height,O.depth,te,Ce,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ze,ze,ie.width,ie.height,O.depth,0,te,Ce,ie.data)}else{Be&&st&&t.texStorage2D(n.TEXTURE_2D,Je,ze,je[0].width,je[0].height);for(let Ze=0,dt=je.length;Ze<dt;Ze++)ie=je[Ze],B.format!==pn?te!==null?Be?t.compressedTexSubImage2D(n.TEXTURE_2D,Ze,0,0,ie.width,ie.height,te,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Ze,ze,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?t.texSubImage2D(n.TEXTURE_2D,Ze,0,0,ie.width,ie.height,te,Ce,ie.data):t.texImage2D(n.TEXTURE_2D,Ze,ze,ie.width,ie.height,0,te,Ce,ie.data)}else if(B.isDataArrayTexture)Be?(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,ze,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,te,Ce,O.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,O.width,O.height,O.depth,0,te,Ce,O.data);else if(B.isData3DTexture)Be?(st&&t.texStorage3D(n.TEXTURE_3D,Je,ze,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,te,Ce,O.data)):t.texImage3D(n.TEXTURE_3D,0,ze,O.width,O.height,O.depth,0,te,Ce,O.data);else if(B.isFramebufferTexture){if(st)if(Be)t.texStorage2D(n.TEXTURE_2D,Je,ze,O.width,O.height);else{let Ze=O.width,dt=O.height;for(let Ft=0;Ft<Je;Ft++)t.texImage2D(n.TEXTURE_2D,Ft,ze,Ze,dt,0,te,Ce,null),Ze>>=1,dt>>=1}}else if(je.length>0&&_e){Be&&st&&t.texStorage2D(n.TEXTURE_2D,Je,ze,je[0].width,je[0].height);for(let Ze=0,dt=je.length;Ze<dt;Ze++)ie=je[Ze],Be?t.texSubImage2D(n.TEXTURE_2D,Ze,0,0,te,Ce,ie):t.texImage2D(n.TEXTURE_2D,Ze,ze,te,Ce,ie);B.generateMipmaps=!1}else Be?(st&&t.texStorage2D(n.TEXTURE_2D,Je,ze,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,Ce,O)):t.texImage2D(n.TEXTURE_2D,0,ze,te,Ce,O);E(B,_e)&&y(se),Z.__version=oe.version,B.onUpdate&&B.onUpdate(B)}F.__version=B.version}function ve(F,B,Y,se,X,oe){let Z=a.convert(Y.format,Y.colorSpace),K=a.convert(Y.type),ne=v(Y.internalFormat,Z,K,Y.colorSpace);if(!i.get(B).__hasExternalTextures){let ye=Math.max(1,B.width>>oe),Me=Math.max(1,B.height>>oe);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,oe,ne,ye,Me,B.depth,0,Z,K,null):t.texImage2D(X,oe,ne,ye,Me,0,Z,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),he(B)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,X,i.get(Y).__webglTexture,0,ee(B)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,X,i.get(Y).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(F,B,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),B.depthBuffer&&!B.stencilBuffer){let se=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Y||he(B)){let X=B.depthTexture;X&&X.isDepthTexture&&(X.type===qn?se=n.DEPTH_COMPONENT32F:X.type===Yn&&(se=n.DEPTH_COMPONENT24));let oe=ee(B);he(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,se,B.width,B.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,se,B.width,B.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,B.width,B.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,F)}else if(B.depthBuffer&&B.stencilBuffer){let se=ee(B);Y&&he(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,B.width,B.height):he(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,F)}else{let se=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let X=0;X<se.length;X++){let oe=se[X],Z=a.convert(oe.format,oe.colorSpace),K=a.convert(oe.type),ne=v(oe.internalFormat,Z,K,oe.colorSpace),ye=ee(B);Y&&he(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ne,B.width,B.height):he(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ne,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,ne,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(F){let B=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!B.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");(function(se,X){if(X&&X.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,se),!X.depthTexture||!X.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(X.depthTexture).__webglTexture&&X.depthTexture.image.width===X.width&&X.depthTexture.image.height===X.height||(X.depthTexture.image.width=X.width,X.depthTexture.image.height=X.height,X.depthTexture.needsUpdate=!0),Q(X.depthTexture,0);let oe=i.get(X.depthTexture).__webglTexture,Z=ee(X);if(X.depthTexture.format===_r)he(X)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else{if(X.depthTexture.format!==oa)throw new Error("Unknown depthTexture format");he(X)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0)}})(B.__webglFramebuffer,F)}else if(Y){B.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[se]),B.__webglDepthbuffer[se]=n.createRenderbuffer(),pe(B.__webglDepthbuffer[se],F,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer=n.createRenderbuffer(),pe(B.__webglDepthbuffer,F,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(F){return Math.min(r.maxSamples,F.samples)}function he(F){let B=i.get(F);return o&&F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Ne(F,B){let Y=F.colorSpace,se=F.format,X=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===Mc||Y!==Un&&Y!==fn&&(zt.getTransfer(Y)===Xt?o===!1?e.has("EXT_sRGB")===!0&&se===pn?(F.format=Mc,F.minFilter=Bi,F.generateMipmaps=!1):B=Ro.sRGBToLinear(B):se===pn&&X===vr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),B}this.allocateTextureUnit=function(){let F=W;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),W+=1,F},this.resetTextureUnits=function(){W=0},this.setTexture2D=Q,this.setTexture2DArray=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?Ue(Y,F,B):t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+B)},this.setTexture3D=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?Ue(Y,F,B):t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+B)},this.setTextureCube=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?(function(se,X,oe){if(X.image.length!==6)return;let Z=we(se,X),K=X.source;t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+oe);let ne=i.get(K);if(K.version!==ne.__version||Z===!0){t.activeTexture(n.TEXTURE0+oe);let ye=zt.getPrimaries(zt.workingColorSpace),Me=X.colorSpace===fn?null:zt.getPrimaries(X.colorSpace),O=X.colorSpace===fn||ye===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,X.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,X.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let _e=X.isCompressedTexture||X.image[0].isCompressedTexture,te=X.image[0]&&X.image[0].isDataTexture,ie=[];for(let rt=0;rt<6;rt++)ie[rt]=_e||te?te?X.image[rt].image:X.image[rt]:S(X.image[rt],!1,!0,r.maxCubemapSize),ie[rt]=Ne(X,ie[rt]);let Ce=ie[0],ze=m(Ce)||o,je=a.convert(X.format,X.colorSpace),Be=a.convert(X.type),st=v(X.internalFormat,je,Be,X.colorSpace),Je=o&&X.isVideoTexture!==!0,Ze=ne.__version===void 0||Z===!0,dt,Ft=C(X,Ce,ze);if(re(n.TEXTURE_CUBE_MAP,X,ze),_e){Je&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,st,Ce.width,Ce.height);for(let rt=0;rt<6;rt++){dt=ie[rt].mipmaps;for(let pt=0;pt<dt.length;pt++){let Mt=dt[pt];X.format!==pn?je!==null?Je?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt,0,0,Mt.width,Mt.height,je,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt,st,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt,0,0,Mt.width,Mt.height,je,Be,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt,st,Mt.width,Mt.height,0,je,Be,Mt.data)}}}else{dt=X.mipmaps,Je&&Ze&&(dt.length>0&&Ft++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,st,ie[0].width,ie[0].height));for(let rt=0;rt<6;rt++)if(te){Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ie[rt].width,ie[rt].height,je,Be,ie[rt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,st,ie[rt].width,ie[rt].height,0,je,Be,ie[rt].data);for(let pt=0;pt<dt.length;pt++){let Mt=dt[pt].image[rt].image;Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt+1,0,0,Mt.width,Mt.height,je,Be,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt+1,st,Mt.width,Mt.height,0,je,Be,Mt.data)}}else{Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,je,Be,ie[rt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,st,je,Be,ie[rt]);for(let pt=0;pt<dt.length;pt++){let Mt=dt[pt];Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt+1,0,0,je,Be,Mt.image[rt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt+1,st,je,Be,Mt.image[rt])}}}E(X,ze)&&y(n.TEXTURE_CUBE_MAP),ne.__version=K.version,X.onUpdate&&X.onUpdate(X)}se.__version=X.version})(Y,F,B):t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+B)},this.rebindTextures=function(F,B,Y){let se=i.get(F);B!==void 0&&ve(se.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Se(F)},this.setupRenderTarget=function(F){let B=F.texture,Y=i.get(F),se=i.get(B);F.addEventListener("dispose",H),F.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=B.version,s.memory.textures++);let X=F.isWebGLCubeRenderTarget===!0,oe=F.isWebGLMultipleRenderTargets===!0,Z=m(F)||o;if(X){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(o&&B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let ne=0;ne<B.mipmaps.length;ne++)Y.__webglFramebuffer[K][ne]=n.createFramebuffer()}else Y.__webglFramebuffer[K]=n.createFramebuffer()}else{if(o&&B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<B.mipmaps.length;K++)Y.__webglFramebuffer[K]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(oe)if(r.drawBuffers){let K=F.texture;for(let ne=0,ye=K.length;ne<ye;ne++){let Me=i.get(K[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&F.samples>0&&he(F)===!1){let K=oe?B:[B];Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<K.length;ne++){let ye=K[ne];Y.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let Me=a.convert(ye.format,ye.colorSpace),O=a.convert(ye.type),_e=v(ye.internalFormat,Me,O,ye.colorSpace,F.isXRRenderTarget===!0),te=ee(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,_e,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(Y.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),re(n.TEXTURE_CUBE_MAP,B,Z);for(let K=0;K<6;K++)if(o&&B.mipmaps&&B.mipmaps.length>0)for(let ne=0;ne<B.mipmaps.length;ne++)ve(Y.__webglFramebuffer[K][ne],F,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne);else ve(Y.__webglFramebuffer[K],F,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(B,Z)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let K=F.texture;for(let ne=0,ye=K.length;ne<ye;ne++){let Me=K[ne],O=i.get(Me);t.bindTexture(n.TEXTURE_2D,O.__webglTexture),re(n.TEXTURE_2D,Me,Z),ve(Y.__webglFramebuffer,F,Me,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,0),E(Me,Z)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(o?K=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(K,se.__webglTexture),re(K,B,Z),o&&B.mipmaps&&B.mipmaps.length>0)for(let ne=0;ne<B.mipmaps.length;ne++)ve(Y.__webglFramebuffer[ne],F,B,n.COLOR_ATTACHMENT0,K,ne);else ve(Y.__webglFramebuffer,F,B,n.COLOR_ATTACHMENT0,K,0);E(B,Z)&&y(K),t.unbindTexture()}F.depthBuffer&&Se(F)},this.updateRenderTargetMipmap=function(F){let B=m(F)||o,Y=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let se=0,X=Y.length;se<X;se++){let oe=Y[se];if(E(oe,B)){let Z=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,K=i.get(oe).__webglTexture;t.bindTexture(Z,K),y(Z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(F){if(o&&F.samples>0&&he(F)===!1){let B=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],Y=F.width,se=F.height,X=n.COLOR_BUFFER_BIT,oe=[],Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(F),ne=F.isWebGLMultipleRenderTargets===!0;if(ne)for(let ye=0;ye<B.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ye=0;ye<B.length;ye++){oe.push(n.COLOR_ATTACHMENT0+ye),F.depthBuffer&&oe.push(Z);let Me=K.__ignoreDepthValues!==void 0&&K.__ignoreDepthValues;if(Me===!1&&(F.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),ne&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[ye]),Me===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Z]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])),ne){let O=i.get(B[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,se,0,0,Y,se,X,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<B.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,K.__webglColorRenderbuffer[ye]);let Me=i.get(B[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=he}function Um(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,o=zt.getTransfer(a);if(r===vr)return n.UNSIGNED_BYTE;if(r===Wu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===bh)return n.UNSIGNED_SHORT;if(r===Vu)return n.INT;if(r===Yn)return n.UNSIGNED_INT;if(r===qn)return n.FLOAT;if(r===$i)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===pn)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===_r)return n.DEPTH_COMPONENT;if(r===oa)return n.DEPTH_STENCIL;if(r===Mc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===ju)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===Yu)return n.RG_INTEGER;if(r===qu)return n.RGBA_INTEGER;if(r===Ul||r===Dl||r===Ol||r===Nl)if(o===Xt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===Ul)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===Ul)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===ad||r===sd||r===od||r===ld){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===ad)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===od)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ld)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Zu)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cd||r===hd){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===cd)return o===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===hd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===dd||r===ud||r===pd||r===fd||r===md||r===gd||r===vd||r===yd||r===_d||r===xd||r===bd||r===Md||r===Sd||r===Ed){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===dd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ud)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===md)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_d)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Md)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Sd)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ed)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Bl||r===wd||r===Td){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Bl)return o===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Ad||r===Rd||r===Cd){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Bl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===yr?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Bc=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){s=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),E=this._getHandJoint(h,S);m!==null&&(E.matrix.fromArray(m.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=m.radius),E.visible=m!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=d.position.distanceTo(p.position),f=.02,_=.005;h.inputState.pinching&&u>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fc=class extends $n{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,h=null,d=null,p=null,u=null,f=null,_=null,S=t.getContextAttributes(),m=null,E=null,y=[],v=[],C=new Re,L=null,P=new mi;P.layers.enable(1),P.viewport=new Nt;let H=new mi;H.layers.enable(2),H.viewport=new Nt;let q=[P,H],W=new Bc;W.layers.enable(1),W.layers.enable(2);let Q=null,ae=null;function k(ee){let he=v.indexOf(ee.inputSource);if(he===-1)return;let Ne=y[he];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,h||s),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function $(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",re);for(let ee=0;ee<y.length;ee++){let he=v[ee];he!==null&&(v[ee]=null,y[ee].disconnect(he))}Q=null,ae=null,e.setRenderTarget(m),f=null,u=null,p=null,r=null,E=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function re(ee){for(let he=0;he<ee.removed.length;he++){let Ne=ee.removed[he],F=v.indexOf(Ne);F>=0&&(v[F]=null,y[F].disconnect(Ne))}for(let he=0;he<ee.added.length;he++){let Ne=ee.added[he],F=v.indexOf(Ne);if(F===-1){for(let Y=0;Y<y.length;Y++){if(Y>=v.length){v.push(Ne),F=Y;break}if(v[Y]===null){v[Y]=Ne,F=Y;break}}if(F===-1)break}let B=y[F];B&&B.connect(Ne)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=y[ee];return he===void 0&&(he=new $a,y[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=y[ee];return he===void 0&&(he=new $a,y[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=y[ee];return he===void 0&&(he=new $a,y[ee]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",$),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:r.renderState.layers!==void 0||S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ti(f.framebufferWidth,f.framebufferHeight,{format:pn,type:vr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let he=null,Ne=null,F=null;S.depth&&(F=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=S.stencil?oa:_r,Ne=S.stencil?yr:Yn);let B={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(B),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Ti(u.textureWidth,u.textureHeight,{format:pn,type:vr,depthTexture:new No(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0}),e.properties.get(E).__ignoreDepthValues=u.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,s=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let we=new N,Ue=new N;function ve(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;W.near=H.near=P.near=ee.near,W.far=H.far=P.far=ee.far,Q===W.near&&ae===W.far||(r.updateRenderState({depthNear:W.near,depthFar:W.far}),Q=W.near,ae=W.far);let he=ee.parent,Ne=W.cameras;ve(W,he);for(let F=0;F<Ne.length;F++)ve(Ne[F],he);Ne.length===2?(function(F,B,Y){we.setFromMatrixPosition(B.matrixWorld),Ue.setFromMatrixPosition(Y.matrixWorld);let se=we.distanceTo(Ue),X=B.projectionMatrix.elements,oe=Y.projectionMatrix.elements,Z=X[14]/(X[10]-1),K=X[14]/(X[10]+1),ne=(X[9]+1)/X[5],ye=(X[9]-1)/X[5],Me=(X[8]-1)/X[0],O=(oe[8]+1)/oe[0],_e=Z*Me,te=Z*O,ie=se/(-Me+O),Ce=ie*-Me;B.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ce),F.translateZ(ie),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let ze=Z+ie,je=K+ie,Be=_e-Ce,st=te+(se-Ce),Je=ne*K/je*ze,Ze=ye*K/je*ze;F.projectionMatrix.makePerspective(Be,st,Je,Ze,ze,je),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()})(W,P,H):W.projectionMatrix.copy(P.projectionMatrix),(function(F,B,Y){Y===null?F.matrix.copy(B.matrixWorld):(F.matrix.copy(Y.matrixWorld),F.matrix.invert(),F.matrix.multiply(B.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(B.projectionMatrix),F.projectionMatrixInverse.copy(B.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=2*ca*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)})(ee,W,he)},this.getCamera=function(){return W},this.getFoveation=function(){if(u!==null||f!==null)return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)};let pe=null,Se=new ep;Se.setAnimationLoop((function(ee,he){if(d=he.getViewerPose(h||s),_=he,d!==null){let Ne=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let F=!1;Ne.length!==W.cameras.length&&(W.cameras.length=0,F=!0);for(let B=0;B<Ne.length;B++){let Y=Ne[B],se=null;if(f!==null)se=f.getViewport(Y);else{let oe=p.getViewSubImage(u,Y);se=oe.viewport,B===0&&(e.setRenderTargetTextures(E,oe.colorTexture,u.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(E))}let X=q[B];X===void 0&&(X=new mi,X.layers.enable(B),X.viewport=new Nt,q[B]=X),X.matrix.fromArray(Y.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Y.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(se.x,se.y,se.width,se.height),B===0&&(W.matrix.copy(X.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),F===!0&&W.cameras.push(X)}}for(let Ne=0;Ne<y.length;Ne++){let F=v[Ne],B=y[Ne];F!==null&&B!==void 0&&B.update(F,he,h||s)}pe&&pe(ee,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),_=null})),this.setAnimationLoop=function(ee){pe=ee},this.dispose=function(){}}};function Om(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===xi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===xi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,$u(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,h.roughnessMapTransform)),e.get(d).envMap&&(h.envMapIntensity.value=d.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(h,d,p){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xi&&h.clearcoatNormalScale.value.negate())),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,h.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(h,d){d.matcap&&(h.matcap.value=d.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(h,d){let p=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale})(r,a)):a.isPointsMaterial?(function(h,d,p,u){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*p,h.scale.value=.5*u,d.map&&(h.map.value=d.map,t(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Nm(n,e,t,i){let r={},a={},s=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(p,u,f,_){let S=p.value,m=u+"_"+f;if(_[m]===void 0)return _[m]=typeof S=="number"||typeof S=="boolean"?S:S.clone(),!0;{let E=_[m];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return _[m]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function h(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function d(p){let u=p.target;u.removeEventListener("dispose",d);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let f=u.program;i.uniformBlockBinding(p,f)},update:function(p,u){let f=r[p.id];f===void 0&&((function(m){let E=m.uniforms,y=0,v=16;for(let L=0,P=E.length;L<P;L++){let H=Array.isArray(E[L])?E[L]:[E[L]];for(let q=0,W=H.length;q<W;q++){let Q=H[q],ae=Array.isArray(Q.value)?Q.value:[Q.value];for(let k=0,$=ae.length;k<$;k++){let re=h(ae[k]),we=y%v;we!==0&&v-we<re.boundary&&(y+=v-we),Q.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=y,y+=re.storage}}}let C=y%v;C>0&&(y+=v-C),m.__size=y,m.__cache={}})(p),f=(function(m){let E=(function(){for(let L=0;L<o;L++)if(s.indexOf(L)===-1)return s.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=E;let y=n.createBuffer(),v=m.__size,C=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y})(p),r[p.id]=f,p.addEventListener("dispose",d));let _=u.program;i.updateUBOMapping(p,_);let S=e.render.frame;a[p.id]!==S&&((function(m){let E=r[m.id],y=m.uniforms,v=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,L=y.length;C<L;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let H=0,q=P.length;H<q;H++){let W=P[H];if(c(W,C,H,v)===!0){let Q=W.__offset,ae=Array.isArray(W.value)?W.value:[W.value],k=0;for(let $=0;$<ae.length;$++){let re=ae[$],we=h(re);typeof re=="number"||typeof re=="boolean"?(W.__data[0]=re,n.bufferSubData(n.UNIFORM_BUFFER,Q+k,W.__data)):re.isMatrix3?(W.__data[0]=re.elements[0],W.__data[1]=re.elements[1],W.__data[2]=re.elements[2],W.__data[3]=0,W.__data[4]=re.elements[3],W.__data[5]=re.elements[4],W.__data[6]=re.elements[5],W.__data[7]=0,W.__data[8]=re.elements[6],W.__data[9]=re.elements[7],W.__data[10]=re.elements[8],W.__data[11]=0):(re.toArray(W.__data,k),k+=we.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,W.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=S)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var as=class{constructor(e={}){let{canvas:t=Xp(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let f=new Uint32Array(4),_=new Int32Array(4),S=null,m=null,E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this._useLegacyLights=!1,this.toneMapping=Jn,this.toneMappingExposure=1;let v=this,C=!1,L=0,P=0,H=null,q=-1,W=null,Q=new Nt,ae=new Nt,k=null,$=new Xe(0),re=0,we=t.width,Ue=t.height,ve=1,pe=null,Se=null,ee=new Nt(0,0,we,Ue),he=new Nt(0,0,we,Ue),Ne=!1,F=new ua,B=!1,Y=!1,se=null,X=new Et,oe=new Re,Z=new N,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return H===null?ve:1}let ye,Me,O,_e,te,ie,Ce,ze,je,Be,st,Je,Ze,dt,Ft,rt,pt,Mt,ir,rn,nr,Mi,gi,_n,me=i;function Nn(z,ue){for(let xe=0;xe<z.length;xe++){let Pe=z[xe],Te=t.getContext(Pe,ue);if(Te!==null)return Te}return null}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ra,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",sn,!1),me===null){let ue=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&ue.shift(),me=Nn(ue,z),me===null)throw Nn(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&me instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),me.getShaderPrecisionFormat===void 0&&(me.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function an(){ye=new vf(me),Me=new pf(me,ye,e),ye.init(Me),Mi=new Um(me,ye,Me),O=new Lm(me,ye,Me),_e=new xf(me),te=new Mm,ie=new Im(me,ye,O,te,Me,Mi,_e),Ce=new mf(v),ze=new gf(v),je=new cf(me,Me),gi=new df(me,ye,je,Me),Be=new yf(me,je,_e,gi),st=new Ef(me,Be,je,_e),ir=new Sf(me,Me,ie),rt=new ff(te),Je=new bm(v,Ce,ze,ye,Me,gi,rt),Ze=new Om(v,te),dt=new Em,Ft=new Cm(ye,Me),Mt=new hf(v,Ce,ze,O,st,u,c),pt=new Pm(v,st,Me),_n=new Nm(me,_e,Me,O),rn=new uf(me,ye,_e,Me),nr=new _f(me,ye,_e,Me),_e.programs=Je.programs,v.capabilities=Me,v.extensions=ye,v.properties=te,v.renderLists=dt,v.shadowMap=pt,v.state=O,v.info=_e}an();let hi=new Fc(v,me);function Ra(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function qe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let z=_e.autoReset,ue=pt.enabled,xe=pt.autoUpdate,Pe=pt.needsUpdate,Te=pt.type;an(),_e.autoReset=z,pt.enabled=ue,pt.autoUpdate=xe,pt.needsUpdate=Pe,pt.type=Te}function sn(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function wr(z){let ue=z.target;ue.removeEventListener("dispose",wr),(function(xe){(function(Pe){let Te=te.get(Pe).programs;Te!==void 0&&(Te.forEach((function(ke){Je.releaseProgram(ke)})),Pe.isShaderMaterial&&Je.releaseShaderCache(Pe))})(xe),te.remove(xe)})(ue)}function _s(z,ue,xe){z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=xi,z.needsUpdate=!0,ji(z,ue,xe),z.side=Qn,z.needsUpdate=!0,ji(z,ue,xe),z.side=2):ji(z,ue,xe)}this.xr=hi,this.getContext=function(){return me},this.getContextAttributes=function(){return me.getContextAttributes()},this.forceContextLoss=function(){let z=ye.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=ye.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(z){z!==void 0&&(ve=z,this.setSize(we,Ue,!1))},this.getSize=function(z){return z.set(we,Ue)},this.setSize=function(z,ue,xe=!0){hi.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(we=z,Ue=ue,t.width=Math.floor(z*ve),t.height=Math.floor(ue*ve),xe===!0&&(t.style.width=z+"px",t.style.height=ue+"px"),this.setViewport(0,0,z,ue))},this.getDrawingBufferSize=function(z){return z.set(we*ve,Ue*ve).floor()},this.setDrawingBufferSize=function(z,ue,xe){we=z,Ue=ue,ve=xe,t.width=Math.floor(z*xe),t.height=Math.floor(ue*xe),this.setViewport(0,0,z,ue)},this.getCurrentViewport=function(z){return z.copy(Q)},this.getViewport=function(z){return z.copy(ee)},this.setViewport=function(z,ue,xe,Pe){z.isVector4?ee.set(z.x,z.y,z.z,z.w):ee.set(z,ue,xe,Pe),O.viewport(Q.copy(ee).multiplyScalar(ve).floor())},this.getScissor=function(z){return z.copy(he)},this.setScissor=function(z,ue,xe,Pe){z.isVector4?he.set(z.x,z.y,z.z,z.w):he.set(z,ue,xe,Pe),O.scissor(ae.copy(he).multiplyScalar(ve).floor())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(z){O.setScissorTest(Ne=z)},this.setOpaqueSort=function(z){pe=z},this.setTransparentSort=function(z){Se=z},this.getClearColor=function(z){return z.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(z=!0,ue=!0,xe=!0){let Pe=0;if(z){let Te=!1;if(H!==null){let ke=H.texture.format;Te=ke===qu||ke===Yu||ke===ju}if(Te){let ke=H.texture.type,Qe=ke===vr||ke===Yn||ke===bh||ke===yr||ke===Wu||ke===Xu,ut=Mt.getClearColor(),_t=Mt.getClearAlpha(),St=ut.r,Tt=ut.g,Rt=ut.b;Qe?(f[0]=St,f[1]=Tt,f[2]=Rt,f[3]=_t,me.clearBufferuiv(me.COLOR,0,f)):(_[0]=St,_[1]=Tt,_[2]=Rt,_[3]=_t,me.clearBufferiv(me.COLOR,0,_))}else Pe|=me.COLOR_BUFFER_BIT}ue&&(Pe|=me.DEPTH_BUFFER_BIT),xe&&(Pe|=me.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me.clear(Pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ra,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",sn,!1),dt.dispose(),Ft.dispose(),te.dispose(),Ce.dispose(),ze.dispose(),st.dispose(),gi.dispose(),_n.dispose(),Je.dispose(),hi.dispose(),hi.removeEventListener("sessionstart",on),hi.removeEventListener("sessionend",xs),se&&(se.dispose(),se=null),xn.stop()},this.renderBufferDirect=function(z,ue,xe,Pe,Te,ke){ue===null&&(ue=K);let Qe=Te.isMesh&&Te.matrixWorld.determinant()<0,ut=(function(Jt,Ai,vi,Ct,Pt){Ai.isScene!==!0&&(Ai=K),ie.resetTextureUnits();let rr=Ai.fog,Ss=Ct.isMeshStandardMaterial?Ai.environment:null,hl=H===null?v.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Un,Ar=(Ct.isMeshStandardMaterial?ze:Ce).get(Ct.envMap||Ss),Ph=Ct.vertexColors===!0&&!!vi.attributes.color&&vi.attributes.color.itemSize===4,La=!!vi.attributes.tangent&&(!!Ct.normalMap||Ct.anisotropy>0),dl=!!vi.morphAttributes.position,ul=!!vi.morphAttributes.normal,pl=!!vi.morphAttributes.color,Es=Jn;Ct.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Es=v.toneMapping));let fl=vi.morphAttributes.position||vi.morphAttributes.normal||vi.morphAttributes.color,ml=fl!==void 0?fl.length:0,Lt=te.get(Ct),gl=m.state.lights;if(B===!0&&(Y===!0||Jt!==W)){let Ri=Jt===W&&Ct.id===q;rt.setState(Ct,Jt,Ri)}let Li=!1;Ct.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==gl.state.version||Lt.outputColorSpace!==hl||Pt.isBatchedMesh&&Lt.batching===!1?Li=!0:Pt.isBatchedMesh||Lt.batching!==!0?Pt.isInstancedMesh&&Lt.instancing===!1?Li=!0:Pt.isInstancedMesh||Lt.instancing!==!0?Pt.isSkinnedMesh&&Lt.skinning===!1?Li=!0:Pt.isSkinnedMesh||Lt.skinning!==!0?Pt.isInstancedMesh&&Lt.instancingColor===!0&&Pt.instanceColor===null||Pt.isInstancedMesh&&Lt.instancingColor===!1&&Pt.instanceColor!==null||Lt.envMap!==Ar||Ct.fog===!0&&Lt.fog!==rr?Li=!0:Lt.numClippingPlanes===void 0||Lt.numClippingPlanes===rt.numPlanes&&Lt.numIntersection===rt.numIntersection?(Lt.vertexAlphas!==Ph||Lt.vertexTangents!==La||Lt.morphTargets!==dl||Lt.morphNormals!==ul||Lt.morphColors!==pl||Lt.toneMapping!==Es||Me.isWebGL2===!0&&Lt.morphTargetsCount!==ml)&&(Li=!0):Li=!0:Li=!0:Li=!0:Li=!0:(Li=!0,Lt.__version=Ct.version);let bn=Lt.currentProgram;Li===!0&&(bn=ji(Ct,Ai,Pt));let ws=!1,ar=!1,sr=!1,ai=bn.getUniforms(),cn=Lt.uniforms;if(O.useProgram(bn.program)&&(ws=!0,ar=!0,sr=!0),Ct.id!==q&&(q=Ct.id,ar=!0),ws||W!==Jt){ai.setValue(me,"projectionMatrix",Jt.projectionMatrix),ai.setValue(me,"viewMatrix",Jt.matrixWorldInverse);let Ri=ai.map.cameraPosition;Ri!==void 0&&Ri.setValue(me,Z.setFromMatrixPosition(Jt.matrixWorld)),Me.logarithmicDepthBuffer&&ai.setValue(me,"logDepthBufFC",2/(Math.log(Jt.far+1)/Math.LN2)),(Ct.isMeshPhongMaterial||Ct.isMeshToonMaterial||Ct.isMeshLambertMaterial||Ct.isMeshBasicMaterial||Ct.isMeshStandardMaterial||Ct.isShaderMaterial)&&ai.setValue(me,"isOrthographic",Jt.isOrthographicCamera===!0),W!==Jt&&(W=Jt,ar=!0,sr=!0)}if(Pt.isSkinnedMesh){ai.setOptional(me,Pt,"bindMatrix"),ai.setOptional(me,Pt,"bindMatrixInverse");let Ri=Pt.skeleton;Ri&&(Me.floatVertexTextures?(Ri.boneTexture===null&&Ri.computeBoneTexture(),ai.setValue(me,"boneTexture",Ri.boneTexture,ie)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Pt.isBatchedMesh&&(ai.setOptional(me,Pt,"batchingTexture"),ai.setValue(me,"batchingTexture",Pt._matricesTexture,ie));let Ts=vi.morphAttributes;(Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0&&Me.isWebGL2===!0)&&ir.update(Pt,vi,bn),(ar||Lt.receiveShadow!==Pt.receiveShadow)&&(Lt.receiveShadow=Pt.receiveShadow,ai.setValue(me,"receiveShadow",Pt.receiveShadow)),Ct.isMeshGouraudMaterial&&Ct.envMap!==null&&(cn.envMap.value=Ar,cn.flipEnvMap.value=Ar.isCubeTexture&&Ar.isRenderTargetTexture===!1?-1:1),ar&&(ai.setValue(me,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&(Ii=sr,(Yi=cn).ambientLightColor.needsUpdate=Ii,Yi.lightProbe.needsUpdate=Ii,Yi.directionalLights.needsUpdate=Ii,Yi.directionalLightShadows.needsUpdate=Ii,Yi.pointLights.needsUpdate=Ii,Yi.pointLightShadows.needsUpdate=Ii,Yi.spotLights.needsUpdate=Ii,Yi.spotLightShadows.needsUpdate=Ii,Yi.rectAreaLights.needsUpdate=Ii,Yi.hemisphereLights.needsUpdate=Ii),rr&&Ct.fog===!0&&Ze.refreshFogUniforms(cn,rr),Ze.refreshMaterialUniforms(cn,Ct,ve,Ue,se),na.upload(me,Pa(Lt),cn,ie));var Yi,Ii;if(Ct.isShaderMaterial&&Ct.uniformsNeedUpdate===!0&&(na.upload(me,Pa(Lt),cn,ie),Ct.uniformsNeedUpdate=!1),Ct.isSpriteMaterial&&ai.setValue(me,"center",Pt.center),ai.setValue(me,"modelViewMatrix",Pt.modelViewMatrix),ai.setValue(me,"normalMatrix",Pt.normalMatrix),ai.setValue(me,"modelMatrix",Pt.matrixWorld),Ct.isShaderMaterial||Ct.isRawShaderMaterial){let Ri=Ct.uniformsGroups;for(let Rr=0,As=Ri.length;Rr<As;Rr++)if(Me.isWebGL2){let Rs=Ri[Rr];_n.update(Rs,bn),_n.bind(Rs,bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bn})(z,ue,xe,Pe,Te);O.setMaterial(Pe,Qe);let _t=xe.index,St=1;if(Pe.wireframe===!0){if(_t=Be.getWireframeAttribute(xe),_t===void 0)return;St=2}let Tt=xe.drawRange,Rt=xe.attributes.position,mt=Tt.start*St,zi=(Tt.start+Tt.count)*St;ke!==null&&(mt=Math.max(mt,ke.start*St),zi=Math.min(zi,(ke.start+ke.count)*St)),_t!==null?(mt=Math.max(mt,0),zi=Math.min(zi,_t.count)):Rt!=null&&(mt=Math.max(mt,0),zi=Math.min(zi,Rt.count));let ln=zi-mt;if(ln<0||ln===1/0)return;let Fn;gi.setup(Te,Pe,ut,xe,_t);let Wt=rn;if(_t!==null&&(Fn=je.get(_t),Wt=nr,Wt.setIndex(Fn)),Te.isMesh)Pe.wireframe===!0?(O.setLineWidth(Pe.wireframeLinewidth*ne()),Wt.setMode(me.LINES)):Wt.setMode(me.TRIANGLES);else if(Te.isLine){let Jt=Pe.linewidth;Jt===void 0&&(Jt=1),O.setLineWidth(Jt*ne()),Te.isLineSegments?Wt.setMode(me.LINES):Te.isLineLoop?Wt.setMode(me.LINE_LOOP):Wt.setMode(me.LINE_STRIP)}else Te.isPoints?Wt.setMode(me.POINTS):Te.isSprite&&Wt.setMode(me.TRIANGLES);if(Te.isBatchedMesh)Wt.renderMultiDraw(Te._multiDrawStarts,Te._multiDrawCounts,Te._multiDrawCount);else if(Te.isInstancedMesh)Wt.renderInstances(mt,ln,Te.count);else if(xe.isInstancedBufferGeometry){let Jt=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,Ai=Math.min(xe.instanceCount,Jt);Wt.renderInstances(mt,ln,Ai)}else Wt.render(mt,ln)},this.compile=function(z,ue,xe=null){xe===null&&(xe=z),m=Ft.get(xe),m.init(),y.push(m),xe.traverseVisible((function(Te){Te.isLight&&Te.layers.test(ue.layers)&&(m.pushLight(Te),Te.castShadow&&m.pushShadow(Te))})),z!==xe&&z.traverseVisible((function(Te){Te.isLight&&Te.layers.test(ue.layers)&&(m.pushLight(Te),Te.castShadow&&m.pushShadow(Te))})),m.setupLights(v._useLegacyLights);let Pe=new Set;return z.traverse((function(Te){let ke=Te.material;if(ke)if(Array.isArray(ke))for(let Qe=0;Qe<ke.length;Qe++){let ut=ke[Qe];_s(ut,xe,Te),Pe.add(ut)}else _s(ke,xe,Te),Pe.add(ke)})),y.pop(),m=null,Pe},this.compileAsync=function(z,ue,xe=null){let Pe=this.compile(z,ue,xe);return new Promise((Te=>{function ke(){Pe.forEach((function(Qe){te.get(Qe).currentProgram.isReady()&&Pe.delete(Qe)})),Pe.size!==0?setTimeout(ke,10):Te(z)}ye.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)}))};let Tr=null;function on(){xn.stop()}function xs(){xn.start()}let xn=new ep;function Ca(z,ue,xe,Pe){if(z.visible===!1)return;if(z.layers.test(ue.layers)){if(z.isGroup)xe=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ue);else if(z.isLight)m.pushLight(z),z.castShadow&&m.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||F.intersectsSprite(z)){Pe&&Z.setFromMatrixPosition(z.matrixWorld).applyMatrix4(X);let ke=st.update(z),Qe=z.material;Qe.visible&&S.push(z,ke,Qe,xe,Z.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||F.intersectsObject(z))){let ke=st.update(z),Qe=z.material;if(Pe&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Z.copy(z.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Z.copy(ke.boundingSphere.center)),Z.applyMatrix4(z.matrixWorld).applyMatrix4(X)),Array.isArray(Qe)){let ut=ke.groups;for(let _t=0,St=ut.length;_t<St;_t++){let Tt=ut[_t],Rt=Qe[Tt.materialIndex];Rt&&Rt.visible&&S.push(z,ke,Rt,xe,Z.z,Tt)}}else Qe.visible&&S.push(z,ke,Qe,xe,Z.z,null)}}let Te=z.children;for(let ke=0,Qe=Te.length;ke<Qe;ke++)Ca(Te[ke],ue,xe,Pe)}function pi(z,ue,xe,Pe){let Te=z.opaque,ke=z.transmissive,Qe=z.transparent;m.setupLightsView(xe),B===!0&&rt.setGlobalState(v.clippingPlanes,xe),ke.length>0&&(function(ut,_t,St,Tt){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;let mt=Me.isWebGL2;se===null&&(se=new Ti(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")?$i:vr,minFilter:sa,samples:mt?4:0})),v.getDrawingBufferSize(oe),mt?se.setSize(oe.x,oe.y):se.setSize(To(oe.x),To(oe.y));let zi=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor($),re=v.getClearAlpha(),re<1&&v.setClearColor(16777215,.5),v.clear();let ln=v.toneMapping;v.toneMapping=Jn,Bn(ut,St,Tt),ie.updateMultisampleRenderTarget(se),ie.updateRenderTargetMipmap(se);let Fn=!1;for(let Wt=0,Jt=_t.length;Wt<Jt;Wt++){let Ai=_t[Wt],vi=Ai.object,Ct=Ai.geometry,Pt=Ai.material,rr=Ai.group;if(Pt.side===2&&vi.layers.test(Tt.layers)){let Ss=Pt.side;Pt.side=xi,Pt.needsUpdate=!0,bs(vi,St,Tt,Ct,Pt,rr),Pt.side=Ss,Pt.needsUpdate=!0,Fn=!0}}Fn===!0&&(ie.updateMultisampleRenderTarget(se),ie.updateRenderTargetMipmap(se)),v.setRenderTarget(zi),v.setClearColor($,re),v.toneMapping=ln})(Te,ke,ue,xe),Pe&&O.viewport(Q.copy(Pe)),Te.length>0&&Bn(Te,ue,xe),ke.length>0&&Bn(ke,ue,xe),Qe.length>0&&Bn(Qe,ue,xe),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Bn(z,ue,xe){let Pe=ue.isScene===!0?ue.overrideMaterial:null;for(let Te=0,ke=z.length;Te<ke;Te++){let Qe=z[Te],ut=Qe.object,_t=Qe.geometry,St=Pe===null?Qe.material:Pe,Tt=Qe.group;ut.layers.test(xe.layers)&&bs(ut,ue,xe,_t,St,Tt)}}function bs(z,ue,xe,Pe,Te,ke){z.onBeforeRender(v,ue,xe,Pe,Te,ke),z.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Te.onBeforeRender(v,ue,xe,Pe,z,ke),Te.transparent===!0&&Te.side===2&&Te.forceSinglePass===!1?(Te.side=xi,Te.needsUpdate=!0,v.renderBufferDirect(xe,ue,Pe,Te,z,ke),Te.side=Qn,Te.needsUpdate=!0,v.renderBufferDirect(xe,ue,Pe,Te,z,ke),Te.side=2):v.renderBufferDirect(xe,ue,Pe,Te,z,ke),z.onAfterRender(v,ue,xe,Pe,Te,ke)}function ji(z,ue,xe){ue.isScene!==!0&&(ue=K);let Pe=te.get(z),Te=m.state.lights,ke=m.state.shadowsArray,Qe=Te.state.version,ut=Je.getParameters(z,Te.state,ke,ue,xe),_t=Je.getProgramCacheKey(ut),St=Pe.programs;Pe.environment=z.isMeshStandardMaterial?ue.environment:null,Pe.fog=ue.fog,Pe.envMap=(z.isMeshStandardMaterial?ze:Ce).get(z.envMap||Pe.environment),St===void 0&&(z.addEventListener("dispose",wr),St=new Map,Pe.programs=St);let Tt=St.get(_t);if(Tt!==void 0){if(Pe.currentProgram===Tt&&Pe.lightsStateVersion===Qe)return Ms(z,ut),Tt}else ut.uniforms=Je.getUniforms(z),z.onBuild(xe,ut,v),z.onBeforeCompile(ut,v),Tt=Je.acquireProgram(ut,_t),St.set(_t,Tt),Pe.uniforms=ut.uniforms;let Rt=Pe.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(Rt.clippingPlanes=rt.uniform),Ms(z,ut),Pe.needsLights=(function(mt){return mt.isMeshLambertMaterial||mt.isMeshToonMaterial||mt.isMeshPhongMaterial||mt.isMeshStandardMaterial||mt.isShadowMaterial||mt.isShaderMaterial&&mt.lights===!0})(z),Pe.lightsStateVersion=Qe,Pe.needsLights&&(Rt.ambientLightColor.value=Te.state.ambient,Rt.lightProbe.value=Te.state.probe,Rt.directionalLights.value=Te.state.directional,Rt.directionalLightShadows.value=Te.state.directionalShadow,Rt.spotLights.value=Te.state.spot,Rt.spotLightShadows.value=Te.state.spotShadow,Rt.rectAreaLights.value=Te.state.rectArea,Rt.ltc_1.value=Te.state.rectAreaLTC1,Rt.ltc_2.value=Te.state.rectAreaLTC2,Rt.pointLights.value=Te.state.point,Rt.pointLightShadows.value=Te.state.pointShadow,Rt.hemisphereLights.value=Te.state.hemi,Rt.directionalShadowMap.value=Te.state.directionalShadowMap,Rt.directionalShadowMatrix.value=Te.state.directionalShadowMatrix,Rt.spotShadowMap.value=Te.state.spotShadowMap,Rt.spotLightMatrix.value=Te.state.spotLightMatrix,Rt.spotLightMap.value=Te.state.spotLightMap,Rt.pointShadowMap.value=Te.state.pointShadowMap,Rt.pointShadowMatrix.value=Te.state.pointShadowMatrix),Pe.currentProgram=Tt,Pe.uniformsList=null,Tt}function Pa(z){if(z.uniformsList===null){let ue=z.currentProgram.getUniforms();z.uniformsList=na.seqWithValue(ue.seq,z.uniforms)}return z.uniformsList}function Ms(z,ue){let xe=te.get(z);xe.outputColorSpace=ue.outputColorSpace,xe.batching=ue.batching,xe.instancing=ue.instancing,xe.instancingColor=ue.instancingColor,xe.skinning=ue.skinning,xe.morphTargets=ue.morphTargets,xe.morphNormals=ue.morphNormals,xe.morphColors=ue.morphColors,xe.morphTargetsCount=ue.morphTargetsCount,xe.numClippingPlanes=ue.numClippingPlanes,xe.numIntersection=ue.numClipIntersection,xe.vertexAlphas=ue.vertexAlphas,xe.vertexTangents=ue.vertexTangents,xe.toneMapping=ue.toneMapping}xn.setAnimationLoop((function(z){Tr&&Tr(z)})),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(z){Tr=z,hi.setAnimationLoop(z),z===null?xn.stop():xn.start()},hi.addEventListener("sessionstart",on),hi.addEventListener("sessionend",xs),this.render=function(z,ue){if(ue!==void 0&&ue.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),hi.enabled===!0&&hi.isPresenting===!0&&(hi.cameraAutoUpdate===!0&&hi.updateCamera(ue),ue=hi.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,ue,H),m=Ft.get(z,y.length),m.init(),y.push(m),X.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),F.setFromProjectionMatrix(X),Y=this.localClippingEnabled,B=rt.init(this.clippingPlanes,Y),S=dt.get(z,E.length),S.init(),E.push(S),Ca(z,ue,0,v.sortObjects),S.finish(),v.sortObjects===!0&&S.sort(pe,Se),this.info.render.frame++,B===!0&&rt.beginShadows();let xe=m.state.shadowsArray;if(pt.render(xe,z,ue),B===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Mt.render(S,z),m.setupLights(v._useLegacyLights),ue.isArrayCamera){let Pe=ue.cameras;for(let Te=0,ke=Pe.length;Te<ke;Te++){let Qe=Pe[Te];pi(S,z,Qe,Qe.viewport)}}else pi(S,z,ue);H!==null&&(ie.updateMultisampleRenderTarget(H),ie.updateRenderTargetMipmap(H)),z.isScene===!0&&z.onAfterRender(v,z,ue),gi.resetDefaultState(),q=-1,W=null,y.pop(),m=y.length>0?y[y.length-1]:null,E.pop(),S=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(z,ue,xe){te.get(z.texture).__webglTexture=ue,te.get(z.depthTexture).__webglTexture=xe;let Pe=te.get(z);Pe.__hasExternalTextures=!0,Pe.__hasExternalTextures&&(Pe.__autoAllocateDepthBuffer=xe===void 0,Pe.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,ue){let xe=te.get(z);xe.__webglFramebuffer=ue,xe.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(z,ue=0,xe=0){H=z,L=ue,P=xe;let Pe=!0,Te=null,ke=!1,Qe=!1;if(z){let ut=te.get(z);ut.__useDefaultFramebuffer!==void 0?(O.bindFramebuffer(me.FRAMEBUFFER,null),Pe=!1):ut.__webglFramebuffer===void 0?ie.setupRenderTarget(z):ut.__hasExternalTextures&&ie.rebindTextures(z,te.get(z.texture).__webglTexture,te.get(z.depthTexture).__webglTexture);let _t=z.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Qe=!0);let St=te.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Te=Array.isArray(St[ue])?St[ue][xe]:St[ue],ke=!0):Te=Me.isWebGL2&&z.samples>0&&ie.useMultisampledRTT(z)===!1?te.get(z).__webglMultisampledFramebuffer:Array.isArray(St)?St[xe]:St,Q.copy(z.viewport),ae.copy(z.scissor),k=z.scissorTest}else Q.copy(ee).multiplyScalar(ve).floor(),ae.copy(he).multiplyScalar(ve).floor(),k=Ne;if(O.bindFramebuffer(me.FRAMEBUFFER,Te)&&Me.drawBuffers&&Pe&&O.drawBuffers(z,Te),O.viewport(Q),O.scissor(ae),O.setScissorTest(k),ke){let ut=te.get(z.texture);me.framebufferTexture2D(me.FRAMEBUFFER,me.COLOR_ATTACHMENT0,me.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ut.__webglTexture,xe)}else if(Qe){let ut=te.get(z.texture),_t=ue||0;me.framebufferTextureLayer(me.FRAMEBUFFER,me.COLOR_ATTACHMENT0,ut.__webglTexture,xe||0,_t)}q=-1},this.readRenderTargetPixels=function(z,ue,xe,Pe,Te,ke,Qe){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=te.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Qe!==void 0&&(ut=ut[Qe]),ut){O.bindFramebuffer(me.FRAMEBUFFER,ut);try{let _t=z.texture,St=_t.format,Tt=_t.type;if(St!==pn&&Mi.convert(St)!==me.getParameter(me.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Rt=Tt===$i&&(ye.has("EXT_color_buffer_half_float")||Me.isWebGL2&&ye.has("EXT_color_buffer_float"));if(!(Tt===vr||Mi.convert(Tt)===me.getParameter(me.IMPLEMENTATION_COLOR_READ_TYPE)||Tt===qn&&(Me.isWebGL2||ye.has("OES_texture_float")||ye.has("WEBGL_color_buffer_float"))||Rt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ue>=0&&ue<=z.width-Pe&&xe>=0&&xe<=z.height-Te&&me.readPixels(ue,xe,Pe,Te,Mi.convert(St),Mi.convert(Tt),ke)}finally{let _t=H!==null?te.get(H).__webglFramebuffer:null;O.bindFramebuffer(me.FRAMEBUFFER,_t)}}},this.copyFramebufferToTexture=function(z,ue,xe=0){let Pe=Math.pow(2,-xe),Te=Math.floor(ue.image.width*Pe),ke=Math.floor(ue.image.height*Pe);ie.setTexture2D(ue,0),me.copyTexSubImage2D(me.TEXTURE_2D,xe,0,0,z.x,z.y,Te,ke),O.unbindTexture()},this.copyTextureToTexture=function(z,ue,xe,Pe=0){let Te=ue.image.width,ke=ue.image.height,Qe=Mi.convert(xe.format),ut=Mi.convert(xe.type);ie.setTexture2D(xe,0),me.pixelStorei(me.UNPACK_FLIP_Y_WEBGL,xe.flipY),me.pixelStorei(me.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xe.premultiplyAlpha),me.pixelStorei(me.UNPACK_ALIGNMENT,xe.unpackAlignment),ue.isDataTexture?me.texSubImage2D(me.TEXTURE_2D,Pe,z.x,z.y,Te,ke,Qe,ut,ue.image.data):ue.isCompressedTexture?me.compressedTexSubImage2D(me.TEXTURE_2D,Pe,z.x,z.y,ue.mipmaps[0].width,ue.mipmaps[0].height,Qe,ue.mipmaps[0].data):me.texSubImage2D(me.TEXTURE_2D,Pe,z.x,z.y,Qe,ut,ue.image),Pe===0&&xe.generateMipmaps&&me.generateMipmap(me.TEXTURE_2D),O.unbindTexture()},this.copyTextureToTexture3D=function(z,ue,xe,Pe,Te=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ke=z.max.x-z.min.x+1,Qe=z.max.y-z.min.y+1,ut=z.max.z-z.min.z+1,_t=Mi.convert(Pe.format),St=Mi.convert(Pe.type),Tt;if(Pe.isData3DTexture)ie.setTexture3D(Pe,0),Tt=me.TEXTURE_3D;else{if(!Pe.isDataArrayTexture&&!Pe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ie.setTexture2DArray(Pe,0),Tt=me.TEXTURE_2D_ARRAY}me.pixelStorei(me.UNPACK_FLIP_Y_WEBGL,Pe.flipY),me.pixelStorei(me.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Pe.premultiplyAlpha),me.pixelStorei(me.UNPACK_ALIGNMENT,Pe.unpackAlignment);let Rt=me.getParameter(me.UNPACK_ROW_LENGTH),mt=me.getParameter(me.UNPACK_IMAGE_HEIGHT),zi=me.getParameter(me.UNPACK_SKIP_PIXELS),ln=me.getParameter(me.UNPACK_SKIP_ROWS),Fn=me.getParameter(me.UNPACK_SKIP_IMAGES),Wt=xe.isCompressedTexture?xe.mipmaps[Te]:xe.image;me.pixelStorei(me.UNPACK_ROW_LENGTH,Wt.width),me.pixelStorei(me.UNPACK_IMAGE_HEIGHT,Wt.height),me.pixelStorei(me.UNPACK_SKIP_PIXELS,z.min.x),me.pixelStorei(me.UNPACK_SKIP_ROWS,z.min.y),me.pixelStorei(me.UNPACK_SKIP_IMAGES,z.min.z),xe.isDataTexture||xe.isData3DTexture?me.texSubImage3D(Tt,Te,ue.x,ue.y,ue.z,ke,Qe,ut,_t,St,Wt.data):xe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),me.compressedTexSubImage3D(Tt,Te,ue.x,ue.y,ue.z,ke,Qe,ut,_t,Wt.data)):me.texSubImage3D(Tt,Te,ue.x,ue.y,ue.z,ke,Qe,ut,_t,St,Wt),me.pixelStorei(me.UNPACK_ROW_LENGTH,Rt),me.pixelStorei(me.UNPACK_IMAGE_HEIGHT,mt),me.pixelStorei(me.UNPACK_SKIP_PIXELS,zi),me.pixelStorei(me.UNPACK_SKIP_ROWS,ln),me.pixelStorei(me.UNPACK_SKIP_IMAGES,Fn),Te===0&&Pe.generateMipmaps&&me.generateMipmap(Tt),O.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?ie.setTextureCube(z,0):z.isData3DTexture?ie.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?ie.setTexture2DArray(z,0):ie.setTexture2D(z,0),O.unbindTexture()},this.resetState=function(){L=0,P=0,H=null,O.reset(),gi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Mh?"display-p3":"srgb",t.unpackColorSpace=zt.workingColorSpace===Qo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===jt?xr:Ju}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xr?jt:Un}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Hc=class extends as{};Hc.prototype.isWebGL1Renderer=!0;var Bo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ma=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},zc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Si=new N,Fo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.applyMatrix4(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.applyNormalMatrix(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.transformDirection(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array),a=Ht(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yt=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zr,Xa=new N,Jr=new N,Kr=new N,Qr=new Re,ja=new Re,sp=new Et,ao=new N,Ya=new N,so=new N,yu=new Re,oc=new Re,_u=new Re,Zt=class extends $t{constructor(e=new Yt){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zc(t,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new Fo(i,3,0,!1)),Zr.setAttribute("uv",new Fo(i,2,3,!1))}this.geometry=Zr,this.material=e,this.center=new Re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),sp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Kr.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;oo(ao.set(-.5,-.5,0),Kr,s,Jr,r,a),oo(Ya.set(.5,-.5,0),Kr,s,Jr,r,a),oo(so.set(.5,.5,0),Kr,s,Jr,r,a),yu.set(0,0),oc.set(1,0),_u.set(1,1);let o=e.ray.intersectTriangle(ao,Ya,so,!1,Xa);if(o===null&&(oo(Ya.set(-.5,.5,0),Kr,s,Jr,r,a),oc.set(0,1),o=e.ray.intersectTriangle(ao,so,Ya,!1,Xa),o===null))return;let c=e.ray.origin.distanceTo(Xa);c<e.near||c>e.far||t.push({distance:c,point:Xa.clone(),uv:Zn.getInterpolation(Xa,ao,Ya,so,yu,oc,_u,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oo(n,e,t,i,r,a){Qr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ja.x=a*Qr.x-r*Qr.y,ja.y=r*Qr.x+a*Qr.y):ja.copy(Qr),n.copy(e),n.x+=ja.x,n.y+=ja.y,n.applyMatrix4(sp)}var U0=new N,D0=new N;var O0=new N,N0=new Nt,B0=new Nt,F0=new N,H0=new Et,z0=new N,k0=new tn,G0=new Et,V0=new ha;var W0=new Et,X0=new Et;var Ho=class extends it{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Et,xu=new Et,lo=[],bu=new en,Bm=new Et,qa=new ct,Za=new tn,ss=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),bu.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),Za.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,$r),xu.multiplyMatrices(i,$r),qa.matrixWorld=xu,qa.raycast(e,lo);for(let s=0,o=lo.length;s<o;s++){let c=lo[s];c.instanceId=a,c.object=this,t.push(c)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var j0=new Et,Y0=new Et,q0=new Et,Z0=new Et,J0=new ua,K0=new en,Q0=new tn,$0=new N,eg=new kc,tg=new ct;var yn=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mu=new N,Su=new N,Eu=new Et,lc=new ha,co=new tn,os=class extends $t{constructor(e=new ht,t=new yn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Mu.fromBufferAttribute(t,r-1),Su.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mu.distanceTo(Su);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),co.radius+=a,e.ray.intersectsSphere(co)===!1)return;Eu.copy(r).invert(),lc.copy(e.ray).applyMatrix4(Eu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new N,d=new N,p=new N,u=new N,f=this.isLineSegments?2:1,_=i.index,S=i.attributes.position;if(_!==null)for(let m=Math.max(0,s.start),E=Math.min(_.count,s.start+s.count)-1;m<E;m+=f){let y=_.getX(m),v=_.getX(m+1);if(h.fromBufferAttribute(S,y),d.fromBufferAttribute(S,v),lc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(u);C<e.near||C>e.far||t.push({distance:C,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,s.start),E=Math.min(S.count,s.start+s.count)-1;m<E;m+=f){if(h.fromBufferAttribute(S,m),d.fromBufferAttribute(S,m+1),lc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},wu=new N,Tu=new N,er=class extends os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)wu.fromBufferAttribute(t,r),Tu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wu.distanceTo(Tu);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ri=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Au=new Et,Gc=new ha,ho=new tn,uo=new N,ci=class extends $t{constructor(e=new ht,t=new ri){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),ho.radius+=a,e.ray.intersectsSphere(ho)===!1)return;Au.copy(r).invert(),Gc.copy(e.ray).applyMatrix4(Au);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=i.index,d=i.attributes.position;if(h!==null)for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++){let f=h.getX(p);uo.fromBufferAttribute(d,f),Ru(uo,f,c,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(d.count,s.start+s.count);p<u;p++)uo.fromBufferAttribute(d,p),Ru(uo,p,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Ru(n,e,t,i,r,a,s){let o=Gc.distanceSqToPoint(n);if(o<t){let c=new N;Gc.closestPointToPoint(n,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;a.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:s})}}var Dn=class extends Ci{constructor(e,t,i,r,a,s,o,c,h){super(e,t,i,r,a,s,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,h=a-1;for(;c<=h;)if(r=Math.floor(c+(h-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){h=r;break}h=r-1}if(r=h,i[r]===s)return r/(a-1);let d=i[r];return(r+(s-d)/(i[r+1]-d))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new Re:new N);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,r=[],a=[],s=[],o=new N,c=new Et;for(let f=0;f<=e;f++){let _=f/e;r[f]=this.getTangentAt(_,new N)}a[0]=new N,s[0]=new N;let h=Number.MAX_VALUE,d=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=h&&(h=d,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ui(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,_))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(ui(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let _=1;_<=e;_++)a[_].applyMatrix4(c.makeRotationAxis(r[_],f*_)),s[_].crossVectors(r[_],a[_])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends Xi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new Re,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*d-f*p+this.aX,h=u*p+f*d+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends ls{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,h){r(s,o,h*(o-a),h*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,h,d,p){let u=(s-a)/h-(o-a)/(h+d)+(o-s)/d,f=(o-s)/d-(c-s)/(d+p)+(c-o)/p;u*=d,f*=d,r(s,o,u,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var po=new N,cc=new Eh,hc=new Eh,dc=new Eh,br=class extends Xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,h=Math.floor(s),d=s-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:d===0&&h===a-1&&(h=a-2,d=1),this.closed||h>0?o=r[(h-1)%a]:(po.subVectors(r[0],r[1]).add(r[0]),o=po);let p=r[h%a],u=r[(h+1)%a];if(this.closed||h+2<a?c=r[(h+2)%a]:(po.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);S<1e-4&&(S=1),_<1e-4&&(_=S),m<1e-4&&(m=S),cc.initNonuniformCatmullRom(o.x,p.x,u.x,c.x,_,S,m),hc.initNonuniformCatmullRom(o.y,p.y,u.y,c.y,_,S,m),dc.initNonuniformCatmullRom(o.z,p.z,u.z,c.z,_,S,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(o.x,p.x,u.x,c.x,this.tension),hc.initCatmullRom(o.y,p.y,u.y,c.y,this.tension),dc.initCatmullRom(o.z,p.z,u.z,c.z,this.tension));return i.set(cc.calc(d),hc.calc(d),dc.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function es(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function ts(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var zo=class extends Xi{constructor(e=new Re,t=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Re){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ts(e,r.x,a.x,s.x,o.x),ts(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends Xi{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ts(e,r.x,a.x,s.x,o.x),ts(e,r.y,a.y,s.y,o.y),ts(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends Xi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends Xi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Xi{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(es(e,r.x,a.x,s.x),es(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Xi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(es(e,r.x,a.x,s.x),es(e,r.y,a.y,s.y),es(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],h=r[s],d=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(Cu(o,c.x,h.x,d.x,p.x),Cu(o,c.y,h.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:br,CubicBezierCurve:zo,CubicBezierCurve3:Wc,EllipseCurve:ls,LineCurve:ko,LineCurve3:Xc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Vo,SplineCurve:Wo}),jc=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),h=c===0?0:1-s/c;return o.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let h=0;h<c.length;h++){let d=c[h];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Xo[r.type]().fromJSON(r))}return this}},cs=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ko(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Go(this.currentPoint.clone(),new Re(e,t),new Re(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new zo(this.currentPoint.clone(),new Re(e,t),new Re(i,r),new Re(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let h=new ls(e,t,i,r,a,s,o,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jo=class n extends ht{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ui(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],h=[],d=1/t,p=new N,u=new Re,f=new N,_=new N,S=new N,m=0,E=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,E=e[y+1].y-e[y].y,f.x=1*E,f.y=-m,f.z=0*E,S.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(S.x,S.y,S.z);break;default:m=e[y+1].x-e[y].x,E=e[y+1].y-e[y].y,f.x=1*E,f.y=-m,f.z=0*E,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),c.push(f.x,f.y,f.z),S.copy(_)}for(let y=0;y<=t;y++){let v=i+y*d*r,C=Math.sin(v),L=Math.cos(v);for(let P=0;P<=e.length-1;P++){p.x=e[P].x*C,p.y=e[P].y,p.z=e[P].x*L,s.push(p.x,p.y,p.z),u.x=y/t,u.y=P/(e.length-1),o.push(u.x,u.y);let H=c[3*P+0]*C,q=c[3*P+1],W=c[3*P+0]*L;h.push(H,q,W)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let C=v+y*e.length,L=C,P=C+e.length,H=C+e.length+1,q=C+1;a.push(L,P,q),a.push(H,q,P)}this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Yc=class n extends jo{constructor(e=1,t=1,i=4,r=8){let a=new cs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},qc=class n extends ht{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],h=new N,d=new Re;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=i+p/t*r;h.x=e*Math.cos(f),h.y=e*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),d.x=(s[u]/e+1)/2,d.y=(s[u+1]/e+1)/2,c.push(d.x,d.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yo=class n extends ht{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let h=this;r=Math.floor(r),a=Math.floor(a);let d=[],p=[],u=[],f=[],_=0,S=[],m=i/2,E=0;function y(v){let C=_,L=new Re,P=new N,H=0,q=v===!0?e:t,W=v===!0?1:-1;for(let ae=1;ae<=r;ae++)p.push(0,m*W,0),u.push(0,W,0),f.push(.5,.5),_++;let Q=_;for(let ae=0;ae<=r;ae++){let k=ae/r*c+o,$=Math.cos(k),re=Math.sin(k);P.x=q*re,P.y=m*W,P.z=q*$,p.push(P.x,P.y,P.z),u.push(0,W,0),L.x=.5*$+.5,L.y=.5*re*W+.5,f.push(L.x,L.y),_++}for(let ae=0;ae<r;ae++){let k=C+ae,$=Q+ae;v===!0?d.push($,$+1,k):d.push($+1,$,k),H+=3}h.addGroup(E,H,v===!0?1:2),E+=H}(function(){let v=new N,C=new N,L=0,P=(t-e)/i;for(let H=0;H<=a;H++){let q=[],W=H/a,Q=W*(t-e)+e;for(let ae=0;ae<=r;ae++){let k=ae/r,$=k*c+o,re=Math.sin($),we=Math.cos($);C.x=Q*re,C.y=-W*i+m,C.z=Q*we,p.push(C.x,C.y,C.z),v.set(re,P,we).normalize(),u.push(v.x,v.y,v.z),f.push(k,1-W),q.push(_++)}S.push(q)}for(let H=0;H<r;H++)for(let q=0;q<a;q++){let W=S[q][H],Q=S[q+1][H],ae=S[q+1][H+1],k=S[q][H+1];d.push(W,Q,k),d.push(Q,ae,k),L+=6}h.addGroup(E,L,0),E+=L})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zc=class n extends Yo{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class n extends ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(u,f,_,S){let m=S+1,E=[];for(let y=0;y<=m;y++){E[y]=[];let v=u.clone().lerp(_,y/m),C=f.clone().lerp(_,y/m),L=m-y;for(let P=0;P<=L;P++)E[y][P]=P===0&&y===m?v:v.clone().lerp(C,P/L)}for(let y=0;y<m;y++)for(let v=0;v<2*(m-y)-1;v++){let C=Math.floor(v/2);v%2==0?(c(E[y][C+1]),c(E[y+1][C]),c(E[y][C])):(c(E[y][C+1]),c(E[y+1][C+1]),c(E[y+1][C]))}}function c(u){a.push(u.x,u.y,u.z)}function h(u,f){let _=3*u;f.x=e[_+0],f.y=e[_+1],f.z=e[_+2]}function d(u,f,_,S){S<0&&u.x===1&&(s[f]=u.x-1),_.x===0&&_.z===0&&(s[f]=S/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new N,_=new N,S=new N;for(let m=0;m<t.length;m+=3)h(t[m+0],f),h(t[m+1],_),h(t[m+2],S),o(f,_,S,u)})(r),(function(u){let f=new N;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(u),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z})(i),(function(){let u=new N;for(let _=0;_<a.length;_+=3){u.x=a[_+0],u.y=a[_+1],u.z=a[_+2];let S=p(u)/2/Math.PI+.5,m=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(S,1-m)}var f;(function(){let _=new N,S=new N,m=new N,E=new N,y=new Re,v=new Re,C=new Re;for(let L=0,P=0;L<a.length;L+=9,P+=6){_.set(a[L+0],a[L+1],a[L+2]),S.set(a[L+3],a[L+4],a[L+5]),m.set(a[L+6],a[L+7],a[L+8]),y.set(s[P+0],s[P+1]),v.set(s[P+2],s[P+3]),C.set(s[P+4],s[P+5]),E.copy(_).add(S).add(m).divideScalar(3);let H=p(E);d(y,P+0,_,H),d(v,P+2,S,H),d(C,P+4,m,H)}})(),(function(){for(let _=0;_<s.length;_+=6){let S=s[_+0],m=s[_+2],E=s[_+4],y=Math.max(S,m,E),v=Math.min(S,m,E);y>.9&&v<.1&&(S<.2&&(s[_+0]+=1),m<.2&&(s[_+2]+=1),E<.2&&(s[_+4]+=1))}})()})(),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(a.slice(),3)),this.setAttribute("uv",new lt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Jc=class n extends Mr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fo=new N,mo=new N,uc=new N,go=new Zn,Kc=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ta*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,h=[0,0,0],d=["a","b","c"],p=new Array(3),u={},f=[];for(let _=0;_<c;_+=3){s?(h[0]=s.getX(_),h[1]=s.getX(_+1),h[2]=s.getX(_+2)):(h[0]=_,h[1]=_+1,h[2]=_+2);let{a:S,b:m,c:E}=go;if(S.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),E.fromBufferAttribute(o,h[2]),go.getNormal(uc),p[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(E.x*r)},${Math.round(E.y*r)},${Math.round(E.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let y=0;y<3;y++){let v=(y+1)%3,C=p[y],L=p[v],P=go[d[y]],H=go[d[v]],q=`${C}_${L}`,W=`${L}_${C}`;W in u&&u[W]?(uc.dot(u[W].normal)<=a&&(f.push(P.x,P.y,P.z),f.push(H.x,H.y,H.z)),u[W]=null):q in u||(u[q]={index0:h[y],index1:h[v],normal:uc.clone()})}}for(let _ in u)if(u[_]){let{index0:S,index1:m}=u[_];fo.fromBufferAttribute(o,S),mo.fromBufferAttribute(o,m),f.push(fo.x,fo.y,fo.z),f.push(mo.x,mo.y,mo.z)}this.setAttribute("position",new lt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qo=class extends cs{constructor(e){super(e),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new cs().fromJSON(r))}return this}},Fm=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Pu(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,h,d,p,u,f;if(i&&(a=(function(_,S,m,E){let y=[],v,C,L,P,H;for(v=0,C=S.length;v<C;v++)L=S[v]*E,P=v<C-1?S[v+1]*E:_.length,H=Pu(_,L,P,E,!1),H===H.next&&(H.steiner=!0),y.push(jm(H));for(y.sort(Vm),v=0;v<y.length;v++)m=Wm(y[v],m);return m})(n,e,a,t)),n.length>80*t){o=h=n[0],c=d=n[1];for(let _=t;_<r;_+=t)p=n[_],u=n[_+1],p<o&&(o=p),u<c&&(c=u),p>h&&(h=p),u>d&&(d=u);f=Math.max(h-o,d-c),f=f!==0?32767/f:0}return hs(a,s,t,o,c,f,0),s};function Pu(n,e,t,i,r){let a,s;if(r===(function(o,c,h,d){let p=0;for(let u=c,f=h-d;u<h;u+=d)p+=(o[f]-o[u])*(o[u+1]+o[f+1]),f=u;return p})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Lu(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Lu(a,n[a],n[a+1],s);return s&&el(s,s.next)&&(us(s),s=s.next),s}function Sr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!el(i,i.next)&&Kt(i.prev,i,i.next)!==0)i=i.next;else{if(us(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function hs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(d,p,u,f){let _=d;do _.z===0&&(_.z=Qc(_.x,_.y,p,u,f)),_.prevZ=_.prev,_.nextZ=_.next,_=_.next;while(_!==d);_.prevZ.nextZ=null,_.prevZ=null,(function(S){let m,E,y,v,C,L,P,H,q=1;do{for(E=S,S=null,C=null,L=0;E;){for(L++,y=E,P=0,m=0;m<q&&(P++,y=y.nextZ,y);m++);for(H=q;P>0||H>0&&y;)P!==0&&(H===0||!y||E.z<=y.z)?(v=E,E=E.nextZ,P--):(v=y,y=y.nextZ,H--),C?C.nextZ=v:S=v,v.prevZ=C,C=v;E=y}C.nextZ=null,q*=2}while(L>1)})(_)})(n,i,r,a);let o,c,h=n;for(;n.prev!==n.next;)if(o=n.prev,c=n.next,a?zm(n,i,r,a):Hm(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),us(n),n=c.next,h=c.next;else if((n=c)===h){s?s===1?hs(n=km(Sr(n),e,t),e,t,i,r,a,2):s===2&&Gm(n,e,t,i,r,a):hs(Sr(n),e,t,i,r,a,1);break}}function Hm(n){let e=n.prev,t=n,i=n.next;if(Kt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,h=i.y,d=r<a?r<s?r:s:a<s?a:s,p=o<c?o<h?o:h:c<h?c:h,u=r>a?r>s?r:s:a>s?a:s,f=o>c?o>h?o:h:c>h?c:h,_=i.next;for(;_!==e;){if(_.x>=d&&_.x<=u&&_.y>=p&&_.y<=f&&ea(r,o,a,c,s,h,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function zm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Kt(r,a,s)>=0)return!1;let o=r.x,c=a.x,h=s.x,d=r.y,p=a.y,u=s.y,f=o<c?o<h?o:h:c<h?c:h,_=d<p?d<u?d:u:p<u?p:u,S=o>c?o>h?o:h:c>h?c:h,m=d>p?d>u?d:u:p>u?p:u,E=Qc(f,_,e,t,i),y=Qc(S,m,e,t,i),v=n.prevZ,C=n.nextZ;for(;v&&v.z>=E&&C&&C.z<=y;){if(v.x>=f&&v.x<=S&&v.y>=_&&v.y<=m&&v!==r&&v!==s&&ea(o,d,c,p,h,u,v.x,v.y)&&Kt(v.prev,v,v.next)>=0||(v=v.prevZ,C.x>=f&&C.x<=S&&C.y>=_&&C.y<=m&&C!==r&&C!==s&&ea(o,d,c,p,h,u,C.x,C.y)&&Kt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;v&&v.z>=E;){if(v.x>=f&&v.x<=S&&v.y>=_&&v.y<=m&&v!==r&&v!==s&&ea(o,d,c,p,h,u,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;C&&C.z<=y;){if(C.x>=f&&C.x<=S&&C.y>=_&&C.y<=m&&C!==r&&C!==s&&ea(o,d,c,p,h,u,C.x,C.y)&&Kt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function km(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!el(r,a)&&op(r,i,i.next,a)&&ds(r,a)&&ds(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),us(i),us(i.next),i=n=a),i=i.next}while(i!==n);return Sr(i)}function Gm(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ym(s,o)){let c=lp(s,o);return s=Sr(s,s.next),c=Sr(c,c.next),hs(s,e,t,i,r,a,0),void hs(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Vm(n,e){return n.x-e.x}function Wm(n,e){let t=(function(r,a){let s,o=a,c=-1/0,h=r.x,d=r.y;do{if(d<=o.y&&d>=o.next.y&&o.next.y!==o.y){let m=o.x+(d-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=h&&m>c&&(c=m,s=o.x<o.next.x?o:o.next,m===h))return s}o=o.next}while(o!==a);if(!s)return null;let p=s,u=s.x,f=s.y,_,S=1/0;o=s;do h>=o.x&&o.x>=u&&h!==o.x&&ea(d<f?h:c,d,u,f,d<f?c:h,d,o.x,o.y)&&(_=Math.abs(d-o.y)/(h-o.x),ds(o,r)&&(_<S||_===S&&(o.x>s.x||o.x===s.x&&Xm(s,o)))&&(s=o,S=_)),o=o.next;while(o!==p);return s})(n,e);if(!t)return e;let i=lp(t,n);return Sr(i,i.next),Sr(t,t.next)}function Xm(n,e){return Kt(n.prev,n,e.prev)<0&&Kt(e.next,n,n.next)<0}function Qc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function jm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ea(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Ym(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&op(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ds(n,e)&&ds(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Kt(n.prev,n,e.prev)||Kt(n,e.prev,e))||el(n,e)&&Kt(n.prev,n,n.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function el(n,e){return n.x===e.x&&n.y===e.y}function op(n,e,t,i){let r=yo(Kt(n,e,t)),a=yo(Kt(n,e,i)),s=yo(Kt(t,i,n)),o=yo(Kt(t,i,e));return r!==a&&s!==o||!(r!==0||!vo(n,t,e))||!(a!==0||!vo(n,i,e))||!(s!==0||!vo(t,n,i))||!(o!==0||!vo(t,e,i))}function vo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yo(n){return n>0?1:n<0?-1:0}function ds(n,e){return Kt(n.prev,n,n.next)<0?Kt(n,e,n.next)>=0&&Kt(n,n.prev,e)>=0:Kt(n,e,n.prev)<0||Kt(n,n.next,e)<0}function lp(n,e){let t=new $c(n.i,n.x,n.y),i=new $c(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Lu(n,e,t,i){let r=new $c(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function us(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $c(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Kn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Iu(e),Uu(i,e);let s=e.length;t.forEach(Iu);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Uu(i,t[c]);let o=Fm(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Iu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var eh=class n extends ht{constructor(e=new qo([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,E=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:qm,v,C,L,P,H,q=!1;E&&(v=E.getSpacedPoints(d),q=!0,u=!1,C=E.computeFrenetFrames(d,!1),L=new N,P=new N,H=new N),u||(m=0,f=0,_=0,S=0);let W=o.extractPoints(h),Q=W.shape,ae=W.holes;if(!Kn.isClockWise(Q)){Q=Q.reverse();for(let Z=0,K=ae.length;Z<K;Z++){let ne=ae[Z];Kn.isClockWise(ne)&&(ae[Z]=ne.reverse())}}let k=Kn.triangulateShape(Q,ae),$=Q;for(let Z=0,K=ae.length;Z<K;Z++){let ne=ae[Z];Q=Q.concat(ne)}function re(Z,K,ne){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(K,ne)}let we=Q.length,Ue=k.length;function ve(Z,K,ne){let ye,Me,O,_e=Z.x-K.x,te=Z.y-K.y,ie=ne.x-Z.x,Ce=ne.y-Z.y,ze=_e*_e+te*te,je=_e*Ce-te*ie;if(Math.abs(je)>Number.EPSILON){let Be=Math.sqrt(ze),st=Math.sqrt(ie*ie+Ce*Ce),Je=K.x-te/Be,Ze=K.y+_e/Be,dt=((ne.x-Ce/st-Je)*Ce-(ne.y+ie/st-Ze)*ie)/(_e*Ce-te*ie);ye=Je+_e*dt-Z.x,Me=Ze+te*dt-Z.y;let Ft=ye*ye+Me*Me;if(Ft<=2)return new Re(ye,Me);O=Math.sqrt(Ft/2)}else{let Be=!1;_e>Number.EPSILON?ie>Number.EPSILON&&(Be=!0):_e<-Number.EPSILON?ie<-Number.EPSILON&&(Be=!0):Math.sign(te)===Math.sign(Ce)&&(Be=!0),Be?(ye=-te,Me=_e,O=Math.sqrt(ze)):(ye=_e,Me=te,O=Math.sqrt(ze/2))}return new Re(ye/O,Me/O)}let pe=[];for(let Z=0,K=$.length,ne=K-1,ye=Z+1;Z<K;Z++,ne++,ye++)ne===K&&(ne=0),ye===K&&(ye=0),pe[Z]=ve($[Z],$[ne],$[ye]);let Se=[],ee,he=pe.concat();for(let Z=0,K=ae.length;Z<K;Z++){let ne=ae[Z];ee=[];for(let ye=0,Me=ne.length,O=Me-1,_e=ye+1;ye<Me;ye++,O++,_e++)O===Me&&(O=0),_e===Me&&(_e=0),ee[ye]=ve(ne[ye],ne[O],ne[_e]);Se.push(ee),he=he.concat(ee)}for(let Z=0;Z<m;Z++){let K=Z/m,ne=f*Math.cos(K*Math.PI/2),ye=_*Math.sin(K*Math.PI/2)+S;for(let Me=0,O=$.length;Me<O;Me++){let _e=re($[Me],pe[Me],ye);B(_e.x,_e.y,-ne)}for(let Me=0,O=ae.length;Me<O;Me++){let _e=ae[Me];ee=Se[Me];for(let te=0,ie=_e.length;te<ie;te++){let Ce=re(_e[te],ee[te],ye);B(Ce.x,Ce.y,-ne)}}}let Ne=_+S;for(let Z=0;Z<we;Z++){let K=u?re(Q[Z],he[Z],Ne):Q[Z];q?(P.copy(C.normals[0]).multiplyScalar(K.x),L.copy(C.binormals[0]).multiplyScalar(K.y),H.copy(v[0]).add(P).add(L),B(H.x,H.y,H.z)):B(K.x,K.y,0)}for(let Z=1;Z<=d;Z++)for(let K=0;K<we;K++){let ne=u?re(Q[K],he[K],Ne):Q[K];q?(P.copy(C.normals[Z]).multiplyScalar(ne.x),L.copy(C.binormals[Z]).multiplyScalar(ne.y),H.copy(v[Z]).add(P).add(L),B(H.x,H.y,H.z)):B(ne.x,ne.y,p/d*Z)}for(let Z=m-1;Z>=0;Z--){let K=Z/m,ne=f*Math.cos(K*Math.PI/2),ye=_*Math.sin(K*Math.PI/2)+S;for(let Me=0,O=$.length;Me<O;Me++){let _e=re($[Me],pe[Me],ye);B(_e.x,_e.y,p+ne)}for(let Me=0,O=ae.length;Me<O;Me++){let _e=ae[Me];ee=Se[Me];for(let te=0,ie=_e.length;te<ie;te++){let Ce=re(_e[te],ee[te],ye);q?B(Ce.x,Ce.y+v[d-1].y,v[d-1].x+ne):B(Ce.x,Ce.y,p+ne)}}}function F(Z,K){let ne=Z.length;for(;--ne>=0;){let ye=ne,Me=ne-1;Me<0&&(Me=Z.length-1);for(let O=0,_e=d+2*m;O<_e;O++){let te=we*O,ie=we*(O+1);se(K+ye+te,K+Me+te,K+Me+ie,K+ye+ie)}}}function B(Z,K,ne){c.push(Z),c.push(K),c.push(ne)}function Y(Z,K,ne){X(Z),X(K),X(ne);let ye=r.length/3,Me=y.generateTopUV(i,r,ye-3,ye-2,ye-1);oe(Me[0]),oe(Me[1]),oe(Me[2])}function se(Z,K,ne,ye){X(Z),X(K),X(ye),X(K),X(ne),X(ye);let Me=r.length/3,O=y.generateSideWallUV(i,r,Me-6,Me-3,Me-2,Me-1);oe(O[0]),oe(O[1]),oe(O[3]),oe(O[1]),oe(O[2]),oe(O[3])}function X(Z){r.push(c[3*Z+0]),r.push(c[3*Z+1]),r.push(c[3*Z+2])}function oe(Z){a.push(Z.x),a.push(Z.y)}(function(){let Z=r.length/3;if(u){let K=0,ne=we*K;for(let ye=0;ye<Ue;ye++){let Me=k[ye];Y(Me[2]+ne,Me[1]+ne,Me[0]+ne)}K=d+2*m,ne=we*K;for(let ye=0;ye<Ue;ye++){let Me=k[ye];Y(Me[0]+ne,Me[1]+ne,Me[2]+ne)}}else{for(let K=0;K<Ue;K++){let ne=k[K];Y(ne[2],ne[1],ne[0])}for(let K=0;K<Ue;K++){let ne=k[K];Y(ne[0]+we*d,ne[1]+we*d,ne[2]+we*d)}}i.addGroup(Z,r.length/3-Z,0)})(),(function(){let Z=r.length/3,K=0;F($,K),K+=$.length;for(let ne=0,ye=ae.length;ne<ye;ne++){let Me=ae[ne];F(Me,K),K+=Me.length}i.addGroup(Z,r.length/3-Z,1)})()}this.setAttribute("position",new lt(r,3)),this.setAttribute("uv",new lt(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xo[r.type]().fromJSON(r)),new n(i,e.options)}},qm={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],h=e[3*r],d=e[3*r+1];return[new Re(a,s),new Re(o,c),new Re(h,d)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],h=e[3*i],d=e[3*i+1],p=e[3*i+2],u=e[3*r],f=e[3*r+1],_=e[3*r+2],S=e[3*a],m=e[3*a+1],E=e[3*a+2];return Math.abs(o-d)<Math.abs(s-h)?[new Re(s,1-c),new Re(h,1-p),new Re(u,1-_),new Re(S,1-E)]:[new Re(o,1-c),new Re(d,1-p),new Re(f,1-_),new Re(m,1-E)]}},ps=class n extends Mr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},th=class n extends Mr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ga=class n extends ht{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],h=[],d=[],p=e,u=(t-e)/(r=Math.max(1,r)),f=new N,_=new Re;for(let S=0;S<=r;S++){for(let m=0;m<=i;m++){let E=a+m/i*s;f.x=p*Math.cos(E),f.y=p*Math.sin(E),c.push(f.x,f.y,f.z),h.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,d.push(_.x,_.y)}p+=u}for(let S=0;S<r;S++){let m=S*(i+1);for(let E=0;E<i;E++){let y=E+m,v=y,C=y+i+1,L=y+i+2,P=y+1;o.push(v,C,P),o.push(C,L,P)}}this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ih=class n extends ht{constructor(e=new qo([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(o,c,d),o+=c,c=0;function h(d){let p=r.length/3,u=d.extractPoints(t),f=u.shape,_=u.holes;Kn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,E=_.length;m<E;m++){let y=_[m];Kn.isClockWise(y)===!0&&(_[m]=y.reverse())}let S=Kn.triangulateShape(f,_);for(let m=0,E=_.length;m<E;m++){let y=_[m];f=f.concat(y)}for(let m=0,E=f.length;m<E;m++){let y=f[m];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let m=0,E=S.length;m<E;m++){let y=S[m],v=y[0]+p,C=y[1]+p,L=y[2]+p;i.push(v,C,L),c+=3}}this.setIndex(i),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},nh=class n extends ht{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),h=0,d=[],p=new N,u=new N,f=[],_=[],S=[],m=[];for(let E=0;E<=i;E++){let y=[],v=E/i,C=0;E===0&&s===0?C=.5/t:E===i&&c===Math.PI&&(C=-.5/t);for(let L=0;L<=t;L++){let P=L/t;p.x=-e*Math.cos(r+P*a)*Math.sin(s+v*o),p.y=e*Math.cos(s+v*o),p.z=e*Math.sin(r+P*a)*Math.sin(s+v*o),_.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),m.push(P+C,1-v),y.push(h++)}d.push(y)}for(let E=0;E<i;E++)for(let y=0;y<t;y++){let v=d[E][y+1],C=d[E][y],L=d[E+1][y],P=d[E+1][y+1];(E!==0||s>0)&&f.push(v,C,P),(E!==i-1||c<Math.PI)&&f.push(C,L,P)}this.setIndex(f),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rh=class n extends Mr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ah=class n extends ht{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],h=[],d=new N,p=new N,u=new N;for(let f=0;f<=i;f++)for(let _=0;_<=r;_++){let S=_/r*a,m=f/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(_/r),h.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=r;_++){let S=(r+1)*f+_-1,m=(r+1)*(f-1)+_-1,E=(r+1)*(f-1)+_,y=(r+1)*f+_;s.push(S,m,y),s.push(m,E,y)}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},sh=class n extends ht{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],h=[],d=[],p=new N,u=new N,f=new N,_=new N,S=new N,m=new N,E=new N;for(let v=0;v<=i;++v){let C=v/i*a*Math.PI*2;y(C,a,s,e,f),y(C+.01,a,s,e,_),m.subVectors(_,f),E.addVectors(_,f),S.crossVectors(m,E),E.crossVectors(S,m),S.normalize(),E.normalize();for(let L=0;L<=r;++L){let P=L/r*Math.PI*2,H=-t*Math.cos(P),q=t*Math.sin(P);p.x=f.x+(H*E.x+q*S.x),p.y=f.y+(H*E.y+q*S.y),p.z=f.z+(H*E.z+q*S.z),c.push(p.x,p.y,p.z),u.subVectors(p,f).normalize(),h.push(u.x,u.y,u.z),d.push(v/i),d.push(L/r)}}for(let v=1;v<=i;v++)for(let C=1;C<=r;C++){let L=(r+1)*(v-1)+(C-1),P=(r+1)*v+(C-1),H=(r+1)*v+C,q=(r+1)*(v-1)+C;o.push(L,P,q),o.push(P,H,q)}function y(v,C,L,P,H){let q=Math.cos(v),W=Math.sin(v),Q=L/C*v,ae=Math.cos(Q);H.x=P*(2+ae)*.5*q,H.y=P*(2+ae)*W*.5,H.z=P*Math.sin(Q)*.5}this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},va=class n extends ht{constructor(e=new Vo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new N,c=new N,h=new Re,d=new N,p=[],u=[],f=[],_=[];function S(m){d=e.getPointAt(m/t,d);let E=s.normals[m],y=s.binormals[m];for(let v=0;v<=r;v++){let C=v/r*Math.PI*2,L=Math.sin(C),P=-Math.cos(C);c.x=P*E.x+L*y.x,c.y=P*E.y+L*y.y,c.z=P*E.z+L*y.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)S(m);S(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let E=0;E<=r;E++)h.x=m/t,h.y=E/r,f.push(h.x,h.y)})(),(function(){for(let m=1;m<=t;m++)for(let E=1;E<=r;E++){let y=(r+1)*(m-1)+(E-1),v=(r+1)*m+(E-1),C=(r+1)*m+E,L=(r+1)*(m-1)+E;_.push(y,v,L),_.push(v,C,L)}})()})(),this.setIndex(_),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oh=class extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new N,a=new N;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,d=c.length;h<d;++h){let p=c[h],u=p.start;for(let f=u,_=u+p.count;f<_;f+=3)for(let S=0;S<3;S++){let m=o.getX(f+S),E=o.getX(f+(S+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,E),Du(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let h=0;h<3;h++){let d=3*o+h,p=3*o+(h+1)%3;r.fromBufferAttribute(s,d),a.fromBufferAttribute(s,p),Du(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new lt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Du(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var ig=Object.freeze({__proto__:null,BoxGeometry:Hi,CapsuleGeometry:Yc,CircleGeometry:qc,ConeGeometry:Zc,CylinderGeometry:Yo,DodecahedronGeometry:Jc,EdgesGeometry:Kc,ExtrudeGeometry:eh,IcosahedronGeometry:ps,LatheGeometry:jo,OctahedronGeometry:th,PlaneGeometry:bi,PolyhedronGeometry:Mr,RingGeometry:ga,ShapeGeometry:ih,SphereGeometry:nh,TetrahedronGeometry:rh,TorusGeometry:ah,TorusKnotGeometry:sh,TubeGeometry:va,WireframeGeometry:oh});var On=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function _o(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ya=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break i}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends ya{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pd,endingEnd:Pd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ld:a=e,o=2*t-i;break;case Id:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ld:s=e,c=2*i-t;break;case Id:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let h=.5*(i-t),d=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-t)/(r-t),S=_*_,m=S*_,E=-u*m+2*u*S-u*_,y=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*_+1,v=(-1-f)*m+(1.5+f)*S+.5*_,C=f*m-f*S;for(let L=0;L!==o;++L)a[L]=E*s[d+L]+y*s[h+L]+v*s[c+L]+C*s[p+L];return a}},ch=class extends ya{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=(i-t)/(r-t),p=1-d;for(let u=0;u!==o;++u)a[u]=s[h+u]*p+s[c+u]*d;return a}},hh=class extends ya{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Zm(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fl,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(r)c=!0;else{let d=o*i,p=d-i,u=d+i;for(let f=0;f!==i;++f){let _=t[d+f];if(_!==t[p+f]||_!==t[u+f]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let d=o*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[d+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,h=0;h!==i;++h)t[c+h]=t[o+h];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Qi.prototype.TimeBufferType=Float32Array,Qi.prototype.ValueBufferType=Float32Array,Qi.prototype.DefaultInterpolation=bo;var mr=class extends Qi{};mr.prototype.ValueTypeName="bool",mr.prototype.ValueBufferType=Array,mr.prototype.DefaultInterpolation=xo,mr.prototype.InterpolantFactoryMethodLinear=void 0,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Qi{};dh.prototype.ValueTypeName="color";var uh=class extends Qi{};uh.prototype.ValueTypeName="number";var ph=class extends ya{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),h=e*o;for(let d=h+o;h!==d;h+=4)Fi.slerpFlat(a,0,s,h-o,s,h,c);return a}},is=class extends Qi{InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion",is.prototype.DefaultInterpolation=bo,is.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Qi{};gr.prototype.ValueTypeName="string",gr.prototype.ValueBufferType=Array,gr.prototype.DefaultInterpolation=xo,gr.prototype.InterpolantFactoryMethodLinear=void 0,gr.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Qi{};fh.prototype.ValueTypeName="vector";var mh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){c++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,c),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=h.length;p<u;p+=2){let f=h[p],_=h[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return _}return null}}},Jm=new mh,gh=class{constructor(e){this.manager=e!==void 0?e:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var pc=new Et,Ou=new N,Nu=new N,fs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=class extends fs{constructor(){super(new mi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*ca*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ms=class extends _a{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bu=new Et,Ja=new N,fc=new N,yh=class extends fs{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ja.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ja),fc.copy(i.position),fc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fc),i.updateMatrixWorld(),r.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Bu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},tr=class extends _a{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new yh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_h=class extends fs{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jo=class extends _a{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ng=new Et,rg=new Et,ag=new Et;var xa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Fu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Fu(){return(typeof performance>"u"?Date:performance).now()}var sg=new N,og=new Fi,lg=new N,cg=new N;var hg=new N,dg=new Fi,ug=new N,pg=new N;var wh="\\[\\]\\.:\\/",Km=new RegExp("["+wh+"]","g"),mc="[^"+wh+"]",Qm="[^"+wh.replace("\\.","")+"]",$m=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",mc)+/(WCOD+)?/.source.replace("WCOD",Qm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc)+"$"),e0=["material","materials","bones","map"],qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(e){let t=$m.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);e0.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let s=e[r];if(s===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=class{constructor(n,e,t){let i=t||qt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray],qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var mg=new Re;var gg=new N,vg=new N;var yg=new N;var _g=new N,xg=new Et,bg=new Et;var Mg=new N,Sg=new Xe,Eg=new Xe;var wg=new N,Tg=new N,Ag=new N;var Rg=new N,Cg=new rs;var Pg=new en;var Lg=new N;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var J=null,tl=["// noel.js - a wish for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const halo = light.burst();","await halo.rings();","","const dust = halo.scatter();","await tree.fill(dust);"],nt={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.48,bloomStart:4.34,bloomEnd:5.42,roseOut:5.26,cloudFull:6.36,skelStart:6.1,skelEnd:6.8,fillStart:6.4,fillEnd:9.25,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},wt=Math.PI*2,hp=4.25,Qt=(n,e,t)=>n<e?e:n>t?t:n,Dt=(n,e,t)=>{let i=Qt((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ah=n=>1-Math.pow(1-n,3),i0=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ut=(n,e)=>n+Math.random()*(e-n),vs=(n,e,t)=>n+(e-n)*t,Ea=n=>"rgb("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+")";function il(n,e,t,i,r,a){a=Math.min(a,i/2,r/2),n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function n0(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function r0(){if(!J||!J.ctx)return;let n=J.ctx,e=[J.lightSprite,J.cloudTex,J.redBauble,J.goldBauble,J.snowSprite];n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",n.globalAlpha=1;for(let t=0;t<e.length;t++){let i=e[t];i&&n.drawImage(i,0,0,i.width||64,i.height||64)}n.globalCompositeOperation="lighter",n.globalAlpha=.6,J.lightSprite&&n.drawImage(J.lightSprite,4,4,16,16),J.cloudTex&&n.drawImage(J.cloudTex,2,2,96,96),J.redBauble&&n.drawImage(J.redBauble,8,8,24,24),J.goldBauble&&n.drawImage(J.goldBauble,34,8,24,24),J.snowSprite&&n.drawImage(J.snowSprite,60,8,20,20),J.giftSprites&&(n.drawImage(J.giftSprites.front,86,8,32,24),n.drawImage(J.giftSprites.lid,122,8,32,24),n.drawImage(J.giftSprites.light,158,8,32,32)),n.globalAlpha=1,n.lineCap="round",n.lineJoin="round";for(let t of[17.5,9.5,7.3,4.55,.95])n.lineWidth=t,n.strokeStyle="rgba(255,214,234,0.9)",n.beginPath(),n.moveTo(4,4),n.quadraticCurveTo(16,10,34,6),n.stroke();n.fillStyle="rgba(255,230,244,0.9)",n.fillRect(10,10,7,7),n.beginPath(),n.arc(22,14,3,0,wt),n.fill(),n.restore(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,J.canvas.width,J.canvas.height)}function cp(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,n),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,wt),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,wt),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),i}function a0(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,wt),e.fill();for(let i=0;i<6;i++)e.save(),e.rotate(i*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,wt),e.fill(),n}function s0(n){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let o=n?28:44;for(let p=0;p<o;p++){let u=Math.random()*wt,f=Math.sqrt(Math.random())*501.76*.68,_=Math.cos(u)*f,S=Math.sin(u)*f*.74,m=501.76*Ut(.15,.31),E=s.createRadialGradient(_,S,0,_,S,m),y=Math.random(),v=y<.4?"255,174,214":y<.7?"255,208,232":y<.88?"240,164,226":"255,232,226";E.addColorStop(0,"rgba("+v+","+Ut(.12,.25).toFixed(3)+")"),E.addColorStop(.42,"rgba("+v+","+Ut(.06,.13).toFixed(3)+")"),E.addColorStop(1,"rgba("+v+",0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,m,0,wt),s.fill()}s.filter="blur(10px)";for(let p=0;p<(n?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),f=501.76*Ut(.18,.6),_=Math.cos(u)*f,S=Math.sin(u)*f*.68,m=501.76*Ut(.055,.13),E=s.createRadialGradient(_,S,0,_,S,m);E.addColorStop(0,"rgba(255,235,246,"+Ut(.18,.32).toFixed(3)+")"),E.addColorStop(.52,"rgba(255,198,228,0.09)"),E.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,m,0,wt),s.fill()}s.filter="none";let c=n?11e3:24e3;for(let p=0;p<c;p++){let u=Math.pow(Math.random(),.62),f=Math.random()*wt,_=501.76*u,S=Math.cos(f)*_,m=Math.sin(f)*_,E=.55+.45*Math.pow(.5+.5*Math.sin(f*3+u*10),2),y=Qt(1.05-u*.88,.12,1)*E,v=Math.random(),C=v<.56?"255,186,218":v<.8?"255,228,240":v<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+C+","+(Ut(.06,.28)*y).toFixed(3)+")";let L=Ut(.55,1.55);s.beginPath(),s.arc(S,m,L,0,wt),s.fill()}for(let p=0;p<(n?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,f=Math.random()*wt,_=Math.cos(f)*501.76*u,S=Math.sin(f)*501.76*u,m=Ut(.8,2),E=s.createRadialGradient(_,S,0,_,S,m*3.2);E.addColorStop(0,"rgba(255,244,250,"+Ut(.55,.9).toFixed(2)+")"),E.addColorStop(.35,"rgba(255,206,234,"+Ut(.18,.32).toFixed(2)+")"),E.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,m*3.2,0,wt),s.fill()}let h=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);h.addColorStop(0,"rgba(255,196,226,0.08)"),h.addColorStop(.54,"rgba(255,182,220,0.12)"),h.addColorStop(.82,"rgba(250,162,214,0.06)"),h.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,wt),s.fill(),s.globalCompositeOperation="destination-in";let d=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.64,"rgba(0,0,0,0.96)"),d.addColorStop(.84,"rgba(0,0,0,0.48)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.beginPath(),s.arc(0,0,501.76,0,wt),s.fill(),a}function Th(n,e,t){let i=document.createElement("canvas");i.width=Math.max(1,Math.ceil(n.w*e)),i.height=Math.max(1,Math.ceil(n.h*e));let r=i.getContext("2d");return r.setTransform(e,0,0,e,-n.x*e,-n.y*e),r.lineCap="butt",r.lineJoin="miter",t(r),i}function o0(n,e,t){let i=e*.78,r=e*.2,a=e*.085,s=-e*.49,o=t*.48,c=t*.5,h=c-o,d=s+i,p=n.createLinearGradient(s,h,s+i,c);p.addColorStop(0,"#fbd2df"),p.addColorStop(.35,"#f6b7cc"),p.addColorStop(.72,"#ea9cb7"),p.addColorStop(1,"#d57f9d"),n.fillStyle=p,il(n,s,h,i,o,e*.018),n.fill(),n.save(),il(n,s,h,i,o,e*.018),n.clip();let u=n.createLinearGradient(s,c,s+i*.86,h);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.4,"rgba(255,248,252,0.03)"),u.addColorStop(.56,"rgba(255,252,254,0.30)"),u.addColorStop(.66,"rgba(255,240,247,0.07)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(s,h,i,o);let f=n.createLinearGradient(0,h+o*.62,0,c);f.addColorStop(0,"rgba(120,36,68,0)"),f.addColorStop(1,"rgba(110,32,62,0.26)"),n.fillStyle=f,n.fillRect(s,h,i,o),n.restore(),n.strokeStyle="rgba(255,240,246,0.55)",n.lineWidth=Math.max(1,e*.006),n.beginPath(),n.moveTo(s+e*.015,h+e*.008),n.lineTo(d-e*.015,h+e*.008),n.stroke(),n.strokeStyle="rgba(140,56,86,0.35)",n.beginPath(),n.moveTo(s+e*.015,c-e*.008),n.lineTo(d-e*.015,c-e*.008),n.stroke();let _=n.createLinearGradient(d,h-a,d+r,c);_.addColorStop(0,"#e999b5"),_.addColorStop(.5,"#cf7695"),_.addColorStop(1,"#b25f7d"),n.fillStyle=_,n.beginPath(),n.moveTo(d,h),n.lineTo(d+r,h-a),n.lineTo(d+r,c-a),n.lineTo(d,c),n.closePath(),n.fill();let S=i*.14,m=s+i*.45,E=n.createLinearGradient(m,0,m+S,0);E.addColorStop(0,"#f6c9da"),E.addColorStop(.32,"#fff6fa"),E.addColorStop(.62,"#ffe4ee"),E.addColorStop(1,"#edb0c6"),n.fillStyle=E,n.fillRect(m,h,S,o),n.strokeStyle="rgba(222,148,176,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(m,h,S,o);let y=d+r*.08,v=i*.115,C=n.createLinearGradient(y,0,y+v,0);C.addColorStop(0,"#edb3c8"),C.addColorStop(.5,"#ffe4ee"),C.addColorStop(1,"#d891ac"),n.fillStyle=C,n.beginPath(),n.moveTo(y,h-a*.08),n.lineTo(y+v,h-a*.1),n.lineTo(y+v,c-a*.9),n.lineTo(y,c-a*.88),n.closePath(),n.fill();let L=h+o*.4,P=o*.13,H=n.createLinearGradient(0,L,0,L+P);H.addColorStop(0,"#ffe7f0"),H.addColorStop(.5,"#fff6fa"),H.addColorStop(1,"#f2bcd1"),n.fillStyle=H,n.fillRect(s,L,i,P),n.beginPath(),n.moveTo(d,L),n.lineTo(d+r,L-a),n.lineTo(d+r,L+P-a),n.lineTo(d,L+P),n.closePath(),n.fillStyle="rgba(236,168,194,0.9)",n.fill(),n.strokeStyle="rgba(214,140,168,0.5)",n.lineWidth=Math.max(.8,e*.004),n.beginPath(),n.moveTo(s,L),n.lineTo(s+i,L),n.moveTo(s,L+P),n.lineTo(s+i,L+P),n.stroke()}function l0(n,e,t){let i=e*.83,r=e*.2,a=e*.088,s=t*.16,o=-i*.5,c=o+i,h=o+i*.48+r*.3,d=i*.135,p=h-d*.5,u=n.createLinearGradient(p,0,p+d,0);u.addColorStop(0,"#f6c9da"),u.addColorStop(.32,"#fff6fa"),u.addColorStop(.62,"#ffe4ee"),u.addColorStop(1,"#edb0c6");let f=n.createLinearGradient(o,-s-a,c+r,-s);f.addColorStop(0,"#ffe1ec"),f.addColorStop(.55,"#fbc4d8"),f.addColorStop(1,"#f0a4c0"),n.fillStyle=f,n.beginPath(),n.moveTo(o,-s),n.lineTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(o+r,-s-a),n.closePath(),n.fill(),n.fillStyle=u,n.beginPath(),n.moveTo(p,-s),n.lineTo(p+d,-s),n.lineTo(p+d+r,-s-a),n.lineTo(p+r,-s-a),n.closePath(),n.fill();let _=n.createLinearGradient(c,-s,c+r,0);_.addColorStop(0,"#e294b0"),_.addColorStop(1,"#b96481"),n.fillStyle=_,n.beginPath(),n.moveTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(c+r,-a),n.lineTo(c,0),n.closePath(),n.fill();let S=n.createLinearGradient(o,-s,c,0);S.addColorStop(0,"#ffe3ee"),S.addColorStop(.38,"#fac0d5"),S.addColorStop(1,"#e999b6"),n.fillStyle=S,il(n,o,-s,i,s,e*.016),n.fill(),n.fillStyle=u,n.fillRect(p,-s,d,s),n.strokeStyle="rgba(228,156,184,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(p,-s,d,s),n.strokeStyle="rgba(255,244,249,0.6)",n.beginPath(),n.moveTo(o+e*.02,-s+e*.007),n.lineTo(c-e*.02,-s+e*.007),n.stroke(),n.save(),n.translate(h,-s-a*.62);let m=e*.2,E=t*.115;for(let v of[-1,1]){let C=n.createLinearGradient(0,0,v*m*.6,E*1.9);C.addColorStop(0,"#ffeaf2"),C.addColorStop(.6,"#f9c2d6"),C.addColorStop(1,"#eb9fbb"),n.fillStyle=C,n.beginPath(),n.moveTo(v*m*.12,E*.1),n.bezierCurveTo(v*m*.42,E*.55,v*m*.58,E*1.15,v*m*.72,E*1.72),n.lineTo(v*m*.5,E*1.52),n.lineTo(v*m*.38,E*1.86),n.bezierCurveTo(v*m*.3,E*1.22,v*m*.12,E*.62,-v*m*.04,E*.16),n.closePath(),n.fill(),n.strokeStyle="rgba(224,150,178,0.55)",n.lineWidth=Math.max(.8,e*.004),n.stroke()}for(let v of[-1,1]){n.save(),n.translate(v*m*.46,-E*.62),n.rotate(v*.3);let C=n.createRadialGradient(-v*m*.24,-E*.18,0,0,0,m*.72);C.addColorStop(0,"#fff8fb"),C.addColorStop(.45,"#ffe1ec"),C.addColorStop(.85,"#f7bdd3"),C.addColorStop(1,"#e89bb8"),n.fillStyle=C,n.beginPath(),n.ellipse(0,0,m*.6,E*.78,0,0,wt),n.fill(),n.strokeStyle="rgba(222,148,176,0.60)",n.lineWidth=Math.max(1,e*.005),n.stroke(),n.beginPath(),n.ellipse(v*m*.03,E*.03,m*.3,E*.43,v*-.12,0,wt);let L=n.createLinearGradient(0,-E*.45,0,E*.45);L.addColorStop(0,"rgba(98,16,44,0.42)"),L.addColorStop(.55,"rgba(132,34,66,0.25)"),L.addColorStop(1,"rgba(255,226,238,0.22)"),n.fillStyle=L,n.fill(),n.beginPath(),n.ellipse(v*m*.06,E*.06,m*.27,E*.34,0,.2,wt*.86),n.strokeStyle="rgba(210,130,160,0.45)",n.lineWidth=Math.max(.8,e*.004),n.stroke(),n.beginPath(),n.ellipse(-v*m*.12,-E*.2,m*.22,E*.25,0,Math.PI*1.02,Math.PI*1.88),n.strokeStyle="rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,e*.005),n.stroke(),n.restore()}let y=n.createRadialGradient(-m*.06,-E*.1,0,0,0,m*.24);y.addColorStop(0,"#ffffff"),y.addColorStop(.55,"#ffe8f1"),y.addColorStop(1,"#eaa5bf"),n.fillStyle=y,n.beginPath(),n.ellipse(0,0,m*.22,E*.42,0,0,wt),n.fill(),n.strokeStyle="rgba(214,138,166,0.66)",n.lineWidth=Math.max(.9,e*.0045),n.stroke(),n.restore()}function c0(n,e){let t=e*1.05,i=n.createRadialGradient(0,0,0,0,0,t);i.addColorStop(0,"rgba(255,247,251,0.76)"),i.addColorStop(.3,"rgba(255,212,232,0.48)"),i.addColorStop(.66,"rgba(255,150,200,0.18)"),i.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,t,0,wt),n.fill()}function h0(){if(!J||!J.gift)return;let n=J.gift,e=n.w,t=n.h,i=Math.max(1.5,Math.min(3,J.dpr*1.5)),r={x:-.53*e,y:-.03*t,w:1.06*e,h:.59*t},a={x:-.47*e,y:-.42*t,w:1.14*e,h:.49*t},s=e*2.1,o=Math.max(1,Math.min(1.5,640/s));J.giftSprites={frontBox:r,lidBox:a,front:Th(r,i,c=>o0(c,e,t)),lid:Th(a,i,c=>l0(c,e,t)),light:Th({x:-e*1.05,y:-e*1.05,w:s,h:s},o,c=>c0(c,e))}}function d0(n,e,t,i){let r=Dt(nt.lidStart,nt.lidEnd,e),a=.9+.1*Dt(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,o=t.h,c=t.x,h=t.y,d=J.minD,p=.35+.65*Dt(.2,.7,e),u=n.createRadialGradient(c,h-o*.1,0,c,h-o*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),n.fillStyle=u,n.beginPath(),n.arc(c,h-o*.1,s*1.95,0,wt),n.fill();let f=(.1+.84*Dt(nt.lidStart-.12,nt.lidStart+.22,e))*(1-Dt(nt.flashEnd,nt.flashEnd+.5,e));if(f>.01){let Q=h-o*.52-r*o*.22,ae=n.createLinearGradient(c-s*2.6,0,c+s*2.6,0);ae.addColorStop(0,"rgba(255,150,200,0)"),ae.addColorStop(.5,"rgba(255,222,238,"+.62*f+")"),ae.addColorStop(1,"rgba(255,150,200,0)"),n.fillStyle=ae,n.fillRect(c-s*2.6,Q-Math.max(.8,o*.012),s*5.2,Math.max(1.6,o*.024))}n.save(),n.translate(c,h),n.scale(a,a);let _=s*.78,S=s*.2,m=s*.085,E=-s*.49,y=o*.48,v=o*.5,C=v-y,L=E+_,P=J.giftSprites;n.beginPath(),n.moveTo(E,C),n.lineTo(L,C),n.lineTo(L+S,C-m),n.lineTo(E+S,C-m),n.closePath();let H=n.createLinearGradient(0,C-m,0,C);if(H.addColorStop(0,"#5a2338"),H.addColorStop(1,"#8e3f5c"),n.fillStyle=H,n.fill(),r>.01&&P){let Q=E+_*.46,ae=C-m*.5;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=r;let k=s*1.05;n.drawImage(P.light,Q-k,ae-k*.66,k*2,k*2*.66),n.restore()}P&&n.drawImage(P.front,P.frontBox.x,P.frontBox.y,P.frontBox.w,P.frontBox.h);let q=r*o*.33,W=o*.16;if(n.save(),n.translate(0,C-m*.35-q),n.rotate(-r*.17),n.translate(0,(1-r)*W),P&&n.drawImage(P.lid,P.lidBox.x,P.lidBox.y,P.lidBox.w,P.lidBox.h),n.restore(),e>nt.lidStart-.18&&e<nt.flashEnd+.55){let Q=Dt(nt.lidStart-.18,nt.lidStart+.2,e)*(1-Dt(nt.flashEnd,nt.flashEnd+.55,e));for(let ae=0;ae<16;ae++){let k=ae*2.399,$=s*(.42+.55*(ae*37%10)/10),re=Math.cos(k)*$,we=-o*.45+Math.sin(k)*$*.62,Ue=.4+.6*Math.sin(e*9+ae*1.7),ve=Math.max(1,s*.012*(.6+.5*Ue));n.globalAlpha=Q*(.35+.45*Ue),n.fillStyle=ae%3===0?"#ffe0ee":"#fff4fa",n.fillRect(re-ve/2,we-ve/2,ve,ve)}n.globalAlpha=1}n.restore()}function u0(n,e,t,i,r){let a=r?11:12.5,s=r?15:18,o=13,c=11,h=20,d=1-Dt(5.35,5.95,e);if(d<=.01)return;let p=Math.min(318,t*.42),u=h+tl.length*s+c*2;n.save(),n.globalAlpha=d*.92,n.fillStyle="rgba(6,10,18,0.70)",il(n,22,22,p,u,9),n.fill(),n.strokeStyle="rgba(150,190,235,0.16)",n.lineWidth=1,n.stroke(),n.textAlign="left",n.textBaseline="top",n.font="700 "+(a+1)+"px Consolas,Menlo,monospace",n.fillStyle="#e7c98e",n.fillText("noel.js",22+o,22+c),n.font=a+"px Consolas,Menlo,monospace";let f=tl.reduce((E,y)=>E+y.length,0),S=Math.floor(Dt(.25,nt.codeEnd,e)*f),m=null;for(let E=0;E<tl.length;E++){let y=tl[E],v=y.slice(0,Math.max(0,Math.min(y.length,S)));S-=y.length,v&&(n.fillStyle=y.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",n.fillText(v,22+o,22+c+h+E*s)),S<0&&!m&&(m={x:22+o+(v?n.measureText(v).width:0),y:22+c+h+E*s}),S===0&&!m&&(m={x:22+o+(v?n.measureText(v).width:0),y:22+c+h+E*s})}m&&Math.floor(e*2.2)%2===0&&(n.fillStyle="#e8f4ff",n.fillText("|",m.x,m.y)),n.restore()}function p0(n,e){let t=n*.5,i=e*.095,r=e*.83,a=n*.215,s=[];for(let o=0;o<9;o++){let c=o/8,h=r-(r-e*.29)*Math.pow(c,1.05),d=e*(.105*(1-c*.55));s.push({cy:h,top:h-d,hw:a*(1-c*.86)*(o===8?.5:1),t:c})}return{cx:t,topY:i,bottomY:r,tiers:s,w:n,h:e}}function dp(n){return[n.x+n.w*(-.49+.78*.46),n.y+n.h*.02-n.w*.085*.5]}function f0(n,e,t,i,r){let a=e.bottomY+i*.028,s=e.topY+i*.03,o=Math.max(e.baseHW*1.045,r*.16),c=a-(a-s)*Math.pow(Qt(n,0,1),.9),h=o*Math.pow(1-Qt(n,0,1),.86)+r*.005,d=-Math.PI/2+n*wt*hp;return[e.cx+Math.cos(d)*h,c+Math.sin(d)*h*.215,h]}function Rh(n,e,t){let i=J.skel,r=J.minD,[a,s]=f0(n,i,e,t,r),o=J.gift,[c,h]=dp(o),d=Dt(0,.105,n);return[c+(a-c)*d,h+(s-h)*d]}function up(n,e){let t=n.tiers.slice().sort((i,r)=>r.cy-i.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let i=0;i<t.length-1;i++){let r=t[i],a=t[i+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),o=s*s*(3-2*s);return Math.max(2,vs(r.hw,a.hw,o))}}return Math.max(2,t[t.length-1].hw)}function m0(n){let e=[],t=J.isMobile?300:460,i=n.bottomY+(n.topY-n.bottomY)*.015,r=n.topY+(n.bottomY-n.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let o=s/t,c=vs(i,r,Math.pow(o,.94)),h=up(n,c)*.925,d=-Math.PI*.62+o*wt*a;e.push([n.cx+Math.cos(d)*h,c+Math.sin(d)*h*.165])}return e}function pp(){let n=Math.random();return n<.42?[255,154,200]:n<.68?[255,196,222]:n<.84?[240,110,162]:n<.94?[255,232,242]:[255,214,170]}function g0(n){let e=Math.random();return n===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:n===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:n===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:n===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:n===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:n===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function v0(n,e,t,i){let r=Qt(i||0,0,Math.max(0,t-.002)),a=Math.max(18,Math.floor(460*Math.max(.04,t-r))),s=[];for(let o=0;o<=a;o++)s.push(Rh(r+(t-r)*o/a,n,e));return s}function y0(n,e,t,i,r,a,s){if(t<=5e-4||s<=.01)return;let o=Qt(i||0,0,Math.max(0,t-.002)),c=v0(r,a,t,o),h=J.sc;n.save(),n.lineCap="round",n.lineJoin="round";let d=(u,f)=>{n.lineWidth=u*h,n.strokeStyle=f,n.beginPath(),n.moveTo(c[0][0],c[0][1]);for(let _=1;_<c.length-1;_++){let S=(c[_][0]+c[_+1][0])*.5,m=(c[_][1]+c[_+1][1])*.5;n.quadraticCurveTo(c[_][0],c[_][1],S,m)}n.lineTo(c[c.length-1][0],c[c.length-1][1]),n.stroke()};d(17.5,"rgba(255,126,186,"+.06*s+")"),d(9.5,"rgba(255,180,216,"+.105*s+")"),d(7.3,"rgba(186,30,46,"+.96*s+")"),d(4.55,"rgba(249,235,210,"+.99*s+")"),d(.95,"rgba(255,253,242,"+.72*s+")");let p=Math.floor((J.isMobile?54:104)*Math.min(1,t*1.25));n.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let f=(u+.5)/p,_=Math.min(.34,t-o),S=Math.max(o,t-.34)+f*_,m=Math.min(c.length-1,Math.floor(Qt((S-o)/Math.max(t-o,1e-4),0,1)*(c.length-1))),E=c[m],y=u*2.17,v=.35+.65*Math.sin(e*4.1+y);if(v<=.02)continue;let C=Math.sin(y*2.9)*10*h,L=(.8+1.9*(.5+.5*Math.sin(y*1.3)))*h;n.globalAlpha=Qt(s*v,0,1)*.85,n.fillStyle=u%4===0?"#ffc3df":u%4===1?"#fff1f8":u%4===2?"#ff8fc4":"#ffe6c8",n.fillRect(E[0]+C,E[1]+Math.cos(y*1.7)*7,L,L)}n.restore()}function _0(n,e,t,i,r,a){if(r<=.01)return;let s=25*a,o=n.createRadialGradient(e,t,0,e,t,s);o.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),o.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),o.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),o.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,s,0,wt),n.fill();let c=r*(.62+.18*Math.sin(i*9)),h=n.createLinearGradient(e-s*3.4,0,e+s*3.4,0);h.addColorStop(0,"rgba(255,160,210,0)"),h.addColorStop(.5,"rgba(255,232,244,"+c+")"),h.addColorStop(1,"rgba(255,160,210,0)"),n.fillStyle=h,n.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),n.globalAlpha=c,n.fillStyle="#fff0f6",n.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),n.globalAlpha=1}function Er(n,e){let t=Math.sin(n*127.1+e*311.7+.137)*43758.5453123;return t-Math.floor(t)}function x0(n){let e=n?[82,62,44]:[176,132,104],t=[];for(let i=0;i<3;i++){let r=e[i];for(let a=0;a<r;a++){let s=i*1e3+a,o=Er(s,5),c=o<.46?[255,243,250]:o<.74?[255,210,234]:o<.92?[255,164,214]:[255,228,190];t.push({a:a/r*wt+(Er(s,1)-.5)*.055+i*.41,layer:i,rj:.955+.09*Er(s,2),size:.85+2.05*Math.pow(Er(s,3),1.7),ph:Er(s,4)*wt,sp:2.1+3.6*Er(s,6),lift:.55+.85*Er(s,7),col:c})}}return t}function b0(n,e,t){let i=nt.climbEnd-.14,r=nt.roseOut+.38;if(e<i||e>r)return;let a=Qt((e-i)/(r-i),0,1),s=J.roseHoldX,o=J.roseHoldY,c=J.minD,h=Dt(0,.14,a),d=1-Dt(.64,1,a);if(h*d<=.01)return;let p=Ah(Qt((e-i)/.38,0,1)),u=h*d*p;n.save(),n.globalCompositeOperation="lighter",n.translate(s,o),n.scale(1,.19);let f=n.createRadialGradient(0,0,c*.08,0,0,c*.48);f.addColorStop(0,"rgba(255,214,238,0)"),f.addColorStop(.68,"rgba(255,164,214,"+.04*u+")"),f.addColorStop(.86,"rgba(255,222,242,"+.095*u+")"),f.addColorStop(1,"rgba(255,150,205,0)"),n.fillStyle=f,n.beginPath(),n.arc(0,0,c*.48,0,wt),n.fill(),n.restore();let _=[1,.7,1.22],S=[0,.075,.035],m=[1,.68,.38],E=[.55,1.05,.32];n.save(),n.globalCompositeOperation="lighter";let y=J.bloomRings||[];for(let v=0;v<y.length;v++){let C=y[v],L=C.layer,P=Qt((a-S[L])/(1-S[L]),0,1),H=Ah(Qt((e-i-S[L]*.55)/.36,0,1)),q=Dt(.27,.96,P),W=Dt(0,.17,P),Q=1-Dt(.61,1,P),ae=W*Q*m[L];if(ae<=.012)continue;let k=.58+.42*Math.sin(e*C.sp+C.ph),$=Qt(ae*(.46+.54*k),0,1);if($<=.015)continue;let re=c*(.06+.34*H+.075*q)*_[L],we=c*(.022+.058*H+.028*q)*_[L],Ue=C.a+(L===2?e*.2:0),ve=.5-.5*Math.sin(Ue),pe=o+[.004,-.016,.012][L]*c-q*E[L]*c*.03,Se=s+Math.cos(Ue)*re*C.rj+Math.cos(Ue)*q*c*.016*C.lift,ee=pe+Math.sin(Ue)*we*C.rj-q*c*(.008+.04*ve)*C.lift*(L===1?1.15:1),he=C.size*t*(.78+.38*k);if(n.globalAlpha=$,C.size>2.15){let Ne=he*5.4;n.globalAlpha=$*.48,n.drawImage(J.lightSprite,Se-Ne/2,ee-Ne/2,Ne,Ne),n.globalAlpha=$}n.fillStyle=Ea(C.col),n.beginPath(),n.arc(Se,ee,he*.62,0,wt),n.fill(),C.size>2.05&&L===0&&(n.globalAlpha=$*.55,n.fillRect(Se-he*1.25,ee-he*.14,he*2.5,he*.28),n.fillRect(Se-he*.14,ee-he*1.25,he*.28,he*2.5))}n.restore()}function M0(n,e,t){let i=Dt(nt.roseOut-.34,nt.roseOut+.46,e)*t;if(i<=.01)return;let r=J.cloud,a=J.w,s=J.h,o=.042*e;n.save(),n.translate(r.x,r.y),n.scale(1,r.sq);let c=n.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);c.addColorStop(0,"rgba(255,192,224,"+.17*i+")"),c.addColorStop(.5,"rgba(255,164,212,"+.1*i+")"),c.addColorStop(.82,"rgba(240,136,200,"+.035*i+")"),c.addColorStop(1,"rgba(240,136,200,0)"),n.fillStyle=c,n.beginPath(),n.arc(0,0,r.R*1.16,0,wt),n.fill(),n.rotate(o),n.globalCompositeOperation="lighter",n.globalAlpha=i*.8;let h=r.R*2;n.drawImage(J.cloudTex,-r.R,-r.R,h,h),n.rotate(.8-o*1.5),n.globalAlpha=i*.3,n.drawImage(J.cloudTex,-r.R*.88,-r.R*.88,h*.88,h*.88),n.rotate(-2.1+o*.8),n.globalAlpha=i*.13;let d=h*1.08;n.drawImage(J.cloudTex,-d/2,-d/2,d,d),n.restore()}function gs(n,e){return 1}function S0(n,e,t,i,r){if(i<=.001)return;let a=30*r*(.55+.45*i),s=.94+.06*Math.sin(performance.now()*.0022),o=n.createRadialGradient(e,t,0,e,t,a*3.3);o.addColorStop(0,"rgba(255,247,214,"+.68*i+")"),o.addColorStop(.26,"rgba(255,218,146,"+.34*i+")"),o.addColorStop(.62,"rgba(255,192,108,"+.11*i+")"),o.addColorStop(1,"rgba(255,178,90,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,a*3.3,0,wt),n.fill();let c=(u,f,_,S)=>{n.beginPath();for(let m=0;m<u*2;m++){let E=-Math.PI/2+S+m*Math.PI/u,y=m%2===0?f:_,v=e+Math.cos(E)*y,C=t+Math.sin(E)*y;m===0?n.moveTo(v,C):n.lineTo(v,C)}n.closePath()};n.save(),n.globalCompositeOperation="lighter",(u=>{let f=n.createLinearGradient(e-u,0,e+u,0);f.addColorStop(0,"rgba(255,214,140,0)"),f.addColorStop(.5,"rgba(255,246,214,"+.66*i+")"),f.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=f,n.fillRect(e-u,t-.9*r,u*2,1.8*r),n.save(),n.translate(e,t),n.rotate(Math.PI/2),n.fillStyle=f,n.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),n.restore()})(a*2.6),n.restore(),n.save(),n.shadowColor="rgba(255,188,84,0.88)",n.shadowBlur=a*.62;let d=n.createLinearGradient(e,t-a,e,t+a);d.addColorStop(0,"rgba(255,242,178,"+.96*i+")"),d.addColorStop(.48,"rgba(255,205,98,"+.96*i+")"),d.addColorStop(1,"rgba(224,146,48,"+.92*i+")"),n.fillStyle=d,c(5,a*s,a*.43*s,0),n.fill(),n.restore();let p=n.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+i+")"),p.addColorStop(.42,"rgba(255,246,204,"+i+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*i+")"),n.fillStyle=p,c(5,a*.72*s,a*.3*s,0),n.fill(),n.fillStyle="rgba(255,255,248,"+.96*i+")",n.beginPath(),n.arc(e,t,a*.13,0,wt),n.fill()}function E0(){let e=J.isMobile?3600:9e3,t=[];for(let i=0;i<e;i++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Ut(3.2,5.4):a===5?Ut(3,5.1):a===6?Ut(2.3,4.3):a===1?Ut(1.35,2.45):a===4?Ut(1.05,2.5):a===0?Ut(2,4.8):Ut(1.05,2.1);t.push({idx:i,kind:a,size:s,color:g0(a),pink:pp(),delay:Math.random(),cloudAngle:Math.random()*wt,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Ut(-.8,.8),burstAngle:Math.random()*wt,burstDist:.14+.86*Math.random(),burstSpin:Ut(-1.4,1.4),swirl:Ut(-1,1),lift:Ut(.5,1),tw:Math.random()*wt,twSpeed:Ut(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function w0(){let n=J.skel,e=J.treeRibbonPts,t=J.minD,i=n.bottomY+(n.topY-n.bottomY)*.012,r=n.topY+(n.bottomY-n.topY)*.072;for(let a of J.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*wt,u=J.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=n.cx+Math.cos(p)*u,a.ty=n.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),o=vs(i,r,s),c=up(n,o)*(.91+.075*Math.random()),h=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(h=(h<0?-1:1)*(.52+.45*Math.random()));let d=n.cx+h*c;if(a.tx=d,a.ty=o,a.tnx=h,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=Qt(.43*s+.33*(1-Math.abs(h))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Ut(-2.2,2.2),a.ty=u[1]+Ut(-2.2,2.2),a.tnx=(u[0]-n.cx)/Math.max(1,n.baseHW||t*.2),a.tny=.6,a.order=Qt(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function T0(n,e){if(e<nt.bloomStart)return;let t=J.skel,i=J.w,r=J.h,a=J.minD,s=J.cloud,o=J.sc,c=s.x,h=s.y,d=s.R,p=s.R*s.sq,u=J.roseHoldX,f=J.roseHoldY,_=J.isMobile?420:880,S=nt.bloomStart+.42,m=Dt(nt.bloomStart+.34,nt.bloomStart+.62,e),E=Dt(nt.roseOut-.06,nt.roseOut+.42,e);n.save(),n.globalCompositeOperation="lighter";for(let y=0;y<J.parts.length;y++){if(y>=_&&e<nt.roseOut)continue;let v=J.parts[y],C=v.cloudAngle+v.cloudSpin*e,L=v.cloudR,P=c+Math.cos(C)*d*L,H=h+Math.sin(C)*p*L,q=Ah(Qt((e-S-v.delay*.16)/.72,0,1)),W=v.burstAngle,Q=v.burstDist>.42?.8+.2*v.burstDist:.24+.55*v.burstDist,ae=.5-.5*Math.sin(W),k=u+Math.cos(W)*a*(.035+.56*q*Q),$=f+Math.sin(W)*a*(.018+.038*q*Q)-q*a*(.01+.032*ae)*v.lift;k+=Math.cos(W)*E*a*.03*Q,$-=E*a*(.012+.026*ae)*Q*v.lift;let re=y<_?m*(.2+.66*q)*(.48+.52*Math.sin(e*v.twSpeed+v.tw))*(1-.5*E):0;re<0&&(re=0);let we=v.pink[0],Ue=v.pink[1],ve=v.pink[2],pe=we,Se=Ue,ee=ve,he=Dt(nt.roseOut+v.delay*.24,nt.cloudFull+v.delay*.16,e);if(he>0){let Y=Math.sin(he*Math.PI)*a*.022*v.swirl;k+=(P-k)*he+Y,$+=(H-$)*he+Math.sin(he*Math.PI)*a*.025;let se=he*(.38+.44*Math.sin(e*v.twSpeed+v.tw));re=y<_?Math.max(re*(1-he),se):se*Dt(nt.roseOut,nt.roseOut+.26,e)}let Ne=0;if(e>=nt.fillStart){let Y=nt.fillStart+v.order*1.38,se=Dt(Y,Y+.95,e);if(Ne=se,se>0){let X=1-se,oe=(v.tx-t.cx)/Math.max(1,t.baseHW),Z=a*.042*v.lift,K=c+Qt(oe,-1.5,1.5)*d*(.22+.3*v.cloudR)+v.swirl*a*.012,ne=h+(v.cloudR-.46)*p*.85,ye=v.tx,Me=v.ty,O=vs(K,ye,.32)+v.swirl*a*.05,_e=vs(ne,Me,.3)-Z,te=ye+(oe>=0?1:-1)*a*.03*(.3+.7*(1-v.tny)),ie=Me+a*.02,Ce=X*X*X*K+3*X*X*se*O+3*X*se*se*te+se*se*se*ye,ze=X*X*X*ne+3*X*X*se*_e+3*X*se*se*ie+se*se*se*Me;k=Ce,$=ze;let je=Dt(.16,.82,se);pe=we+(v.color[0]-we)*je,Se=Ue+(v.color[1]-Ue)*je,ee=ve+(v.color[2]-ve)*je,se>=1?(k=v.tx+Math.sin(e*.8+v.tw)*1.1,$=v.ty+Math.sin(e*1.15+v.tw)*.9,re=.78+.22*Math.sin(e*v.twSpeed+v.tw)):re=(.6+.4*Math.sin(e*v.twSpeed+v.tw))*Dt(0,.14,se)}}if(re<=.015)continue;let F=gs(k,$);if(F<=.015)continue;re*=F,re>1&&(re=1);let B=Ne>=.9;if(n.globalCompositeOperation=B&&(v.kind===0||v.kind===2||v.kind===3||v.kind===5||v.kind===6)?"source-over":"lighter",n.globalAlpha=re*(B?1:.82),B&&v.kind===1){let Y=v.size*3.7*o;n.globalAlpha=re*.86,n.drawImage(J.lightSprite,k-Y/2,$-Y/2,Y,Y),n.globalAlpha=re,n.fillStyle=Ea([Math.min(255,pe+18),Math.min(255,Se+18),Math.min(255,ee+18)]);let se=v.size*1.05*o;n.fillRect(k-se/2,$-se/2,se,se)}else if(B&&(v.kind===2||v.kind===5)){let Y=v.size*1.14*o*v.sprite;n.drawImage(v.kind===2?J.redBauble:J.goldBauble,k-Y,$-Y,Y*2,Y*2)}else if(B&&v.kind===6){let Y=v.size*1.35*o*v.sprite;n.globalAlpha=re*.92,n.drawImage(J.snowSprite,k-Y,$-Y,Y*2,Y*2)}else if(B&&v.kind===4){let Y=v.size*1.05*o;n.fillStyle=Ea([pe,Se,ee]),n.fillRect(k-Y*.16,$-Y*1.35,Y*.32,Y*2.7),n.fillRect(k-Y*1.35,$-Y*.16,Y*2.7,Y*.32)}else if(B&&v.kind===0){let Y=v.size*o;n.fillStyle=Ea([pe,Se,ee]),n.fillRect(k-Y*.62,$-Y*.32,Y*1.24,Y*.64),n.fillStyle="rgba(106,154,116,"+.55*re+")",n.fillRect(k-Y*.2,$-Y*.58,Y*.4,Y*1.16)}else{let Y=v.size*o*(B?1:.66);n.fillStyle=Ea([pe,Se,ee]),n.fillRect(k-Y/2,$-Y/2,Y,Y)}}n.restore()}function A0(n,e,t,i){let r=J.fallers,a=J.isMobile?300:640;if(e>=nt.climbStart&&e<=nt.climbEnd+.05&&n>0){J.emitAcc+=n*(J.isMobile?170:330);let o=J.sNow;for(;J.emitAcc>=1;){if(J.emitAcc-=1,o<=.01)continue;let c=Math.max(0,o-Math.pow(Math.random(),1.6)*.07),h=Rh(c,t,i),d=Math.sin(c*wt*hp-Math.PI/2),p={x:h[0]+Ut(-13,13),y:h[1]+Ut(-11,11),vx:Ut(-24,28)-d*10,vy:Ut(10,38),g:Ut(10,24),life:0,max:Ut(2.8,5),size:Ut(1.75,3.45),ph:Ut(0,wt),col:pp(),swirl:Ut(-1,1)};r.length>=a?r[J.emitIdx++%a]=p:r.push(p)}}R0(n,e)}function R0(n,e){let t=J.fallers;if(t.length){J.ctx.save(),J.ctx.globalCompositeOperation="lighter";for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.life+=n,r.life>=r.max||r.y>J.h+20){t.splice(i,1);continue}r.vy+=r.g*n,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*n,r.y+=r.vy*n;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let o=gs(r.x,r.y);if(o<=.01)continue;s*=o*Dt(0,.12,a);let c=r.size*J.sc;if(J.ctx.globalAlpha=s,r.size>2.35){let h=c*5.6;J.ctx.globalAlpha=s*.55,J.ctx.drawImage(J.lightSprite,r.x-h/2,r.y-h/2,h,h),J.ctx.globalAlpha=s}J.ctx.fillStyle=Ea(r.col),J.ctx.beginPath(),J.ctx.arc(r.x,r.y,c*.62,0,wt),J.ctx.fill(),r.size>2&&(J.ctx.globalAlpha=s*.5,J.ctx.fillRect(r.x-c*1.5,r.y-c*.16,c*3,c*.32),J.ctx.fillRect(r.x-c*.16,r.y-c*1.5,c*.32,c*3))}J.ctx.restore()}}function fp(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(n,e),i=null;try{i=J.getSkeleton&&J.getSkeleton()}catch{}(!i||!i.tiers||!i.tiers.length)&&(i=p0(n,e)),i.baseHW=i.tiers[0].hw,J.w=n,J.h=e,J.minD=t,J.skel=i,J.sc=Qt(t/900,.72,1.22);let r=Qt(t*.225,142,238)*(J.isMobile?.88:1),a=r*.88;J.gift={w:r,h:a,x:i.cx,y:Math.min(e-a*.95,i.bottomY-a*.44)},h0(),J.roseR=Qt(t*.166,88,176),J.roseHoldX=i.cx,J.roseHoldY=i.topY+e*.03,J.cloud={x:n*.5,y:Math.min(e*.93,i.bottomY+e*.095),R:n*.575,sq:J.isMobile?.265:.205},J.revealCx=i.cx,J.revealCy=i.topY+(i.bottomY-i.topY)*.52,J.feather=Math.max(150,t*.34),J.maxR=Math.hypot(Math.max(J.revealCx,n-J.revealCx),Math.max(J.revealCy,e-J.revealCy))+J.feather*.72,J.treeRibbonPts=m0(i),w0()}function mp(n){if(J||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let e=!!(n&&n.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"#03040b",contain:"strict",isolation:"isolate"});let i=document.createElement("div");Object.assign(i.style,{position:"absolute",inset:"0",willChange:"auto"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),i.appendChild(r),i.appendChild(a),t.appendChild(i),document.body.appendChild(t);let s=a.getContext("2d"),o=Math.min(window.devicePixelRatio||1,2),c=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*o)),a.height=Math.max(1,Math.floor(window.innerHeight*o)),J&&fp()};J={active:!0,start:performance.now(),stage:t,veil:i,dark:r,canvas:a,ctx:s,dpr:o,isMobile:e,getSkeleton:n&&n.getSkeleton||null,onFinish:n&&n.onFinish||null,onReveal:n&&n.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:c},J.cloudTex=s0(e),J.lightSprite=n0(),J.redBauble=cp("#ff6b5d","#a41622","#ffd4b2"),J.goldBauble=cp("#ffe28a","#b7781e","#fff9dd"),J.snowSprite=a0(),J.bloomRings=x0(e),J.parts=E0(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:J.skel,roseHoldY:J.roseHoldY,roseHoldX:J.roseHoldX,roseR:J.roseR,cloud:J.cloud,gift:J.gift,parts:J.parts.length})),J.bgStars=[];for(let h=0;h<90;h++)J.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*wt});return c(),r0(),window.addEventListener("resize",c),t.addEventListener("pointerdown",()=>gp(),{once:!0}),nl(),!0}function nl(){if(!J||!J.active)return;let n=Math.max(0,(performance.now()-J.start)/1e3),e=J.lastT==null?0:Qt(n-J.lastT,0,.05);J.lastT=n;let{ctx:t,dpr:i,isMobile:r}=J,a=window.innerWidth,s=window.innerHeight;(a!==J.w||s!==J.h)&&fp();let o=J.minD,c=J.sc,h=J.skel;t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a,s);let d=window.__NOEL_PERF__?window.__noelPerfLog||(window.__noelPerfLog=[]):null,p=d?performance.now():0,u=d?v=>{let C=performance.now();d.push({T:+n.toFixed(3),name:v,ms:+(C-p).toFixed(2)}),p=C}:null;if(n>=nt.revealStart){if(!J.revealed){J.revealed=!0,J.stage.style.background="transparent",J.veil.style.willChange="mask-image, -webkit-mask-image";try{J.onReveal&&J.onReveal()}catch{}}J.revealK=Dt(nt.revealStart,nt.revealEnd,n),J.holeR=(J.maxR+J.feather*.45)*Math.pow(J.revealK,1.12);let v=Math.max(0,J.holeR-J.feather*.32),C=J.holeR+J.feather,L="radial-gradient(circle at "+J.revealCx.toFixed(1)+"px "+J.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+v.toFixed(1)+"px, rgba(0,0,0,1) "+C.toFixed(1)+"px)";J.veil.style.webkitMaskImage=L,J.veil.style.maskImage=L}if(J.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let v=0;v<J.bgStars.length;v++){let C=J.bgStars[v],L=C.x*a,P=C.y*s,H=gs(L,P);H<=.01||(t.globalAlpha=C.a*H*(.65+.35*Math.sin(n*1.7+C.ph)),t.fillStyle="#a9c0dd",t.fillRect(L,P,C.r,C.r))}t.restore()}let f=gs(Math.max(0,h.cx-a*.5),s*.5)*1;u0(t,n,a,s,r),u&&u("code");let _=Qt((n-nt.climbStart)/(nt.climbEnd-nt.climbStart),0,1),S=n<nt.climbStart?0:n>=nt.climbEnd?1:i0(_);J.sNow=S;let m=Rh(S,a,s),E=1,y=1-Dt(1.6,2.42,n);if(y>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=y,t.globalCompositeOperation="source-over",d0(t,n,J.gift,c),t.restore()),u&&u("gift"),n>nt.roseOut-.34&&M0(t,n,1),u&&u("cloud"),n>=nt.climbStart){let C=(1-Dt(nt.fillStart+.35,nt.fillStart+1.65,n))*gs(h.cx,s*.5),L=Dt(1.95,2.65,n)*.076;S>L+.01&&y0(t,n,S,L,a,s,C);let H=(1-Dt(nt.roseOut-.02,nt.roseOut+.4,n))*Dt(nt.flash-.08,nt.flash+.12,n);if(H>.01){t.save(),t.globalCompositeOperation="lighter";let q=Dt(nt.climbEnd-.18,nt.climbEnd+.12,n)*(1-Dt(nt.roseOut,nt.roseOut+.34,n));_0(t,m[0],m[1],n,H,c*(1+.24*q)),t.restore()}if(n>=nt.flash-.08&&n<=nt.flashEnd){let q=Math.sin(Qt((n-nt.flash)/.36,0,1)*Math.PI),[W,Q]=dp(J.gift);t.save(),t.globalCompositeOperation="lighter";let ae=t.createRadialGradient(W,Q,0,W,Q,J.gift.w*1.45);ae.addColorStop(0,"rgba(255,255,255,"+.94*q+")"),ae.addColorStop(.34,"rgba(255,206,232,"+.56*q+")"),ae.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=ae,t.beginPath(),t.arc(W,Q,J.gift.w*1.45,0,wt),t.fill(),t.restore()}}u&&u("climb"),A0(e,n,a,s),u&&u("fallers"),T0(t,n),u&&u("stardust"),b0(t,n,c),u&&u("rings"),S0(t,h.cx,h.topY,Dt(nt.fillEnd-.1,nt.fillEnd+.54,n)*E,c),u&&u("apex"),n>=nt.total&&gp()}function gp(){if(!J||!J.active)return;J.active=!1;try{J.resize&&window.removeEventListener("resize",J.resize)}catch{}let n=J.stage;if(n){n.style.pointerEvents="none";try{n.remove()}catch{}}let e=J.onFinish;if(J.onFinish=null,J.onReveal=null,e)try{e()}catch{}}var rl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},C0=new pa(-1,1,1,-1,0,1),Ch=class extends ht{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},P0=new Ch,wa=class{constructor(e){this._mesh=new ct(P0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var al=class extends nn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ma.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ys=class extends nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},sl=class extends nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ol=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$i}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new al(rl),this.copyPass.material.blending=zu,this.clock=new xa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ys!==void 0&&(s instanceof ys?i=!0:s instanceof sl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ll=class extends nn{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var vp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ta=class n extends nn{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ti(a,s,{type:$i}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Ti(a,s,{type:$i});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ti(a,s,{type:$i});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let o=vp;this.highPassUniforms=Ma.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Re(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=rl;this.copyUniforms=Ma.clone(d.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:at,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Xe,this.oldClearAlpha=1,this.basic=new ii,this.fsQuad=new wa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ta.BlurDirectionX=new Re(1,0);Ta.BlurDirectionY=new Re(0,1);var cl=class extends ma{constructor(e=null){super();let t=new Hi;t.deleteAttribute("uv");let i=new On({side:xi}),r=new On,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new tr(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new ct(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new ct(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new ct(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let d=new ct(t,r);d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),this.add(d);let p=new ct(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new ct(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new ct(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let _=new ct(t,Aa(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);let S=new ct(t,Aa(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);let m=new ct(t,Aa(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let E=new ct(t,Aa(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);let y=new ct(t,Aa(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let v=new ct(t,Aa(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Aa(n){let e=new ii;return e.color.setScalar(n),e}if(!window.__TREE_APP_BOOTED__){let h=function(){return i?Promise.resolve(null):new Promise(l=>{let x=indexedDB.open(t,1);x.onupgradeneeded=b=>{let M=b.target.result;M.objectStoreNames.contains("photos")||M.createObjectStore("photos",{keyPath:"id"}),M.objectStoreNames.contains("music")||M.createObjectStore("music",{keyPath:"id"})},x.onsuccess=b=>{c=b.target.result,l(c)},x.onerror=()=>l(null)})},d=function(l){if(!c)return null;let x=c.transaction("photos","readwrite"),b=Date.now()+Math.random().toString();return x.objectStore("photos").add({id:b,data:l}),b},p=function(){return i?Promise.resolve(i.photos||[]):c?new Promise(l=>{c.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=x=>l(x.target.result)}):Promise.resolve([])},u=function(l){c&&c.transaction("photos","readwrite").objectStore("photos").delete(l)},f=function(){c&&c.transaction("photos","readwrite").objectStore("photos").clear()},_=function(l){if(!c)return;c.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:l})},S=function(){return i&&i.music?Promise.resolve(m(i.music)):c?new Promise(l=>{c.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=x=>l(x.target.result?x.target.result.data:null)}):Promise.resolve(null)},m=function(l){for(var x=l.split(","),b=x[0].match(/:(.*?);/)[1],M=atob(x[1]),w=M.length,g=new Uint8Array(w);w--;)g[w]=M.charCodeAt(w);return new Blob([g],{type:b})},_s=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=Ke?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let l=document.getElementById("input-line2");if(l.tagName==="INPUT"){let g=document.createElement("textarea");g.id="input-line2",g.className="input-glass",g.placeholder="第二行文字，可输入多行",g.setAttribute("oninput","updateTextConfig()"),l.replaceWith(g)}let x=document.getElementById("font-select");if(!x.querySelector('option[value="cyber"]')){let g=document.createElement("option");g.value="cyber",g.textContent="赛博浪漫",x.appendChild(g)}if(!document.getElementById("cyber-code")){let g=document.createElement("div");g.id="cyber-code",g.setAttribute("aria-hidden","true"),g.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(g)}let b=Ca();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=b.line1,document.getElementById("display-line2").innerText=b.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let M=document.querySelector('button[onclick="triggerPhotoGrab()"]');M&&(M.textContent="放大照片 (X)");let w=document.querySelector("#mb-grab span");w&&(w.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",g=>{Tr(g.target.files),g.target.value=""}),Ke||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},Tr=function(l){Array.from(l||[]).forEach(x=>{if(!x.type.startsWith("image/"))return;let b=new FileReader;b.onload=M=>{let w=d(M.target.result);Cs(M.target.result,w)},b.readAsDataURL(x)})},on=function(){let l=document.getElementById("photo-panel-list");if(!l)return;let x=P.filter(b=>b.type==="PHOTO");document.getElementById("photo-panel-count").textContent=x.length+" 张",l.innerHTML="",x.forEach((b,M)=>{let w=document.createElement("button");w.className="photo-list-button"+(a.focusTarget===b.mesh?" active":"");let g=document.createElement("img");g.alt="",g.src=b.source||b.roundTexture?.image?.toDataURL()||"";let A=document.createElement("span");A.textContent="回忆 "+String(M+1).padStart(2,"0"),w.append(g,A),w.addEventListener("click",()=>focusPhotoById(b.photoId)),l.appendChild(w)})},xn=function(){let l=document.getElementById("title-container"),x=!1,b=0,M=0,w=A=>{let R=l.getBoundingClientRect();x=!0,b=A.clientX-R.left,M=A.clientY-R.top,l.style.transform="none",l.style.right="auto",l.style.left=R.left+"px",l.style.top=R.top+"px"},g=A=>{if(!x)return;let R=window.innerWidth,T=window.innerHeight;l.style.left=Math.max(-30,Math.min(R-60,Math.round(A.clientX-b)))+"px",l.style.top=Math.max(0,Math.min(T-70,Math.round(A.clientY-M)))+"px"};l.addEventListener("pointerdown",A=>{try{l.setPointerCapture(A.pointerId)}catch{}w(A)}),l.addEventListener("pointermove",g),["pointerup","pointercancel","pointerleave"].forEach(A=>l.addEventListener(A,()=>{x=!1}))},Ca=function(){return{line1:"Merry Christmas",line2:Ke?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},pi=function(l,x,b){let M=Bt.clamp((b-l)/(x-l),0,1);return M*M*(3-2*M)},Bn=function(l){ne.forEach(x=>{let b=x.userData.introKind==="core"?x.geometry.index?.count||x.geometry.attributes.position.count:x.userData.count;if(!b)return;let M=Math.floor(b*l);x.geometry.setDrawRange(0,x.userData.introKind==="core"?Math.floor(M/3)*3:M)})},bs=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(qe.active=!0,qe.start=performance.now(),qe.tree=0,qe.ribbon=0,qe.heart=0,qe.ground=0,qe.dust=0,qe.photos=0,qe.codeTyped=-1,qe.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(l=>({element:l,html:l.innerHTML,text:l.textContent})),qe.codeTotal=qe.codeLines.reduce((l,x)=>l+x.text.length,0),qe.line1=document.getElementById("display-line1").innerText,qe.line2=document.getElementById("display-line2").innerText,qe.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Bn(0))},ji=function(){qe.active&&(qe.active=!1,qe.tree=1,qe.ribbon=1,qe.heart=1,qe.ground=1,qe.dust=1,qe.photos=1,qe.codeLines.forEach(l=>{l.element.innerHTML=l.html}),document.getElementById("display-line1").innerText=qe.line1,document.getElementById("display-line2").innerText=qe.line2,document.getElementById("display-line2").style.opacity=qe.line2Opacity,te?.userData.lidGroup&&(te.userData.lidGroup.position.y=0),te?.userData.light&&(te.userData.light.intensity=.6),Bn(1))},Pa=function(){sn=!1,ji(),!Ke&&!wr&&(wr=!0,setTimeout(()=>{ki==="idle"&&Ds()},450))},Ms=function(){if(!qe.active)return;let l=(performance.now()-qe.start)/1e3;if(l>=10){ji();return}qe.tree=pi(2.2,7,l),qe.ribbon=pi(.6,3.8,l),qe.heart=pi(6.7,7.7,l),qe.ground=pi(2.6,4.4,l),qe.dust=pi(3.8,7.8,l),qe.photos=pi(4.8,6.5,l);let x=Math.floor(pi(0,6.4,l)*qe.codeTotal);if(x!==qe.codeTyped){qe.codeTyped=x;let b=x,M=-1;qe.codeLines.forEach((g,A)=>{let R=Math.max(0,Math.min(g.text.length,b));g.element.textContent=g.text.slice(0,R),b-=R,R<g.text.length&&M<0&&(M=A)}),M<0&&(M=qe.codeLines.length-1);let w=qe.codeLines[M];if(w){let g=document.createElement("span");g.className="code-cursor",g.textContent=w.element.textContent,w.element.replaceChildren(g)}}document.getElementById("display-line1").textContent=qe.line1.slice(0,Math.floor(pi(7,8.7,l)*qe.line1.length)),document.getElementById("display-line2").textContent=qe.line2.slice(0,Math.floor(pi(8.1,9.8,l)*qe.line2.length)),te?.userData.lidGroup&&(te.userData.lidGroup.position.y=.65*pi(.2,1.1,l)*(1-pi(3.8,5.4,l))),te?.userData.light&&(te.userData.light.intensity=.6+4*pi(.4,1.4,l)*(1-pi(4.5,7,l))),Bn(qe.ribbon)},z=function(){let l=window.innerWidth,x=window.innerHeight;if(!L||!y||!r||!r.particles)return null;L.updateMatrixWorld(!0),y.updateMatrixWorld(!0);let b=r.particles.treeHeight,M=r.particles.treeRadius,w=(T,D,I=0)=>{let U=new N(T,D,I).applyMatrix4(L.matrixWorld).project(y);return[(U.x*.5+.5)*l,(1-(U.y*.5+.5))*x]},g=[];for(let T=0;T<=8;T++){let D=T/8,I=-b/2+3.8+D*(b-4.5),U=4-D*1.1,j=M*Math.pow(1-D,.86)+.18,V=I-U*.52,G=w(0,V),ce=w(j*1.02,V),fe=w(0,I);g.push({cy:G[1],top:fe[1],hw:Math.abs(ce[0]-G[0]),t:D})}g.sort((T,D)=>D.cy-T.cy);let A=w(0,b/2+1.45,0),R=w(0,-b/2+3.8-4*.52,0);return{cx:w(0,0,0)[0],topY:A[1],bottomY:R[1],tiers:g,w:l,h:x}},ue=function(){let l=JSON.parse(localStorage.getItem("v16_text_config")),x=Ca(),b=l&&l.line1==="把回忆，"&&l.line2==="藏进一树星光。"&&(l.fontKey||"style1")==="style1"||l&&l.line1==="Merry Christmas"&&typeof l.line2=="string"&&(l.line2.includes("折成一棵粉色的树")||l.line2.includes("极光与星海")||l.line2.includes("发光的树"));l&&!b?(document.getElementById("input-line1").value=l.line1||"",document.getElementById("input-line2").value=l.line2||"",document.getElementById("font-select").value=l.fontKey||"cyber",document.getElementById("slider-fontsize").value=l.size||100,document.getElementById("color-picker").value=l.color||"#ffd5ea",xe(l.fontKey,l.line1,l.line2,l.size,l.color)):(b&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=x.line1,document.getElementById("input-line2").value=x.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",xe("cyber",x.line1,x.line2,100,"#e8f3ff"))},xe=function(l,x,b,M,w){let g=o[l]||o.style1,A=document.getElementById("display-line1"),R=document.getElementById("display-line2"),T=document.getElementById("title-container"),D=Number(M)||100;if(T.classList.toggle("cyber-copy",l==="cyber"),A.innerText=x,R.innerText=b,A.style.color=w,R.style.color=w,A.style.textTransform=g.transform,R.style.textTransform=g.transform,l==="cyber"){T.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",A.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",R.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",A.style.fontSize=(Ke?.37:.52)*D+"px",R.style.fontSize=(Ke?.17:.185)*D+"px",A.style.letterSpacing="1px",R.style.letterSpacing=Ke?"2px":"3px",A.style.lineHeight="1.15",R.style.lineHeight=Ke?"1.55":"1.75",A.style.whiteSpace="nowrap",R.style.whiteSpace="pre-line",R.style.marginTop=Ke?"8px":"20px",R.style.opacity=".88",A.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",R.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}T.style.fontFamily=g.font,A.style.fontFamily="inherit",R.style.fontFamily="inherit",A.style.letterSpacing=g.spacing,R.style.letterSpacing=g.spacing,A.style.textShadow=g.shadow,R.style.textShadow=g.shadow,A.style.lineHeight="1.45",R.style.lineHeight="1.45",A.style.whiteSpace="nowrap",R.style.whiteSpace="pre-line",R.style.marginTop="2px",R.style.opacity="1";let I=Ke?.34:.48;A.style.fontSize=I*D+"px",R.style.fontSize=I*D+"px"},Pe=function(){if(!(Ft||!oe.src))try{dt||(dt=new(window.AudioContext||window.webkitAudioContext));let l=dt.createMediaElementSource(oe);Ft=dt.createAnalyser(),Ft.fftSize=256,Ft.smoothingTimeConstant=.78,l.connect(Ft),Ft.connect(dt.destination),rt=new Uint8Array(Ft.frequencyBinCount)}catch(l){console.warn("audio analyser unavailable",l),Ft=null}},Te=function(){Pe(),dt&&dt.state==="suspended"&&dt.resume()},ke=function(l){document.getElementById("play-btn").innerText=l?"⏸":"⏯"},Qe=function(){let l=document.getElementById("gesture-hint");if(!l)return;let b={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,M=typeof Ke<"u"&&Ke,w=window.__treeDebug&&window.__treeDebug.gestureState,g={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},A={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},R;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)R=" · "+a.gestureNotice;else if(a.gestureLock){let I=w&&w.holdCandidate&&w.holdCandidate!==w.lockedMode&&w.holdMs>60?w.holdCandidate:null;if(I){let U=Math.min(99,Math.round(w.holdMs/It.switchHoldMs*100)),j=Math.max(0,(It.switchHoldMs-w.holdMs)/1e3);R=M?" · 🔒 保持"+g[I]+" "+U+"% → "+A[I]:" · 🔒 保持「"+g[I]+"」"+U+"%（再保持 "+j.toFixed(1)+" 秒 → "+A[I]+"）"}else{let U=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";R=M?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+b+U+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?R=M?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?R=M?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?R=M?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?R=M?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":R=M?" · 可做手势选择":" · 未锁定，可做手势选择";let T=typeof Uh=="function"?Uh():"",D="状态: "+b+R+T;l.innerText!==D&&(l.innerText=D)},ut=function(){let l=document.getElementById("canvas-container");E=new ma;let x=document.createElement("canvas");x.width=768,x.height=768;let b=x.getContext("2d"),M=b.createRadialGradient(414,300,22,384,384,590);M.addColorStop(0,"#3d695e"),M.addColorStop(.28,"#335f55"),M.addColorStop(.55,"#2b5149"),M.addColorStop(.8,"#22413b"),M.addColorStop(1,"#17322e"),b.fillStyle=M,b.fillRect(0,0,768,768);let w=mt(17170);for(let A=0;A<8200;A++){let R=w()*768,T=w()*768,D=.012+w()*.024;b.fillStyle=w()<.54?`rgba(214,238,226,${D})`:`rgba(8,30,27,${D})`,b.fillRect(R,T,1+w()*1.6,1+w()*1.6)}let g=new Dn(x);g.colorSpace=jt,E.background=g,E.fog=new Bo(1982779,.00125),y=new mi(42,window.innerWidth/window.innerHeight,.1,1e3),y.position.set(0,Ke?1:2,Ke?68:48),v=new as({antialias:!Ke,alpha:!1,powerPreference:"high-performance"}),v.setSize(window.innerWidth,window.innerHeight),v.setPixelRatio(Math.min(window.devicePixelRatio,Ke?1.25:1.5)),v.toneMapping=xh,v.toneMappingExposure=1.06,l.appendChild(v.domElement),L=new kt,L.position.set(0,Ke?-2.2:2.35,0),E.add(L)},_t=function(){let l=new fa(v);E.environment=l.fromScene(new cl,.04).texture},St=function(){E.add(new Jo(16773338,.88));let l=new tr(16763257,2.2,26);l.position.set(0,4,7),L.add(l);let x=new ms(16770227,720);x.position.set(26,36,42),x.angle=.52,x.penumbra=.55,E.add(x);let b=new ms(10999237,380);b.position.set(-28,16,22),E.add(b);let M=new Zo(16773595,.82);M.position.set(0,0,50),E.add(M)},Tt=function(){let l=new ll(E,y),x=new Ta(new Re(window.innerWidth,window.innerHeight),1.5,.4,.85);x.threshold=.66,x.strength=Ke?.46:.6,x.radius=.58,C=new ol(v),C.addPass(l),C.addPass(x)},Rt=function(){let l=(yt,fi=!1)=>{let si=new Dn(yt);return si.colorSpace=jt,si.needsUpdate=!0,fi&&(si.wrapS=si.wrapT=ns),si},x=document.createElement("canvas");x.width=128,x.height=128;let b=x.getContext("2d");b.fillStyle="#ffffff",b.fillRect(0,0,128,128),b.fillStyle="#880000",b.beginPath();for(let yt=-128;yt<256;yt+=32)b.moveTo(yt,0),b.lineTo(yt+32,128),b.lineTo(yt+16,128),b.lineTo(yt-16,0);b.fill(),re=l(x,!0),re.repeat.set(3,3);let M=document.createElement("canvas");M.width=256,M.height=256;let w=M.getContext("2d"),g=w.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.15,"rgba(255,246,220,.68)"),g.addColorStop(.42,"rgba(255,205,125,.18)"),g.addColorStop(1,"rgba(255,177,82,0)"),w.fillStyle=g,w.fillRect(0,0,256,256),we=l(M);let A=document.createElement("canvas");A.width=128,A.height=128;let R=A.getContext("2d"),T=R.createRadialGradient(64,64,0,64,64,64);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(.12,"rgba(255,247,226,.95)"),T.addColorStop(.34,"rgba(255,216,140,.30)"),T.addColorStop(1,"rgba(255,188,94,0)"),R.fillStyle=T,R.fillRect(0,0,128,128),Ue=l(A);let D=(yt,fi,si,Di,Sn,En,Ba)=>{yt.beginPath();for(let kn=0;kn<10;kn++){let Lr=-Math.PI/2+kn*Math.PI/5,Ir=kn%2===0?Di:Sn,Fa=fi+Math.cos(Lr)*Ir,Ha=si+Math.sin(Lr)*Ir;kn===0?yt.moveTo(Fa,Ha):yt.lineTo(Fa,Ha)}yt.closePath(),yt.fillStyle=En,Ba&&(yt.strokeStyle=Ba,yt.lineWidth=Math.max(2,Di*.045),yt.stroke()),yt.fill()},I=document.createElement("canvas");I.width=256,I.height=256;let U=I.getContext("2d");U.drawImage(M,32,32,192,192),U.save(),U.shadowColor="#ffd47c",U.shadowBlur=26,D(U,128,128,78,32,"#fff1bd","#ffd37a"),U.restore(),D(U,128,128,43,18,"#ffffff",null),ve=l(I);let j=document.createElement("canvas");j.width=512,j.height=512;let V=j.getContext("2d"),G=V.createRadialGradient(256,256,0,256,256,256);G.addColorStop(0,"rgba(255,249,224,.96)"),G.addColorStop(.17,"rgba(255,214,120,.52)"),G.addColorStop(.48,"rgba(255,170,60,.13)"),G.addColorStop(1,"rgba(255,150,40,0)"),V.fillStyle=G,V.fillRect(0,0,512,512),V.save(),V.shadowColor="#ffce5a",V.shadowBlur=42;let ce=V.createRadialGradient(256,248,6,256,256,175);ce.addColorStop(0,"#fffbe8"),ce.addColorStop(.42,"#ffedaa"),ce.addColorStop(.74,"#f4c348"),ce.addColorStop(1,"#d3931d"),D(V,256,256,176,61,ce,"#ffe9a0"),V.restore(),V.save(),V.shadowColor="#fff6d0",V.shadowBlur=16,D(V,256,256,92,34,"rgba(255,250,226,.92)",null),V.restore(),Se=l(j);let fe=document.createElement("canvas");fe.width=512,fe.height=128;let de=fe.getContext("2d"),Ae=de.createLinearGradient(0,0,512,0);Ae.addColorStop(0,"rgba(255,196,96,0)"),Ae.addColorStop(.28,"rgba(255,211,126,.14)"),Ae.addColorStop(.465,"rgba(255,239,197,.86)"),Ae.addColorStop(.5,"rgba(255,255,255,1)"),Ae.addColorStop(.535,"rgba(255,239,197,.86)"),Ae.addColorStop(.72,"rgba(255,211,126,.14)"),Ae.addColorStop(1,"rgba(255,196,96,0)"),de.fillStyle=Ae,de.fillRect(0,58,512,12);let Ie=de.createLinearGradient(0,0,0,128);Ie.addColorStop(0,"rgba(0,0,0,0)"),Ie.addColorStop(.43,"rgba(0,0,0,.16)"),Ie.addColorStop(.5,"rgba(0,0,0,1)"),Ie.addColorStop(.57,"rgba(0,0,0,.16)"),Ie.addColorStop(1,"rgba(0,0,0,0)"),de.globalCompositeOperation="destination-in",de.fillStyle=Ie,de.fillRect(0,0,512,128),ee=l(fe);let Fe=document.createElement("canvas");Fe.width=256,Fe.height=256;let ge=Fe.getContext("2d"),Oe=(yt,fi,si)=>{ge.save(),ge.translate(128,128),ge.strokeStyle=yt,ge.lineWidth=fi,ge.lineCap="round",ge.shadowColor="#cfe9df",ge.shadowBlur=si;for(let Di=0;Di<6;Di++)ge.save(),ge.rotate(Di*Math.PI/3),ge.beginPath(),ge.moveTo(0,-106),ge.lineTo(0,106),ge.moveTo(0,-68),ge.lineTo(-22,-88),ge.moveTo(0,-68),ge.lineTo(22,-88),ge.moveTo(0,-40),ge.lineTo(-17,-56),ge.moveTo(0,-40),ge.lineTo(17,-56),ge.stroke(),ge.restore();ge.restore()};Oe("#b9dfd1",12,16),Oe("#ffffff",6,8),ge.fillStyle="#ffffff",ge.beginPath(),ge.arc(128,128,11,0,Math.PI*2),ge.fill(),he=l(Fe);let be=document.createElement("canvas");be.width=256,be.height=256;let le=be.getContext("2d");le.save(),le.shadowColor="#ffd77d",le.shadowBlur=20;let Ee=le.createLinearGradient(66,75,190,210);Ee.addColorStop(0,"#fff3bd"),Ee.addColorStop(.38,"#e9b954"),Ee.addColorStop(.72,"#c7892d"),Ee.addColorStop(1,"#ffe29a"),le.strokeStyle="#ffe4a0",le.lineWidth=13,le.beginPath(),le.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),le.stroke(),le.fillStyle=Ee,le.beginPath(),le.moveTo(102,92),le.bezierCurveTo(89,110,90,143,74,173),le.quadraticCurveTo(60,185,52,185),le.quadraticCurveTo(128,203,204,185),le.quadraticCurveTo(196,185,182,173),le.bezierCurveTo(166,143,167,110,154,92),le.quadraticCurveTo(128,75,102,92),le.closePath(),le.fill(),le.strokeStyle="rgba(255,244,197,.72)",le.lineWidth=5,le.beginPath(),le.moveTo(88,170),le.quadraticCurveTo(128,184,168,170),le.stroke(),le.restore(),le.fillStyle="#f3bf5b",le.beginPath(),le.arc(128,199,13,0,Math.PI*2),le.fill(),Ne=l(be);let Ge=document.createElement("canvas");Ge.width=256,Ge.height=256;let Le=Ge.getContext("2d");Le.save(),Le.shadowColor="rgba(255,228,176,.82)",Le.shadowBlur=20;let Ye=Le.createLinearGradient(70,45,190,225);Ye.addColorStop(0,"#fffdf5"),Ye.addColorStop(.38,"#fff2d6"),Ye.addColorStop(.72,"#e2c285"),Ye.addColorStop(1,"#a9864e"),Le.fillStyle=Ye,Le.beginPath(),Le.moveTo(128,26),Le.bezierCurveTo(154,70,198,112,193,164),Le.bezierCurveTo(188,214,159,232,128,232),Le.bezierCurveTo(97,232,68,214,63,164),Le.bezierCurveTo(58,112,102,70,128,26),Le.closePath(),Le.fill(),Le.restore(),Le.fillStyle="rgba(255,255,255,.48)",Le.beginPath(),Le.moveTo(128,43),Le.lineTo(151,112),Le.lineTo(128,194),Le.lineTo(108,112),Le.closePath(),Le.fill(),Le.fillStyle="rgba(255,255,255,.22)",Le.beginPath(),Le.moveTo(75,151),Le.lineTo(108,112),Le.lineTo(128,194),Le.lineTo(83,197),Le.closePath(),Le.fill(),Le.fillStyle="rgba(86,61,28,.16)",Le.beginPath(),Le.moveTo(181,151),Le.lineTo(151,112),Le.lineTo(128,194),Le.lineTo(173,197),Le.closePath(),Le.fill(),Le.strokeStyle="rgba(255,255,255,.78)",Le.lineWidth=5,Le.beginPath(),Le.moveTo(128,31),Le.bezierCurveTo(154,72,194,114,190,164),Le.stroke(),F=l(Ge);let ft=document.createElement("canvas");ft.width=256,ft.height=256;let He=ft.getContext("2d");He.save(),He.shadowColor="rgba(255,255,255,.65)",He.shadowBlur=14;let et=He.createRadialGradient(102,92,10,128,132,102);et.addColorStop(0,"#ffffff"),et.addColorStop(.28,"#f2f2f2"),et.addColorStop(.62,"#b9b9b9"),et.addColorStop(1,"#6e6e6e"),He.fillStyle=et,He.beginPath(),He.arc(128,136,94,0,Math.PI*2),He.fill(),He.restore(),He.fillStyle="rgba(255,255,255,.85)",He.beginPath(),He.ellipse(98,98,26,16,-.6,0,Math.PI*2),He.fill(),He.fillStyle="rgba(255,255,255,.3)",He.beginPath(),He.ellipse(158,178,20,11,-.5,0,Math.PI*2),He.fill(),He.fillStyle="#d8d8d8",He.fillRect(116,30,24,16),He.strokeStyle="#a8a8a8",He.lineWidth=3,He.strokeRect(116,30,24,16),He.strokeStyle="#e8e8e8",He.lineWidth=5,He.beginPath(),He.arc(128,26,10,Math.PI,Math.PI*2),He.stroke(),B=l(ft);let Ot=document.createElement("canvas");Ot.width=256,Ot.height=256;let xt=Ot.getContext("2d");xt.save(),xt.translate(148,128),xt.shadowColor="rgba(255,220,220,.55)",xt.shadowBlur=10,xt.strokeStyle="#fdfdfd",xt.lineWidth=32,xt.lineCap="round",xt.beginPath(),xt.moveTo(0,96),xt.lineTo(0,-52),xt.arc(-44,-52,44,0,Math.PI,!0),xt.stroke(),xt.strokeStyle="#d92b1f",xt.lineWidth=32,xt.setLineDash([24,20]),xt.beginPath(),xt.moveTo(0,96),xt.lineTo(0,-52),xt.arc(-44,-52,44,0,Math.PI,!0),xt.stroke(),xt.restore(),Y=l(Ot);let ei=document.createElement("canvas");ei.width=128,ei.height=128;let De=ei.getContext("2d");De.fillStyle="#ffffff",De.strokeStyle="#b8b8b8",De.lineWidth=3,De.beginPath(),De.moveTo(64,58),De.bezierCurveTo(30,26,10,40,18,64),De.bezierCurveTo(22,82,44,84,64,62),De.closePath(),De.fill(),De.stroke(),De.beginPath(),De.moveTo(64,58),De.bezierCurveTo(98,26,118,40,110,64),De.bezierCurveTo(106,82,84,84,64,62),De.closePath(),De.fill(),De.stroke(),De.beginPath(),De.moveTo(58,66),De.lineTo(44,104),De.lineTo(56,100),De.lineTo(62,74),De.closePath(),De.fill(),De.stroke(),De.beginPath(),De.moveTo(70,66),De.lineTo(84,104),De.lineTo(72,100),De.lineTo(66,74),De.closePath(),De.fill(),De.stroke(),De.beginPath(),De.arc(64,60,10,0,Math.PI*2),De.fillStyle="#f4f4f4",De.fill(),De.stroke(),pe=l(ei);let tt=document.createElement("canvas");tt.width=512,tt.height=256;let We=tt.getContext("2d");We.clearRect(0,0,512,256);let $e=mt(17171);We.lineCap="round",We.lineJoin="round",We.strokeStyle="#263b2b",We.lineWidth=7,We.beginPath(),We.moveTo(7,130),We.bezierCurveTo(150,116,340,142,503,127),We.stroke(),We.strokeStyle="#61734a",We.lineWidth=2,We.beginPath(),We.moveTo(10,126),We.bezierCurveTo(154,112,340,137,500,123),We.stroke();let gt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let yt=.03;yt<1;yt+=.032){let fi=20+yt*455,si=130+Math.sin(yt*4.1)*12,Di=(22+Math.pow(Math.sin(Math.PI*Math.min(1,yt*1.02)),.68)*88)*(.76+$e()*.28);for(let Sn of[-1,1]){if($e()<.14)continue;let En=Di*(.62+$e()*.38),Ba=fi+En*(.36+$e()*.24),kn=si+Sn*En*(.68+$e()*.2);We.strokeStyle=$e()<.5?"#314a31":"#4a5d39",We.lineWidth=2.1+$e()*1.3,We.beginPath(),We.moveTo(fi,si),We.quadraticCurveTo(fi+En*.24,si+Sn*En*.35,Ba,kn),We.stroke();for(let Lr=0;Lr<11;Lr++){let Ir=Lr/10,Fa=fi+(Ba-fi)*Ir,Ha=si+(kn-si)*Ir+Sn*Math.sin(Ir*Math.PI)*5;for(let Ll=0;Ll<2;Ll++){let id=(Ll?.5:-.5)+($e()-.5)*.36,nd=7+$e()*15;We.strokeStyle=gt[Math.min(gt.length-1,Math.floor($e()*gt.length))],We.globalAlpha=.72+$e()*.25,We.lineWidth=1.1+$e()*1.85,We.beginPath(),We.moveTo(Fa,Ha),We.lineTo(Fa+Math.cos(id)*nd+($e()-.5)*3,Ha+Math.sin(id)*nd+Sn*2.5),We.stroke()}}We.globalAlpha=1}}for(let yt=0;yt<720;yt++){let fi=10+$e()*496,si=Math.sin(Math.PI*Math.min(1,fi/512))*.68+.28,Di=130+($e()-.5)*170*si,Sn=-Math.PI*.5+($e()-.5)*2.75,En=10+$e()*20;We.strokeStyle=gt[Math.floor($e()*gt.length)],We.globalAlpha=.42+$e()*.42,We.lineWidth=1.2+$e()*2.1,We.beginPath(),We.moveTo(fi,Di),We.lineTo(fi+Math.cos(Sn)*En,Di+Math.sin(Sn)*En),We.stroke()}We.globalAlpha=1,se=l(tt);let ot=document.createElement("canvas");ot.width=512,ot.height=96;let vt=ot.getContext("2d"),ti=vt.createLinearGradient(0,0,0,96);ti.addColorStop(0,"#d9ccb0"),ti.addColorStop(.14,"#f7efdc"),ti.addColorStop(.5,"#f3ead5"),ti.addColorStop(.86,"#f7efdc"),ti.addColorStop(1,"#d2c3a6"),vt.fillStyle=ti,vt.fillRect(0,0,512,96);for(let yt=16;yt<82;yt+=5)vt.fillStyle=yt%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",vt.fillRect(0,yt,512,1);vt.fillStyle="#b82e28",vt.fillRect(0,0,512,13),vt.fillRect(0,83,512,13),vt.fillStyle="#8d1f1d",vt.fillRect(0,0,512,3),vt.fillRect(0,93,512,3),vt.fillStyle="#d7aa58",vt.fillRect(0,15,512,3),vt.fillRect(0,78,512,3),vt.fillStyle="rgba(255,255,255,.28)",vt.fillRect(0,22,512,2);for(let yt=32;yt<512;yt+=64)vt.fillStyle="rgba(115,89,56,.15)",vt.fillRect(yt,20,1,56),vt.fillStyle="rgba(255,255,255,.2)",vt.fillRect(yt+2,20,1,56);X=l(ot,!0)},mt=function(l){let x=l>>>0;return()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296)},zi=function(){return new Vt({transparent:!0,depthWrite:!1,blending:at,side:Pi,toneMapped:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uTime,uFade,uStrength;varying vec2 vUv;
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
                        gl_FragColor=vec4(col*glow*uStrength*2.1,glow*0.85*uFade);
                    }`})},ln=function({z:l,baseY:x,width:b,maxPeak:M,seed:w,bottomColor:g,midColor:A,topColor:R,opacity:T}){let D=mt(w),I=Ke?88:148,U=b/(I-1),j=-b/2,V=[];for(let De of[-1,1])for(let tt=0;tt<6;tt++){let We=De*b*(.075+D()*.39),$e=tt===0?1:tt===1?.82:.36+D()*.34;V.push({x:We,h:M*$e*(.76+D()*.25),w:M*(tt<2?1.55+D()*.55:.88+D()*.5)})}V.push({x:-b*.035,h:M*.23,w:M*1.25},{x:b*.07,h:M*.19,w:M*1.05});let G=[];for(let De=0;De<I;De++){let tt=j+De*U,We=Math.abs(tt)/(b*.5),$e=M*(.065+.045*Math.min(1,We));for(let gt of V){let ot=gt.h*Math.max(0,1-Math.abs(tt-gt.x)/gt.w);ot>$e&&($e=ot)}$e*=.93+.055*Math.sin(tt*1.17+w*.13)+.035*Math.sin(tt*2.83+w*.07),$e+=Math.abs(Math.sin(tt*1.62+w))*M*.032*(.22+We),De%3===0&&($e*=1.04+D()*.055),G.push(Math.max(M*.025,$e))}let ce=[0,.3,.62,.86,1],fe=[],de=[],Ae=[],Ie=new Xe,Fe=new Xe(g),ge=new Xe(A),Oe=new Xe(R);for(let De=0;De<I;De++){let tt=j+De*U,We=G[De],$e=Bt.clamp((We/M-.18)/.58,0,1);for(let gt=0;gt<ce.length;gt++){let ot=ce[gt],vt=gt===3?Math.sin(tt*2.1+w)*.22:Math.sin(tt*1.13+w*.7+gt)*.1;fe.push(tt+Math.sin(tt*1.7+gt)*.18,x+We*ot+vt,l),gt===0?Ie.copy(Fe):gt===1?Ie.copy(Fe).lerp(ge,.5):gt===2?Ie.copy(ge).lerp(Oe,.18):Ie.copy(ge).lerp(Oe,.5+$e*.38),Ie.offsetHSL(0,0,(D()-.5)*.035),de.push(Ie.r,Ie.g,Ie.b)}}for(let De=0;De<I-1;De++)for(let tt=0;tt<ce.length-1;tt++){let We=De*5+tt,$e=(De+1)*5+tt,gt=De*5+tt+1,ot=(De+1)*5+tt+1;(De+tt)%2===0?Ae.push(We,$e,gt,$e,ot,gt):Ae.push(We,$e,ot,We,ot,gt)}let be=new ht;be.setAttribute("position",new lt(fe,3)),be.setAttribute("color",new lt(de,3)),be.setIndex(Ae);let le=be.toNonIndexed();be.dispose();let Ee=le.attributes.color;for(let De=0;De<Ee.count;De+=3){let tt=.85+D()*.22;for(let We=0;We<3;We++){let $e=(De+We)*3;Ee.array[$e]*=tt,Ee.array[$e+1]*=tt,Ee.array[$e+2]*=Math.min(1.25,tt*1.04)}}Ee.needsUpdate=!0;let Ge=new ii({vertexColors:!0,transparent:!0,opacity:T,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Pi});Ge.userData.baseOpacity=T;let Le=new ct(le,Ge);Le.renderOrder=-12;let Ye=new kt;Ye.add(Le);let ft=Ke?90:210,He=new Float32Array(ft*3),et=new Float32Array(ft*3),Ot=new Xe;for(let De=0;De<ft;De++){let tt=Math.floor(D()*(I-1)),We=.28+D()*.72,$e=G[tt]*We,gt=j+tt*U+(D()-.5)*U;He[De*3]=gt,He[De*3+1]=x+$e+.25,He[De*3+2]=l+.55+D()*.3,Ot.set(D()<.34?15398143:10274047).multiplyScalar(.58+D()*.34),et[De*3]=Ot.r,et[De*3+1]=Ot.g,et[De*3+2]=Ot.b}let xt=new ht;xt.setAttribute("position",new it(He,3)),xt.setAttribute("color",new it(et,3));let ei=new ci(xt,new ri({map:Ue,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:at,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return ei.userData.baseOpacity=.34,ei.renderOrder=-11,Ye.add(ei),Ye},Fn=function(){return new Vt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,side:Pi,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new Nt(0,0,9,0)},uRippleB:{value:new Nt(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
                    uniform float uTime,uFade;uniform vec4 uRippleA;uniform vec4 uRippleB;varying vec3 vWorld;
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
                        gl_FragColor=vec4(col,uFade);
                    }`})},Wt=function(){return new Vt({transparent:!0,depthWrite:!1,depthTest:!1,blending:at,side:Pi,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uTime,uFade,uStrength;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
                    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i),b=hash21(i+vec2(1.0,0.0)),c=hash21(i+vec2(0.0,1.0)),d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(17.7,9.2);a*=0.5;}return v;}
                    void main(){
                        float t=uTime*0.018,x=vUv.x,y=vUv.y;
                        float env=exp(-pow((x-0.82+0.022*sin(y*7.0+t))/0.145,2.0));
                        float curl=0.275+0.042*sin(x*13.0+t*2.0)+0.020*sin(x*29.0-t);
                        float hem=smoothstep(curl-0.07,curl+0.045,y)*(1.0-smoothstep(curl+0.25,curl+0.47,y));
                        float column=fbm(vec2(x*19.0+t*5.0,y*1.35-t));
                        float veil=fbm(vec2(x*6.4-t*2.5,y*2.15+t));
                        float rays=0.32+0.68*smoothstep(0.24,0.78,column*0.64+veil*0.46);
                        float ribbon=smoothstep(0.30,0.72,veil*0.78+column*0.28);
                        float glow=env*hem*ribbon*rays*(0.56+0.44*veil);
                        vec3 low=vec3(0.035,0.36,0.25),high=vec3(0.12,0.64,0.47);
                        vec3 col=mix(low,high,smoothstep(0.20,0.82,y))*(0.76+0.24*column);
                        gl_FragColor=vec4(col*glow*uStrength*0.86,glow*0.72*uFade);
                    }`})},Jt=function({z:l,baseY:x,width:b,maxPeak:M,seed:w,bottomColor:g,midColor:A,topColor:R,opacity:T}){let D=M+8,I=new Vt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Pi,uniforms:{uSeed:{value:w*.0137},uHeight:{value:D},uPeak:{value:M},uFade:{value:1},uLow:{value:new Xe(g)},uMid:{value:new Xe(A)},uHigh:{value:new Xe(R)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uSeed,uHeight,uPeak,uFade;uniform vec3 uLow,uMid,uHigh;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
                    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i),b=hash21(i+vec2(1.0,0.0)),c=hash21(i+vec2(0.0,1.0)),d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0,a=0.52;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(13.1,7.7);a*=0.5;}return v;}
                    float fbm3(vec2 p){float v=0.0,a=0.56;for(int i=0;i<3;i++){v+=a*noise(p);p=p*2.03+vec2(13.1,7.7);a*=0.5;}return v;}
                    float sack(float x,float c,float w){float d=(x-c)/w;return exp(-d*d);}
                    float ridge(float x){
                        float s=uSeed;
                        float env=0.075+0.64*sack(x,0.25+0.025*sin(s*4.0),0.145)+0.46*sack(x,0.64+0.03*sin(s*5.0),0.17)+0.35*sack(x,0.87,0.115)+0.27*sack(x,0.07,0.10);
                        float base=fbm3(vec2(x*6.5+s*2.2,s)),fine=fbm3(vec2(x*24.0+s*5.2,s*2.3));
                        float cut=1.0-abs(2.0*noise(vec2(x*11.0+s,s*3.1))-1.0);
                        float body=0.55+0.29*base+0.14*fine+0.09*cut,h=env*(0.43+0.62*body);
                        h+=(fine-0.5)*0.06*(0.2+env);
                        return clamp(h,0.025,0.96)*uPeak;
                    }
                    void main(){
                        float x=vUv.x,y=vUv.y*uHeight,h=ridge(x);
                        float rel=clamp(y/uPeak,0.0,1.2),grain=fbm3(vec2(x*15.0+uSeed*7.0,y*0.22+uSeed)),strata=noise(vec2(x*7.0,y*0.48+uSeed*3.0));
                        vec3 col=mix(uLow,uMid,smoothstep(0.04,0.60,rel+(strata-0.5)*0.18));
                        col=mix(col,uHigh,smoothstep(0.42,0.94,rel)*(0.20+0.46*grain)*(0.62+rel*.24));
                        float snow=smoothstep(0.55,0.88,rel+(grain-0.5)*0.28)*smoothstep(0.48,0.76,strata);
                        col=mix(col,vec3(0.27,0.38,0.59),snow*0.20);
                        col=mix(col,uLow,(1.0-smoothstep(0.0,0.24,rel))*0.32);
                        gl_FragColor=vec4(col,smoothstep(0.0,0.018,h-y)*uFade);
                    }`});I.userData.baseOpacity=T;let U=new ct(new bi(b,D,1,1),I);U.position.set(0,x+D*.5,l),U.frustumCulled=!1;let j=new kt;return j.add(U),j},Ai=function(){return new Vt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,fog:!1,side:Pi,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new Nt(0,0,9,0)},uRippleB:{value:new Nt(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
                    uniform float uTime,uFade;uniform vec4 uRippleA,uRippleB;varying vec3 vWorld;
                    float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
                    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i),b=hash21(i+vec2(1.0,0.0)),c=hash21(i+vec2(0.0,1.0)),d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(7.1,3.7);a*=0.5;}return v;}
                    float ring(vec4 rp,vec2 p){if(rp.z>5.8)return 0.0;float dist=length(p-rp.xy),front=rp.z*4.6+0.15,delta=dist-front;return (exp(-delta*delta*0.42)+sin(delta*2.7)*exp(-delta*delta*2.4)*0.45)*exp(-rp.z*0.58)*rp.w;}
                    void main(){
                        float x=vWorld.x,z=vWorld.z,t=uTime,horizon=1.0-smoothstep(-108.0,38.0,z);
                        vec3 col=mix(vec3(.007,.016,.039),vec3(.016,.037,.083),smoothstep(0.0,0.64,horizon));
                        float n=fbm(vec2(x*.15+t*.022,z*.46-t*.018));
                        col+=vec3(.028,.050,.094)*pow(smoothstep(.30,.82,n),1.7)*(.30+.46*horizon);
                        float band=exp(-pow((x+5.5+sin(z*.26+t*.06)*2.2)/(5.0+max(0.0,z+60.)*.03),2.0));
                        float soft=smoothstep(.35,.76,noise(vec2(x*.21+t*.022,z*1.55-t*.055))*.68+noise(vec2(x*.76,z*3.8+t*.08))*.32);
                        float broken=.36+.64*soft;
                        col+=vec3(.28,.34,.50)*band*broken*(.055+.105*horizon);
                        col+=vec3(.52,.39,.21)*band*soft*(.06+.10*horizon);
                        float glint=pow(max(0.0,noise(vec2(x*.82+t*.08,z*2.3-t*.07))*.66+noise(vec2(x*.24,z*1.25+t*.04))*.38-.76),3.0);
                        col+=vec3(.23,.34,.57)*glint*(.16+.42*horizon)*.42;
                        col+=vec3(.045,.082,.145)*exp(-pow((z+112.0)/22.0,2.0))*.30;
                        col+=vec3(.28,.44,.72)*(ring(uRippleA,vec2(x,z))+ring(uRippleB,vec2(x,z)))*.32;
                        gl_FragColor=vec4(col,uFade);
                    }`})},vi=function(){let l=new kt;l.name="ReferenceWinterScene",E.add(l);let x=Ke?-16:-13.65,b=new Vt({transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uBlend:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uBlend;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    void main(){
                        vec2 p=vUv-.5;float r=length(p*vec2(1.0,1.22));
                        vec3 teal=mix(vec3(.22,.395,.355),vec3(.075,.175,.155),smoothstep(.02,.72,r));
                        vec3 night=mix(vec3(.008,.017,.046),vec3(.002,.006,.020),smoothstep(.10,.72,r));
                        night+=vec3(.010,.019,.042)*exp(-pow((vUv.y-.25)*4.8,2.0));
                        float dust=hash21(floor(vUv*vec2(620.0,360.0)))*.0025;
                        gl_FragColor=vec4(mix(teal,night,uBlend)-dust*uBlend,1.0);
                    }`}),M=new ct(new bi(210,125),b);M.position.set(0,0,-120),M.frustumCulled=!1,M.renderOrder=-100,M.visible=!1,E.add(M);let w=Wt(),g=new ct(new bi(Ke?270:235,96),w);g.position.set(0,Ke?26:25,-121),g.renderOrder=-17,l.add(g);let A=Ke?720:1750,R=new Float32Array(A*3),T=new Float32Array(A*3),D=new Xe,I=mt(771877);for(let le=0;le<A;le++){R[le*3]=(I()-.5)*240,R[le*3+1]=x+12+Math.pow(I(),.72)*78,R[le*3+2]=-112+I()*4;let Ee=I();D.set(Ee<.5?14477823:Ee<.78?16777215:Ee<.92?10469618:16770736),D.multiplyScalar(.42+I()*.55),T[le*3]=D.r,T[le*3+1]=D.g,T[le*3+2]=D.b}let U=new ht;U.setAttribute("position",new it(R,3)),U.setAttribute("color",new it(T,3));let j=new ci(U,new ri({map:Ue,size:Ke?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:at,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-22,l.add(j);let V=Jt({z:-126,baseY:x,width:340,maxPeak:23,seed:337,bottomColor:463654,midColor:1057087,topColor:3100543,opacity:.4});V.renderOrder=-15,l.add(V);let G=Jt({z:-109,baseY:x,width:305,maxPeak:25,seed:4207,bottomColor:397343,midColor:859449,topColor:3692676,opacity:.96});G.renderOrder=-14,l.add(G);let ce=Jt({z:-89,baseY:x,width:255,maxPeak:18.5,seed:9913,bottomColor:331035,midColor:727344,topColor:2836077,opacity:1});ce.renderOrder=-13,l.add(ce),V.traverse(le=>{le.renderOrder=-15}),G.traverse(le=>{le.renderOrder=-14}),ce.traverse(le=>{le.renderOrder=-13});let fe=new Zt(new Yt({map:we,color:3102096,transparent:!0,opacity:.22,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));fe.scale.set(300,7,1),fe.position.set(0,x+3.2,-104),fe.renderOrder=-11,l.add(fe);let de=Ai(),Ae=new ct(new bi(320,210),de);Ae.rotation.x=-Math.PI/2,Ae.position.set(0,x,-35),Ae.renderOrder=-12,l.add(Ae);let Ie=new Zt(new Yt({map:we,color:4157365,transparent:!0,opacity:.34,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ie.scale.set(190,8,1),Ie.position.set(0,x+2.2,-112),Ie.renderOrder=-10,l.add(Ie);let Fe=new kt;Fe.visible=!1,l.add(Fe);let ge=new Zt(new Yt({map:we,color:7913471,transparent:!0,opacity:.42,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ge.scale.set(6,6,1),Fe.add(ge);let Oe=new Zt(new Yt({map:Ue,color:15003647,transparent:!0,opacity:1,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Oe.scale.set(1.8,1.8,1),Oe.renderOrder=4,Fe.add(Oe);let be=[];for(let le=0;le<8;le++){let Ee=new Zt(new Yt({map:le<2?ve:we,color:le<2?16770222:8043007,transparent:!0,opacity:0,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ee.renderOrder=3,Fe.add(Ee),be.push(Ee)}return{group:l,skyPlane:M,baseY:x,auroraMaterial:w,lakeMaterial:de,skyStars:j,hazeMountains:V,farMountains:G,nearMountains:ce,footHaze:fe,horizonGlow:Ie,fallingStar:Fe,fallStarCore:Oe,fallStarGlow:ge,fallTrail:be,rippleA:de.uniforms.uRippleA.value,rippleB:de.uniforms.uRippleB.value,lastImpactCycle:-1}},Ct=function(l,x){let b=ze;if(!b||Be<=.002)return;b.auroraMaterial.uniforms.uTime.value=l,b.lakeMaterial.uniforms.uTime.value=l,b.auroraMaterial.uniforms.uFade.value=Be,b.auroraMaterial.uniforms.uStrength.value=.72,b.lakeMaterial.uniforms.uFade.value=Be,b.rippleA.z<6.5&&(b.rippleA.z+=x),b.rippleB.z<6.5&&(b.rippleB.z+=x);let M=14,w=(l-.8)/M,g=Math.floor(w),A=w-g,R=.15,T=3.65,D=g>=0&&A>=R&&A<=T+.08;if(b.fallingStar.visible=D&&Be>.55,D){let I=Bt.clamp((A-R)/(T-R),0,1),U=Math.pow(I,1.55),j=g%2===0?-1:1,V=j*2.8,G=b.baseY+43,ce=-76,fe=j*(Ke?10.5:14),de=b.baseY+.25,Ae=-22,Ie=(Oe,be)=>{let le=Math.pow(be,1.55);Oe.position.set(Bt.lerp(V,fe,le),Bt.lerp(G,de,le*le),Bt.lerp(ce,Ae,le))},Fe=U;b.fallStarCore.position.set(Bt.lerp(V,fe,Fe),Bt.lerp(G,de,Fe*Fe),Bt.lerp(ce,Ae,Fe)),b.fallStarGlow.position.copy(b.fallStarCore.position);let ge=Bt.smoothstep(I,.76,1);b.fallStarCore.scale.setScalar(1.8*(1-.34*I)),b.fallStarCore.material.opacity=(1-ge*.65)*Be,b.fallStarGlow.scale.setScalar(6-1.5*I),b.fallStarGlow.material.opacity=.42*(1-ge*.5)*Be,b.fallTrail.forEach((Oe,be)=>{let le=Math.max(0,U-be*.028);Ie(Oe,le),Oe.visible=le>.015,Oe.scale.setScalar(Math.max(.55,(be<2?1.25:2.15)-be*.19)),Oe.material.opacity=Math.max(0,.4-be*.045)*(1-ge*.55)*Be})}if(g>=0&&A>=T&&b.lastImpactCycle!==g){b.lastImpactCycle=g;let I=g%2===0?-1:1,U=I*(Ke?10.5:14),j=-22;g%2===0?b.rippleA.set(U,j,0,1):b.rippleB.set(U,j,0,1)}},Pt=function(){let l=new kt;l.name="WinterMemoriesBackground",E.add(l);let x=mt(20261222),b=[],M=[],w=[],g=(G,ce,fe,de,Ae,Ie,Fe)=>{let ge=new Zt(new Yt({map:we,color:G,transparent:!0,opacity:de,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));ge.scale.set(ce,fe,1),ge.position.set(Ae,Ie,Fe),ge.renderOrder=-7,ge.userData.baseOpacity=de,l.add(ge),w.push(ge)};g(16762485,34,9,.24,0,-10.8,-22),g(15266527,20,8,.12,0,2,-58),g(16767128,14,5,.16,-14,-7,-28),g(16767128,12,4.5,.14,15,-6.5,-27);let A=Ke?34:82;for(let G=0;G<A;G++){let ce=x(),fe=ce<.62,de=ce>=.62&&ce<.83,Ae=ce>=.83&&ce<.94,Ie=fe?x()<.48?16758878:16765057:de?16772294:Ae?13625565:16777215,Fe=new Zt(new Yt({map:we,color:Ie,transparent:!0,opacity:.05+x()*.12,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),ge=(x()-.5)*82,Oe=-16+x()*46,be=-68+x()*46,le=1.1+Math.pow(x(),2.25)*6.4;Fe.position.set(ge,Oe,be),Fe.scale.set(le,le,1),Fe.renderOrder=-6,l.add(Fe),b.push({sprite:Fe,baseX:ge,baseY:Oe,baseOpacity:Fe.material.opacity,phase:x()*Math.PI*2,speed:.11+x()*.22,drift:.3+x()*.9,rise:.05+x()*.12})}let R=Ke?70:220,T=new Float32Array(R*3),D=new Float32Array(R*3),I=new Xe;for(let G=0;G<R;G++){T[G*3]=(x()-.5)*118,T[G*3+1]=-16+x()*48,T[G*3+2]=-76+x()*55;let ce=x();I.set(ce<.38?16777215:ce<.68?16772552:ce<.86?13757151:16761975).multiplyScalar(.58+x()*.38),D[G*3]=I.r,D[G*3+1]=I.g,D[G*3+2]=I.b}let U=new ht;U.setAttribute("position",new it(T,3)),U.setAttribute("color",new it(D,3));let j=new ci(U,new ri({map:Ue,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:at,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-6,j.userData.baseOpacity=.6,l.add(j);let V=Ke?20:58;for(let G=0;G<V;G++){let ce=x()<.18,fe=ce?.72+x()*.52:.26+x()*.56,de=new Zt(new Yt({map:he,color:x()<.24?14216932:16777215,transparent:!0,opacity:ce?.25+x()*.24:.18+x()*.3,blending:ba,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Ae=(x()-.5)*92,Ie=-16+x()*44,Fe=-56+x()*45;de.position.set(Ae,Ie,Fe),de.scale.set(fe,fe,1),de.material.rotation=(x()-.5)*.9,de.renderOrder=-5,l.add(de),M.push({sprite:de,baseX:Ae,phase:x()*Math.PI*2,vy:.45+x()*1.05,sway:.22+x()*.65,rot:(x()-.5)*.25,baseOpacity:de.material.opacity})}Ce={group:l,bokeh:b,snowflakes:M,dots:j,hazes:w}},rr=function(l,x){let b=Ce;!b||!b.bokeh||(b.group.visible=st>.01,b.group.visible&&(b.bokeh.forEach((M,w)=>{M.sprite.position.x=M.baseX+Math.sin(l*M.speed+M.phase)*M.drift,M.sprite.position.y=M.baseY+Math.sin(l*M.speed*.63+M.phase*1.7)*.42+M.rise*((l*.12+w*.37)%1-.5),M.sprite.material.opacity=M.baseOpacity*(.72+.28*Math.sin(l*(.7+M.speed)+M.phase*2.1))*st}),b.snowflakes.forEach(M=>{M.sprite.position.y-=M.vy*x,M.sprite.position.x=M.baseX+Math.sin(l*.48+M.phase)*M.sway,M.sprite.material.rotation+=M.rot*x,M.sprite.material.opacity=M.baseOpacity*(.82+.18*Math.sin(l*.8+M.phase))*st,M.sprite.position.y<-18&&(M.sprite.position.y=29+M.phase*.08)}),b.dots.material.opacity=b.dots.userData.baseOpacity*st,b.hazes.forEach(M=>{M.material.opacity=M.userData.baseOpacity*st})))},Ss=function(){let l=new kt;l.name="CinematicMilkyWay",l.position.set(0,1.6,-22),l.visible=!1,L.add(l);let x=new Vt({transparent:!0,depthWrite:!1,depthTest:!1,blending:at,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uTime,uOpacity;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    float vnoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i);float b=hash21(i+vec2(1.0,0.0));float c=hash21(i+vec2(0.0,1.0));float d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0;float a=0.52;mat2 m=mat2(0.82,0.57,-0.57,0.82);for(int i=0;i<5;i++){v+=a*vnoise(p);p=m*p*2.03+vec2(7.1,3.7);a*=0.5;}return v;}
                    void main(){
                        float x=vUv.x,drift=uTime*0.0035;
                        float warp=(fbm(vec2(x*3.2+drift*3.0,1.7))-0.5)*0.105;
                        float wave=0.015*sin(x*10.0+1.25)+0.007*sin(x*22.0-2.1);
                        // 银盘从左下斜向右上；暖核略偏左，对应参考画面的宽幅斜带。
                        float center=0.5+0.22*(x-0.5)+warp+wave;
                        float b=vUv.y-center;
                        float coreX=exp(-pow((x-0.385)/0.125,2.0));
                        float width=0.064+coreX*0.038;
                        float band=exp(-(b*b)/(2.0*width*width));
                        float halo=exp(-(b*b)/(2.0*width*width*5.2));
                        float bulge=coreX*exp(-(b*b)/(2.0*width*width*2.6));
                        float n1=fbm(vec2(x*7.2+drift*5.0,b*4.3+1.8));
                        float n2=fbm(vec2(x*17.0-b*2.6,b*11.5+4.7));
                        float n3=fbm(vec2(x*43.0+drift*11.0,b*29.0+2.0));
                        float cloud=0.46+0.78*n1+0.28*n2;
                        // 暗尘带不是黑色描边，而是被分形噪声撕开的不规则吸收层。
                        float lanePos=b+0.012+0.024*sin(x*8.5+1.1)+(fbm(vec2(x*13.0,b*3.0+3.0))-0.5)*0.06;
                        float lane=exp(-(lanePos*lanePos)/(2.0*width*width*0.34));
                        float dust=smoothstep(0.36,0.66,n2*0.68+n3*0.32);
                        dust*=0.42+0.58*smoothstep(0.26,0.62,fbm(vec2(x*25.0+drift*8.0,lanePos*19.0+2.0)));
                        float lane2=exp(-pow((b-0.045-0.017*sin(x*15.0))/(width*0.43),2.0));
                        float dust2=lane2*smoothstep(0.5,0.76,n3);
                        float absorb=1.0-clamp(lane*dust*0.9+lane2*dust2*0.6,0.0,0.9);
                        vec3 blue=vec3(0.16,0.26,0.55);
                        vec3 violet=vec3(0.37,0.25,0.56);
                        vec3 rose=vec3(0.56,0.31,0.46);
                        vec3 cool=vec3(0.69,0.80,1.0);
                        vec3 warm=vec3(0.93,0.73,0.52);
                        vec3 core=vec3(1.0,0.87,0.69);
                        vec3 outer=mix(blue,violet,smoothstep(0.25,0.78,n1));
                        outer=mix(outer,rose,smoothstep(0.44,0.72,n2*0.65+n3*0.35)*0.68);
                        outer=mix(outer,cool,smoothstep(0.62,0.96,n1)*0.38);
                        vec3 col=outer*(band*0.54+halo*0.20)*cloud;
                        vec3 warmArm=warm*(band*0.72+halo*0.16)*smoothstep(0.42,0.95,coreX)*(0.48+0.52*n3);
                        col=mix(col,warmArm,smoothstep(0.16,0.62,coreX)*0.72);
                        col+=core*bulge*(0.82+1.0*n3)*0.72;
                        col+=vec3(0.48,0.56,0.86)*halo*0.075;
                        col*=absorb;
                        float grain=max(0.0,hash21(floor(vec2(x*620.0+drift*60.0,b*310.0)))-0.948)*13.0;
                        col+=vec3(0.80,0.87,1.0)*grain*smoothstep(0.14,0.62,halo);
                        float edge=smoothstep(0.0,0.09,x)*(1.0-smoothstep(0.91,1.0,x))*smoothstep(0.02,0.17,vUv.y)*(1.0-smoothstep(0.80,1.0,vUv.y));
                        gl_FragColor=vec4(col*1.06*uOpacity*edge,1.0);
                    }`}),b=new ct(new bi(112,50),x);b.frustumCulled=!1,b.renderOrder=-20,l.add(b);let M=mt(172501),w=[],g=document.createElement("canvas");g.width=128,g.height=128;let A=g.getContext("2d"),R=A.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.1,"rgba(244,249,255,.98)"),R.addColorStop(.25,"rgba(192,216,255,.58)"),R.addColorStop(.52,"rgba(112,148,232,.11)"),R.addColorStop(1,"rgba(80,120,220,0)"),A.fillStyle=R,A.fillRect(0,0,128,128);let T=new Dn(g);T.colorSpace=jt,T.needsUpdate=!0;let D=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,M())))*Math.cos(Math.PI*2*M()),I=(U,j,V,G)=>{let ce=new Float32Array(j*3),fe=new Float32Array(j*3),de=new Xe;for(let ge=0;ge<j;ge++){let Oe,be,le=0;if(U==="field")Oe=(M()*2-1)*55,be=(M()*2-1)*24;else{Oe=(M()*2-1)*55;let ft=Math.exp(-Math.pow((Oe+13)/13,2)),He=(U==="bright"?1.9:2.35)+ft*(U==="bright"?2.7:3.65),et=D()*He*(U==="bright"?.66:1);M()<.17&&(et*=1.65),be=.0982*Oe+et,le=(M()-.5)*2.5}ce[ge*3]=Oe,ce[ge*3+1]=Math.max(-24.2,Math.min(24.2,be)),ce[ge*3+2]=le;let Ee=M(),Ge=Math.exp(-Math.pow((Oe+13)/13,2)),Le;Ee<.48?Le=M()<.42?16777215:14477567:Ee<.67?Le=10402047:Ee<.81?Le=11970018:Ee<.89?Le=15185351:Le=Ge>.28||M()<.38?16768945:13950716;let Ye=U==="bright"?.98+M()*.52:.52+M()*.55+Ge*.1;de.setHex(Le).multiplyScalar(Ye),fe[ge*3]=de.r,fe[ge*3+1]=de.g,fe[ge*3+2]=de.b}let Ae=new ht;Ae.setAttribute("position",new it(ce,3)),Ae.setAttribute("color",new it(fe,3));let Ie=new ri({map:T,size:V,vertexColors:!0,transparent:!0,opacity:G,blending:at,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Fe=new ci(Ae,Ie);Fe.frustumCulled=!1,Fe.renderOrder=-19+w.length*.01,l.add(Fe),w.push({points:Fe,baseOpacity:G,phase:M()*Math.PI*2})};Ke?(I("tiny",4300,.145,.72),I("medium",430,.245,.88),I("bright",38,.44,1),I("field",150,.17,.7)):(I("tiny",9800,.1,.72),I("medium",1150,.17,.88),I("bright",98,.31,1),I("field",390,.12,.7)),je={group:l,material:x,starLayers:w}},hl=function(){let l=new kt;l.name="CinematicMilkyWay",l.position.set(0,7,-22),l.visible=!1,L.add(l);let x=new Vt({transparent:!0,depthWrite:!1,depthTest:!1,blending:at,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uTime,uOpacity;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i),b=hash21(i+vec2(1.0,0.0)),c=hash21(i+vec2(0.0,1.0)),d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0,a=0.52;mat2 m=mat2(.82,.57,-.57,.82);for(int i=0;i<5;i++){v+=a*noise(p);p=m*p*2.03+vec2(7.1,3.7);a*=0.5;}return v;}
                    void main(){
                        float x=vUv.x,y=vUv.y,t=uTime*.0022;
                        float warp=(fbm(vec2(x*2.7+t*2.2,1.2))-.5)*.083+(fbm(vec2(x*7.5-t*1.3,4.4))-.5)*.026;
                        float center=.502+.145*(x-.48)+warp+.010*sin(x*9.5+1.25)+.004*sin(x*24.0-2.0);
                        float d=y-center;
                        float coreX=exp(-pow((x-.448)/.078,2.0));
                        float sigma=.034+coreX*.022;
                        float band=exp(-d*d/(2.0*sigma*sigma));
                        float halo=exp(-d*d/(2.0*sigma*sigma*5.4));
                        float fib=fbm(vec2(x*8.5+d*2.3,d*8.4+2.1));
                        float wisp=fbm(vec2(x*24.0-d*4.2,d*38.0+5.3));
                        float grain=fbm(vec2(x*58.0+t*4.0,d*92.0+1.7));
                        float density=smoothstep(.27,.78,fib*.62+wisp*.38);
                        float clouds=.18+.82*density;
                        float lanePos=d+.011*sin(x*11.5+1.7)+(fbm(vec2(x*16.0,d*6.5+4.0))-.5)*.064;
                        float lane=exp(-lanePos*lanePos/(2.0*sigma*sigma*.16));
                        float laneBreak=smoothstep(.38,.70,fbm(vec2(x*31.0+2.6,lanePos*48.0+1.2)));
                        float absorb=1.0-clamp(lane*laneBreak*.64,0.0,.62);
                        float lane2=exp(-pow((d-.039+.014*sin(x*19.0))/(sigma*.25),2.0));
                        absorb*=1.0-clamp(lane2*smoothstep(.50,.78,wisp)*.48,0.0,.48);
                        vec3 blue=vec3(.11,.20,.50),violet=vec3(.34,.18,.57),rose=vec3(.57,.22,.43),cool=vec3(.46,.63,1.0),warm=vec3(.86,.60,.34),cream=vec3(1.0,.87,.64);
                        vec3 outer=mix(blue,violet,smoothstep(.27,.72,fib));
                        outer=mix(outer,rose,smoothstep(.55,.82,wisp)*.46);
                        outer=mix(outer,cool,smoothstep(.61,.91,fib)*(.25+.22*wisp));
                        float filaments=pow(smoothstep(.50,.83,wisp),1.35)*(.35+.65*grain);
                        vec3 col=outer*(band*(.37+.55*filaments)+halo*.024)*clouds;
                        float coreMix=smoothstep(.13,.76,coreX);
                        col+=cool*band*(.13+.16*filaments)*(.28+.72*coreMix);
                        col+=rose*band*filaments*.34*(.28+.72*clouds);
                        col+=warm*(band*.54+halo*.035)*coreMix*smoothstep(.27,.82,fib)*(.54+.46*wisp);
                        float bead=exp(-pow((x-.448)/.034,2.0))*exp(-d*d/(2.0*sigma*sigma*.44));
                        col+=cream*bead*.82*(.68+.32*grain);
                        float hot=pow(max(0.0,hash21(floor(vec2(x*520.0+t*2.0,d*340.0)))-.965)*28.0,1.3);
                        col+=vec3(.72,.81,1.0)*hot*band*.52;
                        col*=absorb*(.78+.22*grain);
                        float dust=pow(max(0.0,hash21(floor(vec2(x*700.0+t*5.0,d*450.0)))-.981)*42.0,1.25);
                        col+=vec3(.48,.62,.94)*dust*halo*.34;
                        float edge=smoothstep(0.0,.065,x)*(1.0-smoothstep(.935,1.0,x))*smoothstep(.035,.17,y)*(1.0-smoothstep(.83,1.0,y));
                        gl_FragColor=vec4(col*uOpacity*edge*.90,1.0);
                    }`}),b=new ct(new bi(92,34),x);b.frustumCulled=!1,b.renderOrder=-20,l.add(b);let M=mt(172501),w=[],g=document.createElement("canvas");g.width=128,g.height=128;let A=g.getContext("2d"),R=A.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.11,"rgba(244,249,255,.98)"),R.addColorStop(.26,"rgba(190,215,255,.55)"),R.addColorStop(.54,"rgba(110,148,232,.10)"),R.addColorStop(1,"rgba(80,120,220,0)"),A.fillStyle=R,A.fillRect(0,0,128,128);let T=new Dn(g);T.colorSpace=jt,T.needsUpdate=!0;let D=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,M())))*Math.cos(Math.PI*2*M()),I=(U,j,V,G)=>{let ce=new Float32Array(j*3),fe=new Float32Array(j*3),de=new Xe;for(let ge=0;ge<j;ge++){let Oe,be;if(U==="field")Oe=(M()*2-1)*48,be=8+(M()*2-1)*10;else{Oe=(M()*2-1)*47;let ft=Math.exp(-Math.pow((Oe+5.5)/8.5,2)),He=(U==="bright"?2:2.35)+ft*(U==="bright"?3:3.7),et=D()*He*(U==="bright"?.64:1);M()<.12&&(et*=1.6),be=.085*(Oe+5.5)+et}let le=(M()-.5)*2;ce[ge*3]=Oe,ce[ge*3+1]=Bt.clamp(be,-16,16),ce[ge*3+2]=le;let Ee=M(),Ge=Math.exp(-Math.pow((Oe+5.5)/8.5,2)),Le;Ee<.46?Le=M()<.42?15922943:13228543:Ee<.65?Le=9349613:Ee<.8?Le=10784723:Ee<.89?Le=14197690:Le=Ge>.28||M()<.44?15848104:12175599;let Ye=U==="bright"?1.28+M()*.42:.82+M()*.44+Ge*.12;de.setHex(Le).multiplyScalar(Ye),fe[ge*3]=de.r,fe[ge*3+1]=de.g,fe[ge*3+2]=de.b}let Ae=new ht;Ae.setAttribute("position",new it(ce,3)),Ae.setAttribute("color",new it(fe,3));let Ie=new ri({map:T,size:V,vertexColors:!0,transparent:!0,opacity:G,blending:at,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Fe=new ci(Ae,Ie);Fe.frustumCulled=!1,Fe.renderOrder=-19.98+w.length*.01,l.add(Fe),w.push({points:Fe,baseOpacity:G,phase:M()*Math.PI*2})};Ke?(I("tiny",1900,.16,.62),I("medium",300,.62,.88),I("bright",18,1.65,1),I("field",70,.28,.68)):(I("tiny",2700,.16,.62),I("medium",620,.6,.88),I("bright",28,1.82,1),I("field",140,.3,.68)),je={group:l,material:x,starLayers:w}},Ar=function(l,x){Be+=((a.mode==="GALAXY"?1:0)-Be)*(1-Math.exp(-4.6*x)),Be<8e-4&&(Be=0),st=Bt.clamp(1-Be*1.25,0,1);let b=ze;if(b){let w=Be>.002;b.group.visible=w,b.skyPlane.visible=w,w&&(b.skyPlane.position.copy(y.position),b.skyPlane.quaternion.copy(y.quaternion),b.skyPlane.translateZ(-120),b.skyPlane.material.uniforms.uBlend.value=Be,b.skyStars.visible=!1,b.skyStars.material.opacity=0,b.footHaze.material.opacity=.22*Be,b.horizonGlow.material.opacity=.34*Be,[b.hazeMountains,b.farMountains,b.nearMountains].forEach(g=>g.children.forEach(A=>{let R=A.isMesh?A.material.userData.baseOpacity:A.userData.baseOpacity;R!=null&&(A.material.opacity=R*Be)})),Ct(l,x))}let M=je;if(M){let w=Be>.002;M.group.visible=w,w&&(M.material.uniforms.uTime.value=l,M.material.uniforms.uOpacity.value=Be*.94,M.group.position.x=0,M.group.position.y=7,M.starLayers.forEach((g,A)=>{g.points.material.opacity=g.baseOpacity*Be*(.94+.06*Math.sin(l*(.55+A*.13)+g.phase))}))}},Ph=function(){let l=Ke,x=l?{slots:2,rays:96,samples:6,size:.46}:{slots:4,rays:156,samples:8,size:.34},b=[14937599,9352703,11000008,16767395,15118533,12957164],M=new kt;M.name="TreeFireworks",M.visible=!1,M.renderOrder=-1,E.add(M);let w=[];for(let g=0;g<x.slots;g++){let A=new kt;A.visible=!1,M.add(A);let R=x.rays*(x.samples-1),T=new ht;T.setAttribute("position",new it(new Float32Array(R*6),3).setUsage(Gt)),T.setAttribute("color",new it(new Float32Array(R*6),3).setUsage(Gt));let D=new yn({vertexColors:!0,transparent:!0,opacity:1,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),I=new er(T,D);I.frustumCulled=!1,I.renderOrder=-1,A.add(I);let U=new ht;U.setAttribute("position",new it(new Float32Array(x.rays*3),3).setUsage(Gt)),U.setAttribute("color",new it(new Float32Array(x.rays*3),3).setUsage(Gt));let j=new ri({map:Ue,size:x.size,vertexColors:!0,transparent:!0,opacity:1,blending:at,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}),V=new ci(U,j);V.frustumCulled=!1,V.renderOrder=-1,A.add(V);let G=9,ce=new ht;ce.setAttribute("position",new it(new Float32Array(G*6),3).setUsage(Gt)),ce.setAttribute("color",new it(new Float32Array(G*6),3).setUsage(Gt));let fe=new er(ce,new yn({vertexColors:!0,transparent:!0,opacity:1,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));fe.frustumCulled=!1,fe.renderOrder=-1,A.add(fe);let de=new ht;de.setAttribute("position",new it(new Float32Array(3),3).setUsage(Gt)),de.setAttribute("color",new it(new Float32Array(3),3).setUsage(Gt));let Ae=new ci(de,new ri({map:Ue,size:x.size*1.05,vertexColors:!0,transparent:!0,opacity:1,blending:at,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));Ae.frustumCulled=!1,Ae.renderOrder=-1,A.add(Ae);let Ie=new Zt(new Yt({map:we,color:16777215,transparent:!0,opacity:0,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Ie.renderOrder=-1,A.add(Ie);let Fe=Array.from({length:x.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:3.4,trail:.06,brightness:1,lifeScale:1,phase:0,crackle:!1,color:new Xe}));w.push({active:!1,phase:"",age:0,life:2.5,riseDur:.6,center:new N,start:new N,color:new Xe,innerColor:new Xe,white:new Xe(16777215),rays:Fe,group:A,burstLines:I,burstTips:V,riseLine:fe,riseTips:Ae,flash:Ie,px:new Float32Array(x.samples),py:new Float32Array(x.samples),pz:new Float32Array(x.samples)})}Ze={root:M,slots:w,cfg:x,palette:b,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:mt(172525)}},La=function(l,x,b){let M=Bt.clamp((b-l)/(x-l),0,1);return M*M*(3-2*M)},dl=function(l,x,b,M){let w=M.rnd,g=Ke;l.active=!0,l.phase="rise",l.age=0,l.life=2.45+w()*.72,l.center.copy(x),l.start.set(x.x*.56+(w()-.5)*4.2,-16.4,x.z-3.4),l.riseDur=.42+w()*.34,l.color.setHex(b),l.innerColor.copy(l.color).lerp(l.white,.58);let A=g?9.2+w()*3.1:11.4+w()*4;for(let R=0;R<l.rays.length;R++){let T=l.rays[R],D=1-2*(R+.5)/l.rays.length,I=Math.sqrt(Math.max(0,1-D*D)),U=R*2.39996323;T.dx=Math.cos(U)*I,T.dy=D,T.dz=Math.sin(U)*I*.88;let j=w(),V=.76+w()*.34;j<.68?(T.speed=A*V,T.trail=.064+w()*.025,T.tipMix=w()<.14?.55:0):j<.9?(T.speed=A*(.41+w()*.2),T.trail=.05+w()*.022,T.tipMix=.34+w()*.2):(T.speed=A*(.16+w()*.19),T.trail=.036+w()*.018,T.tipMix=.64),T.drag=1.02+w()*.3,T.gravity=3+w()*.85,T.brightness=.82+w()*.42,T.lifeScale=.8+w()*.24,T.phase=w()*Math.PI*2,T.crackle=j>.9&&w()<.42||R%23===0,T.color.copy(l.color).lerp(l.innerColor,T.tipMix).multiplyScalar(T.brightness)}l.burstLines.visible=!1,l.burstTips.visible=!1,l.riseLine.visible=!0,l.riseTips.visible=!0,l.flash.visible=!1,l.group.visible=!0},ul=function(l,x){let b=l.rnd,M=-l.lastSide;M||(M=b()<.5?-1:1),l.lastSide=M;let w,g,A;b()<.16?(w=(b()-.5)*10,g=15+b()*3.2,A=-24-b()*7):Ke?(w=M*(6.2+b()*2.9),g=4.6+b()*6.3,A=-15-b()*10):(w=M*(15.5+b()*7),g=3.8+b()*8.4,A=-15-b()*12);let T=(l.lastPalette+1+Math.floor(b()*(l.palette.length-1)))%l.palette.length;l.lastPalette=T,dl(x,new N(w,g,A),l.palette[T],l)},pl=function(l){l.phase="burst",l.age=0,l.riseLine.visible=!1,l.riseTips.visible=!1,l.burstLines.visible=!0,l.burstTips.visible=!0,l.flash.visible=!0,l.flash.position.copy(l.center),l.flash.material.color.copy(l.color).lerp(l.white,.35),l.flash.scale.setScalar(9),l.flash.material.opacity=.82},Es=function(l,x,b){if(l.age+=x,l.phase==="rise"){let V=l.riseDur,G=Bt.clamp(l.age/V,0,1),ce=ge=>{let Oe=1-Math.pow(1-Bt.clamp(ge,0,1),1.85);return[Bt.lerp(l.start.x,l.center.x,Oe)+Math.sin(Oe*Math.PI)*.32,Bt.lerp(l.start.y,l.center.y,Oe),Bt.lerp(l.start.z,l.center.z,Oe)]},fe=l.riseLine.geometry.attributes.position.array,de=l.riseLine.geometry.attributes.color.array;for(let ge=0;ge<9;ge++){let Oe=ce(G-ge*.036/V),be=ce(G-(ge+1)*.036/V),le=ge*6,Ee=Math.pow(1-ge/10,1.55)*1.05,Ge=Math.pow(1-(ge+1)/10,1.55)*1.05;fe[le]=Oe[0],fe[le+1]=Oe[1],fe[le+2]=Oe[2],fe[le+3]=be[0],fe[le+4]=be[1],fe[le+5]=be[2],de[le]=l.color.r*.6*Ee+.35*Ee,de[le+1]=l.color.g*.6*Ee+.32*Ee,de[le+2]=l.color.b*.6*Ee+.27*Ee,de[le+3]=l.color.r*.6*Ge+.35*Ge,de[le+4]=l.color.g*.6*Ge+.32*Ge,de[le+5]=l.color.b*.6*Ge+.27*Ge}l.riseLine.geometry.attributes.position.needsUpdate=!0,l.riseLine.geometry.attributes.color.needsUpdate=!0,l.riseLine.geometry.setDrawRange(0,18);let Ae=ce(G),Ie=l.riseTips.geometry.attributes.position.array,Fe=l.riseTips.geometry.attributes.color.array;Ie[0]=Ae[0],Ie[1]=Ae[1],Ie[2]=Ae[2],Fe[0]=(l.color.r*.65+.35)*1.35,Fe[1]=(l.color.g*.65+.33)*1.35,Fe[2]=(l.color.b*.65+.3)*1.35,l.riseTips.geometry.attributes.position.needsUpdate=!0,l.riseTips.geometry.attributes.color.needsUpdate=!0,G>=1&&pl(l);return}let M=l.age;if(M>=l.life){l.active=!1,l.group.visible=!1;return}let w=1-Lt(l.life*.5,l.life,M),g=Lt(0,.045,M),A=1+.36*Math.exp(-M*4.2),R=l.burstLines.geometry.attributes.position.array,T=l.burstLines.geometry.attributes.color.array,D=l.burstTips.geometry.attributes.position.array,I=l.burstTips.geometry.attributes.color.array,U=b.cfg.samples,j=0;for(let V=0;V<l.rays.length;V++){let G=l.rays[V],ce=l.life*G.lifeScale,fe=1-Lt(ce*.6,ce,M),de=G.crackle&&M>.42?.4+.6*(.5+.5*Math.sin(M*31+G.phase)):1,Ae=.94+.06*Math.sin(M*10+G.phase),Ie=w*fe*g*A*de*Ae,Fe=Math.exp(-G.drag*M),ge=(1-Fe)/G.drag,Oe=l.center.x+G.dx*G.speed*ge,be=l.center.y+G.dy*G.speed*ge-G.gravity*(M-ge)/G.drag,le=l.center.z+G.dz*G.speed*ge;D[V*3]=Oe,D[V*3+1]=be,D[V*3+2]=le,I[V*3]=G.color.r*Ie*1.48,I[V*3+1]=G.color.g*Ie*1.48,I[V*3+2]=G.color.b*Ie*1.48;for(let Ee=0;Ee<U;Ee++){let Ge=Math.max(0,M-Ee*G.trail),Le=Math.exp(-G.drag*Ge),Ye=(1-Le)/G.drag;l.px[Ee]=l.center.x+G.dx*G.speed*Ye,l.py[Ee]=l.center.y+G.dy*G.speed*Ye-G.gravity*(Ge-Ye)/G.drag,l.pz[Ee]=l.center.z+G.dz*G.speed*Ye}for(let Ee=0;Ee<U-1;Ee++){let Ge=Ee/(U-1),Le=(Ee+1)/(U-1),Ye=Math.pow(1-Ge,1.55),ft=Math.pow(1-Le,1.55),He=Ie*1.26,et=j*6;R[et]=l.px[Ee],R[et+1]=l.py[Ee],R[et+2]=l.pz[Ee],R[et+3]=l.px[Ee+1],R[et+4]=l.py[Ee+1],R[et+5]=l.pz[Ee+1],T[et]=G.color.r*He*Ye,T[et+1]=G.color.g*He*Ye,T[et+2]=G.color.b*He*Ye,T[et+3]=G.color.r*He*ft,T[et+4]=G.color.g*He*ft,T[et+5]=G.color.b*He*ft,j++}}if(l.burstLines.geometry.attributes.position.needsUpdate=!0,l.burstLines.geometry.attributes.color.needsUpdate=!0,l.burstLines.geometry.setDrawRange(0,j*2),l.burstTips.geometry.attributes.position.needsUpdate=!0,l.burstTips.geometry.attributes.color.needsUpdate=!0,l.burstTips.geometry.setDrawRange(0,l.rays.length),M<.24){let V=1-M/.24;l.flash.material.opacity=.82*V*V,l.flash.scale.setScalar(9+23*(M/.24))}else if(M<l.life*.56){let V=1-(M-.24)/(l.life*.56-.24);l.flash.material.opacity=.045*V,l.flash.scale.setScalar(18+M*2.8)}else l.flash.material.opacity=0},fl=function(l,x){let b=Ze;if(!b)return;if(!(a.mode==="TREE"&&ie>.72&&!qe.active&&!sn)){b.wasVisible&&(b.slots.forEach(w=>{w.active=!1,w.group.visible=!1}),b.root.visible=!1),b.wasVisible=!1,b.nextSpawn=0,b.lastSide=0;return}if(b.wasVisible||(b.wasVisible=!0,b.root.visible=!0,b.nextSpawn=l+.18,b.lastSide=0),l>=b.nextSpawn){let w=b.slots.find(g=>!g.active);w?(ul(b,w),b.nextSpawn=l+(Ke?1.3:.78)+b.rnd()*(Ke?.58:.62),b.rnd()<.26&&(b.nextSpawn=l+.14)):b.nextSpawn=l+.24}b.slots.forEach(w=>{w.active&&Es(w,x,b)})},ml=function(){let l=Ke,x=l?{slots:3,rays:88,samples:8,size:.21,rise:7}:{slots:5,rays:124,samples:10,size:.15,rise:8},b=[16120063,10274047,16768688,12824319,15773385,11458559],M=new kt;M.name="TreeFireworks",M.visible=!1,E.add(M);let w=[],g={vertexColors:!0,transparent:!0,opacity:1,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1};for(let A=0;A<x.slots;A++){let R=new kt;R.visible=!1,M.add(R);let T=x.rays*(x.samples-1),D=new ht;D.setAttribute("position",new it(new Float32Array(T*6),3).setUsage(Gt)),D.setAttribute("color",new it(new Float32Array(T*6),3).setUsage(Gt));let I=new er(D,new yn(g));I.frustumCulled=!1,R.add(I);let U=new ht;U.setAttribute("position",new it(new Float32Array(x.rays*3),3).setUsage(Gt)),U.setAttribute("color",new it(new Float32Array(x.rays*3),3).setUsage(Gt));let j=new ci(U,new ri({map:Ue,size:x.size,vertexColors:!0,transparent:!0,opacity:.96,blending:at,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.frustumCulled=!1,R.add(j);let V=new ht;V.setAttribute("position",new it(new Float32Array(x.rise*6),3).setUsage(Gt)),V.setAttribute("color",new it(new Float32Array(x.rise*6),3).setUsage(Gt));let G=new er(V,new yn(g));G.frustumCulled=!1,R.add(G);let ce=new ht;ce.setAttribute("position",new it(new Float32Array(3),3).setUsage(Gt)),ce.setAttribute("color",new it(new Float32Array(3),3).setUsage(Gt));let fe=new ci(ce,new ri({map:Ue,size:x.size*1.15,vertexColors:!0,transparent:!0,opacity:.9,blending:at,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));fe.frustumCulled=!1,R.add(fe);let de=new Zt(new Yt({map:we,color:16777215,transparent:!0,opacity:0,blending:at,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));R.add(de);let Ae=Array.from({length:x.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:2,trail:.15,brightness:1,lifeScale:1,phase:0,crackle:!1,tipMix:0,color:new Xe}));w.push({active:!1,phase:"",age:0,life:3,riseDur:.4,center:new N,start:new N,curve:0,color:new Xe,innerColor:new Xe,white:new Xe(16777215),rays:Ae,group:R,burstLines:I,burstTips:j,riseLine:G,riseTips:fe,flash:de,px:new Float32Array(x.samples),py:new Float32Array(x.samples),pz:new Float32Array(x.samples)})}Ze={root:M,slots:w,cfg:x,palette:b,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:mt(172525)}},Lt=function(l,x,b){let M=Bt.clamp((b-l)/(x-l),0,1);return M*M*(3-2*M)},gl=function(l,x,b,M){let w=M.rnd,g=Ke;l.active=!0,l.phase="rise",l.age=0,l.life=2.75+w()*.85,l.center.copy(x),l.start.set(x.x+(w()-.5)*2.2,Math.max(-12.2,x.y-(g?6.5:7.5+w()*2.2)),x.z-1.8),l.curve=(w()-.5)*1.4,l.riseDur=(g?.34:.3)+w()*.18,l.color.setHex(b),l.innerColor.copy(l.color).lerp(l.white,.62);let A=g?9.4+w()*3.2:12.4+w()*4.2;for(let R=0;R<l.rays.length;R++){let T=l.rays[R],D=1-2*(R+.5)/l.rays.length,I=Math.sqrt(Math.max(0,1-D*D)),U=R*2.39996323;T.dx=Math.cos(U)*I,T.dy=D*.96,T.dz=Math.sin(U)*I*.68;let j=w(),V=.78+w()*.3;j<.62?(T.speed=A*V,T.trail=.15+w()*.065,T.tipMix=w()<.1?.44:0):j<.89?(T.speed=A*(.45+w()*.22),T.trail=.13+w()*.055,T.tipMix=.28+w()*.26):(T.speed=A*(.16+w()*.2),T.trail=.1+w()*.045,T.tipMix=.58+w()*.18),T.drag=.72+w()*.3,T.gravity=1.45+w()*.72,T.brightness=.68+w()*.38,T.lifeScale=.8+w()*.22,T.phase=w()*Math.PI*2,T.crackle=j>.91&&w()<.34||R%31===0,T.color.copy(l.color).lerp(l.innerColor,T.tipMix).multiplyScalar(T.brightness)}l.burstLines.visible=!1,l.burstTips.visible=!1,l.riseLine.visible=!0,l.riseTips.visible=!0,l.flash.visible=!1,l.group.visible=!0},Li=function(l,x){let b=l.rnd,M=-l.lastSide;M||(M=b()<.5?-1:1),l.lastSide=M;let w,g,A;b()<.13?(w=(b()-.5)*11,g=17.2+b()*2.6,A=-25-b()*6):Ke?(w=M*(7+b()*3.1),g=5.4+b()*5.8,A=-18-b()*8):(w=M*(23+b()*8.5),g=5+b()*8.4,A=-17-b()*10);let T=(l.lastPalette+1+Math.floor(b()*(l.palette.length-1)))%l.palette.length;l.lastPalette=T,gl(x,new N(w,g,A),l.palette[T],l)},bn=function(l){l.phase="burst",l.age=0,l.riseLine.visible=!1,l.riseTips.visible=!1,l.burstLines.visible=!0,l.burstTips.visible=!0,l.flash.visible=!0,l.flash.position.copy(l.center),l.flash.material.color.copy(l.color).lerp(l.white,.55),l.flash.scale.setScalar(2.2),l.flash.material.opacity=.52},ws=function(l,x,b){if(l.age+=x,l.phase==="rise"){let V=l.riseDur,G=Bt.clamp(l.age/V,0,1),ce=b.cfg.rise,fe=be=>{let le=1-Math.pow(1-Bt.clamp(be,0,1),1.55);return[Bt.lerp(l.start.x,l.center.x,le)+Math.sin(le*Math.PI)*l.curve,Bt.lerp(l.start.y,l.center.y,le)+Math.sin(le*Math.PI)*.25,Bt.lerp(l.start.z,l.center.z,le)]},de=l.riseLine.geometry.attributes.position.array,Ae=l.riseLine.geometry.attributes.color.array,Ie=.105/V;for(let be=0;be<ce;be++){let le=fe(G-be*Ie/ce),Ee=fe(G-(be+1)*Ie/ce),Ge=be*6,Le=Math.pow(1-be/(ce+.8),1.55)*.62,Ye=Math.pow(1-(be+1)/(ce+.8),1.55)*.62;de[Ge]=le[0],de[Ge+1]=le[1],de[Ge+2]=le[2],de[Ge+3]=Ee[0],de[Ge+4]=Ee[1],de[Ge+5]=Ee[2],Ae[Ge]=(l.color.r*.55+.4)*Le,Ae[Ge+1]=(l.color.g*.55+.37)*Le,Ae[Ge+2]=(l.color.b*.55+.31)*Le,Ae[Ge+3]=(l.color.r*.55+.4)*Ye,Ae[Ge+4]=(l.color.g*.55+.37)*Ye,Ae[Ge+5]=(l.color.b*.55+.31)*Ye}l.riseLine.geometry.attributes.position.needsUpdate=!0,l.riseLine.geometry.attributes.color.needsUpdate=!0,l.riseLine.geometry.setDrawRange(0,ce*2);let Fe=fe(G),ge=l.riseTips.geometry.attributes.position.array,Oe=l.riseTips.geometry.attributes.color.array;ge[0]=Fe[0],ge[1]=Fe[1],ge[2]=Fe[2],Oe[0]=(l.color.r*.58+.38)*1.02,Oe[1]=(l.color.g*.58+.36)*1.02,Oe[2]=(l.color.b*.58+.32)*1.02,l.riseTips.geometry.attributes.position.needsUpdate=!0,l.riseTips.geometry.attributes.color.needsUpdate=!0,G>=1&&bn(l);return}let M=l.age;if(M>=l.life){l.active=!1,l.group.visible=!1;return}let w=1-La(l.life*.52,l.life,M),g=La(0,.035,M),A=1+.25*Math.exp(-M*5),R=l.burstLines.geometry.attributes.position.array,T=l.burstLines.geometry.attributes.color.array,D=l.burstTips.geometry.attributes.position.array,I=l.burstTips.geometry.attributes.color.array,U=b.cfg.samples,j=0;for(let V=0;V<l.rays.length;V++){let G=l.rays[V],ce=l.life*G.lifeScale,fe=1-La(ce*.62,ce,M),de=G.crackle&&M>.38?.38+.62*(.5+.5*Math.sin(M*29+G.phase)):1,Ae=.95+.05*Math.sin(M*9+G.phase),Ie=w*fe*g*A*de*Ae,Fe=Math.exp(-G.drag*M),ge=(1-Fe)/G.drag,Oe=l.center.x+G.dx*G.speed*ge,be=l.center.y+G.dy*G.speed*ge-G.gravity*(M-ge)/G.drag,le=l.center.z+G.dz*G.speed*ge;D[V*3]=Oe,D[V*3+1]=be,D[V*3+2]=le,I[V*3]=G.color.r*Ie*1.02,I[V*3+1]=G.color.g*Ie*1.02,I[V*3+2]=G.color.b*Ie*1.02;for(let Ee=0;Ee<U;Ee++){let Ge=Math.max(0,M-Ee*G.trail/Math.max(1,U-1)),Le=Math.exp(-G.drag*Ge),Ye=(1-Le)/G.drag;l.px[Ee]=l.center.x+G.dx*G.speed*Ye,l.py[Ee]=l.center.y+G.dy*G.speed*Ye-G.gravity*(Ge-Ye)/G.drag,l.pz[Ee]=l.center.z+G.dz*G.speed*Ye}for(let Ee=0;Ee<U-1;Ee++){let Ge=Ee/(U-1),Le=(Ee+1)/(U-1),Ye=Math.pow(1-Ge,1.42),ft=Math.pow(1-Le,1.42),He=Ie*.58,et=j*6;R[et]=l.px[Ee],R[et+1]=l.py[Ee],R[et+2]=l.pz[Ee],R[et+3]=l.px[Ee+1],R[et+4]=l.py[Ee+1],R[et+5]=l.pz[Ee+1],T[et]=G.color.r*He*Ye,T[et+1]=G.color.g*He*Ye,T[et+2]=G.color.b*He*Ye,T[et+3]=G.color.r*He*ft,T[et+4]=G.color.g*He*ft,T[et+5]=G.color.b*He*ft,j++}}if(l.burstLines.geometry.attributes.position.needsUpdate=!0,l.burstLines.geometry.attributes.color.needsUpdate=!0,l.burstLines.geometry.setDrawRange(0,j*2),l.burstTips.geometry.attributes.position.needsUpdate=!0,l.burstTips.geometry.attributes.color.needsUpdate=!0,l.burstTips.geometry.setDrawRange(0,l.rays.length),M<.1){let V=1-M/.1;l.flash.material.opacity=.52*V*V,l.flash.scale.setScalar(2.2+4.8*(M/.1))}else if(M<l.life*.32){let V=1-(M-.1)/(l.life*.32-.1);l.flash.material.opacity=.025*V,l.flash.scale.setScalar(5.2+M*1.8)}else l.flash.material.opacity=0},ar=function(l,x){let b=Ze;if(!b)return;if(!(a.mode==="TREE"&&ie>.72&&!qe.active&&!sn)){b.wasVisible&&(b.slots.forEach(w=>{w.active=!1,w.group.visible=!1}),b.root.visible=!1),b.wasVisible=!1,b.nextSpawn=0,b.lastSide=0;return}if(b.wasVisible||(b.wasVisible=!0,b.root.visible=!0,b.nextSpawn=l+.22,b.lastSide=0),l>=b.nextSpawn){let w=b.slots.find(g=>!g.active);w?(Li(b,w),b.nextSpawn=l+(Ke?1.25:.72)+b.rnd()*(Ke?.55:.58),b.rnd()<.24&&(b.nextSpawn=l+.17)):b.nextSpawn=l+.22}b.slots.forEach(w=>{w.active&&ws(w,x,b)})},sr=function(){if(q&&(E.remove(q),q.geometry.dispose(),q.material.dispose(),q=null,Q=[]),r.snow.count<=0)return;let l=new ps(r.snow.sizeBase,0),x=new ii({color:14216703,transparent:!0,opacity:.72,blending:at,depthWrite:!1,toneMapped:!1});q=new ss(l,x,r.snow.count),q.instanceMatrix.setUsage(Gt);for(let b=0;b<r.snow.count;b++){W.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),W.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let M=.5+Math.random()*r.snow.sizeVar;W.scale.set(M,M,M),W.updateMatrix(),q.setMatrixAt(b,W.matrix),Q.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}E.add(q)},cn=function(l,x){let b=new bi(1,1),M=new ii({map:Ue,transparent:!0,opacity:x?.58:.76,depthWrite:!1,blending:at,side:Pi,toneMapped:!1}),w=new ss(b,M,l);w.instanceMatrix.setUsage(Gt),w.frustumCulled=!1;let g={mesh:w,particles:[],isDust:x,baseOpacity:M.opacity};K.push(g),L.add(w);let A=new Xe;for(let R=0;R<l;R++){let T=new $t,D=new ai(T,x?"DUST":"SPARK",x);D.batch=g,D.instanceIndex=R;let I=x?.024+Math.random()*.065:D.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;T.scale.setScalar(I),D.baseScale=I,T.position.copy(x?D.posScatter:D.posTree),T.quaternion.copy(y.quaternion),T.updateMatrix(),w.setMatrixAt(R,T.matrix);let U=Math.random();x?A.set(U<.36?16770489:U<.61?14151395:U<.85?16777215:16762746):D.isRim?A.set(U<.3?16765820:U<.52?16770989:U<.72?16759904:U<.89?16774358:16751697):A.set(U<.17?1523503:U<.35?2119228:U<.53?2844743:U<.69?3700561:U<.82?4950364:U<.9?6919787:U<.96?14728310:16767377),A.multiplyScalar(x?.78:D.isRim?1.08:1),w.setColorAt(R,A),g.particles.push(D),P.push(D)}if(w.instanceColor){g.winterColors=new Float32Array(w.instanceColor.array);let R=new Float32Array(g.winterColors.length),T=new Xe;for(let D=0;D<g.particles.length;D++){let I=g.particles[D],U=I.seed,j=Math.exp(-Math.pow((I.posGalaxy.x+13)/13,2)),V;U<.48?V=U*31%1<.4?16777215:14477567:U<.67?V=10402047:U<.81?V=11970018:U<.89?V=15185351:V=j>.3||U*17%1<.4?16768945:13950716;let G=(x?.55:.68)+U*7.37%1*(x?.26:.46)+j*.08;T.setHex(V).multiplyScalar(G),R[D*3]=T.r,R[D*3+1]=T.g,R[D*3+2]=T.b}g.galaxyColors=R}w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0)},Ts=function(){let l=r.particles.treeHeight,x=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((U,j)=>{let V=[];for(let Ee=0;Ee<=280;Ee++){let Ge=Ee/280,Le=Ge*Math.PI*2*U.turns+U.phase,Ye=Math.max(.1,x*Math.pow(1-Ge,.87)*U.scale);V.push(new N(Math.cos(Le)*Ye,-l/2+.62+Ge*(l-1.08)+Math.sin(Le*1.9+U.phase)*U.wave,Math.sin(Le)*Ye))}let G=new br(V),ce=new ii({color:U.core,transparent:!0,opacity:U.coreOpacity,blending:at,depthWrite:!1,toneMapped:!1,fog:!1}),fe=new ct(new va(G,380,U.width,6,!1),ce);fe.userData.baseOpacity=U.coreOpacity,fe.userData.introKind="core",L.add(fe),ne.push(fe);let de=Ke?Math.floor(U.dust*.42):U.dust,Ae=new Float32Array(de*3),Ie=new Float32Array(de*3),Fe=new Xe,ge=new N;for(let Ee=0;Ee<de;Ee++){let Ge=Ee/(de-1);G.getPoint(Bt.clamp(Ge+(Math.random()-.5)*.002,0,1),ge);let Le=j===0?.13:.1;ge.x+=(Math.random()-.5)*Le,ge.y+=(Math.random()-.5)*Le*.8,ge.z+=(Math.random()-.5)*Le,Ae.set([ge.x,ge.y,ge.z],Ee*3);let Ye=Math.random();Fe.set(U.colors[Ye<.52?0:Ye<.84?1:2]).multiplyScalar(Ye<.84?1.08:1.2),Ie.set([Fe.r,Fe.g,Fe.b],Ee*3)}let Oe=new ht;Oe.setAttribute("position",new it(Ae,3)),Oe.setAttribute("color",new it(Ie,3));let be=new ri({map:Ue,size:U.size,vertexColors:!0,transparent:!0,opacity:.7,blending:at,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),le=new ci(Oe,be);le.userData.baseOpacity=.7,le.userData.introKind="dust",le.userData.count=de,L.add(le),ne.push(le)}),_e=new kt,_e.position.set(0,l/2+1.45,0);let M=(U,j,V,G,ce,fe=0,de=0)=>{let Ae=new Zt(new Yt({map:U,color:j,transparent:!0,opacity:ce,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:fe}));return Ae.scale.set(V,G,1),Ae.position.z=de,Ae.renderOrder=9,_e.add(Ae),Ae},w=M(we,10471679,11.5,11.5,.66,0,-.15),g=M(Se,16777215,5.3,5.3,1,0,.12),A=M(ee,15004415,34,6.8,.98,0,.18);M(ee,13033727,21,4.6,.88,Math.PI/2,.16),M(ee,11128063,13,3.4,.46,.72,.1),M(ee,11128063,12,3.2,.4,-.72,.1),_e.userData={halo:w,star:g,flareH:A};let R=new tr(13624319,3.1,12);_e.add(R),L.add(_e);let T=mt(17120),D=[8378111,16747716,10466559,16765578];for(let U=1;U<=8;U++){let j=U/8,V=-l/2+3.8+j*(l-4.5),G=4-j*1.1,ce=x*Math.pow(1-j,.86)+.18,fe=U>=7?6:U>=4?8:9,de=U*.73;for(let Ae=0;Ae<fe;Ae++){let Ie=Ae/fe*Math.PI*2+de+(T()-.5)*.32,Fe=.88+.11*Math.sin(Ie*6+U*1.7)+.065*Math.sin(Ie*11-j),ge=ce*Fe*.95+.2,Oe=V-G*(.55+.11*Math.sin(Ie*3+U)),be=T(),le,Ee=16777215,Ge,Le=.97,Ye=!1;be<.3?(le=Ne,Ge=1.42):be<.56?(le=he,Ee=15923455,Ge=1.78,Le=.96):be<.78?(le=ve,Ee=16769696,Ge=1.26,Le=.98,Ye=!0):be<.94?(le=F,Ee=D[Math.floor(T()*D.length)],Ge=1.2,Le=.96):(le=ve,Ee=16777215,Ge=.72,Le=.9,Ye=!0),Ge*=.9+T()*.24;let ft=new Yt({map:le,color:Ee,transparent:!0,opacity:Le,blending:Ye?at:ba,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(T()-.5)*.22}),He=new Zt(ft);He.position.set(Math.cos(Ie)*ge,Oe,Math.sin(Ie)*ge),He.scale.set(Ge,Ge,1),He.renderOrder=3,He.userData={baseOpacity:Le,baseY:Oe,phase:T()*Math.PI*2,baseRotation:ft.rotation,spin:(T()-.5)*.08},L.add(He),Me.push(He)}}let I=Ke?7:11;for(let U=0;U<I;U++){let j=[16777215,12574975,16770216][U%3],V=new Zt(new Yt({map:ve,color:j,transparent:!0,opacity:.9,blending:at,depthWrite:!1,toneMapped:!1,fog:!1})),G=(U+.5)/I;V.userData={radius:(x*Math.pow(1-G,.86)+.18)*(1.14+Math.random()*.3),height:-l/2+3.4+G*(l-4.2),speed:(.3+Math.random()*.32)*(U%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},V.renderOrder=4,L.add(V),O.push(V)}createGiftAndGround(l)},Yi=function(l){let x=-l/2-1.3;for(let[D,I,U,j]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let V=new ii({color:j,transparent:!0,opacity:U,blending:at,depthWrite:!1,side:Pi,toneMapped:!1,fog:!1}),G=new ct(new ga(D,D+I,128),V);G.rotation.x=-Math.PI/2,G.position.y=x,G.userData.baseOpacity=U,L.add(G),ye.push(G)}let b=(D,I,U,j,V,G,ce)=>{let fe=new Zt(new Yt({map:we,color:D,transparent:!0,opacity:j,blending:at,depthWrite:!1,toneMapped:!1,fog:!1}));fe.scale.set(I,U,1),fe.position.set(V,G,ce),fe.userData.baseOpacity=j,L.add(fe),ye.push(fe)};b(9419007,21,3.2,.32,0,x+.12,-.5),b(16769704,9,1.35,.26,.4,x+.18,.4);let M=Ke?560:1650,w=new Float32Array(M*3),g=new Float32Array(M*3),A=new Xe;for(let D=0;D<M;D++){let I=D%5,U=1.6+Math.pow(Math.random(),.72)*14.5,j=I/5*Math.PI*2+U*.57+(Math.random()-.5)*.62;w[D*3]=Math.cos(j)*U,w[D*3+1]=x+(Math.random()-.5)*.34+Math.sin(U*1.4)*.12,w[D*3+2]=Math.sin(j)*U;let V=Math.random();A.set(V<.48?11128063:V<.74?16777215:V<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),g[D*3]=A.r,g[D*3+1]=A.g,g[D*3+2]=A.b}let R=new ht;R.setAttribute("position",new it(w,3)),R.setAttribute("color",new it(g,3));let T=new ci(R,new ri({map:Ue,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:at,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));T.userData.baseOpacity=.8,T.userData.spin=.15,L.add(T),ye.push(T),te=null},Ii=function(){let l=r.particles.treeHeight,x=r.particles.treeRadius,b=new ii({map:se,color:9739917,transparent:!0,alphaTest:.12,side:Pi,depthWrite:!0,toneMapped:!1,fog:!1}),M=mt(17177);for(let be=0;be<=8;be++){let le=be/8,Ee=-l/2+3.8+le*(l-4.5),Ge=4-le*1.1,Le=x*Math.pow(1-le,.86)+.18,Ye=be===8?10:be<2?18:16;for(let ft=0;ft<Ye;ft++){let He=ft/Ye*Math.PI*2+be*.57+(M()-.5)*.22,et=.86+.12*Math.sin(He*6+be*1.7)+.06*Math.sin(He*11-le),Ot=Le*et*(.92+M()*.12)+.34,xt=Math.max(2.15,Ot*(.48+M()*.07)),ei=new bi(Ot,xt);ei.translate(Ot/2,0,0);let De=new ct(ei,b);De.rotation.order="YXZ",De.rotation.y=-He;let tt=-.075-M()*.075-(1-le)*.03;De.rotation.z=tt,De.position.set(0,Ee-Ge*(.3+M()*.07),0),De.renderOrder=-2,De.userData={bough:!0,baseOpacity:.95,baseTilt:tt,phase:M()*Math.PI*2},L.add(De),ne.push(De)}}let w=[],g=4.6,A=.66;for(let be=0;be<=420;be++){let le=be/420,Ee=le*Math.PI*2*g+A,Ge=Math.max(.42,x*Math.pow(1-le,.87)*.82+.34);w.push(new N(Math.cos(Ee)*Ge,-l/2+1.25+le*(l-3.42)+Math.sin(Ee*1.85+A)*.16,Math.sin(Ee)*Ge))}let R=new br(w),T=460,D=new Float32Array((T+1)*6),I=new Float32Array((T+1)*4),U=[],j=.64;for(let be=0;be<=T;be++){let le=be/T,Ee=R.getPoint(le),Ge=R.getTangent(le).normalize(),Le=new N(Ee.x,0,Ee.z).normalize(),Ye=new N().crossVectors(Ge,Le);Ye.lengthSq()<1e-5?Ye.set(0,1,0):Ye.normalize(),Ye.y<0&&Ye.negate();let ft=Ee.clone().addScaledVector(Le,.27),He=ft.clone().addScaledVector(Ye,j*.5),et=ft.clone().addScaledVector(Ye,-j*.5);if(D.set([He.x,He.y,He.z,et.x,et.y,et.z],be*6),I.set([le*6.2,0,le*6.2,1],be*4),be<T){let Ot=be*2;U.push(Ot,Ot+1,Ot+2,Ot+1,Ot+3,Ot+2)}}let V=new ht;V.setAttribute("position",new it(D,3)),V.setAttribute("uv",new it(I,2)),V.setIndex(U),V.computeVertexNormals();let G=new ct(V,new ii({map:X,color:12103320,transparent:!0,opacity:.99,side:Pi,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:ba}));G.renderOrder=1,G.userData={baseOpacity:.99,introKind:"core"},L.add(G),ne.push(G),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((be,le)=>{let Ee=[];for(let We=0;We<=280;We++){let $e=We/280,gt=$e*Math.PI*2*be.turns+be.phase,ot=Math.max(.12,x*Math.pow(1-$e,.87)*be.scale+.25);Ee.push(new N(Math.cos(gt)*ot,-l/2+.62+$e*(l-1.08)+Math.sin(gt*1.9+be.phase)*be.wave,Math.sin(gt)*ot))}let Ge=new br(Ee),Le=new ii({color:be.core,transparent:!0,opacity:be.coreOpacity,blending:at,depthWrite:!1,toneMapped:!1,fog:!1}),Ye=new ct(new va(Ge,380,be.width,6,!1),Le);Ye.userData.baseOpacity=be.coreOpacity,Ye.userData.introKind="core",L.add(Ye),ne.push(Ye);let ft=Ke?Math.floor(be.dust*.42):be.dust,He=new Float32Array(ft*3),et=new Float32Array(ft*3),Ot=new Xe,xt=new N;for(let We=0;We<ft;We++){let $e=We/(ft-1);Ge.getPoint(Bt.clamp($e+(Math.random()-.5)*.002,0,1),xt);let gt=le===0?.095:.08;xt.x+=(Math.random()-.5)*gt,xt.y+=(Math.random()-.5)*gt*.8,xt.z+=(Math.random()-.5)*gt,He.set([xt.x,xt.y,xt.z],We*3);let ot=Math.random();Ot.set(be.colors[Math.floor(ot*be.colors.length)]).multiplyScalar(.92+Math.random()*.24),et.set([Ot.r,Ot.g,Ot.b],We*3)}let ei=new ht;ei.setAttribute("position",new it(He,3)),ei.setAttribute("color",new it(et,3));let De=new ri({map:Ue,size:be.size,vertexColors:!0,transparent:!0,opacity:.64,blending:at,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),tt=new ci(ei,De);tt.userData.baseOpacity=.64,tt.userData.introKind="dust",tt.userData.count=ft,L.add(tt),ne.push(tt)}),_e=new kt,_e.position.set(0,l/2+1.45,0);let fe=(be,le,Ee,Ge,Le,Ye=0,ft=0)=>{let He=new Zt(new Yt({map:be,color:le,transparent:!0,opacity:Le,blending:at,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Ye}));return He.scale.set(Ee,Ge,1),He.position.z=ft,He.renderOrder=9,_e.add(He),He},de=fe(we,16762484,7.2,7.2,.25,0,-.15),Ae=fe(Se,13021563,4.5,4.5,1,0,.12),Ie=fe(ee,16767377,11.2,2.5,.28,0,.18);fe(ee,16762997,7.6,2,.2,Math.PI/2,.16),fe(ee,16766086,5.4,1.55,.12,.72,.1),fe(ee,16766086,5,1.45,.1,-.72,.1),_e.userData={halo:de,star:Ae,flareH:Ie};let Fe=new tr(16761966,2.2,13);_e.add(Fe),L.add(_e);let ge=mt(17120);for(let be=1;be<=8;be++){let le=be/8,Ee=-l/2+3.8+le*(l-4.5),Ge=4-le*1.1,Le=x*Math.pow(1-le,.86)+.18,Ye=be>=7?8:be>=4?9:10,ft=be*.73;for(let He=0;He<Ye;He++){let et=He/Ye*Math.PI*2+ft+(ge()-.5)*.32,Ot=.88+.11*Math.sin(et*6+be*1.7)+.065*Math.sin(et*11-le),xt=Le*Ot+.4,ei=Ee-Ge*(.49+.11*Math.sin(et*3+be)),De=ge(),tt,We=16777215,$e,gt=.97,ot=!1;De<.25?(tt=B,We=13185577,$e=1.34):De<.47?(tt=B,We=15053895,$e=1.26):De<.55?(tt=B,We=15783316,$e=1.22):De<.6?(tt=B,We=2058312,$e=1.2):De<.74?(tt=Y,$e=1.48):De<.83?(tt=Ne,$e=1.58):De<.92?(tt=ve,We=16765562,$e=1.42,gt=.98,ot=!0):De<.98?(tt=F,We=16770738,$e=1.54,gt=.97):(tt=he,We=16774365,$e=1.75,gt=.92),$e*=1.02+ge()*.24;let vt=new Yt({map:tt,color:We,transparent:!0,opacity:gt,blending:ot?at:ba,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(ge()-.5)*.22}),ti=new Zt(vt);ti.position.set(Math.cos(et)*xt,ei,Math.sin(et)*xt),ti.scale.set($e,$e,1),ti.renderOrder=3,ti.userData={baseOpacity:gt,baseY:ei,phase:ge()*Math.PI*2,baseRotation:vt.rotation,spin:(ge()-.5)*.08},L.add(ti),Me.push(ti)}}let Oe=Ke?8:13;for(let be=0;be<Oe;be++){let le=[16768928,16773063,16777215][be%3],Ee=new Zt(new Yt({map:ve,color:le,transparent:!0,opacity:.9,blending:at,depthWrite:!1,toneMapped:!1,fog:!1})),Ge=(be+.5)/Oe;Ee.userData={radius:(x*Math.pow(1-Ge,.86)+.18)*(1.04+Math.random()*.24),height:-l/2+3.4+Ge*(l-4.2),speed:(.26+Math.random()*.28)*(be%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},Ee.renderOrder=4,L.add(Ee),O.push(Ee)}Ri(l)},Ri=function(l){let x=-l/2-.55;for(let[I,U,j,V]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let G=new ii({color:V,transparent:!0,opacity:j,blending:at,depthWrite:!1,side:Pi,toneMapped:!1,fog:!1}),ce=new ct(new ga(I,I+U,128),G);ce.rotation.x=-Math.PI/2,ce.position.y=x,ce.userData.baseOpacity=j,L.add(ce),ye.push(ce)}let b=(I,U,j,V,G,ce,fe)=>{let de=new Zt(new Yt({map:we,color:I,transparent:!0,opacity:V,blending:at,depthWrite:!1,toneMapped:!1,fog:!1}));de.scale.set(U,j,1),de.position.set(G,ce,fe),de.userData.baseOpacity=V,L.add(de),ye.push(de)};b(16762228,25,4.6,.32,0,x+.15,-.8),b(16772559,11,2,.2,.2,x+.2,.3);let M=Ke?480:1350,w=new Float32Array(M*3),g=new Float32Array(M*3),A=new Xe;for(let I=0;I<M;I++){let U=I%5,j=1.6+Math.pow(Math.random(),.72)*13.5,V=U/5*Math.PI*2+j*.57+(Math.random()-.5)*.62;w[I*3]=Math.cos(V)*j,w[I*3+1]=x+(Math.random()-.5)*.34+Math.sin(j*1.4)*.12,w[I*3+2]=Math.sin(V)*j;let G=Math.random();A.set(G<.52?16769704:G<.76?16774364:G<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),g[I*3]=A.r,g[I*3+1]=A.g,g[I*3+2]=A.b}let R=new ht;R.setAttribute("position",new it(w,3)),R.setAttribute("color",new it(g,3));let T=new ci(R,new ri({map:Ue,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:at,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));T.userData.baseOpacity=.58,T.userData.spin=.11,L.add(T),ye.push(T),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(I=>{let U=new kt,j=x+I.s/2-.05,V=new On({color:I.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),G=new ct(new Hi(I.s,I.s,I.s),V);U.add(G);let ce=new On({color:new Xe(I.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),fe=I.s*.155;U.add(new ct(new Hi(fe,I.s+.025,I.s+.025),ce)),U.add(new ct(new Hi(I.s+.025,I.s+.025,fe),ce));let de=new ct(new Hi(I.s+.03,I.s*.12,I.s+.03),new On({color:new Xe(I.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));de.position.y=I.s*.44,U.add(de);let Ae=new Zt(new Yt({map:pe,color:new Xe(I.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Ae.scale.set(I.s*.72,I.s*.72,1),Ae.position.y=I.s/2+I.s*.18,U.add(Ae),U.position.set(I.x,j,I.z),U.rotation.y=I.r,U.userData.baseOpacity=1,L.add(U),ye.push(U)}),te=null},Rr=function(){cn(r.particles.count,!1),Ii(),H.parent!==L&&L.add(H)},As=function(){cn(r.particles.dustCount,!0)},Rs=function(){let l=(g,A,R,T,D,I)=>{let U=mt(I);for(let j=0;j<T;j++){let V=U()*A,G=U()*R,ce=3+Math.pow(U(),1.8)*Math.min(A,R)*.085,fe=g.createRadialGradient(V,G,0,V,G,ce);fe.addColorStop(0,D[Math.floor(U()*D.length)]),fe.addColorStop(.34,D[Math.floor(U()*D.length)]),fe.addColorStop(1,"rgba(255,255,255,0)"),g.globalAlpha=.17+U()*.48,g.fillStyle=fe,g.beginPath(),g.arc(V,G,ce,0,Math.PI*2),g.fill()}g.globalAlpha=1},x=(g,A,R,T,D)=>{let I=mt(D);for(let U=0;U<T;U++){let j=I()*A,V=I()*R,G=.8+I()*3.4;g.fillStyle=`rgba(255,255,255,${.28+I()*.6})`,g.beginPath(),g.arc(j,V,G,0,Math.PI*2),g.fill()}},b=(g,A,R,T,D)=>{g.fillStyle=D;for(let I=0;I<4;I++){let U=R-T*(I/4),j=T*(.46-I*.065);g.beginPath(),g.moveTo(A,U-T*.32),g.lineTo(A-j*.46,U+j*.23),g.lineTo(A+j*.46,U+j*.23),g.closePath(),g.fill()}g.fillStyle="#3a3028",g.fillRect(A-3,R-2,6,T*.15)},M=(g,A,R,T,D,I)=>{let U=116*T,j=62*T;g.fillStyle=D,g.fillRect(A-U/2,R-j,U,j),g.fillStyle="#4d2d24",g.beginPath(),g.moveTo(A-U*.58,R-j),g.lineTo(A,R-j-48*T),g.lineTo(A+U*.58,R-j),g.closePath(),g.fill(),g.fillStyle="rgba(250,252,251,.94)",g.beginPath(),g.moveTo(A-U*.59,R-j+3),g.lineTo(A,R-j-50*T),g.lineTo(A+U*.59,R-j+3),g.lineTo(A+U*.44,R-j-4),g.lineTo(A,R-j-34*T),g.lineTo(A-U*.44,R-j-4),g.closePath(),g.fill(),g.fillStyle=I,g.fillRect(A-9*T,R-j+8*T,18*T,j-8*T),g.fillRect(A-U*.42,R-j*.56,U*.84,8*T)},w=(g,A)=>{let R=document.createElement("canvas");R.width=512,R.height=384;let T=R.getContext("2d");A(T,512,384);let D=T.createRadialGradient(256,180,70,256,192,350);D.addColorStop(.5,"rgba(0,0,0,0)"),D.addColorStop(1,"rgba(8,18,16,.42)"),T.fillStyle=D,T.fillRect(0,0,512,384);let I=mt(Number(g.slice(-2))||1);for(let U=0;U<1300;U++)T.fillStyle=I()<.5?`rgba(255,255,255,${.018+I()*.035})`:`rgba(0,0,0,${.018+I()*.03})`,T.fillRect(I()*512,I()*384,1+I()*1.3,1+I()*1.3);Cs(R.toDataURL("image/jpeg",.92),g)};w("memory-01",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#29395f"),T.addColorStop(.46,"#805c65"),T.addColorStop(.65,"#e3aa7d"),T.addColorStop(1,"#e9e7df"),g.fillStyle=T,g.fillRect(0,0,A,R),g.fillStyle="#3a4055",g.beginPath(),g.moveTo(0,250),g.lineTo(85,168),g.lineTo(150,222),g.lineTo(242,146),g.lineTo(326,232),g.lineTo(414,174),g.lineTo(512,250),g.lineTo(512,310),g.lineTo(0,310),g.fill(),g.fillStyle="rgba(255,245,228,.76)",g.beginPath(),g.moveTo(242,146),g.lineTo(270,186),g.lineTo(244,199),g.lineTo(218,182),g.closePath(),g.fill(),g.beginPath(),g.moveTo(85,168),g.lineTo(112,199),g.lineTo(85,211),g.lineTo(60,194),g.closePath(),g.fill(),T=g.createLinearGradient(0,255,0,384),T.addColorStop(0,"#dce5e4"),T.addColorStop(1,"#f8f7f2"),g.fillStyle=T,g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(130,268,250,286),g.quadraticCurveTo(388,250,512,288),g.lineTo(512,384),g.lineTo(0,384),g.fill(),M(g,305,295,.68,"#6c3d2d","#d5a54d"),g.fillStyle="#ffd77f",g.fillRect(274,256,14,18),g.fillRect(324,256,14,18),b(g,64,308,126,"#263d34"),b(g,116,304,92,"#30483d"),b(g,446,305,116,"#273d35"),l(g,A,R,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),x(g,A,R,44,12)}),w("memory-02",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#6f6045"),T.addColorStop(.5,"#c99a5e"),T.addColorStop(.72,"#e8c995"),T.addColorStop(1,"#f3e8d4"),g.fillStyle=T,g.fillRect(0,0,A,R),l(g,A,R,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let D=mt(22);for(let I=0;I<11;I++){let U=20+I*46+D()*18,j=6+D()*8;g.fillStyle="rgba(241,226,198,.88)",g.fillRect(U,86+D()*25,j,238);for(let V=0;V<5;V++)g.fillStyle="rgba(58,48,40,.46)",g.fillRect(U-2,110+D()*190,j+4,5+D()*6)}T=g.createLinearGradient(0,285,0,384),T.addColorStop(0,"rgba(246,235,213,.85)"),T.addColorStop(1,"#fbf7ed"),g.fillStyle=T,g.fillRect(0,300,A,84),x(g,A,R,36,23)}),w("memory-03",(g,A,R)=>{let T=g.createRadialGradient(252,170,16,252,180,285);T.addColorStop(0,"#315d4a"),T.addColorStop(.52,"#17382f"),T.addColorStop(1,"#081b19"),g.fillStyle=T,g.fillRect(0,0,A,R),g.strokeStyle="#1f4d36",g.lineCap="round";for(let D=0;D<20;D++)g.lineWidth=3+D*7%8,g.beginPath(),g.moveTo(D<10?-10:522,D<10?30+D*28:360-D*24),g.quadraticCurveTo(D%2?420:90,90+D%5*32,140+D*29%260,160+D*17%150),g.stroke();l(g,A,R,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),T=g.createRadialGradient(226,152,10,262,184,110),T.addColorStop(0,"#ffab91"),T.addColorStop(.26,"#e24332"),T.addColorStop(.72,"#a91f20"),T.addColorStop(1,"#5e1118"),g.fillStyle=T,g.beginPath(),g.arc(256,188,92,0,Math.PI*2),g.fill(),g.fillStyle="rgba(255,255,255,.38)",g.beginPath(),g.ellipse(222,149,29,15,-.55,0,Math.PI*2),g.fill(),g.fillStyle="#d8a64d",g.fillRect(237,82,38,24),g.fillStyle="#f4d58c",g.fillRect(244,76,24,8),x(g,A,R,28,32)}),w("memory-04",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#ab3d31"),T.addColorStop(.5,"#7e2023"),T.addColorStop(1,"#2c0b10"),g.fillStyle=T,g.fillRect(0,0,A,R),l(g,A,R,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),g.save(),g.translate(256,214),g.rotate(-.07),g.fillStyle="#c9342b",g.fillRect(-124,-86,248,172),g.fillStyle="#e54a35",g.fillRect(-124,-86,248,18),g.fillStyle="#f3e4c5",g.fillRect(-18,-88,36,176),g.fillRect(-126,-10,252,34),g.fillStyle="#d9ad58",g.fillRect(-8,-88,5,176),g.fillRect(-126,-3,252,5),g.strokeStyle="#f3e4c5",g.lineWidth=18,g.lineCap="round",g.beginPath(),g.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),g.stroke(),g.beginPath(),g.ellipse(38,-103,31,22,.38,0,Math.PI*2),g.stroke(),g.restore(),x(g,A,R,18,42)}),w("memory-05",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#6d8390"),T.addColorStop(.56,"#b8c8ca"),T.addColorStop(1,"#f2f3ef"),g.fillStyle=T,g.fillRect(0,0,A,R),g.fillStyle="#eef2ef",g.beginPath(),g.moveTo(0,256),g.quadraticCurveTo(130,232,260,254),g.quadraticCurveTo(384,224,512,252),g.lineTo(512,384),g.lineTo(0,384),g.fill(),b(g,58,278,138,"#2a443b"),b(g,112,280,102,"#355045"),b(g,462,278,134,"#2c443d"),b(g,410,282,92,"#3c554b"),M(g,260,278,1,"#744938","#a8362d"),g.fillStyle="#ffd982",g.fillRect(220,234,24,25),g.fillRect(284,234,24,25),g.fillStyle="#f5efe0",g.fillRect(246,252,28,26),x(g,A,R,92,51)}),w("memory-06",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#334962"),T.addColorStop(.45,"#b98167"),T.addColorStop(.68,"#edc391"),T.addColorStop(1,"#f0e9da"),g.fillStyle=T,g.fillRect(0,0,A,R),g.fillStyle="#364255",g.beginPath(),g.moveTo(0,238),g.lineTo(112,170),g.lineTo(208,226),g.lineTo(318,154),g.lineTo(400,222),g.lineTo(512,180),g.lineTo(512,296),g.lineTo(0,296),g.fill(),g.fillStyle="rgba(248,245,236,.84)",g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(120,260,260,286),g.quadraticCurveTo(400,260,512,290),g.lineTo(512,384),g.lineTo(0,384),g.fill(),M(g,142,306,1.08,"#a53c2d","#f1dec0"),g.fillStyle="#ffd884",g.fillRect(98,266,25,23),g.fillRect(164,266,25,23);for(let D=292;D<500;D+=38)g.fillStyle="#6f5543",g.fillRect(D,280,5,60),g.fillRect(D,290,38,5);b(g,458,312,120,"#293e37"),l(g,A,R,12,["rgba(255,221,153,.7)"],61),x(g,A,R,30,62)}),w("memory-07",(g,A,R)=>{let T=g.createRadialGradient(256,180,20,256,190,290);T.addColorStop(0,"#2d5b45"),T.addColorStop(.65,"#14372e"),T.addColorStop(1,"#061715"),g.fillStyle=T,g.fillRect(0,0,A,R),l(g,A,R,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let D=mt(72);for(let I=0;I<22;I++)g.save(),g.translate(40+D()*432,50+D()*280),g.rotate(D()*Math.PI*2),g.fillStyle=I%3?"#235b3d":"#37744d",g.beginPath(),g.ellipse(0,0,34+D()*16,11+D()*7,0,0,Math.PI*2),g.fill(),g.strokeStyle="rgba(170,203,156,.34)",g.lineWidth=2,g.beginPath(),g.moveTo(-24,0),g.lineTo(24,0),g.stroke(),g.restore();for(let I=0;I<36;I++){let U=48+D()*416,j=55+D()*270,V=7+D()*9,G=g.createRadialGradient(U-3,j-4,1,U,j,V);G.addColorStop(0,"#ff9c82"),G.addColorStop(.35,"#d93932"),G.addColorStop(1,"#76171d"),g.fillStyle=G,g.beginPath(),g.arc(U,j,V,0,Math.PI*2),g.fill()}x(g,A,R,42,73)}),w("memory-08",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#1f4840"),T.addColorStop(.55,"#163a35"),T.addColorStop(1,"#0c2524"),g.fillStyle=T,g.fillRect(0,0,A,R),l(g,A,R,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),g.fillStyle="rgba(13,41,34,.8)";for(let I=0;I<6;I++){let U=250+I*21;g.beginPath(),g.moveTo(256,U-225),g.lineTo(256-(38+I*27),U),g.lineTo(256+(38+I*27),U),g.closePath(),g.fill()}let D=mt(82);for(let I=0;I<48;I++){let U=256+(D()-.5)*(90+D()*90),j=100+D()*210,V=2+D()*7,G=g.createRadialGradient(U,j,0,U,j,V);G.addColorStop(0,"rgba(255,250,220,.95)"),G.addColorStop(.35,"rgba(255,211,115,.62)"),G.addColorStop(1,"rgba(255,180,80,0)"),g.fillStyle=G,g.beginPath(),g.arc(U,j,V,0,Math.PI*2),g.fill()}x(g,A,R,34,83)})},Cs=function(l,x){let b=new Image;b.decoding="async",b.onload=()=>{try{let w=b.naturalWidth||b.width||1,g=b.naturalHeight||b.height||1,A=Math.min(1,1024/Math.max(w,g)),R=Math.max(2,Math.round(w*A)),T=Math.max(2,Math.round(g*A)),D=document.createElement("canvas");D.width=R,D.height=T;let I=D.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});I.imageSmoothingEnabled=!0,I.imageSmoothingQuality="high",I.fillStyle="#000",I.fillRect(0,0,R,T),I.drawImage(b,0,0,R,T);let U=new Dn(D);U.colorSpace=jt,U.magFilter=Bi,U.minFilter=sa,U.generateMipmaps=!0,U.anisotropy=Math.min(8,v&&v.capabilities?v.capabilities.getMaxAnisotropy():1),U.needsUpdate=!0,Lh(U,x,{width:R,height:T},l)}catch(M){console.warn("photo bake failed, fallback to raw texture",M);let w=new Ci(b);w.colorSpace=jt,w.needsUpdate=!0,Lh(w,x,b,l)}},b.onerror=()=>console.warn("photo decode failed",x),b.src=l},L0=function(l){let x=document.createElement("canvas");x.width=384,x.height=384;let b=x.getContext("2d"),M=l.naturalWidth||l.width,w=l.naturalHeight||l.height,g=Math.min(M,w),A=(M-g)/2,R=(w-g)/2;b.beginPath(),b.arc(192,192,190,0,Math.PI*2),b.clip(),b.drawImage(l,A,R,g,g,0,0,384,384);let T=new Dn(x);return T.colorSpace=jt,T.anisotropy=Math.min(8,v.capabilities.getMaxAnisotropy()),T},Lh=function(l,x,b,M){let w=b.width/b.height,g=4.9,A=4.9;w>1?A=g/w:g=A*w;let R=new kt,T=new kt,D=new kt,I=(j,V,G,ce,fe,de)=>{let Ae=new kt,Ie=j+G*2,Fe=V+G+ce,ge=new ct(new bi(Ie,Fe),new ii({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));ge.renderOrder=6,ge.position.set(.055,-.06,-.03),Ae.add(ge);let Oe=new ct(new bi(Ie,Fe),new ii({color:12827819,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Pi}));Oe.renderOrder=8,Ae.add(Oe);let be=new ct(new bi(j,V),new ii({map:l,color:14209733,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Pi}));be.renderOrder=9,be.position.set(0,(ce-G)/2,.02),Ae.add(be);let le=new Zt(new Yt({map:we,color:fe,transparent:!0,opacity:de,blending:at,depthWrite:!1}));return le.scale.set(Ie*2.3,Fe*2.3,1),le.position.z=-.12,le.renderOrder=5,Ae.add(le),Ae};T.add(I(g*.78,A*.78,g*.045,A*.2,16770749,.05)),D.add(I(g,A,g*.075,A*.22,16769966,.07)),D.visible=!1,R.add(T,D),R.userData={circle:T,focus:D,tilt:(Math.random()-.5)*.17},R.scale.setScalar(.9),H.add(R);let U=new ai(R,"PHOTO",!1);U.photoId=x,U.texture=l,U.source=M,R.position.copy(U.posTree),P.push(U),on()},yp=function(){Je="tree",K.forEach(l=>{L.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose()}),K=[],ne.forEach(l=>{L.remove(l),l.geometry.dispose(),l.material.dispose()}),ne=[],ye.forEach(l=>{L.remove(l),l.traverse?l.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}):(l.geometry?.dispose(),l.material?.dispose())}),ye=[],Me.forEach(l=>{L.remove(l),l.material?.dispose()}),Me=[],O.forEach(l=>{L.remove(l),l.material?.dispose()}),O=[],_e&&(L.remove(_e),_e.traverse(l=>{l.material&&l.material.dispose()}),_e=null),te&&(L.remove(te),te.traverse(l=>{l.geometry?.dispose(),l.material?.dispose()}),te=null),P=P.filter(l=>l.type==="PHOTO")},Uh=function(){if(ki==="live"){if(Ui==="loading")return" · "+(Ua||"手势模型加载中…");if(Ui==="error")return" · 手势模型加载失败：点『重试』"}switch(ki){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},hn=function(l,x){ki=l,window.CAM_STATE=l;let b=document.getElementById("cam-status");if(b){b.classList.toggle("active",l==="live");let A=l==="live"?"#00ff00":l==="requesting"?"#ffcc00":"#ff3333";b.style.background=A,b.style.boxShadow="0 0 6px "+A}let M={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},w=document.getElementById("cam-msg");if(w){let A=x?(M[l]||l)+" · "+x:M[l]||l;Ui==="loading"?A+=" · "+(Ua||"模型加载中"):Ui==="error"?A+=" · 手势模型失败":Ui==="ready"&&l==="live"&&(A+=" · 手势就绪"),w.innerText=A}let g=document.getElementById("cam-retry");g&&g.classList.toggle("show",l!=="live"&&l!=="requesting"||Ui==="error"),Qe(),yl()},yl=function(){let l=document.getElementById("gesture-start");if(!l)return;let x=ki!=="live"||Ui==="error"||Ui==="idle";l.classList.toggle("show",x),ki!=="live"?l.innerText="✋ 开启手势识别":Ui==="error"&&(l.innerText="⟳ 重试手势模型")},_l=function(){try{return JSON.parse(localStorage.getItem(Dh)||"null")||{}}catch{return{}}},xl=function(l){try{localStorage.setItem(Dh,JSON.stringify(Object.assign(_l(),l)))}catch{}},Is=function(l,x,b){let M=b&&b[x],w=M?l.findIndex(g=>g.key===M):-1;return w<=0?l.slice():[l[w],...l.slice(0,w),...l.slice(w+1)]},bl=function(l,x,b){let M=null,w=new Promise((g,A)=>{M=setTimeout(()=>A(new Error((b||"操作")+"超时")),x)});return Promise.race([l,w]).finally(()=>{M&&clearTimeout(M)})},Hn=function(l){Ua=l||"",Ui==="loading"&&(hn(ki,""),Qe())},Us=function(l,x){Ui=l,Ih=x||"",window.MODEL_STATE=l,hn(ki,"")},Ep=function(){let l=document.getElementById("webcam-canvas"),x=l.getContext("2d",{willReadFrequently:!0});function b(){$.readyState>=2&&x.drawImage($,0,0,l.width,l.height),requestAnimationFrame(b)}b()},Hh=function(l,x,b){let M=l.x-x.x,w=l.y-x.y,g=(l.z||0)-(x.z||0),A=b.x-x.x,R=b.y-x.y,T=(b.z||0)-(x.z||0),D=Math.hypot(M,w,g)||1e-6,I=Math.hypot(A,R,T)||1e-6,U=(M*A+w*R+g*T)/(D*I);return Math.acos(Math.max(-1,Math.min(1,U)))*180/Math.PI},Tp=function(l){if(typeof l=="string")return l;let x=Array.isArray(l)?l[0]:l;return String(x&&(x.name||x.categoryName||x.label||x.displayName)||"")},Tl=function(l,x,b){if(!l||l.length<21)return x!=null&&(El[x]=null),null;let M=(ot,vt)=>Math.hypot(ot.x-vt.x,ot.y-vt.y,(ot.z||0)-(vt.z||0)),w=M(l[0],l[9]),g=M(l[5],l[17]),A=Math.max(w,g*.9,1e-4),R=wp.map(ot=>{let vt=Hh(l[ot.tip],l[ot.pip],l[ot.mcp]),ti=M(l[ot.tip],l[ot.mcp])/A,yt=M(l[ot.tip],l[0])/Math.max(M(l[ot.pip],l[0]),1e-4),fi=wl((vt-60)/105),si=wl((ti-.4)/.85),Di=wl((yt-.95)/.55);return .5*fi+.3*si+.2*Di}),T=R;if(x!=null){let ot=El[x];ot&&(T=R.map((vt,ti)=>ot[ti]*.4+vt*.6)),El[x]=T}let D=T.reduce((ot,vt)=>ot+vt,0)/T.length,I=T.filter(ot=>ot<It.foldedFinger).length,U=T.filter(ot=>ot>It.openFinger).length,j=M(l[4],l[8])/A,V=Hh(l[4],l[3],l[2]),G=M(l[4],l[5])/A,ce=Math.min(M(l[4],l[7]),M(l[8],l[3]),M(l[4],l[8]))/A,fe=[4,8,12,16,20],de=0,Ae=0,Ie=0;for(let ot of fe)de+=l[ot].x,Ae+=l[ot].y,Ie+=l[ot].z||0;de/=5,Ae/=5,Ie/=5;let Fe=0,ge=0,Oe=0;for(let ot=0;ot<5;ot++){let vt=l[fe[ot]];Fe+=Math.hypot(vt.x-de,vt.y-Ae,(vt.z||0)-Ie),ge+=M(vt,l[0]);for(let ti=ot+1;ti<5;ti++)Oe=Math.max(Oe,M(vt,l[fe[ti]]))}let be=Fe/5/A,le=ge/5/A,Ee=Oe/A,Ge=be<=It.fivePinchMaxSpread&&Ee<=It.fivePinchMaxPair&&le>=It.fivePinchMinReach,Le=l[5].x-l[0].x,Ye=l[5].y-l[0].y,ft=l[17].x-l[0].x,He=l[17].y-l[0].y,et=(Le*He-Ye*ft)/Math.max(1e-6,Math.hypot(Le,Ye)*Math.hypot(ft,He)),Ot=Tp(b),xt=Ot==="Right"&&et>It.palmFacingMin||Ot==="Left"&&et<-It.palmFacingMin,ei=!Ge&&T[0]>.5&&T[1]<.68&&T[2]<.25&&T[3]<.3&&ce<.72&&j<.95,De=T.filter(ot=>ot>.78).length,tt=V>It.thumbUpMinAngle&&G>It.thumbUpMinReach,We=I>=3&&De===0&&T[0]<It.fistIndexMax&&!ei&&!Ge&&!tt&&le<It.fistMaxReach,$e=We&&I>=4&&D<.3,gt=U>=3&&D>It.openAverage;return{fist:We,fistStrong:$e,fivePinch:Ge,thumbUp:tt,open:gt,palmFacing:xt,palmSin:et,handedness:Ot,tipSpread:be,tipReach:le,tipMaxPair:Ee,pinch:j<It.pinchStartRatio,fingerHeart:ei,pinchRatio:j,tipNear:ce,thumbAngle:V,thumbReach:G,extension:T,extensions:T,curls:T,average:D}},zh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Oa=function(l){l.fistFrames=0,l.openFrames=0,l.pinchFrames=0,l.pinchReleaseFrames=0,l.pinchLatched=!1,l.heartFrames=0,l.galaxyFrames=0,l.lostFrames=0,l.holdCandidate=null,l.holdMs=0,l.lastT=0},kh=function(l){if(!l||!l.extension)return!1;let x=l.extension;return x[0]>It.fistIndexMax&&x[1]<qi.otherFolded&&x[2]<qi.otherFolded&&x[3]<qi.otherFolded&&l.pinchRatio>qi.notPinching},Gh=function(l,x){return a.mode!=="GALAXY"||a.dragging?!1:[l,x].filter(M=>M&&!M.fivePinch&&typeof M.pinchRatio=="number"&&M.pinchRatio<It.pinchEndRatio).length===1},Al=function(){let l=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[l(),l()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Ap=function(l){let x=Al();l.slots=x.slots,l.lastTrigger=-1e9,l.lastDirection=null,l.movingSlot=-1,l.poseActive=!1},Rp=function(l){return(l[0].x+l[5].x+l[9].x+l[13].x+l[17].x)/5},Cp=function(l){return(l[0].y+l[5].y+l[9].y+l[13].y+l[17].y)/5},Rl=function(l,x){return!!l&&!!x&&x.length>=21&&!!l.open&&!!l.palmFacing&&!l.fivePinch&&!(typeof l.pinchRatio=="number"&&l.pinchRatio<It.pinchEndRatio)},Vh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},Wh=function(l){l.active=!1,l.lastX=[null,null],l.lastY=[null,null],l.driver=-1,l.cands=[],l.moved=!1,l.lastMoveAt=-1e9},Xh=function(l,x,b,M,w,g){let A=!!x!=!!b,R=[];if(a.mode==="GALAXY"&&!a.dragging&&A&&(Rl(x,M)&&R.push(0),Rl(b,w)&&R.push(1)),!R.length)return Wh(l),!1;let T=[null,null],D=[null,null];for(let Ae of R){let Ie=Ae===0?M:w;T[Ae]=Rp(Ie),D[Ae]=Cp(Ie)}if(!(l.active&&l.cands.length===R.length&&l.cands.every((Ae,Ie)=>Ae===R[Ie])))return l.active=!0,l.cands=R.slice(),l.lastX=T.slice(),l.lastY=D.slice(),l.driver=R.length===1?R[0]:-1,l.moved=!1,!1;let U=R[0],j=T[U]-l.lastX[U],V=D[U]-l.lastY[U];if(l.moved=!1,Math.hypot(j,V)<dn.startDelta)return!1;if(Math.abs(j)>dn.maxStep||Math.abs(V)>dn.maxStep)return l.lastX=T.slice(),l.lastY=D.slice(),l.driver=-1,!1;l.lastX=T.slice(),l.lastY=D.slice(),l.driver=U;let G=Number.isFinite(a.camX)?a.camX:0,ce=Number.isFinite(a.camY)?a.camY:0,fe=Math.max(-dn.maxOffset,Math.min(dn.maxOffset,G+j*dn.gain)),de=Math.max(-dn.maxOffset,Math.min(dn.maxOffset,ce+V*dn.gain));return a.camX=fe,a.camY=de,l.moved=fe!==G||de!==ce,l.moved&&(l.lastMoveAt=typeof g=="number"?g:performance.now()),l.moved},jh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},Cl=function(l){l.active=!1,l.spread=null,l.zone="",l.moved=!1,l.lastMoveAt=-1e9},Yh=function(l,x,b,M,w,g,A){let R=!!x!=!!b,T=R?x||b:null,D=R?x?M:w:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&R&&!!T&&!!D&&D.length>=21))return Cl(l),!1;if(T.fist||T.fingerHeart)return l.active=!1,l.spread=null,l.zone="",l.moved=!1,!1;let U=typeof T.tipSpread=="number"&&Number.isFinite(T.tipSpread)?T.tipSpread:null;if(U==null)return Cl(l),!1;let j=zn.smooth;l.spread=l.spread==null?U:l.spread*(1-j)+U*j;let V=zn.openSpread-zn.pinchSpread,G=(l.spread-zn.pinchSpread)/V;G=Math.max(0,Math.min(1,G)),G=G*G*(3-2*G);let ce=zn.maxZ+(zn.minZ-zn.maxZ)*G,fe=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(g)?g:48;return l.zone=G<.35?"out":G>.65?"in":"mid",l.moved=Math.abs(ce-fe)>.3,l.active=l.zone!=="in"||l.moved||Number.isFinite(g)&&Math.abs(ce-g)>.8,a.camZ=ce,l.moved&&(l.lastMoveAt=typeof A=="number"?A:performance.now()),l.moved},qh=function(l,x,b,M,w,g){let A=typeof g=="number"?g:performance.now(),R=a.mode==="FOCUS"||a.mode==="GALAXY",T=!!x!=!!b,D=!(typeof P<"u"&&Array.isArray(P))||P.some(j=>j.type==="PHOTO"),I=R&&T&&!a.dragging&&D,U=null;l.movingSlot=-1,l.poseActive=!1;for(let j=0;j<2;j++){let V=l.slots[j],G=j===0?x:b,ce=j===0?M:w;if(!(I&&!!G&&!!ce&&ce.length>=21&&kh(G))){V.missed++,V.moved=!1,V.missed>=2&&(V.active=!1,V.triggered=!1,V.anchorT=0,V.lastSeen=0,V.lastDx=0);continue}V.missed=0,l.poseActive=!0;let de=1-ce[8].x,Ae=ce[8].y;if(V.triggered){V.lastSeen=A;continue}if(!V.active){V.active=!0,V.anchorX=de,V.anchorY=Ae,V.anchorT=A,V.lastSeen=A,V.moved=!1,V.lastDx=0;continue}if(A-V.lastSeen>qi.gapResetMs){V.anchorX=de,V.anchorY=Ae,V.anchorT=A,V.lastSeen=A,V.moved=!1,V.lastDx=0;continue}V.lastSeen=A;let Ie=de-V.anchorX,Fe=Ae-V.anchorY,ge=A-V.anchorT;if(ge>qi.maxDurationMs||Math.abs(V.lastDx)>.03&&V.lastDx*Ie<0){V.anchorX=de,V.anchorY=Ae,V.anchorT=A,V.moved=!1,V.lastDx=0;continue}if(V.lastDx=Ie,Math.abs(Ie)>=qi.startDistance&&Math.abs(Ie)>=Math.abs(Fe)*1.25&&(V.moved=!0),!!V.moved&&(l.movingSlot=j,Math.abs(Ie)>=qi.triggerDistance&&Math.abs(Ie)>=Math.abs(Fe)*qi.horizontalRatio)){V.triggered=!0,V.moved=!1,V.lastDx=0;let Oe=Ie<0?"NEXT":"PREV";A-l.lastTrigger>=qi.cooldownMs&&(l.lastTrigger=A,l.lastDirection=Oe,U={direction:Oe,slot:j,dx:Ie,dy:Fe,dt:ge});break}}return U},Pl=function(l,x,b,M){let w=typeof M=="number"?M:performance.now(),g=l.lastT?Math.min(90,Math.max(0,w-l.lastT)):33;if(l.lastT=w,!x&&!b)return l.lostFrames++,l.lostFrames<It.lostFrames?(l.lockedMode&&l.holdMs>0&&(l.holdMs=Math.max(0,l.holdMs-g*.3),l.holdMs===0&&(l.holdCandidate=null)),null):(Oa(l),l.lockedMode=a.gestureLock||l.lockedMode,"HANDS_LOST");l.lostFrames=0;let A=!!(x&&x.fivePinch||b&&b.fivePinch),R=!!(x&&x.fist&&!x.fivePinch&&x.average<.4||b&&b.fist&&!b.fivePinch&&b.average<.4),T=!R&&!!(x&&x.fingerHeart||b&&b.fingerHeart),D=!!(x&&b&&x.open&&b.open),I=!!(x&&x.open||b&&b.open),U=!!x!=!!b&&!!(x&&x.open&&x.palmFacing||b&&b.open&&b.palmFacing),j=[x&&x.pinchRatio,b&&b.pinchRatio].filter(de=>typeof de=="number"),V=j.some(de=>de<It.pinchStartRatio),G=j.some(de=>de<It.pinchEndRatio),ce=(l.pinchLatched?G:V)&&!R&&!T&&!A;if(l.pinchLatched){if(ce)l.pinchReleaseFrames=0;else if(l.pinchReleaseFrames++,l.pinchReleaseFrames>=It.pinchReleaseFrames)return l.pinchLatched=!1,l.pinchFrames=0,l.pinchReleaseFrames=0,l.holdCandidate=null,l.holdMs=0,"PINCH_END"}if(ce&&!l.pinchLatched){if(l.pinchFrames++,l.pinchFrames>=It.pinchFrames)return l.pinchLatched=!0,l.pinchFrames=0,l.pinchReleaseFrames=0,l.holdCandidate=null,l.holdMs=0,"PINCH_START"}else ce||(l.pinchFrames=0);if(l.lockedMode){let de=null;if(R?de="TREE":D?de="GALAXY":T?de="HEART":I&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&U)&&(de="SCATTER"),ce||l.pinchLatched||!R&&A||!de||de===l.lockedMode)return l.holdMs=Math.max(0,l.holdMs-g*1.8),l.holdMs===0&&(l.holdCandidate=null),null;if(l.holdCandidate!==de&&(l.holdCandidate=de,l.holdMs=0),l.holdMs=Math.min(It.switchHoldMs,l.holdMs+g),l.holdMs>=It.switchHoldMs){let Ae=de;return l.lockedMode=Ae,a.gestureLock=Ae,l.holdCandidate=null,l.holdMs=0,a.gestureNotice="已切换到“"+(Pp[Ae]||Ae)+"”",a.gestureNoticeUntil=performance.now()+1600,Ae}return null}if(ce||l.pinchLatched)return null;if(A&&!R)return l.fistFrames=Math.max(0,l.fistFrames-1),l.openFrames=0,l.heartFrames=0,l.galaxyFrames=0,null;let fe=de=>(l.lockedMode=de,a.gestureLock=de,l.holdCandidate=null,l.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,de);if(R)return l.fistFrames=Math.min(It.fistFrames+1,l.fistFrames+1),l.openFrames=0,l.heartFrames=0,l.galaxyFrames=0,l.fistFrames>=It.fistFrames?fe("TREE"):null;if(l.fistFrames=Math.max(0,l.fistFrames-1),T)return l.heartFrames++,l.openFrames=0,l.galaxyFrames=0,l.heartFrames>=It.heartFrames?(l.pinchLatched=!1,fe("HEART")):null;if(l.heartFrames=0,D)return l.galaxyFrames++,l.openFrames=0,l.galaxyFrames>=It.galaxyFrames?fe("GALAXY"):null;if(l.galaxyFrames=0,I&&a.mode==="HEART")return l.openFrames=0,null;if(I&&!(a.mode==="GALAXY"&&U)){if(l.openFrames++,l.openFrames>=It.openFrames)return l.pinchLatched=!1,fe("SCATTER")}else l.openFrames=0;return null},Jh=function(l,x){return Zh.set(1-2*l.x,1-2*l.y,.5).unproject(y).sub(y.position).normalize(),x.copy(y.position).addScaledVector(Zh,Vi.depth)},Ip=function(l,x,b){let M,w,g;return l===2?(M=b?1:0,w=b?.86:0,g=b?.55:0):l===1?(M=b?1:.86,w=b?.72:.68,g=b?.3:.42):(M=b?.48:.42,w=b?.72:.66,g=b?1:.98),[M*x,w*x,g*x]},Up=function(){if(Vi.group)return;let l=new kt;for(let R of Lp){let T=new ht;T.setAttribute("position",new it(new Float32Array(Vi.max*3),3).setUsage(Gt)),T.setAttribute("color",new it(new Float32Array(Vi.max*3),3).setUsage(Gt)),T.setDrawRange(0,0);let D=new os(T,new yn({vertexColors:!0,transparent:!0,opacity:.55,blending:at,depthTest:!1,depthWrite:!1,toneMapped:!1})),I=new ci(T,new ri({size:.3,map:we,vertexColors:!0,transparent:!0,blending:at,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));D.frustumCulled=I.frustumCulled=!1,D.renderOrder=901,I.renderOrder=901;let U=new Zt(new Yt({map:we,color:12181247,transparent:!0,opacity:.8,blending:at,depthTest:!1,depthWrite:!1,toneMapped:!1}));U.renderOrder=902,U.visible=!1,l.add(D,I,U),Vi.traces.push({tip:R,geo:T,line:D,dots:I,halo:U,pts:[]})}let x=new ht;x.setAttribute("position",new it(new Float32Array(Mn.length*6),3).setUsage(Gt)),x.setAttribute("color",new it(new Float32Array(Mn.length*6),3).setUsage(Gt));let b=new er(x,new yn({vertexColors:!0,transparent:!0,opacity:.3,blending:at,depthTest:!1,depthWrite:!1,toneMapped:!1}));b.frustumCulled=!1,b.renderOrder=901,b.visible=!1,l.add(b);let M=new ht;M.setAttribute("position",new it(new Float32Array(Mn.length*Na*3),3).setUsage(Gt)),M.setAttribute("color",new it(new Float32Array(Mn.length*Na*3),3).setUsage(Gt));let w=new ci(M,new ri({size:.12,map:we,vertexColors:!0,transparent:!0,blending:at,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));w.frustumCulled=!1,w.renderOrder=902,w.visible=!1,l.add(w);let g=new ht;g.setAttribute("position",new it(new Float32Array(63),3).setUsage(Gt)),g.setAttribute("color",new it(new Float32Array(63),3).setUsage(Gt));let A=new ci(g,new ri({size:.24,map:we,vertexColors:!0,transparent:!0,blending:at,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));A.frustumCulled=!1,A.renderOrder=902,A.visible=!1,l.add(A),E.add(l),Vi.group=l,Vi.bones=b,Vi.beads=w,Vi.joints=A,window.LIGHT_PAINT=Vi},Kh=function(l,x){let b=Vi;if(!b.group)return;if(!l){b.lastSeen=0;return}let M=performance.now();b.lastSeen=M,b.fingerHeart=!!(x&&x.fingerHeart),x&&x.extension&&(b.ext=x.extension);let w=Math.hypot((l[5].x-l[17].x)*2,(l[5].y-l[17].y)*2);b.palm=Math.max(.5,w*b.depth*Math.tan(y.fov*Math.PI/360));let g=b.joints.geometry.attributes.position.array;for(let A=0;A<21;A++)Jh(l[A],or),g[A*3]=or.x,g[A*3+1]=or.y,g[A*3+2]=or.z;b.joints.geometry.attributes.position.needsUpdate=!0;for(let A of b.traces){Jh(l[A.tip],or);let R=A.pts[A.pts.length-1];(!R||R.p.distanceToSquared(or)>.004)&&(A.pts.push({p:or.clone(),t:M}),A.pts.length>b.max&&A.pts.shift())}},Dp=function(){let l=Vi;if(!l.group)return;let x=performance.now(),b=x-l.lastSeen<160,M=l.life*1e3;for(let I of l.traces){for(;I.pts.length&&x-I.pts[0].t>M;)I.pts.shift();let U=I.pts.length,j=I.geo.attributes.position.array,V=I.geo.attributes.color.array;for(let ce=0;ce<U;ce++){let fe=I.pts[ce],de=Math.pow(Math.max(0,1-(x-fe.t)/M),1.6);j[ce*3]=fe.p.x,j[ce*3+1]=fe.p.y,j[ce*3+2]=fe.p.z,V[ce*3]=.52*de,V[ce*3+1]=.76*de,V[ce*3+2]=de}I.geo.setDrawRange(0,U),I.geo.attributes.position.needsUpdate=!0,I.geo.attributes.color.needsUpdate=!0,I.dots.material.size=Math.max(.04,l.palm*.07);let G=I.pts[U-1];if(I.halo.visible=b&&!!G,G){I.halo.position.copy(G.p);let ce=l.palm*.26;I.halo.scale.set(ce,ce,1)}}if(l.bones.visible=l.beads.visible=l.joints.visible=b,!b)return;let w=l.joints.geometry.attributes.position.array,g=l.bones.geometry.attributes.position.array,A=l.bones.geometry.attributes.color.array,R=l.beads.geometry.attributes.position.array,T=l.beads.geometry.attributes.color.array;for(let I=0;I<Mn.length;I++){let U=Mn[I][0],j=Mn[I][1],V=Mn[I][2],G=Mn[I][3],ce=w[U*3],fe=w[U*3+1],de=w[U*3+2],Ae=w[j*3],Ie=w[j*3+1],Fe=w[j*3+2],ge=G>=0?.25+.75*Math.min(1,Math.max(0,l.ext[G]||0)):l.fingerHeart?1:.55,Oe=Ip(V,ge,l.fingerHeart);g[I*6]=ce,g[I*6+1]=fe,g[I*6+2]=de,g[I*6+3]=Ae,g[I*6+4]=Ie,g[I*6+5]=Fe;for(let be=0;be<2;be++)A[I*6+be*3]=Oe[0],A[I*6+be*3+1]=Oe[1],A[I*6+be*3+2]=Oe[2];for(let be=1;be<=Na;be++){let le=be/(Na+1),Ee=(I*Na+(be-1))*3;R[Ee]=ce+(Ae-ce)*le,R[Ee+1]=fe+(Ie-fe)*le,R[Ee+2]=de+(Fe-de)*le,T[Ee]=Oe[0],T[Ee+1]=Oe[1],T[Ee+2]=Oe[2]}}l.bones.geometry.attributes.position.needsUpdate=!0,l.bones.geometry.attributes.color.needsUpdate=!0,l.beads.geometry.attributes.position.needsUpdate=!0,l.beads.geometry.attributes.color.needsUpdate=!0;let D=l.joints.geometry.attributes.color.array;for(let I=0;I<21;I++){let U=I===4||I===8||I===12||I===16||I===20?1:.7;D[I*3]=U,D[I*3+1]=(l.fingerHeart?.74:.5)*U,D[I*3+2]=(l.fingerHeart?.36:.66)*U}l.joints.geometry.attributes.color.needsUpdate=!0,l.joints.material.size=Math.max(.05,l.palm*(l.fingerHeart?.1:.09)),l.beads.material.size=Math.max(.03,l.palm*.055)},Qh=function(){let l=null,x=1/0,b=a.hand.detected?a.hand.sx:0,M=a.hand.detected?a.hand.sy:0;return P.filter(w=>w.type==="PHOTO").forEach(w=>{w.mesh.updateMatrixWorld();let g=new N;w.mesh.getWorldPosition(g);let A=g.project(y),R=Math.hypot(A.x-b,A.y+M);A.z>-1&&A.z<1&&R<x&&(x=R,l=w.mesh)}),l},Op=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let l=Qh();return l?(a.focusTarget===l&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=l,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},lr=function(l){if(!a.dragging)return;a.dragging=!1;let x=a.dragMesh;a.dragMesh=null;let M=performance.now()-a.dragStart<450||a.dragMoved<.12;l&&x&&M?(setMode("FOCUS"),a.focusType=0,a.focusTarget=x,on(),Qe()):x&&a.mode==="FOCUS"&&setMode("SCATTER")},$h=function(l,x){let b=document.getElementById("gesture-badge");if(!b)return;let M="未检测到手",w=Pr.movingSlot>=0,g=Pr.poseActive,A=l&&l.fingerHeart||x&&x.fingerHeart,R=a.mode==="GALAXY"&&Os.active&&performance.now()-Os.lastMoveAt<260,T=a.mode==="GALAXY"&&!!l!=!!x&&!!(l&&l.open&&l.palmFacing||x&&x.open&&x.palmFacing),D=a.mode==="SCATTER"||a.mode==="HEART"?Ns.zone:"";if(w?M="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&g&&(!A||a.mode==="FOCUS")?M="☝ 食指左右滑":R?M="✋ 手心上下左右移画面":T?M="✋ 掌心朝镜头 · 上下左右移画面":D==="out"?M="🤏 五指捏合 · 缩小":D==="in"?M="🖐 五指张开 · 放大":D==="mid"?M="🤏 五指开合缩放":l&&l.fist||x&&x.fist?M="握拳":l&&x&&l.open&&x.open?M="双手张开":A?M="比心 🫰":l&&l.pinchRatio<It.pinchStartRatio||x&&x.pinchRatio<It.pinchStartRatio?M="捏合":l&&l.open||x&&x.open?M="张手":(l||x)&&(M="手掌"),a.gestureLock&&M!=="未检测到手"){let I=Gi,U="";I&&I.holdCandidate&&I.holdCandidate!==I.lockedMode&&I.holdMs>60&&(U=" "+Math.min(99,Math.round(I.holdMs/It.switchHoldMs*100))+"%"),M="🔒 "+M+U}b.innerText!==M&&(b.innerText=M),b.classList.toggle("show",Ui==="ready")},ed=function(l){let x=l.landmarks&&l.landmarks[0],b=l.landmarks&&l.landmarks[1],M=Tl(x,0,l.handednesses&&l.handednesses[0]),w=Tl(b,1,l.handednesses&&l.handednesses[1]),g=performance.now();Xh(Os,M,w,x,b,g),Yh(Ns,M,w,x,b,y.position.z,g);let A=qh(Pr,M,w,x,b,g);if($h(M,w),A&&(A.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=A.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Oa(Gi),Qe()),!M&&!w){Pl(Gi,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,lr(!1),Kh(null));return}a.hand.detected=!0,a.hand2.detected=!!(M&&w);let R=a.dragging?It.pinchEndRatio:It.pinchStartRatio,T=M&&M.pinchRatio<R?x:w&&w.pinchRatio<R?b:null,D=T||x||b,I=T?T===x?M:w:M||w,U=T?{x:(D[4].x+D[8].x)/2,y:(D[4].y+D[8].y)/2}:D[9];if(a.hand.x=(U.x-.5)*2,a.hand.y=(U.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&an.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let G=a.hand.sx-a.dragStartX,ce=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(G,ce))}let j=a.mode==="FOCUS"&&Pr.poseActive||a.mode==="GALAXY"&&(Pr.movingSlot>=0||!!(A&&A.direction));if(j){let G=Gi.lockedMode||a.gestureLock;Oa(Gi),Gi.lockedMode=G}let V=j?null:Pl(Gi,M,w);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),V||"-",M?[+M.average.toFixed(2),M.fist?1:0,M.open?1:0,M.fingerHeart?1:0]:null,w?[+w.average.toFixed(2),w.fist?1:0,w.open?1:0,w.fingerHeart?1:0]:null,Gi.fistFrames,Gi.openFrames,Math.round(Gi.holdMs),Gi.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),V==="HANDS_LOST"?lr(!1):V==="TREE"?(lr(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=g,Qe()):V==="SCATTER"?(lr(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=g,Qe()):V==="HEART"?(lr(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=g,Qe()):V==="GALAXY"?(lr(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=g,Qe()):V==="PINCH_START"?Gh(M,w)&&Op():V==="PINCH_END"&&a.dragging&&lr(!0),M&&w&&(a.mode==="GALAXY"||a.mode==="HEART")){let G=Math.abs(x[0].x-b[0].x),ce=M.pinchRatio<.58,fe=w.pinchRatio<.58,de=a.mode==="HEART"&&Ke?20:16,Ae=a.mode==="HEART"?Ke?88:90:Ke?88:80;if(ce&&fe){a.hand2.span=0;let Ie={x:(x[4].x+x[8].x)/2,y:(x[4].y+x[8].y)/2},Fe={x:(b[4].x+b[8].x)/2,y:(b[4].y+b[8].y)/2},ge=Math.hypot(Ie.x-Fe.x,Ie.y-Fe.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(de,Math.min(Ae,(a.camZ!=null?a.camZ:y.position.z)-(ge-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=ge}else if(a.mode==="GALAXY"&&M.open&&w.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let Ie=G-a.hand2.span;a.camZ=Math.max(de,Math.min(Ae,(a.camZ!=null?a.camZ:y.position.z)-Ie*52))}a.hand2.span=G}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;Kh(D,I)},td=function(){requestAnimationFrame(td);let l=Math.min(ae.getDelta(),.05);if(sn){nl();return}let x=ae.getElapsedTime();if(Ms(),nl(),Ar(x,l),rr(x,l),Ft&&Z){Ft.getByteFrequencyData(rt);let T=0;for(let I=2;I<14;I++)T+=rt[I];let D=Math.min(1,T/12/150);pt+=(D-pt)*Math.min(1,l*6)}else pt+=(0-pt)*Math.min(1,l*2.5);if(q&&a.mode==="TREE"){q.visible=!0;for(let T=0;T<r.snow.count;T++){q.getMatrixAt(T,W.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);let D=Q[T];W.position.y-=D.vy*r.snow.speed*l,W.position.x+=Math.sin(x*.5+T)*2.5*l,W.position.z+=Math.cos(x*.3+T)*1.5*l,W.rotation.x+=D.rx*l,W.rotation.y+=D.ry*l,W.rotation.z+=D.rz*l,W.position.y<-25&&(W.position.y=40,W.position.x=(Math.random()-.5)*r.snow.range,W.position.z=(Math.random()-.5)*r.snow.range),W.updateMatrix(),q.setMatrixAt(T,W.matrix)}q.instanceMatrix.needsUpdate=!0}else q&&(q.visible=!1);if(s.x!==0||s.y!==0){let T=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*T*l,a.rotation.y+=s.y*T*l}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!Ns.active){let D=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=D*l*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=D*l*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=D*l*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=D*l*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*l,a.rotation.x+=(0-a.rotation.x)*2*l):a.mode==="GALAXY"?(a.rotation.y+=(0-a.rotation.y)*2.2*l,a.rotation.x+=(0-a.rotation.x)*2.2*l):a.rotation.y+=.1*l;a.mode==="HEART"&&Nn.lerp(an,1-Math.exp(-4*l));let b=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==b&&(window.__particleBlendMode=b,K.forEach(T=>{if(T.isDust)return;let D=T.mesh.material,I=b!=="glow";D.blending=I?ba:at,D.opacity=I?T.baseOpacity*(b==="heart"?.9:.96):T.baseOpacity,D.needsUpdate=!0}));let M=a.mode==="GALAXY"?"galaxy":"tree";Je!==M&&(Je=M,K.forEach(T=>{let D=M==="galaxy"?T.galaxyColors:T.winterColors;D&&T.mesh.instanceColor&&(T.mesh.instanceColor.array.set(D),T.mesh.instanceColor.needsUpdate=!0)}));let w=Ke?68:48,g=w;a.mode==="GALAXY"&&(g=w*.88),a.camZ!=null&&(g=a.camZ),y.position.z+=(g-y.position.z)*(1-Math.exp(-2.4*l));let A=Number.isFinite(a.camX)?a.camX:0;y.position.x+=(A-y.position.x)*(1-Math.exp(-3.2*l));let R=(Ke?1:2)+(Number.isFinite(a.camY)?a.camY:0);y.position.y+=(R-y.position.y)*(1-Math.exp(-3.2*l)),L.rotation.y=a.rotation.y,L.rotation.x=a.rotation.x,L.updateMatrixWorld(!0),y.updateMatrixWorld(),L.getWorldQuaternion(ir).invert(),Mt.copy(ir).multiply(y.quaternion),ie=Bt.lerp(ie,a.mode==="TREE"?1:0,1-Math.exp(-5*l)),ne.forEach(T=>{T.visible=ie>.01,T.material.opacity=T.userData.baseOpacity*ie*(1+pt*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(x*1.45+T.userData.phase)*.01+pt*(.022*Math.sin(x*3.1+T.userData.phase)+.01))}),ye.forEach(T=>{T.visible=ie>.01&&qe.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*ie*qe.ground),T.userData.spin&&(T.rotation.y=x*T.userData.spin)}),_e&&(_e.visible=ie>.01&&qe.heart>.01,_e.scale.setScalar(ie*qe.heart*(1+.05*Math.sin(x*2.2)))),Me.forEach(T=>{let D=T.userData,I=ie>.01&&qe.heart>.01;T.visible=I,I&&(T.material.opacity=D.baseOpacity*ie*qe.heart*(.92+.08*Math.sin(x*1.8+D.phase)),T.position.y=D.baseY+Math.sin(x*1.15+D.phase)*.07,T.material.rotation=D.baseRotation+Math.sin(x*.75+D.phase)*.045)}),O.forEach(T=>{let D=T.userData,I=ie>.01&&qe.heart>.01;if(T.visible=I,!I)return;let U=x*D.speed+D.phase;T.position.set(Math.cos(U)*D.radius,D.height+Math.sin(x*.9+D.tw)*.32,Math.sin(U)*D.radius);let j=.78+.22*Math.sin(x*2.6+D.tw)+pt*.3;T.scale.set(D.baseScale*j,D.baseScale*j,1),T.material.opacity=.9*ie*qe.heart*(.72+.28*Math.sin(x*3.1+D.tw*2))}),te&&(te.visible=ie>.01,te.scale.setScalar(1.05*ie)),P.forEach(T=>T.update(l,a.mode,a.focusTarget)),K.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0;let D=T.baseOpacity*(T.isDust?qe.dust:1);a.mode==="TREE"&&!T.isDust?D*=1.06:a.mode==="HEART"&&!T.isDust?D*=.9:a.mode==="GALAXY"&&(D*=st),T.mesh.material.opacity=D}),Dp(),ar(x,l),C.render()};window.__TREE_APP_BOOTED__=!0;let n=null,e=null,t="GrandTreeDB_v17_Clean",i=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},c,E,y,v,C,L,P=[],H=new kt,q,W=new $t,Q=[],ae=new xa,k,$,re,we,Ue,ve,pe,Se,ee,he,Ne,F,B,Y,se,X,oe=new Audio;oe.loop=!0;let Z=!1,K=[],ne=[],ye=[],Me=[],O=[],_e,te,ie=1,Ce=null,ze=null,je=null,Be=0,st=1,Je="tree",Ze=null,dt=null,Ft=null,rt=null,pt=0,Mt=new Fi,ir=new Fi,rn=new N,nr=new N,Mi=new N,gi=new N,_n=new N,me=new N,Nn=new N,an=new N,hi=new N,Ra=new N,qe={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88},sn=!1,wr=!1;window.focusPhotoById=l=>{let x=P.find(b=>b.type==="PHOTO"&&String(b.photoId)===String(l));return x?(setMode("FOCUS"),a.focusType=0,a.focusTarget=x.mesh,on(),Qe(),!0):!1},window.focusNextPhoto=()=>{let l=P.filter(b=>b.type==="PHOTO");if(!l.length)return!1;let x=l.findIndex(b=>b.mesh===a.focusTarget);return focusPhotoById(l[(x+1)%l.length].photoId)},window.focusPrevPhoto=()=>{let l=P.filter(M=>M.type==="PHOTO");if(!l.length)return!1;let x=l.findIndex(M=>M.mesh===a.focusTarget),b=x<0?l.length-1:(x-1+l.length)%l.length;return focusPhotoById(l[b].photoId)};async function xs(){i&&(document.body.classList.add("exported-mode"),r=i.config,setTimeout(()=>xe(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),_s(),ut(),_t(),St(),Rt(),Pt(),ze=vi(),ze.group.visible=!1,hl(),ml(),Up(),Rr(),As(),sr(),Rs(),Tt(),setupEvents(),sn=!1,td(),sn=!!mp({isMobile:Ke,onFinish:Pa,onReveal:Pa,getSkeleton:z});let l=document.getElementById("loader");l&&(l.style.opacity=0,setTimeout(()=>l.remove(),500));try{await h(),i||ue();let x=await p();x?.length>0&&(H.clear(),P=P.filter(M=>M.type!=="PHOTO"),x.forEach(M=>Cs(M.data,M.id)));let b=await S();b&&(oe.src=URL.createObjectURL(b),i&&document.body.addEventListener("click",()=>{Z||toggleMusicPlay()},{once:!0}),ke(!1))}catch(x){console.warn(x)}Ke?yl():sn||(wr=!0,setTimeout(()=>{ki==="idle"&&Ds()},700)),xn(),setMode("TREE"),bs()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=ji,window.updateTextConfig=()=>{let l=document.getElementById("font-select").value,x=document.getElementById("input-line1").value,b=document.getElementById("input-line2").value,M=document.getElementById("slider-fontsize").value,w=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:l,line1:x,line2:b,size:M,color:w})),xe(l,x,b,M,w)},window.toggleMusicPlay=()=>{if(!oe.src)return alert("请先上传音乐");Z?(oe.pause(),Z=!1):(Te(),oe.play(),Z=!0),ke(Z)},window.replayMusic=()=>{oe.src&&(Te(),oe.currentTime=0,oe.play(),Z=!0,ke(!0))},window.updateVolume=l=>{oe.volume=l/100},window.updateRotationSpeed=l=>{r.interaction.rotationSpeed=parseFloat(l)},window.setMode=function(l,x=!1){if(qe.active&&ji(),!x){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let M=window.__treeDebug&&window.__treeDebug.gestureState;M&&(M.lockedMode=null,Oa(M))}let b=a.mode;a.mode=l,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,l==="HEART"&&(Nn.set(0,0,0),an.set(0,0,0),b!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",l==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",l==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",l==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",l==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",l==="FOCUS"),on(),Qe()},window.triggerPhotoGrab=()=>{qe.active&&ji(),a.focusType=Math.floor(Math.random()*4);let l=Qh();return l?(setMode("FOCUS"),a.focusTarget=l,on(),!0):!1},window.startRotate=l=>{l==="up"&&(s.x=-1),l==="down"&&(s.x=1),l==="left"&&(s.y=-1),l==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),v.setSize(window.innerWidth,window.innerHeight),C.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",l=>{let x=l.target.files;x.length&&Array.from(x).forEach(b=>{let M=new FileReader;M.onload=w=>{let g=w.target.result,A=d(g);Cs(g,A)},M.readAsDataURL(b)})}),document.getElementById("music-input").addEventListener("change",l=>{let x=l.target.files[0];x&&(_(x),oe.src=URL.createObjectURL(x),Te(),oe.play().then(()=>{Z=!0,ke(!0)}).catch(console.error))}),window.addEventListener("keydown",l=>{if(l.target.tagName==="INPUT"||l.target.tagName==="TEXTAREA"||l.target.tagName==="SELECT")return;let x=l.key.toLowerCase(),b=l.code;x==="h"&&window.toggleUI(),b==="Space"&&(l.preventDefault(),setMode("TREE")),x==="z"&&setMode("SCATTER"),x==="x"&&triggerPhotoGrab(),x==="c"&&setMode("HEART"),x==="v"&&setMode("GALAXY"),b==="ArrowUp"&&(s.x=-1),b==="ArrowDown"&&(s.x=1),b==="ArrowLeft"&&(s.y=-1),b==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",l=>{let x=l.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(x)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),sr()},window.updateSnowSpeed=l=>{r.snow.speed=parseFloat(l)};class ai{constructor(x,b,M=!1){this.mesh=x,this.type=b,this.isDust=M,this.posTree=new N,this.posScatter=new N,this.posHeart=new N,this.posGalaxy=new N,this.baseScale=x.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let w=b==="PHOTO"?.3:2;this.spinSpeed=new N((Math.random()-.5)*w,(Math.random()-.5)*w,(Math.random()-.5)*w),this.calcPos()}calcPos(){let x=r.particles.treeHeight;if(this.type==="PHOTO"){let M=P.filter(R=>R.type==="PHOTO").length,w=.12+M%8*.108,g=M*2.399+.58,A=r.particles.treeRadius*Math.pow(1-w,.82)+.95;this.posTree.set(Math.cos(g)*A,(w-.5)*x,Math.sin(g)*A)}else{let w=Array.from({length:9},(ge,Oe)=>Math.pow(.12+.88*(1-Oe/8),1.3)),g=w.reduce((ge,Oe)=>ge+Oe,0),A=this.seed*g,R=0;for(;R<8&&(A-=w[R])>0;)R++;let T=R/8,D=-x/2+3.8+T*(x-4.5),I=4-T*1.1,U=Math.random()<.36;this.isRim=U;let j=Math.random()*Math.PI*2,V=r.particles.treeRadius*Math.pow(1-T,.86)+.18,G=.86+.13*Math.sin(j*6+R*1.7)+.075*Math.sin(j*11-R),ce=Math.random()<.62,fe=U?.88+Math.random()*.16:ce?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,de=V*fe*G,Ae=(Math.sin(j*6+R*1.7)*.3+Math.sin(j*11-R)*.13)*fe,Ie=U?Math.abs(Math.sin(j*6+R*1.7))*I*.14:0,Fe=U?D-I*(.94+Math.random()*.13)+Ae-Ie:D-I*fe*(.82+Math.random()*.18)+Ae+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(j)*de,Fe,Math.sin(j)*de),!U&&Math.random()<.24){let ge=Math.pow(Math.random(),1.35),Oe=Math.random()*Math.PI*2,be=r.particles.treeRadius*Math.pow(1-ge,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Oe)*be,-x/2+ge*x,Math.sin(Oe)*be)}}let b=Math.random()*Math.PI*2;if(this.isDust){let M=24+Math.random()*38;this.posScatter.set(Math.cos(b)*M,Math.sin(b)*M*.68,-12-Math.random()*48)}else{let M=9+Math.random()*13,w=Math.acos(2*Math.random()-1);this.posScatter.set(M*Math.sin(w)*Math.cos(b),M*Math.sin(w)*Math.sin(b),M*Math.cos(w))}if(this.type==="PHOTO"){let w=P.filter(A=>A.type==="PHOTO").length*2.4+.6,g=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(w)*g,Math.sin(w*1.3)*3.2+1.6,Math.sin(w)*g)}else{let M=r.particles.treeHeight/3.35,w=(V,G,ce)=>{let fe=V*V+2.25*ce*ce+G*G-1;return fe*fe*fe-V*V*G*G*G-.1125*ce*ce*G*G*G},g=0,A=0,R=0,T=0;do g=Math.random()*2-1,A=Math.random()*2-1,R=Math.random()*2-1,T=g*g+A*A+R*R;while(T>1||T<1e-6);let D=1/Math.sqrt(T);g*=D,A*=D,R*=D;let I=.02,U=2;for(let V=0;V<16;V++){let G=(I+U)*.5;w(g*G,A*G,R*G)<=0?I=G:U=G}let j=I*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(g*j*M,A*j*M+2.2,R*j*M)}{let M=()=>{let w=Math.max(1e-5,Math.random()),g=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(Math.PI*2*g)};if(this.isDust){let w=(Math.random()*2-1)*54,g=Math.exp(-Math.pow((w+13)/13,2));this.posGalaxy.set(w,w*.0982+1.6+M()*(2.5+g*3.3)+(Math.random()-.5)*5.5,-10+Math.random()*18)}else if(this.type==="PHOTO"){let w=P.filter(g=>g.type==="PHOTO").length;if(Ke){let g=w%4-1.5,A=Math.floor(w/4)%2===0?1:-1;this.posGalaxy.set(g*3.9+Math.sin(w*1.7)*.18,A>0?13.2:-5.5+Math.cos(w*1.3)*.4,-1+w%3*.6-Math.abs(g)*.18)}else{let g=w%8-3.5;this.posGalaxy.set(g*6.05-1.4+Math.sin(w*1.7)*.25,-2.85+Math.cos(w*1.3)*.38+Math.floor(w/8)*.55,-1.2+w%3*.42-Math.abs(g)*.12)}}else{let w=(Math.random()*2-1)*53,g=Math.exp(-Math.pow((w+13)/13,2)),A=Math.random()<.2?1.75:1;this.posGalaxy.set(w,w*.0982+1.6+M()*(2.25+g*3.65)*A+(Math.random()-.5)*.7,-8+Math.random()*17)}}}update(x,b,M){let w=a.dragMesh===this.mesh,g=!w&&b==="FOCUS"&&this.mesh===M,A=1,R=this.posTree;if(this.isDust?R=b==="GALAXY"?this.posGalaxy:this.posScatter:w?(Mi.set(a.hand.sx,-a.hand.sy,.5).unproject(y).sub(y.position).normalize(),gi.copy(y.position).addScaledVector(Mi,Ke?16:21),R=L.worldToLocal(gi)):b==="HEART"?R=hi.copy(this.posHeart).add(Nn):b==="GALAXY"?R=this.posGalaxy:(b==="SCATTER"||b==="FOCUS"&&!g)&&(R=this.posScatter),g&&(rn.set(0,.4,-13.5),y.localToWorld(rn),R=L.worldToLocal(rn)),b==="TREE"&&!qe.active&&!this.isDust&&this.type!=="PHOTO"&&!w){let I=r.particles.treeHeight,U=Bt.clamp((this.posTree.y+I/2)/I,0,1),j=ae.elapsedTime,V=(.05+pt*.5)*(.25+U*.75);Ra.set(this.posTree.x+Math.sin(j*2.1+this.twinkle*4+U*3)*V,this.posTree.y+Math.sin(j*1.6+this.twinkle*2.6)*V*.35,this.posTree.z+Math.cos(j*1.7+this.twinkle*3+U*2.2)*V*.7),R=Ra}if(qe.active&&b==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let I=r.particles.treeHeight,U=Bt.clamp((this.posTree.y+I/2)/I,0,1),j=-I/2-.95;A=pi(U,U+.12,qe.tree*1.12),nr.set(this.posTree.x*A,j+(this.posTree.y-j)*A,this.posTree.z*A),R=nr}if(this.type==="PHOTO"&&!w&&!g&&(b==="SCATTER"||b==="GALAXY"||b==="HEART")){let I=ae.elapsedTime,U=b==="GALAXY"?.8:1;_n.set(Math.sin(I*.4*U+this.twinkle*3)*.95*U,Math.cos(I*.33*U+this.twinkle*2)*.75*U,Math.sin(I*.29*U+this.twinkle)*.6*U),R=me.copy(R).add(_n)}let T=1-Math.exp(-(g?8:w?11:4.2)*x);this.mesh.position.lerp(R,T);let D=this.baseScale;this.isDust?D=this.baseScale*(.78+.3*Math.sin(ae.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!g,this.mesh.userData.focus.visible=g,this.mesh.lookAt(y.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(g?.3:1)),g?(D=Ke?1.42:1.95,this.mesh.rotateZ(Math.sin(ae.elapsedTime*.7)*.012)):w?(D=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(ae.elapsedTime*1.6)*.05)):b==="SCATTER"?D=this.baseScale*1.28:b==="GALAXY"?D=this.baseScale*(Ke?.52:.66):b==="HEART"?D=this.baseScale*1.06:b==="FOCUS"?D=this.baseScale*.62:D=this.baseScale*(1+.035*Math.sin(ae.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(Mt),D=this.baseScale*(.86+.22*Math.sin(ae.elapsedTime*3+this.twinkle)),b==="TREE"&&(D*=1+pt*.22*Math.sin(ae.elapsedTime*3.2+this.twinkle*2)),b==="FOCUS"?D*=.6:b==="GALAXY"&&(D*=this.isDust?.72:.86)),qe.active&&b==="TREE"&&(this.type==="PHOTO"?D*=qe.photos:this.isDust||(D*=A)),this.mesh.scale.setScalar(Bt.lerp(this.mesh.scale.x,D,1-Math.exp(-7*x))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{yp(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),Rr(),As(),sr()};let ki="idle",Ui="idle",Ih="",Cr=null,vl=!1;async function Ps(){if(vl)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return hn("no-device"),!1;vl=!0;try{Cr&&(Cr.getTracks().forEach(b=>{try{b.stop()}catch{}}),Cr=null),hn("requesting");let l=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Cr=l,$=document.getElementById("webcam-video"),$.srcObject=l,await $.play().catch(()=>{}),Ep();let x=l.getVideoTracks()[0];return x&&x.addEventListener("ended",()=>hn("ended")),hn("live"),!0}catch(l){let x=l&&l.name||"";return x==="NotAllowedError"||x==="SecurityError"||x==="PermissionDeniedError"?hn("denied","在地址栏摄像头图标里允许"):x==="NotReadableError"||x==="TrackStartError"||x==="AbortError"?(hn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{ki==="busy"&&Ps()},4e3)):x==="NotFoundError"||x==="DevicesNotFoundError"||x==="OverconstrainedError"?hn("no-device"):hn("error",x||String(l)),console.warn("camera unavailable",l),!1}finally{vl=!1}}let Dh="grand_tree_gesture_loader_v177",_p=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],xp=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],Oh=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Ls=null,Ia=null,Ua="",bp=0;async function Mp(l,x,b){let M=new AbortController,w=null,g=()=>{w&&clearTimeout(w),w=setTimeout(()=>M.abort(),x||8e3)};g();try{let A=await fetch(l,{cache:"force-cache",signal:M.signal});if(!A.ok)throw new Error("HTTP "+A.status);if(A.body&&A.body.getReader){let T=A.body.getReader(),D=[],I=0,U=Number(A.headers.get("content-length"))||7819105,j=b?"（"+b+"）":"",V=-1;for(;;){g();let fe=await T.read();if(fe.done)break;D.push(fe.value),I+=fe.value.length;let de=Math.min(99,Math.round(I/U*100));bp=de,(de===99||de-V>=3)&&(V=de,Hn("下载手部模型"+j+" "+de+"%"))}if(I<1e6)throw new Error("模型文件不完整");let G=new Uint8Array(I),ce=0;for(let fe of D)G.set(fe,ce),ce+=fe.length;return G}let R=new Uint8Array(await A.arrayBuffer());if(R.length<1e6)throw new Error("模型文件不完整");return R}catch(A){throw A&&A.name==="AbortError"?new Error("下载超时"+(b?"（"+b+"）":"")):A}finally{w&&clearTimeout(w)}}async function Nh(l,x){let b=new AbortController,M=null,w=()=>{M&&clearTimeout(M),M=setTimeout(()=>b.abort(),7e3)};w();try{let g=await fetch(l,{cache:"force-cache",signal:b.signal});if(!g.ok)return!1;let A=g.body&&g.body.getReader?g.body.getReader():null;if(!A)return!0;let R=Number(g.headers.get("content-length"))||0,T=0,D=-1;for(;;){w();let I=await A.read();if(I.done)break;if(T+=I.value.length,x&&R>0){let U=Math.min(99,Math.round(T/R*100));(U-D>=2||U===99)&&(D=U,x(U))}}return!0}catch{return!1}finally{M&&clearTimeout(M)}}async function Sp(l,x){try{let M=await n.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([Nh(l.base+"/vision_"+M+".js"),Nh(l.base+"/vision_"+M+".wasm",x)])}catch{}}async function Ml(){if(k)return k;if(Ia)return Ia;Us("loading"),Ia=(async()=>{let l=null,x=_l();if(!e){let w=!1;for(let g of Is(_p,"bundle",x))try{Hn("加载识别组件（"+g.label+"）");let A=await bl(import(g.url),15e3,"识别组件加载");if(!A.FilesetResolver||!A.HandLandmarker)throw new Error("识别组件内容异常");n=A.FilesetResolver,e=A.HandLandmarker,xl({bundle:g.key}),w=!0;break}catch(A){l=A,console.warn("vision bundle failed:",g.key,A)}if(!w)throw l||new Error("识别组件加载失败")}if(!Ls){let w=Is(xp,"model",x),g=Is(Oh,"wasm",x),A=!1,R=!1,T=0,D=Sp(g[0],U=>{T=U,A&&U<99&&Hn("预载识别引擎（"+g[0].label+"） "+U+"%")}).then(()=>{R=!0}),I=null;for(let U of w)try{if(Hn("下载手部模型（"+U.label+"）"),I=await Mp(U.url,8e3,U.label),I){xl({model:U.key});break}}catch(j){l=j,console.warn("hand model source failed:",U.key,j)}if(!I)throw D.catch(()=>{}),l||new Error("手部模型下载失败");A=!0,!R&&T<99&&Hn("预载识别引擎（"+g[0].label+"） "+T+"%"),await D,Ls=I}Hn("启动识别引擎");let b=w=>({baseOptions:{modelAssetBuffer:Ls.slice(),delegate:w},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),M=Is(Oh,"wasm",_l());for(let w of M)try{Hn("启动 GPU 识别引擎（"+w.label+"）");let g=await n.forVisionTasks(w.base);if(w.bust){let R="?v="+w.bust;g.wasmLoaderPath+=R,g.wasmBinaryPath+=R}let A=null;try{A=await bl(e.createFromOptions(g,b("GPU")),9e3,"GPU 识别引擎")}catch(R){console.warn("GPU delegate failed/timeout, retry CPU:",w.key,R),Hn("切换 CPU 识别引擎（"+w.label+"）"),A=await bl(e.createFromOptions(g,b("CPU")),12e3,"CPU 识别引擎")}return k=A,xl({wasm:w.key}),Us("ready"),Ua="",k}catch(g){l=g,console.warn("hand model load failed on:",w.key,g)}throw Us("error",String(l&&l.message||l||"unknown")),l||new Error("hand model failed")})();try{return await Ia}finally{Ia=null,Ua="",Qe()}}async function Ds(){if(!(!await Ps()&&ki!=="live"))try{await Ml(),Da()}catch(x){console.warn("hand model failed",x)}}(function(){let x=document.getElementById("cam-retry");x&&x.addEventListener("click",async()=>{if(ki!=="live"&&await Ps(),!k)try{await Ml(),Da()}catch{}})})(),(function(){let x=document.getElementById("gesture-start");x&&x.addEventListener("click",async()=>{x.innerText="正在开启…";try{await Ds()}catch(b){console.warn(b)}yl()})})(),window.addEventListener("pagehide",()=>{Cr&&Cr.getTracks().forEach(l=>{try{l.stop()}catch{}})});let Bh=-1,Fh=0,Sl=0;async function Da(){if(Da.running)return;Da.running=!0;function l(){if($&&k&&$.readyState>=2&&$.currentTime!==Bh){let x=performance.now();if(x-Fh>=(Ke?66:33)){Fh=x,Bh=$.currentTime;try{let b=k.detectForVideo($,x);Sl=0,ed(b),Qe(),document.getElementById("cam-status").classList.toggle("active",b.landmarks.length>0)}catch{++Sl>=8&&(Sl=0,k=null,Us("error","detect"))}}}requestAnimationFrame(l)}l()}let It=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),wp=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],El=[null,null],wl=l=>l<0?0:l>1?1:l,qi=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Pr=Al(),dn=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),Os=Vh(),zn=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),Ns=jh(),Pp={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Gi=zh();window.__treeDebug={analyzeHand:Tl,processGestures:ed,advanceGesture:Pl,createGestureState:zh,resetGestureState:Oa,refreshHint:Qe,updateGestureBadge:$h,GESTURE_TUNING:It,PHOTO_SWIPE_TUNING:qi,GALAXY_PAN_TUNING:dn,SCATTER_PINCH_ZOOM_TUNING:zn,STATE:a,getMusicBeat:()=>pt,gestureState:Gi,photoSwipeState:Pr,galaxyPanState:Os,scatterPinchZoomState:Ns,createPhotoSwipeState:Al,resetPhotoSwipeState:Ap,updatePhotoSwipe:qh,createGalaxyPanState:Vh,resetGalaxyPanState:Wh,updateGalaxyPan:Xh,isGalaxyPanHand:Rl,createScatterPinchZoomState:jh,resetScatterPinchZoomState:Cl,updateScatterPinchZoom:Yh,isIndexOnlySwipePose:kh,canPinchGrabPhoto:Gh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:an,HandLandmarker:e,FilesetResolver:n,loadHandModel:Ml,startCamera:Ps,initMediaPipe:Ds,predictWebcam:Da,get modelState(){return Ui},get modelError(){return Ih},get modelBytes(){return Ls},get cameraX(){return y?y.position.x:null},get cameraY(){return y?y.position.y:null},get cameraZ(){return y?y.position.z:null},snapGalaxyPreview:()=>{a.mode!=="GALAXY"&&setMode("GALAXY"),Be=1,st=0,ie=0,P.forEach(l=>{l.mesh.position.copy(l.posGalaxy),l.type==="PHOTO"&&l.mesh.scale.setScalar(l.baseScale*(Ke?.52:.66))})},getGalaxyBlend:()=>Be,getFireworkSummary:()=>Ze?{visible:Ze.root.visible,active:Ze.slots.filter(l=>l.active).map(l=>({phase:l.phase,age:+l.age.toFixed(2),x:+l.center.x.toFixed(1),y:+l.center.y.toFixed(1),life:+l.life.toFixed(2)}))}:null};let Vi={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},Mn=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Na=4,Lp=[4,8,12,16,20],Zh=new N,or=new N;window.setupEvents=()=>{window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),v.setSize(window.innerWidth,window.innerHeight),C.setSize(window.innerWidth,window.innerHeight)});let l=x=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let b=a.camZ!=null?a.camZ:y.position.z,M=a.mode==="HEART"&&Ke?20:16;return a.camZ=Math.max(M,Math.min(Ke?88:90,b+x)),!0};window.addEventListener("wheel",x=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||x.target&&x.target.closest&&x.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(x.preventDefault(),l(x.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{qe.active&&ji()},{capture:!0}),document.getElementById("file-input").addEventListener("change",x=>{Tr(x.target.files),x.target.value=""}),document.getElementById("music-input").addEventListener("change",x=>{let b=x.target.files[0];b&&(_(b),oe.src=URL.createObjectURL(b),Te(),oe.play().then(()=>{Z=!0,ke(!0)}).catch(console.error))}),window.addEventListener("keydown",x=>{if(x.target.tagName==="INPUT"||x.target.tagName==="TEXTAREA"||x.target.tagName==="SELECT")return;let b=x.code,M=x.key.toLowerCase();M==="h"&&window.toggleUI(),b==="Space"&&(x.preventDefault(),setMode("TREE")),M==="z"&&setMode("SCATTER"),M==="x"&&triggerPhotoGrab(),M==="c"&&setMode("HEART"),M==="v"&&setMode("GALAXY"),(M==="+"||M==="=")&&l(-5),(M==="-"||M==="_")&&l(5),b==="ArrowUp"&&(s.x=-1),b==="ArrowDown"&&(s.x=1),b==="ArrowLeft"&&(s.y=-1),b==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",x=>{let b=x.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(b)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let l=document.getElementById("photo-grid");l.innerHTML="";let x=await p();!x||x.length===0?l.innerHTML='<div style="color:#888;">暂无照片</div>':x.forEach(b=>{let M=document.createElement("div");M.className="photo-item";let w=document.createElement("img");w.className="photo-thumb",w.src=b.data;let g=document.createElement("div");g.className="delete-x",g.innerText="X",g.onclick=A=>{A.stopPropagation(),confirmDelete(b.id,M)},M.appendChild(w),M.appendChild(g),l.appendChild(M)})},window.confirmDelete=(l,x)=>{u(l),x.remove();let b=P.find(M=>M.photoId===l);b&&(a.focusTarget===b.mesh&&setMode("TREE"),H.remove(b.mesh),P.splice(P.indexOf(b),1),on())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),P.filter(l=>l.type==="PHOTO").forEach(l=>H.remove(l.mesh)),P=P.filter(l=>l.type!=="PHOTO"),setMode("TREE"),on(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let Ke=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=Ke,Ke){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let l=(M,w,g)=>{let A=document.getElementById(M);A&&(g&&(A.max=g),A.value=w)};l("slider-tree",9e3,14e3),l("slider-dust",1e3,3e3),l("slider-snow-count",0,1500);let x=document.getElementById("left-sidebar"),b=document.querySelector(".bottom-left-panel");x&&b&&(x.appendChild(b),x.classList.remove("panel-hidden"),b.classList.remove("panel-hidden")),window.__sheet=function(M){let w=document.getElementById("left-sidebar");if(!w)return;w.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",w.style.transform=M?"none":"translateY(calc(100% + 130px))",w.style.opacity=M?"1":"0",w.style.pointerEvents=M?"auto":"none",window.__sheetOpen=!!M,a.uiVisible=!!M;let g=document.getElementById("mb-settings");g&&(g.style.borderColor=M?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=M?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(M=>{/\((SPACE|Z|X)\)/i.test(M.textContent||"")&&(M.textContent=M.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",M=>M.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let l=document.documentElement,x=l.requestFullscreen||l.webkitRequestFullscreen,b=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(b)try{b.call(document)}catch{}}else{if(!x){window.toggleUI();return}try{let w=x.call(l);w&&w.catch&&w.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let x=document.getElementById("canvas-container");if(x){x.style.touchAction="none";let w=new Map,g=0;x.addEventListener("pointerdown",R=>{w.set(R.pointerId,{x:R.clientX,y:R.clientY});try{x.setPointerCapture(R.pointerId)}catch{}}),x.addEventListener("pointermove",R=>{let T=w.get(R.pointerId);if(!T)return;let D=R.clientX-T.x,I=R.clientY-T.y;if(T.x=R.clientX,T.y=R.clientY,w.size===1)a.rotation.y+=D*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+I*.004)),s={x:0,y:0};else if(w.size===2){let U=[...w.values()],j=Math.hypot(U[0].x-U[1].x,U[0].y-U[1].y);if(g&&y){let V=a.mode==="HEART"?20:26;y.position.z=Math.max(V,Math.min(88,y.position.z-(j-g)*.22)),a.camZ=y.position.z}g=j}},{passive:!0});let A=R=>{w.delete(R.pointerId),w.size<2&&(g=0)};["pointerup","pointercancel","pointerleave"].forEach(R=>x.addEventListener(R,A))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(w=>{let g=(w.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!g)return;let A=g[1];w.onmousedown=null,w.onmouseup=null,w.onmouseleave=null,w.addEventListener("pointerdown",R=>{R.preventDefault(),window.startRotate(A)}),["pointerup","pointercancel","pointerleave"].forEach(R=>w.addEventListener(R,()=>window.stopRotate()))});let b=(w,g)=>{let A=document.getElementById(w);A&&A.addEventListener("click",g)};b("mb-tree",()=>window.setMode("TREE")),b("mb-scatter",()=>window.setMode("SCATTER")),b("mb-heart",()=>window.setMode("HEART")),b("mb-galaxy",()=>window.setMode("GALAXY")),b("mb-grab",()=>window.triggerPhotoGrab()),b("mb-cam",()=>window.toggleCameraDisplay()),b("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let M=()=>{oe&&oe.src&&oe.play().then(()=>{Z=!0,ke(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",M)};document.addEventListener("pointerdown",M)})(),xs()}})();
