/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var Hu=1,Np=2,Ln=3,$n=0,Mi=1,Di=2;var zu=0,Sa=1,dt=2;var mr=100;var gc=204,vc=205;var ku=0,Bp=1,Fp=2,Kn=0,Hp=1,xh=2,zp=3,kp=4,Gp=5,Vp=6;var Gu=300,aa=301,sa=302,yc=303,_c=304,Ko=306,rs=1e3,Un=1001,xc=1002,Ti=1003,rd=1004;var Il=1005;var Ai=1006,Wp=1007;var oa=1008;var yr=1009;var bh=1012,Vu=1013,qn=1014,Zn=1015,nn=1016,Wu=1017,Xu=1018,_r=1020;var gn=1023;var xr=1026,la=1027;var ju=1029;var Yu=1031,qu=1033,Ul=33776,Dl=33777,Ol=33778,Nl=33779,ad=35840,sd=35841,od=35842,ld=35843,Zu=36196,cd=37492,hd=37496,dd=37808,ud=37809,pd=37810,fd=37811,md=37812,gd=37813,vd=37814,yd=37815,_d=37816,xd=37817,bd=37818,Md=37819,Sd=37820,Ed=37821,Bl=36492,wd=36494,Td=36495;var Ad=36284,Rd=36285,Cd=36286;var bo=2300,Mo=2301,Fl=2302,Pd=2400,Ld=2401,Id=2402;var Ju=3e3,br=3001;var vn="",Jt="srgb",Dn="srgb-linear",Mh="display-p3",Qo="display-p3-linear",So="linear",Zt="srgb",Eo="rec709",wo="p3";var Dr=7680;var bc=35044,Xt=35048;var Ud="300 es",Mc=1035,ca=2e3,To=2001,er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,ia=Math.PI/180,ha=180/Math.PI;function _n(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(xi[255&n]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[255&e]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[63&t|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[255&i]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function mi(n,e,t){return Math.max(e,Math.min(t,n))}function Sc(n,e){return(n%e+e)%e}function Qa(n,e,t){return(1-t)*n+t*e}function Ec(n){return(n&n-1)==0&&n!==0}function Ao(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:ia,RAD2DEG:ha,generateUUID:_n,clamp:mi,euclideanModulo:Sc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Qa,damp:function(n,e,t,i){return Qa(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Sc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Dd=n);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ia},radToDeg:function(n){return n*ha},isPowerOfTwo:Ec,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:Ao,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,l=a(t/2),c=s(t/2),h=a((e+i)/2),d=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),f=a((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":n.set(l*d,c*p,c*u,l*h);break;case"YZY":n.set(c*u,l*d,c*p,l*h);break;case"ZXZ":n.set(c*p,c*u,l*d,l*h);break;case"XZX":n.set(l*d,c*_,c*f,l*h);break;case"YXY":n.set(c*f,l*d,c*_,l*h);break;case"ZYZ":n.set(c*_,c*f,l*d,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Vt,denormalize:yn},Ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class n{constructor(e,t,i,r,a,s,l,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,c,h)}set(e,t,i,r,a,s,l,c,h){let d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[3],c=i[6],h=i[1],d=i[4],p=i[7],u=i[2],f=i[5],_=i[8],S=r[0],m=r[3],E=r[6],y=r[1],v=r[4],C=r[7],L=r[2],P=r[5],H=r[8];return a[0]=s*S+l*y+c*L,a[3]=s*m+l*v+c*P,a[6]=s*E+l*C+c*H,a[1]=h*S+d*y+p*L,a[4]=h*m+d*v+p*P,a[7]=h*E+d*C+p*H,a[2]=u*S+f*y+_*L,a[5]=u*m+f*v+_*P,a[8]=u*E+f*C+_*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*s*d-t*l*h-i*a*d+i*l*c+r*a*h-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=d*s-l*h,u=l*c-d*a,f=h*a-s*c,_=t*p+i*u+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=p*S,e[1]=(r*h-d*i)*S,e[2]=(l*i-r*s)*S,e[3]=u*S,e[4]=(d*t-r*c)*S,e[5]=(r*a-l*t)*S,e[6]=f*S,e[7]=(i*c-h*t)*S,e[8]=(s*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,l){let c=Math.cos(a),h=Math.sin(a);return this.set(i*c,i*h,-i*(c*s+h*l)+s+e,-r*h,r*c,-r*(-h*s+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new Rt;function Ku(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){let n=Ro("canvas");return n.style.display="block",n}var Od={};function $a(n){n in Od||(Od[n]=!0,console.warn(n))}var Nd=new Rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bd=new Rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fs={[Dn]:{transfer:So,primaries:Eo,toReference:n=>n,fromReference:n=>n},[Jt]:{transfer:Zt,primaries:Eo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Qo]:{transfer:So,primaries:wo,toReference:n=>n.applyMatrix3(Bd),fromReference:n=>n.applyMatrix3(Nd)},[Mh]:{transfer:Zt,primaries:wo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Bd),fromReference:n=>n.applyMatrix3(Nd).convertLinearToSRGB()}},jp=new Set([Dn,Qo]),Wt={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!jp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Fs[e].toReference;return(0,Fs[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Fs[n].primaries},getTransfer:function(n){return n===vn?So:Fs[n].transfer}};function na(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function zl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Or,Co=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Or===void 0&&(Or=Ro("canvas")),Or.width=e.width,Or.height=e.height;let i=Or.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*na(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*na(t[i]/255)):t[i]=na(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,Po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=_n(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(kl(r[s].image)):a.push(kl(r[s]))}else a=kl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,Ui=class n extends er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,l=1023,c=1009,h=n.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=_n(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:($a("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===br?Jt:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $a("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?br:Ju}set encoding(e){$a("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===br?Jt:vn}};Ui.DEFAULT_IMAGE=null,Ui.DEFAULT_MAPPING=Gu,Ui.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,h=c[0],d=c[4],p=c[8],u=c[1],f=c[5],_=c[9],S=c[2],m=c[6],E=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(_+m)<.1&&Math.abs(h+f+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,C=(f+1)/2,L=(E+1)/2,P=(d+u)/4,H=(p+S)/4,q=(_+m)/4;return v>C&&v>L?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=P/i,a=H/i):C>L?C<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(C),i=P/r,a=q/r):L<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),i=H/a,r=q/a),this.set(i,r,a,t),this}let y=Math.sqrt((m-_)*(m-_)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(p-S)/y,this.z=(u-d)/y,this.w=Math.acos((h+f+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends er{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&($a("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===br?Jt:vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ui(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Po(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends wc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Lo=class extends Ui{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tc=class extends Ui{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,l){let c=i[r+0],h=i[r+1],d=i[r+2],p=i[r+3],u=a[s+0],f=a[s+1],_=a[s+2],S=a[s+3];if(l===0)return e[t+0]=c,e[t+1]=h,e[t+2]=d,void(e[t+3]=p);if(l===1)return e[t+0]=u,e[t+1]=f,e[t+2]=_,void(e[t+3]=S);if(p!==S||c!==u||h!==f||d!==_){let m=1-l,E=c*u+h*f+d*_+p*S,y=E>=0?1:-1,v=1-E*E;if(v>Number.EPSILON){let L=Math.sqrt(v),P=Math.atan2(L,E*y);m=Math.sin(m*P)/L,l=Math.sin(l*P)/L}let C=l*y;if(c=c*m+u*C,h=h*m+f*C,d=d*m+_*C,p=p*m+S*C,m===1-l){let L=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=L,h*=L,d*=L,p*=L}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let l=i[r],c=i[r+1],h=i[r+2],d=i[r+3],p=a[s],u=a[s+1],f=a[s+2],_=a[s+3];return e[t]=l*_+d*p+c*f-h*u,e[t+1]=c*_+d*u+h*p-l*f,e[t+2]=h*_+d*f+l*u-c*p,e[t+3]=d*_-l*p-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,c=Math.sin,h=l(i/2),d=l(r/2),p=l(a/2),u=c(i/2),f=c(r/2),_=c(a/2);switch(s){case"XYZ":this._x=u*d*p+h*f*_,this._y=h*f*p-u*d*_,this._z=h*d*_+u*f*p,this._w=h*d*p-u*f*_;break;case"YXZ":this._x=u*d*p+h*f*_,this._y=h*f*p-u*d*_,this._z=h*d*_-u*f*p,this._w=h*d*p+u*f*_;break;case"ZXY":this._x=u*d*p-h*f*_,this._y=h*f*p+u*d*_,this._z=h*d*_+u*f*p,this._w=h*d*p-u*f*_;break;case"ZYX":this._x=u*d*p-h*f*_,this._y=h*f*p+u*d*_,this._z=h*d*_-u*f*p,this._w=h*d*p+u*f*_;break;case"YZX":this._x=u*d*p+h*f*_,this._y=h*f*p+u*d*_,this._z=h*d*_-u*f*p,this._w=h*d*p-u*f*_;break;case"XZY":this._x=u*d*p-h*f*_,this._y=h*f*p-u*d*_,this._z=h*d*_+u*f*p,this._w=h*d*p+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],l=t[5],c=t[9],h=t[2],d=t[6],p=t[10],u=i+l+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-h)*f,this._z=(s-r)*f}else if(i>l&&i>p){let f=2*Math.sqrt(1+i-l-p);this._w=(d-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+h)/f}else if(l>p){let f=2*Math.sqrt(1+l-i-p);this._w=(a-h)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+p-i-l);this._w=(s-r)/f,this._x=(a+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+s*l+r*h-a*c,this._y=r*d+s*c+a*l-i*h,this._z=a*d+s*h+i*c-r*l,this._w=s*d-i*l-r*c-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,l=s*e._w+i*e._x+r*e._y+a*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-l*l;if(c<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,l),p=Math.sin((1-t)*d)/h,u=Math.sin(t*d)/h;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,l=e.z,c=e.w,h=2*(s*r-l*i),d=2*(l*t-a*r),p=2*(a*i-s*t);return this.x=t+c*h+s*p-l*d,this.y=i+c*d+l*h-a*p,this.z=r+c*p+a*d-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,l=t.y,c=t.z;return this.x=r*c-a*l,this.y=a*s-i*c,this.z=i*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new N,Fd=new zi,rn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,Qi):Qi.fromBufferAttribute(a,s),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),zs.subVectors(this.max,ka),Nr.subVectors(e.a,ka),Br.subVectors(e.b,ka),Fr.subVectors(e.c,ka),Vn.subVectors(Br,Nr),Wn.subVectors(Fr,Br),hr.subVectors(Nr,Fr);let t=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-hr.z,hr.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,hr.z,0,-hr.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-hr.y,hr.x,0];return!!Vl(t,Nr,Br,Fr,zs)&&(t=[1,0,0,0,1,0,0,0,1],!!Vl(t,Nr,Br,Fr,zs)&&(ks.crossVectors(Vn,Wn),t=[ks.x,ks.y,ks.z],Vl(t,Nr,Br,Fr,zs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Qi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Tn=[new N,new N,new N,new N,new N,new N,new N,new N],Qi=new N,Hs=new rn,Nr=new N,Br=new N,Fr=new N,Vn=new N,Wn=new N,hr=new N,ka=new N,zs=new N,ks=new N,dr=new N;function Vl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){dr.fromArray(n,a);let l=r.x*Math.abs(dr.x)+r.y*Math.abs(dr.y)+r.z*Math.abs(dr.z),c=e.dot(dr),h=t.dot(dr),d=i.dot(dr);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var Zp=new rn,Ga=new N,Wl=new N,an=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Wl)),this.expandByPoint(Ga.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new N,Xl=new N,Gs=new N,Xn=new N,jl=new N,Vs=new N,Yl=new N,da=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xl.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Xl);let a=.5*e.distanceTo(t),s=-this.direction.dot(Gs),l=Xn.dot(this.direction),c=-Xn.dot(Gs),h=Xn.lengthSq(),d=Math.abs(1-s*s),p,u,f,_;if(d>0)if(p=s*c-l,u=s*l-c,_=a*d,p>=0)if(u>=-_)if(u<=_){let S=1/d;p*=S,u*=S,f=p*(p+s*u+2*l)+u*(s*p+u+2*c)+h}else u=a,p=Math.max(0,-(s*u+l)),f=-p*p+u*(u+2*c)+h;else u=-a,p=Math.max(0,-(s*u+l)),f=-p*p+u*(u+2*c)+h;else u<=-_?(p=Math.max(0,-(-s*a+l)),u=p>0?-a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h):u<=_?(p=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+h):(p=Math.max(0,-(s*a+l)),u=p>0?a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h);else u=s>0?-a:a,p=Math.max(0,-(s*u+l)),f=-p*p+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Xl).addScaledVector(Gs,u),f}intersectSphere(e,t){An.subVectors(e.center,this.origin);let i=An.dot(this.direction),r=An.dot(An)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=i-s,c=i+s;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,l,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(l=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(l=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),i>c||l>r?null:((l>i||i!=i)&&(i=l),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,i,r,a){jl.subVectors(t,e),Vs.subVectors(i,e),Yl.crossVectors(jl,Vs);let s,l=this.direction.dot(Yl);if(l>0){if(r)return null;s=1}else{if(!(l<0))return null;s=-1,l=-l}Xn.subVectors(this.origin,e);let c=s*this.direction.dot(Vs.crossVectors(Xn,Vs));if(c<0)return null;let h=s*this.direction.dot(jl.cross(Xn));if(h<0||c+h>l)return null;let d=-s*Xn.dot(Yl);return d<0?null:this.at(d/l,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class n{constructor(e,t,i,r,a,s,l,c,h,d,p,u,f,_,S,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,c,h,d,p,u,f,_,S,m)}set(e,t,i,r,a,s,l,c,h,d,p,u,f,_,S,m){let E=this.elements;return E[0]=e,E[4]=t,E[8]=i,E[12]=r,E[1]=a,E[5]=s,E[9]=l,E[13]=c,E[2]=h,E[6]=d,E[10]=p,E[14]=u,E[3]=f,E[7]=_,E[11]=S,E[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),a=1/Hr.setFromMatrixColumn(e,1).length(),s=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*d,f=s*p,_=l*d,S=l*p;t[0]=c*d,t[4]=-c*p,t[8]=h,t[1]=f+_*h,t[5]=u-S*h,t[9]=-l*c,t[2]=S-u*h,t[6]=_+f*h,t[10]=s*c}else if(e.order==="YXZ"){let u=c*d,f=c*p,_=h*d,S=h*p;t[0]=u+S*l,t[4]=_*l-f,t[8]=s*h,t[1]=s*p,t[5]=s*d,t[9]=-l,t[2]=f*l-_,t[6]=S+u*l,t[10]=s*c}else if(e.order==="ZXY"){let u=c*d,f=c*p,_=h*d,S=h*p;t[0]=u-S*l,t[4]=-s*p,t[8]=_+f*l,t[1]=f+_*l,t[5]=s*d,t[9]=S-u*l,t[2]=-s*h,t[6]=l,t[10]=s*c}else if(e.order==="ZYX"){let u=s*d,f=s*p,_=l*d,S=l*p;t[0]=c*d,t[4]=_*h-f,t[8]=u*h+S,t[1]=c*p,t[5]=S*h+u,t[9]=f*h-_,t[2]=-h,t[6]=l*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,f=s*h,_=l*c,S=l*h;t[0]=c*d,t[4]=S-u*p,t[8]=_*p+f,t[1]=p,t[5]=s*d,t[9]=-l*d,t[2]=-h*d,t[6]=f*p+_,t[10]=u-S*p}else if(e.order==="XZY"){let u=s*c,f=s*h,_=l*c,S=l*h;t[0]=c*d,t[4]=-p,t[8]=h*d,t[1]=u*p+S,t[5]=s*d,t[9]=f*p-_,t[2]=_*p-f,t[6]=l*d,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Kp)}lookAt(e,t,i){let r=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),jn.crossVectors(i,Fi),jn.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),jn.crossVectors(i,Fi)),jn.normalize(),Ws.crossVectors(Fi,jn),r[0]=jn.x,r[4]=Ws.x,r[8]=Fi.x,r[1]=jn.y,r[5]=Ws.y,r[9]=Fi.y,r[2]=jn.z,r[6]=Ws.z,r[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[4],c=i[8],h=i[12],d=i[1],p=i[5],u=i[9],f=i[13],_=i[2],S=i[6],m=i[10],E=i[14],y=i[3],v=i[7],C=i[11],L=i[15],P=r[0],H=r[4],q=r[8],W=r[12],Q=r[1],oe=r[5],G=r[9],$=r[13],se=r[2],Ce=r[6],Fe=r[10],xe=r[14],ve=r[3],we=r[7],ee=r[11],pe=r[15];return a[0]=s*P+l*Q+c*se+h*ve,a[4]=s*H+l*oe+c*Ce+h*we,a[8]=s*q+l*G+c*Fe+h*ee,a[12]=s*W+l*$+c*xe+h*pe,a[1]=d*P+p*Q+u*se+f*ve,a[5]=d*H+p*oe+u*Ce+f*we,a[9]=d*q+p*G+u*Fe+f*ee,a[13]=d*W+p*$+u*xe+f*pe,a[2]=_*P+S*Q+m*se+E*ve,a[6]=_*H+S*oe+m*Ce+E*we,a[10]=_*q+S*G+m*Fe+E*ee,a[14]=_*W+S*$+m*xe+E*pe,a[3]=y*P+v*Q+C*se+L*ve,a[7]=y*H+v*oe+C*Ce+L*we,a[11]=y*q+v*G+C*Fe+L*ee,a[15]=y*W+v*$+C*xe+L*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],l=e[5],c=e[9],h=e[13],d=e[2],p=e[6],u=e[10],f=e[14];return e[3]*(+a*c*p-r*h*p-a*l*u+i*h*u+r*l*f-i*c*f)+e[7]*(+t*c*f-t*h*u+a*s*u-r*s*f+r*h*d-a*c*d)+e[11]*(+t*h*p-t*l*f-a*s*p+i*s*f+a*l*d-i*h*d)+e[15]*(-r*l*d-t*c*p+t*l*u+r*s*p-i*s*u+i*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=e[9],u=e[10],f=e[11],_=e[12],S=e[13],m=e[14],E=e[15],y=p*m*h-S*u*h+S*c*f-l*m*f-p*c*E+l*u*E,v=_*u*h-d*m*h-_*c*f+s*m*f+d*c*E-s*u*E,C=d*S*h-_*p*h+_*l*f-s*S*f-d*l*E+s*p*E,L=_*p*c-d*S*c-_*l*u+s*S*u+d*l*m-s*p*m,P=t*y+i*v+r*C+a*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=y*H,e[1]=(S*u*a-p*m*a-S*r*f+i*m*f+p*r*E-i*u*E)*H,e[2]=(l*m*a-S*c*a+S*r*h-i*m*h-l*r*E+i*c*E)*H,e[3]=(p*c*a-l*u*a-p*r*h+i*u*h+l*r*f-i*c*f)*H,e[4]=v*H,e[5]=(d*m*a-_*u*a+_*r*f-t*m*f-d*r*E+t*u*E)*H,e[6]=(_*c*a-s*m*a-_*r*h+t*m*h+s*r*E-t*c*E)*H,e[7]=(s*u*a-d*c*a+d*r*h-t*u*h-s*r*f+t*c*f)*H,e[8]=C*H,e[9]=(_*p*a-d*S*a-_*i*f+t*S*f+d*i*E-t*p*E)*H,e[10]=(s*S*a-_*l*a+_*i*h-t*S*h-s*i*E+t*l*E)*H,e[11]=(d*l*a-s*p*a-d*i*h+t*p*h+s*i*f-t*l*f)*H,e[12]=L*H,e[13]=(d*S*r-_*p*r+_*i*u-t*S*u-d*i*m+t*p*m)*H,e[14]=(_*l*r-s*S*r-_*i*c+t*S*c+s*i*m-t*l*m)*H,e[15]=(s*p*r-d*l*r+d*i*c-t*p*c-s*i*u+t*l*u)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,l=e.y,c=e.z,h=a*s,d=a*l;return this.set(h*s+i,h*l-r*c,h*c+r*l,0,h*l+r*c,d*l+i,d*c-r*s,0,h*c-r*l,d*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,l=t._z,c=t._w,h=a+a,d=s+s,p=l+l,u=a*h,f=a*d,_=a*p,S=s*d,m=s*p,E=l*p,y=c*h,v=c*d,C=c*p,L=i.x,P=i.y,H=i.z;return r[0]=(1-(S+E))*L,r[1]=(f+C)*L,r[2]=(_-v)*L,r[3]=0,r[4]=(f-C)*P,r[5]=(1-(u+E))*P,r[6]=(m+y)*P,r[7]=0,r[8]=(_+v)*H,r[9]=(m-y)*H,r[10]=(1-(u+S))*H,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Hr.set(r[0],r[1],r[2]).length(),s=Hr.set(r[4],r[5],r[6]).length(),l=Hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],$i.copy(this);let c=1/a,h=1/s,d=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=d,$i.elements[9]*=d,$i.elements[10]*=d,t.setFromRotationMatrix($i),i.x=a,i.y=s,i.z=l,this}makePerspective(e,t,i,r,a,s,l=2e3){let c=this.elements,h=2*a/(t-e),d=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),f,_;if(l===ca)f=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==To)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);f=-s/(s-a),_=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,l=2e3){let c=this.elements,h=1/(t-e),d=1/(i-r),p=1/(s-a),u=(t+e)*h,f=(i+r)*d,_,S;if(l===ca)_=(s+a)*p,S=-2*p;else{if(l!==To)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);_=a*p,S=-1*p}return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hr=new N,$i=new wt,Jp=new N(0,0,0),Kp=new N(1,1,1),jn=new N,Ws=new N,Fi=new N,Hd=new wt,zd=new zi,ua=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],c=r[1],h=r[5],d=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(mi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-mi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(mi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-mi(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(mi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-mi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ua.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Qp=0,kd=new N,zr=new zi,Rn=new wt,Xs=new N,Va=new N,$p=new N,ef=new zi,Gd=new N(1,0,0),Vd=new N(0,1,0),Wd=new N(0,0,1),tf={type:"added"},nf={type:"removed"},ni=class n extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new ua,i=new zi,r=new N(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new Rt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xs.copy(e):Xs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Va,Xs,this.up):Rn.lookAt(Xs,Va,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(Rn),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(tf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let l=r[a];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let p=c[h];a(e.shapes,p)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(a(e.materials,this.material[c]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(a(e.animations,c))}}if(t){let l=s(e.geometries),c=s(e.materials),h=s(e.textures),d=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),_=s(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ni.DEFAULT_UP=new N(0,1,0),ni.DEFAULT_MATRIX_AUTO_UPDATE=!0,ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new N,Cn=new N,ql=new N,Pn=new N,kr=new N,Gr=new N,Xd=new N,Zl=new N,Jl=new N,Kl=new N,js=!1,Jn=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),en.subVectors(e,t),r.cross(en);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){en.subVectors(r,t),Cn.subVectors(i,t),ql.subVectors(e,t);let s=en.dot(en),l=en.dot(Cn),c=en.dot(ql),h=Cn.dot(Cn),d=Cn.dot(ql),p=s*h-l*l;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(h*c-l*d)*u,_=(s*d-l*c)*u;return a.set(1-f-_,_,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getUV(e,t,i,r,a,s,l,c){return js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),js=!0),this.getInterpolation(e,t,i,r,a,s,l,c)}static getInterpolation(e,t,i,r,a,s,l,c){return this.getBarycoord(e,t,i,r,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Pn.x),c.addScaledVector(s,Pn.y),c.addScaledVector(l,Pn.z),c)}static isFrontFacing(e,t,i,r){return en.subVectors(i,t),Cn.subVectors(e,t),en.cross(Cn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),.5*en.cross(Cn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),js=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,l;kr.subVectors(r,i),Gr.subVectors(a,i),Zl.subVectors(e,i);let c=kr.dot(Zl),h=Gr.dot(Zl);if(c<=0&&h<=0)return t.copy(i);Jl.subVectors(e,r);let d=kr.dot(Jl),p=Gr.dot(Jl);if(d>=0&&p<=d)return t.copy(r);let u=c*p-d*h;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(kr,s);Kl.subVectors(e,a);let f=kr.dot(Kl),_=Gr.dot(Kl);if(_>=0&&f<=_)return t.copy(a);let S=f*h-c*_;if(S<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(i).addScaledVector(Gr,l);let m=d*_-f*p;if(m<=0&&p-d>=0&&f-_>=0)return Xd.subVectors(a,r),l=(p-d)/(p-d+(f-_)),t.copy(r).addScaledVector(Xd,l);let E=1/(m+S+u);return s=S*E,l=u*E,t.copy(i).addScaledVector(kr,s).addScaledVector(Gr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Wt.workingColorSpace){if(e=Sc(e,1),t=mi(t,0,1),i=mi(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ql(s,a,e+1/3),this.g=Ql(s,a,e),this.b=Ql(s,a,e-1/3)}return Wt.toWorkingColorSpace(this,r),this}setStyle(e,t=Jt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=zl(e.r),this.g=zl(e.g),this.b=zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Wt.fromWorkingColorSpace(bi.copy(this),e),65536*Math.round(mi(255*bi.r,0,255))+256*Math.round(mi(255*bi.g,0,255))+Math.round(mi(255*bi.b,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(bi.copy(this),t);let i=bi.r,r=bi.g,a=bi.b,s=Math.max(i,r,a),l=Math.min(i,r,a),c,h,d=(l+s)/2;if(l===s)c=0,h=0;else{let p=s-l;switch(h=d<=.5?p/(s+l):p/(2-s-l),s){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=Jt){Wt.fromWorkingColorSpace(bi.copy(this),e);let t=bi.r,i=bi.g,r=bi.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Ys);let i=Qa(Yn.h,Ys.h,t),r=Qa(Yn.s,Ys.s,t),a=Qa(Yn.l,Ys.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new Je;Je.NAMES=Qu;var rf=0,xn=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=1,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let c=a[l];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gc&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Im=af();function af(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):h<-14?(i[c]=1024>>-h-14,i[256|c]=1024>>-h-14|32768,r[c]=-h-1,r[256|c]=-h-1):h<=15?(i[c]=h+15<<10,i[256|c]=h+15<<10|32768,r[c]=13,r[256|c]=13):h<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,d=0;for(;(8388608&h)==0;)h<<=1,d-=8388608;h&=-8388609,d+=947912704,a[c]=h|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var si=new N,qs=new Ue,rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix3(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array),a=Vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bc&&(e.usage=this.usage),e}};var Uo=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Do=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var sf=0,Yi=new wt,$l=new ni,Vr=new N,Hi=new rn,Wa=new rn,fi=new N,mt=class n extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ku(e)?Do:Uo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Rt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,i){return Yi.makeTranslation(e,t,i),this.applyMatrix4(Yi),this}scale(e,t,i){return Yi.makeScale(e,t,i),this.applyMatrix4(Yi),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new pt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Hi.setFromBufferAttribute(a),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Wa.setFromBufferAttribute(l),this.morphTargetsRelative?(fi.addVectors(Hi.min,Wa.min),Hi.expandByPoint(fi),fi.addVectors(Hi.max,Wa.max),Hi.expandByPoint(fi)):(Hi.expandByPoint(Wa.min),Hi.expandByPoint(Wa.max))}Hi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)fi.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(fi));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)fi.fromBufferAttribute(l,h),c&&(Vr.fromBufferAttribute(e,h),fi.add(Vr)),r=Math.max(r,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,l=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,h=[],d=[];for(let Q=0;Q<l;Q++)h[Q]=new N,d[Q]=new N;let p=new N,u=new N,f=new N,_=new Ue,S=new Ue,m=new Ue,E=new N,y=new N;function v(Q,oe,G){p.fromArray(r,3*Q),u.fromArray(r,3*oe),f.fromArray(r,3*G),_.fromArray(s,2*Q),S.fromArray(s,2*oe),m.fromArray(s,2*G),u.sub(p),f.sub(p),S.sub(_),m.sub(_);let $=1/(S.x*m.y-m.x*S.y);isFinite($)&&(E.copy(u).multiplyScalar(m.y).addScaledVector(f,-S.y).multiplyScalar($),y.copy(f).multiplyScalar(S.x).addScaledVector(u,-m.x).multiplyScalar($),h[Q].add(E),h[oe].add(E),h[G].add(E),d[Q].add(y),d[oe].add(y),d[G].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:i.length}]);for(let Q=0,oe=C.length;Q<oe;++Q){let G=C[Q],$=G.start;for(let se=$,Ce=$+G.count;se<Ce;se+=3)v(i[se+0],i[se+1],i[se+2])}let L=new N,P=new N,H=new N,q=new N;function W(Q){H.fromArray(a,3*Q),q.copy(H);let oe=h[Q];L.copy(oe),L.sub(H.multiplyScalar(H.dot(oe))).normalize(),P.crossVectors(q,oe);let G=P.dot(d[Q])<0?-1:1;c[4*Q]=L.x,c[4*Q+1]=L.y,c[4*Q+2]=L.z,c[4*Q+3]=G}for(let Q=0,oe=C.length;Q<oe;++Q){let G=C[Q],$=G.start;for(let se=$,Ce=$+G.count;se<Ce;se+=3)W(i[se+0]),W(i[se+1]),W(i[se+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new N,a=new N,s=new N,l=new N,c=new N,h=new N,d=new N,p=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,S),s.fromBufferAttribute(t,m),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,m),l.add(d),c.add(d),h.add(d),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,p=l.normalized,u=new h.constructor(c.length*d),f=0,_=0;for(let S=0,m=c.length;S<m;S++){f=l.isInterleavedBufferAttribute?c[S]*l.data.stride+l.offset:c[S]*d;for(let E=0;E<d;E++)u[_++]=h[f++]}return new rt(u,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=e(r[l],i);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let c=[],h=a[l];for(let d=0,p=h.length;d<p;d++){let u=e(h[d],i);c.push(u)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,c=s.length;l<c;l++){let h=s[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let p=0,u=h.length;p<u;p++){let f=h[p];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let d=r[h];this.setAttribute(h,d.clone(t))}let a=e.morphAttributes;for(let h in a){let d=[],p=a[h];for(let u=0,f=p.length;u<f;u++)d.push(p[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let h=0,d=s.length;h<d;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jd=new wt,ur=new da,Zs=new an,Yd=new N,Wr=new N,Xr=new N,jr=new N,ec=new N,Js=new N,Ks=new Ue,Qs=new Ue,$s=new Ue,qd=new N,Zd=new N,Jd=new N,eo=new N,to=new N,ft=class extends ni{constructor(e=new mt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Js.set(0,0,0);for(let c=0,h=a.length;c<h;c++){let d=l[c],p=a[c];d!==0&&(ec.fromBufferAttribute(p,e),s?Js.addScaledVector(ec,d):Js.addScaledVector(ec.sub(t),d))}t.add(Js)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(a),ur.copy(e.ray).recast(e.near),Zs.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Zs,Yd)===null||ur.origin.distanceToSquared(Yd)>(e.far-e.near)**2))return;jd.copy(a).invert(),ur.copy(e.ray).applyMatrix4(jd),i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,ur)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,l=a.index,c=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(s))for(let _=0,S=u.length;_<S;_++){let m=u[_],E=s[m.materialIndex];for(let y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));y<v;y+=3)r=io(this,E,e,i,h,d,p,l.getX(y),l.getX(y+1),l.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);_<S;_+=3)r=io(this,s,e,i,h,d,p,l.getX(_),l.getX(_+1),l.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let _=0,S=u.length;_<S;_++){let m=u[_],E=s[m.materialIndex];for(let y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));y<v;y+=3)r=io(this,E,e,i,h,d,p,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let _=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);_<S;_+=3)r=io(this,s,e,i,h,d,p,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}};function io(n,e,t,i,r,a,s,l,c,h){n.getVertexPosition(l,Wr),n.getVertexPosition(c,Xr),n.getVertexPosition(h,jr);let d=(function(p,u,f,_,S,m,E,y){let v;if(v=u.side===Mi?_.intersectTriangle(E,m,S,!0,y):_.intersectTriangle(S,m,E,u.side===$n,y),v===null)return null;to.copy(y),to.applyMatrix4(p.matrixWorld);let C=f.ray.origin.distanceTo(to);return C<f.near||C>f.far?null:{distance:C,point:to.clone(),object:p}})(n,e,t,i,Wr,Xr,jr,eo);if(d){r&&(Ks.fromBufferAttribute(r,l),Qs.fromBufferAttribute(r,c),$s.fromBufferAttribute(r,h),d.uv=Jn.getInterpolation(eo,Wr,Xr,jr,Ks,Qs,$s,new Ue)),a&&(Ks.fromBufferAttribute(a,l),Qs.fromBufferAttribute(a,c),$s.fromBufferAttribute(a,h),d.uv1=Jn.getInterpolation(eo,Wr,Xr,jr,Ks,Qs,$s,new Ue),d.uv2=d.uv1),s&&(qd.fromBufferAttribute(s,l),Zd.fromBufferAttribute(s,c),Jd.fromBufferAttribute(s,h),d.normal=Jn.getInterpolation(eo,Wr,Xr,jr,qd,Zd,Jd,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:c,c:h,normal:new N,materialIndex:0};Jn.getNormal(Wr,Xr,jr,p.normal),d.face=p}return d}var ki=class n extends mt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],p=[],u=0,f=0;function _(S,m,E,y,v,C,L,P,H,q,W){let Q=C/H,oe=L/q,G=C/2,$=L/2,se=P/2,Ce=H+1,Fe=q+1,xe=0,ve=0,we=new N;for(let ee=0;ee<Fe;ee++){let pe=ee*oe-$;for(let ke=0;ke<Ce;ke++){let F=ke*Q-G;we[S]=F*y,we[m]=pe*v,we[E]=se,h.push(we.x,we.y,we.z),we[S]=0,we[m]=0,we[E]=P>0?1:-1,d.push(we.x,we.y,we.z),p.push(ke/H),p.push(1-ee/q),xe+=1}}for(let ee=0;ee<q;ee++)for(let pe=0;pe<H;pe++){let ke=u+pe+Ce*ee,F=u+pe+Ce*(ee+1),B=u+(pe+1)+Ce*(ee+1),Y=u+(pe+1)+Ce*ee;c.push(ke,F,Y),c.push(F,B,Y),ve+=6}l.addGroup(f,ve,W),f+=ve,u+=xe}_("z","y","x",-1,-1,i,t,e,s,a,0),_("z","y","x",1,-1,i,t,-e,s,a,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,a,4),_("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function wi(n){let e={};for(let t=0;t<n.length;t++){let i=pa(n[t]);for(let r in i)e[r]=i[r]}return e}function $u(n){return n.getRenderTarget()===null?n.outputColorSpace:Wt.workingColorSpace}var Ea={clone:pa,merge:wi},jt=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},as=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ca}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=class extends as{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ha*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ia*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ha*Math.atan(Math.tan(.5*ia*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ia*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,h=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/h,r*=s.width/c,i*=s.height/h}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yr=-90,Ac=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vi(Yr,1,e,t);r.layers=this.layers,this.add(r);let a=new vi(Yr,1,e,t);a.layers=this.layers,this.add(a);let s=new vi(Yr,1,e,t);s.layers=this.layers,this.add(s);let l=new vi(Yr,1,e,t);l.layers=this.layers,this.add(l);let c=new vi(Yr,1,e,t);c.layers=this.layers,this.add(c);let h=new vi(Yr,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,l,c]=t;for(let h of t)this.remove(h);if(e===ca)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==To)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,c,h,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(p,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Oo=class extends Ui{constructor(e,t,i,r,a,s,l,c,h,d){super(e=e!==void 0?e:[],t=t!==void 0?t:aa,i,r,a,s,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rc=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&($a("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===br?Jt:vn),this.texture=new Oo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ki(5,5,5),a=new jt({name:"CubemapFromEquirect",uniforms:pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:0});a.uniforms.tEquirect.value=t;let s=new ft(r,a),l=t.minFilter;return t.minFilter===oa&&(t.minFilter=Ai),new Ac(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},tc=new N,of=new N,lf=new Rt,In=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=tc.subVectors(i,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(tc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lf.getNormalMatrix(e),r=this.coplanarPoint(tc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new an,no=new N,fa=class{constructor(e=new In,t=new In,i=new In,r=new In,a=new In,s=new In){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],_=r[9],S=r[10],m=r[11],E=r[12],y=r[13],v=r[14],C=r[15];if(i[0].setComponents(c-a,u-h,m-f,C-E).normalize(),i[1].setComponents(c+a,u+h,m+f,C+E).normalize(),i[2].setComponents(c+s,u+d,m+_,C+y).normalize(),i[3].setComponents(c-s,u-d,m-_,C-y).normalize(),i[4].setComponents(c-l,u-p,m-S,C-v).normalize(),t===ca)i[5].setComponents(c+l,u+p,m+S,C+v).normalize();else{if(t!==To)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,p,S,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){return pr.center.set(0,0,0),pr.radius=.7071067811865476,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(no.x=r.normal.x>0?e.max.x:e.min.x,no.y=r.normal.y>0?e.max.y:e.min.y,no.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ep(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function cf(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let l=i.get(r);return void((!l||l.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=n.createBuffer(),f;if(n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback(),h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=n.HALF_FLOAT}else f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else{if(!(h instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);f=n.UNSIGNED_BYTE}return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,h){let d=c.array,p=c._updateRange,u=c.updateRanges;if(n.bindBuffer(h,l),p.count===-1&&u.length===0&&n.bufferSubData(h,0,d),u.length!==0){for(let f=0,_=u.length;f<_;f++){let S=u[f];t?n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count):n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d.subarray(S.start,S.start+S.count))}c.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Ci=class n extends mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(i),c=Math.floor(r),h=l+1,d=c+1,p=e/l,u=t/c,f=[],_=[],S=[],m=[];for(let E=0;E<d;E++){let y=E*u-s;for(let v=0;v<h;v++){let C=v*p-a;_.push(C,-y,0),S.push(0,0,1),m.push(v/l),m.push(1-E/c)}}for(let E=0;E<c;E++)for(let y=0;y<l;y++){let v=y+h*E,C=y+h*(E+1),L=y+1+h*(E+1),P=y+1+h*E;f.push(v,C,P),f.push(C,L,P)}this.setIndex(f),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(S,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ye={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},mn={basic:{uniforms:wi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:wi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:wi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:wi([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:wi([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:wi([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:wi([Ye.points,Ye.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:wi([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:wi([Ye.common,Ye.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:wi([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:wi([Ye.sprite,Ye.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:wi([Ye.common,Ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:wi([Ye.lights,Ye.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};mn.physical={uniforms:wi([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var ro={r:0,b:0,g:0};function hf(n,e,t,i,r,a,s){let l=new Je(0),c,h,d=a===!0?0:1,p=null,u=0,f=null;function _(S,m){S.getRGB(ro,$u(n)),i.buffers.color.setClear(ro.r,ro.g,ro.b,m,s)}return{getClearColor:function(){return l},setClearColor:function(S,m=1){l.set(S),d=m,_(l,d)},getClearAlpha:function(){return d},setClearAlpha:function(S){d=S,_(l,d)},render:function(S,m){let E=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?_(l,d):y&&y.isColor&&(_(y,1),E=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ko)?(h===void 0&&(h=new ft(new ki(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:pa(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Wt.getTransfer(y.colorSpace)!==Zt,p===y&&u===y.version&&f===n.toneMapping||(h.material.needsUpdate=!0,p=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ft(new Ci(2,2),new jt({name:"BackgroundMaterial",uniforms:pa(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==Zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),p===y&&u===y.version&&f===n.toneMapping||(c.material.needsUpdate=!0,p=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}}}function df(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,l={},c=f(null),h=c,d=!1;function p(L){return i.isWebGL2?n.bindVertexArray(L):a.bindVertexArrayOES(L)}function u(L){return i.isWebGL2?n.deleteVertexArray(L):a.deleteVertexArrayOES(L)}function f(L){let P=[],H=[],q=[];for(let W=0;W<r;W++)P[W]=0,H[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:q,object:L,attributes:{},index:null}}function _(){let L=h.newAttributes;for(let P=0,H=L.length;P<H;P++)L[P]=0}function S(L){m(L,0)}function m(L,P){let H=h.newAttributes,q=h.enabledAttributes,W=h.attributeDivisors;H[L]=1,q[L]===0&&(n.enableVertexAttribArray(L),q[L]=1),W[L]!==P&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,P),W[L]=P)}function E(){let L=h.newAttributes,P=h.enabledAttributes;for(let H=0,q=P.length;H<q;H++)P[H]!==L[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function y(L,P,H,q,W,Q,oe){oe===!0?n.vertexAttribIPointer(L,P,H,W,Q):n.vertexAttribPointer(L,P,H,q,W,Q)}function v(){C(),d=!0,h!==c&&(h=c,p(h.object))}function C(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(L,P,H,q,W){let Q=!1;if(s){let oe=(function(G,$,se){let Ce=se.wireframe===!0,Fe=l[G.id];Fe===void 0&&(Fe={},l[G.id]=Fe);let xe=Fe[$.id];xe===void 0&&(xe={},Fe[$.id]=xe);let ve=xe[Ce];return ve===void 0&&(ve=f(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),xe[Ce]=ve),ve})(q,H,P);h!==oe&&(h=oe,p(h.object)),Q=(function(G,$,se,Ce){let Fe=h.attributes,xe=$.attributes,ve=0,we=se.getAttributes();for(let ee in we)if(we[ee].location>=0){let pe=Fe[ee],ke=xe[ee];if(ke===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(ke=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(ke=G.instanceColor)),pe===void 0||pe.attribute!==ke||ke&&pe.data!==ke.data)return!0;ve++}return h.attributesNum!==ve||h.index!==Ce})(L,q,H,W),Q&&(function(G,$,se,Ce){let Fe={},xe=$.attributes,ve=0,we=se.getAttributes();for(let ee in we)if(we[ee].location>=0){let pe=xe[ee];pe===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(pe=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(pe=G.instanceColor));let ke={};ke.attribute=pe,pe&&pe.data&&(ke.data=pe.data),Fe[ee]=ke,ve++}h.attributes=Fe,h.attributesNum=ve,h.index=Ce})(L,q,H,W)}else{let oe=P.wireframe===!0;h.geometry===q.id&&h.program===H.id&&h.wireframe===oe||(h.geometry=q.id,h.program=H.id,h.wireframe=oe,Q=!0)}W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,(function(oe,G,$,se){if(i.isWebGL2===!1&&(oe.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let Ce=se.attributes,Fe=$.getAttributes(),xe=G.defaultAttributeValues;for(let ve in Fe){let we=Fe[ve];if(we.location>=0){let ee=Ce[ve];if(ee===void 0&&(ve==="instanceMatrix"&&oe.instanceMatrix&&(ee=oe.instanceMatrix),ve==="instanceColor"&&oe.instanceColor&&(ee=oe.instanceColor)),ee!==void 0){let pe=ee.normalized,ke=ee.itemSize,F=t.get(ee);if(F===void 0)continue;let B=F.buffer,Y=F.type,le=F.bytesPerElement,X=i.isWebGL2===!0&&(Y===n.INT||Y===n.UNSIGNED_INT||ee.gpuType===Vu);if(ee.isInterleavedBufferAttribute){let ce=ee.data,Z=ce.stride,K=ee.offset;if(ce.isInstancedInterleavedBuffer){for(let re=0;re<we.locationSize;re++)m(we.location+re,ce.meshPerAttribute);oe.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<we.locationSize;re++)S(we.location+re);n.bindBuffer(n.ARRAY_BUFFER,B);for(let re=0;re<we.locationSize;re++)y(we.location+re,ke/we.locationSize,Y,pe,Z*le,(K+ke/we.locationSize*re)*le,X)}else{if(ee.isInstancedBufferAttribute){for(let ce=0;ce<we.locationSize;ce++)m(we.location+ce,ee.meshPerAttribute);oe.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ce=0;ce<we.locationSize;ce++)S(we.location+ce);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ce=0;ce<we.locationSize;ce++)y(we.location+ce,ke/we.locationSize,Y,pe,ke*le,ke/we.locationSize*ce*le,X)}}else if(xe!==void 0){let pe=xe[ve];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(we.location,pe);break;case 3:n.vertexAttrib3fv(we.location,pe);break;case 4:n.vertexAttrib4fv(we.location,pe);break;default:n.vertexAttrib1fv(we.location,pe)}}}}E()})(L,P,H,q),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))},reset:v,resetDefaultState:C,dispose:function(){v();for(let L in l){let P=l[L];for(let H in P){let q=P[H];for(let W in q)u(q[W].object),delete q[W];delete P[H]}delete l[L]}},releaseStatesOfGeometry:function(L){if(l[L.id]===void 0)return;let P=l[L.id];for(let H in P){let q=P[H];for(let W in q)u(q[W].object),delete q[W];delete P[H]}delete l[L.id]},releaseStatesOfProgram:function(L){for(let P in l){let H=l[P];if(H[L.id]===void 0)continue;let q=H[L.id];for(let W in q)u(q[W].object),delete q[W];delete H[L.id]}},initAttributes:_,enableAttribute:S,disableUnusedAttributes:E}}function uf(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,l){n.drawArrays(a,s,l),t.update(l,a,1)},this.renderInstances=function(s,l,c){if(c===0)return;let h,d;if(r)h=n,d="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",h===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](a,s,l,c),t.update(l,a,c)},this.renderMultiDraw=function(s,l,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c;d++)this.render(s[d],l[d]);else{h.multiDrawArraysWEBGL(a,s,0,l,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p];t.update(d,a,1)}}}function pf(n,e,t){let i;function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",l=r(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,v=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:f,maxAttributes:_,maxVertexUniforms:S,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:y&&v,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function ff(n){let e=this,t=null,i=0,r=!1,a=!1,s=new In,l=new Rt,c={value:null,needsUpdate:!1};function h(d,p,u,f){let _=d!==null?d.length:0,S=null;if(_!==0){if(S=c.value,f!==!0||S===null){let m=u+4*_,E=p.matrixWorldInverse;l.getNormalMatrix(E),(S===null||S.length<m)&&(S=new Float32Array(m));for(let y=0,v=u;y!==_;++y,v+=4)s.copy(d[y]).applyMatrix4(E,l),s.normal.toArray(S,v),S[v+3]=s.constant}c.value=S,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,S}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||r;return r=p,i=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,_=d.clipIntersection,S=d.clipShadows,m=n.get(d);if(!r||f===null||f.length===0||a&&!S)a?h(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let E=a?0:i,y=4*E,v=m.clippingState||null;c.value=v,v=h(f,p,y,u);for(let C=0;C!==y;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}}}function mf(n){let e=new WeakMap;function t(r,a){return a===yc?r.mapping=aa:a===_c&&(r.mapping=sa),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===yc||a===_c){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let l=new Rc(s.height/2);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ma=class extends as{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,s=a+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kd=[.125,.215,.35,.446,.526,.582],Xa=20,ic=new ma,Qd=new Je,nc=null,rc=0,ac=0,fr=(1+Math.sqrt(5))/2,qr=1/fr,$d=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,fr,qr),new N(0,fr,-qr),new N(qr,0,fr),new N(-qr,0,fr),new N(fr,qr,0),new N(-fr,qr,0)],ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){nc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,rc,ac),e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===aa||e.mapping===sa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:nn,format:gn,colorSpace:Dn,depthBuffer:!1},r=eu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let l=[],c=[],h=[],d=s,p=s-4+1+Kd.length;for(let u=0;u<p;u++){let f=Math.pow(2,d);c.push(f);let _=1/f;u>s-4?_=Kd[u-s+4-1]:u===0&&(_=0),h.push(_);let S=1/(f-2),m=-S,E=1+S,y=[m,m,E,m,E,E,m,m,E,E,m,E],v=6,C=6,L=3,P=2,H=1,q=new Float32Array(L*C*v),W=new Float32Array(P*C*v),Q=new Float32Array(H*C*v);for(let G=0;G<v;G++){let $=G%3*2/3-1,se=G>2?0:-1,Ce=[$,se,0,$+2/3,se,0,$+2/3,se+1,0,$,se,0,$+2/3,se+1,0,$,se+1,0];q.set(Ce,L*C*G),W.set(y,P*C*G);let Fe=[G,G,G,G,G,G];Q.set(Fe,H*C*G)}let oe=new mt;oe.setAttribute("position",new rt(q,L)),oe.setAttribute("uv",new rt(W,P)),oe.setAttribute("faceIndex",new rt(Q,H)),l.push(oe),d>4&&d--}return{lodPlanes:l,sizeLods:c,sigmas:h}})(a)),this._blurMaterial=(function(s,l,c){let h=new Float32Array(Xa),d=new N(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Xa,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:d}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,i,r){let a=new vi(90,1,t,i),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(Qd),c.toneMapping=Kn,c.autoClear=!1;let p=new ri({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1}),u=new ft(new ki,p),f=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,f=!0):(p.color.copy(Qd),f=!0);for(let S=0;S<6;S++){let m=S%3;m===0?(a.up.set(0,s[S],0),a.lookAt(l[S],0,0)):m===1?(a.up.set(0,0,s[S]),a.lookAt(0,l[S],0)):(a.up.set(0,s[S],0),a.lookAt(0,0,l[S]));let E=this._cubeSize;ao(r,m*E,S>2?E:0,E,E),c.setRenderTarget(r),f&&c.render(u,a),c.render(e,a)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===aa||e.mapping===sa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new ft(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let l=this._cubeSize;ao(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,ic)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=$d[(r-1)%$d.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,l){let c=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=new ft(this._lodPlanes[r],h),p=h.uniforms,u=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,_=a/f,S=isFinite(a)?1+Math.floor(3*_):Xa;S>Xa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to 20`);let m=[],E=0;for(let C=0;C<Xa;++C){let L=C/_,P=Math.exp(-L*L/2);m.push(P),C===0?E+=P:C<S&&(E+=2*P)}for(let C=0;C<m.length;C++)m[C]=m[C]/E;p.envMap.value=e.texture,p.samples.value=S,p.weights.value=m,p.latitudinal.value=s==="latitudinal",l&&(p.poleAxis.value=l);let{_lodMax:y}=this;p.dTheta.value=f,p.mipInt.value=y-i;let v=this._sizeLods[r];ao(t,3*v*(r>y-4?r-y+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(d,ic)}};function eu(n,e,t){let i=new Ri(n,e,t);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ao(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function tu(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function iu(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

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
	`}function gf(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===yc||a===_c,l=a===aa||a===sa;if(s||l){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new ga(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(s&&c&&c.height>0||l&&c&&(function(h){let d=0,p=6;for(let u=0;u<p;u++)h[u]!==void 0&&d++;return d===p})(c)){t===null&&(t=new ga(n));let h=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",i),h.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function vf(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function yf(n,e,t,i){let r={},a=new WeakMap;function s(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let u=h.morphAttributes[p];for(let f=0,_=u.length;f<_;f++)e.remove(u[f])}h.removeEventListener("dispose",s),delete r[h.id];let d=a.get(h);d&&(e.remove(d),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(c){let h=[],d=c.index,p=c.attributes.position,u=0;if(d!==null){let S=d.array;u=d.version;for(let m=0,E=S.length;m<E;m+=3){let y=S[m+0],v=S[m+1],C=S[m+2];h.push(y,v,v,C,C,y)}}else{if(p===void 0)return;{let S=p.array;u=p.version;for(let m=0,E=S.length/3-1;m<E;m+=3){let y=m+0,v=m+1,C=m+2;h.push(y,v,v,C,C,y)}}}let f=new(Ku(h)?Do:Uo)(h,1);f.version=u;let _=a.get(c);_&&e.remove(_),a.set(c,f)}return{get:function(c,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h},update:function(c){let h=c.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let p in d){let u=d[p];for(let f=0,_=u.length;f<_;f++)e.update(u[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let h=a.get(c);if(h){let d=c.index;d!==null&&h.version<d.version&&l(c)}else l(c);return a.get(c)}}}function _f(n,e,t,i){let r=i.isWebGL2,a,s,l;this.setMode=function(c){a=c},this.setIndex=function(c){s=c.type,l=c.bytesPerElement},this.render=function(c,h){n.drawElements(a,h,s,c*l),t.update(h,a,1)},this.renderInstances=function(c,h,d){if(d===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,h,s,c*l,d),t.update(h,a,d)},this.renderMultiDraw=function(c,h,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d;u++)this.render(c[u]/l,h[u]);else{p.multiDrawElementsWEBGL(a,h,0,s,c,0,d);let u=0;for(let f=0;f<d;f++)u+=h[f];t.update(u,a,1)}}}function xf(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function bf(n,e){return n[0]-e[0]}function Mf(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Sf(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new Ft,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,h,d){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=u!==void 0?u.length:0,_=a.get(h);if(_===void 0||_.count!==f){let $=function(){oe.dispose(),a.delete(h),h.removeEventListener("dispose",$)};_!==void 0&&_.texture.dispose();let E=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],H=0;E===!0&&(H=1),y===!0&&(H=2),v===!0&&(H=3);let q=h.attributes.position.count*H,W=1;q>e.maxTextureSize&&(W=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);let Q=new Float32Array(q*W*4*f),oe=new Lo(Q,q,W,f);oe.type=Zn,oe.needsUpdate=!0;let G=4*H;for(let se=0;se<f;se++){let Ce=C[se],Fe=L[se],xe=P[se],ve=q*W*4*se;for(let we=0;we<Ce.count;we++){let ee=we*G;E===!0&&(s.fromBufferAttribute(Ce,we),Q[ve+ee+0]=s.x,Q[ve+ee+1]=s.y,Q[ve+ee+2]=s.z,Q[ve+ee+3]=0),y===!0&&(s.fromBufferAttribute(Fe,we),Q[ve+ee+4]=s.x,Q[ve+ee+5]=s.y,Q[ve+ee+6]=s.z,Q[ve+ee+7]=0),v===!0&&(s.fromBufferAttribute(xe,we),Q[ve+ee+8]=s.x,Q[ve+ee+9]=s.y,Q[ve+ee+10]=s.z,Q[ve+ee+11]=xe.itemSize===4?s.w:1)}}_={count:f,texture:oe,size:new Ue(q,W)},a.set(h,_),h.addEventListener("dispose",$)}let S=0;for(let E=0;E<p.length;E++)S+=p[E];let m=h.morphTargetsRelative?1:1-S;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",p),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let u=p===void 0?0:p.length,f=i[h.id];if(f===void 0||f.length!==u){f=[];for(let y=0;y<u;y++)f[y]=[y,0];i[h.id]=f}for(let y=0;y<u;y++){let v=f[y];v[0]=y,v[1]=p[y]}f.sort(Mf);for(let y=0;y<8;y++)y<u&&f[y][1]?(l[y][0]=f[y][0],l[y][1]=f[y][1]):(l[y][0]=Number.MAX_SAFE_INTEGER,l[y][1]=0);l.sort(bf);let _=h.morphAttributes.position,S=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=l[y],C=v[0],L=v[1];C!==Number.MAX_SAFE_INTEGER&&L?(_&&h.getAttribute("morphTarget"+y)!==_[C]&&h.setAttribute("morphTarget"+y,_[C]),S&&h.getAttribute("morphNormal"+y)!==S[C]&&h.setAttribute("morphNormal"+y,S[C]),r[y]=L,m+=L):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),S&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),r[y]=0)}let E=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",E),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function Ef(n,e,t,i){let r=new WeakMap;function a(s){let l=s.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(s){let l=i.render.frame,c=s.geometry,h=e.get(s,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==l&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,l))),s.isSkinnedMesh){let d=s.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h},dispose:function(){r=new WeakMap}}}var No=class extends Ui{constructor(e,t,i,r,a,s,l,c,h,d){if((d=d!==void 0?d:xr)!==xr&&d!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===xr&&(i=qn),i===void 0&&d===la&&(i=_r),super(null,r,a,s,l,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Ti,this.minFilter=c!==void 0?c:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tp=new Ui,ip=new No(1,1);ip.compareFunction=515;var np=new Lo,rp=new Tc,ap=new Oo,nu=[],ru=[],au=new Float32Array(16),su=new Float32Array(9),ou=new Float32Array(4);function wa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=nu[r];if(a===void 0&&(a=new Float32Array(r),nu[r]=a),e!==0){i.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,n[s].toArray(a,l)}return a}function li(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ci(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $o(n,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;n.uniform2fv(this.addr,e),ci(t,e)}}function Af(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(li(t,e))return;n.uniform3fv(this.addr,e),ci(t,e)}}function Rf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;n.uniform4fv(this.addr,e),ci(t,e)}}function Cf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(li(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ci(t,e)}else{if(li(t,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),ci(t,i)}}function Pf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(li(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ci(t,e)}else{if(li(t,i))return;su.set(i),n.uniformMatrix3fv(this.addr,!1,su),ci(t,i)}}function Lf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(li(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ci(t,e)}else{if(li(t,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),ci(t,i)}}function If(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;n.uniform2iv(this.addr,e),ci(t,e)}}function Df(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(li(t,e))return;n.uniform3iv(this.addr,e),ci(t,e)}}function Of(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;n.uniform4iv(this.addr,e),ci(t,e)}}function Nf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;n.uniform2uiv(this.addr,e),ci(t,e)}}function Ff(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(li(t,e))return;n.uniform3uiv(this.addr,e),ci(t,e)}}function Hf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;n.uniform4uiv(this.addr,e),ci(t,e)}}function zf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?ip:tp;t.setTexture2D(e||a,r)}function kf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rp,r)}function Gf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ap,r)}function Vf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||np,r)}function Wf(n,e){n.uniform1fv(this.addr,e)}function Xf(n,e){let t=wa(e,this.size,2);n.uniform2fv(this.addr,t)}function jf(n,e){let t=wa(e,this.size,3);n.uniform3fv(this.addr,t)}function Yf(n,e){let t=wa(e,this.size,4);n.uniform4fv(this.addr,t)}function qf(n,e){let t=wa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zf(n,e){let t=wa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jf(n,e){let t=wa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kf(n,e){n.uniform1iv(this.addr,e)}function Qf(n,e){n.uniform2iv(this.addr,e)}function $f(n,e){n.uniform3iv(this.addr,e)}function e0(n,e){n.uniform4iv(this.addr,e)}function t0(n,e){n.uniform1uiv(this.addr,e)}function i0(n,e){n.uniform2uiv(this.addr,e)}function n0(n,e){n.uniform3uiv(this.addr,e)}function r0(n,e){n.uniform4uiv(this.addr,e)}function a0(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);li(i,a)||(n.uniform1iv(this.addr,a),ci(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||tp,a[s])}function s0(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);li(i,a)||(n.uniform1iv(this.addr,a),ci(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||rp,a[s])}function o0(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);li(i,a)||(n.uniform1iv(this.addr,a),ci(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||ap,a[s])}function l0(n,e,t){let i=this.cache,r=e.length,a=$o(t,r);li(i,a)||(n.uniform1iv(this.addr,a),ci(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||np,a[s])}var Cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return wf;case 35664:return Tf;case 35665:return Af;case 35666:return Rf;case 35674:return Cf;case 35675:return Pf;case 35676:return Lf;case 5124:case 35670:return If;case 35667:case 35671:return Uf;case 35668:case 35672:return Df;case 35669:case 35673:return Of;case 5125:return Nf;case 36294:return Bf;case 36295:return Ff;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return kf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Vf}})(t.type)}},Pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Wf;case 35664:return Xf;case 35665:return jf;case 35666:return Yf;case 35674:return qf;case 35675:return Zf;case 35676:return Jf;case 5124:case 35670:return Kf;case 35667:case 35671:return Qf;case 35668:case 35672:return $f;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return i0;case 36295:return n0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}})(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function lu(n,e){n.seq.push(e),n.map[e.id]=e}function c0(n,e,t){let i=n.name,r=i.length;for(sc.lastIndex=0;;){let a=sc.exec(i),s=sc.lastIndex,l=a[1],c=a[2]==="]",h=a[3];if(c&&(l|=0),h===void 0||h==="["&&s+2===r){lu(t,h===void 0?new Cc(l,n,e):new Pc(l,n,e));break}{let d=t.map[l];d===void 0&&(d=new Lc(l),lu(t,d)),t=d}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);c0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function cu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var h0=37297,d0=0;function hu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(l,c){let h=l.split(`
`),d=[],p=Math.max(c-6,0),u=Math.min(c+6,h.length);for(let f=p;f<u;f++){let _=f+1;d.push(`${_===c?">":" "} ${_}: ${h[f]}`)}return d.join(`
`)})(n.getShaderSource(e),s)}return r}function u0(n,e){let t=(function(i){let r=Wt.getPrimaries(Wt.workingColorSpace),a=Wt.getPrimaries(i),s;switch(r===a?s="":r===wo&&a===Eo?s="LinearDisplayP3ToLinearSRGB":r===Eo&&a===wo&&(s="LinearSRGBToLinearDisplayP3"),i){case Dn:case Qo:return[s,"LinearTransferOETF"];case Jt:case Mh:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function p0(n,e){let t;switch(e){case Hp:t="Linear";break;case xh:t="Reinhard";break;case zp:t="OptimizedCineon";break;case kp:t="ACESFilmic";break;case Vp:t="AgX";break;case Gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Zr(n){return n!==""}function du(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(f0,g0)}var m0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function g0(n,e){let t=Mt[e];if(t===void 0){let i=m0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ic(t)}var v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(v0,y0)}function y0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function fu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,c=(function(G){let $="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===Hu?$="SHADOWMAP_TYPE_PCF":G.shadowMapType===Np?$="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===Ln&&($="SHADOWMAP_TYPE_VSM"),$})(t),h=(function(G){let $="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case aa:case sa:$="ENVMAP_TYPE_CUBE";break;case Ko:$="ENVMAP_TYPE_CUBE_UV"}return $})(t),d=(function(G){let $="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===sa&&($="ENVMAP_MODE_REFRACTION"),$})(t),p=(function(G){let $="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case ku:$="ENVMAP_BLENDING_MULTIPLY";break;case Bp:$="ENVMAP_BLENDING_MIX";break;case Fp:$="ENVMAP_BLENDING_ADD"}return $})(t),u=(function(G){let $=G.envMapCubeUVHeight;if($===null)return null;let se=Math.log2($)-2,Ce=1/$;return{texelWidth:1/(3*Math.max(Math.pow(2,se),112)),texelHeight:Ce,maxMip:se}})(t),f=t.isWebGL2?"":(function(G){return[G.extensionDerivatives||G.envMapCubeUVHeight||G.bumpMap||G.normalMapTangentSpace||G.clearcoatNormalMap||G.flatShading||G.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(G.extensionFragDepth||G.logarithmicDepthBuffer)&&G.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",G.extensionDrawBuffers&&G.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(G.extensionShaderTextureLOD||G.envMap||G.transmission)&&G.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zr).join(`
`)})(t),_=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zr).join(`
`)})(t),S=(function(G){let $=[];for(let se in G){let Ce=G[se];Ce!==!1&&$.push("#define "+se+" "+Ce)}return $.join(`
`)})(a),m=r.createProgram(),E,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Zr).join(`
`),E.length>0&&(E+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Zr).join(`
`),y.length>0&&(y+=`
`)):(E=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),y=[f,fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Kn?p0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,u0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),s=Ic(s),s=du(s,t),s=uu(s,t),l=Ic(l),l=du(l,t),l=uu(l,t),s=pu(s),l=pu(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,E=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let C=v+E+s,L=v+y+l,P=cu(r,r.VERTEX_SHADER,C),H=cu(r,r.FRAGMENT_SHADER,L);function q(G){if(n.debug.checkShaderErrors){let $=r.getProgramInfoLog(m).trim(),se=r.getShaderInfoLog(P).trim(),Ce=r.getShaderInfoLog(H).trim(),Fe=!0,xe=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Fe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,P,H);else{let ve=hu(r,P,"vertex"),we=hu(r,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+ve+`
`+we)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):se!==""&&Ce!==""||(xe=!1);xe&&(G.diagnostics={runnable:Fe,programLog:$,vertexShader:{log:se,prefix:E},fragmentShader:{log:Ce,prefix:y}})}r.deleteShader(P),r.deleteShader(H),W=new ra(r,m),Q=(function($,se){let Ce={},Fe=$.getProgramParameter(se,$.ACTIVE_ATTRIBUTES);for(let xe=0;xe<Fe;xe++){let ve=$.getActiveAttrib(se,xe),we=ve.name,ee=1;ve.type===$.FLOAT_MAT2&&(ee=2),ve.type===$.FLOAT_MAT3&&(ee=3),ve.type===$.FLOAT_MAT4&&(ee=4),Ce[we]={type:ve.type,location:$.getAttribLocation(se,we),locationSize:ee}}return Ce})(r,m)}let W,Q;r.attachShader(m,P),r.attachShader(m,H),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return W===void 0&&q(this),W},this.getAttributes=function(){return Q===void 0&&q(this),Q};let oe=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return oe===!1&&(oe=r.getProgramParameter(m,h0)),oe},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=H,this}var x0=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dc(e),t.set(e,i)),i}},Dc=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};function b0(n,e,t,i,r,a,s){let l=new Io,c=new Uc,h=[],d=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,E,y,v,C){let L=v.fog,P=C.geometry,H=m.isMeshStandardMaterial?v.environment:null,q=(m.isMeshStandardMaterial?t:e).get(m.envMap||H),W=q&&q.mapping===Ko?q.image.height:null,Q=_[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let oe=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=oe!==void 0?oe.length:0,$,se,Ce,Fe,xe=0;if(P.morphAttributes.position!==void 0&&(xe=1),P.morphAttributes.normal!==void 0&&(xe=2),P.morphAttributes.color!==void 0&&(xe=3),Q){let ui=mn[Q];$=ui.vertexShader,se=ui.fragmentShader}else $=m.vertexShader,se=m.fragmentShader,c.update(m),Ce=c.getVertexShaderID(m),Fe=c.getFragmentShaderID(m);let ve=n.getRenderTarget(),we=C.isInstancedMesh===!0,ee=C.isBatchedMesh===!0,pe=!!m.map,ke=!!m.matcap,F=!!q,B=!!m.aoMap,Y=!!m.lightMap,le=!!m.bumpMap,X=!!m.normalMap,ce=!!m.displacementMap,Z=!!m.emissiveMap,K=!!m.metalnessMap,re=!!m.roughnessMap,be=m.anisotropy>0,Ee=m.clearcoat>0,O=m.iridescence>0,Me=m.sheen>0,ie=m.transmission>0,ne=be&&!!m.anisotropyMap,De=Ee&&!!m.clearcoatMap,Xe=Ee&&!!m.clearcoatNormalMap,We=Ee&&!!m.clearcoatRoughnessMap,qe=O&&!!m.iridescenceMap,ht=O&&!!m.iridescenceThicknessMap,tt=Me&&!!m.sheenColorMap,et=Me&&!!m.sheenRoughnessMap,gt=!!m.specularMap,zt=!!m.specularColorMap,ot=!!m.specularIntensityMap,yt=ie&&!!m.transmissionMap,St=ie&&!!m.thicknessMap,nr=!!m.gradientMap,on=!!m.alphaMap,rr=m.alphaTest>0,Si=!!m.alphaHash,yi=!!m.extensions,Mn=!!P.attributes.uv1,ye=!!P.attributes.uv2,Bn=!!P.attributes.uv3,ln=Kn;return m.toneMapped&&(ve!==null&&ve.isXRRenderTarget!==!0||(ln=n.toneMapping)),{isWebGL2:d,shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:se,defines:m.defines,customVertexShaderID:Ce,customFragmentShaderID:Fe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ee,instancing:we,instancingColor:we&&C.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Dn,map:pe,matcap:ke,envMap:F,envMapMode:F&&q.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:Y,bumpMap:le,normalMap:X,displacementMap:u&&ce,emissiveMap:Z,normalMapObjectSpace:X&&m.normalMapType===1,normalMapTangentSpace:X&&m.normalMapType===0,metalnessMap:K,roughnessMap:re,anisotropy:be,anisotropyMap:ne,clearcoat:Ee,clearcoatMap:De,clearcoatNormalMap:Xe,clearcoatRoughnessMap:We,iridescence:O,iridescenceMap:qe,iridescenceThicknessMap:ht,sheen:Me,sheenColorMap:tt,sheenRoughnessMap:et,specularMap:gt,specularColorMap:zt,specularIntensityMap:ot,transmission:ie,transmissionMap:yt,thicknessMap:St,gradientMap:nr,opaque:m.transparent===!1&&m.blending===1,alphaMap:on,alphaTest:rr,alphaHash:Si,combine:m.combine,mapUv:pe&&S(m.map.channel),aoMapUv:B&&S(m.aoMap.channel),lightMapUv:Y&&S(m.lightMap.channel),bumpMapUv:le&&S(m.bumpMap.channel),normalMapUv:X&&S(m.normalMap.channel),displacementMapUv:ce&&S(m.displacementMap.channel),emissiveMapUv:Z&&S(m.emissiveMap.channel),metalnessMapUv:K&&S(m.metalnessMap.channel),roughnessMapUv:re&&S(m.roughnessMap.channel),anisotropyMapUv:ne&&S(m.anisotropyMap.channel),clearcoatMapUv:De&&S(m.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&S(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&S(m.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&S(m.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&S(m.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&S(m.sheenColorMap.channel),sheenRoughnessMapUv:et&&S(m.sheenRoughnessMap.channel),specularMapUv:gt&&S(m.specularMap.channel),specularColorMapUv:zt&&S(m.specularColorMap.channel),specularIntensityMapUv:ot&&S(m.specularIntensityMap.channel),transmissionMapUv:yt&&S(m.transmissionMap.channel),thicknessMapUv:St&&S(m.thicknessMap.channel),alphaMapUv:on&&S(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(X||be),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:Mn,vertexUv2s:ye,vertexUv3s:Bn,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(pe||on),fog:!!L,useFog:m.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:C.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:ln,useLegacyLights:n._useLegacyLights,decodeVideoTexture:pe&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===Zt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Mi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:yi&&m.extensions.derivatives===!0,extensionFragDepth:yi&&m.extensions.fragDepth===!0,extensionDrawBuffers:yi&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:yi&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yi&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)E.push(y),E.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)})(E,m),(function(y,v){l.disableAll(),v.isWebGL2&&l.enable(0),v.supportsVertexTextures&&l.enable(1),v.instancing&&l.enable(2),v.instancingColor&&l.enable(3),v.matcap&&l.enable(4),v.envMap&&l.enable(5),v.normalMapObjectSpace&&l.enable(6),v.normalMapTangentSpace&&l.enable(7),v.clearcoat&&l.enable(8),v.iridescence&&l.enable(9),v.alphaTest&&l.enable(10),v.vertexColors&&l.enable(11),v.vertexAlphas&&l.enable(12),v.vertexUv1s&&l.enable(13),v.vertexUv2s&&l.enable(14),v.vertexUv3s&&l.enable(15),v.vertexTangents&&l.enable(16),v.anisotropy&&l.enable(17),v.alphaHash&&l.enable(18),v.batching&&l.enable(19),y.push(l.mask),l.disableAll(),v.fog&&l.enable(0),v.useFog&&l.enable(1),v.flatShading&&l.enable(2),v.logarithmicDepthBuffer&&l.enable(3),v.skinning&&l.enable(4),v.morphTargets&&l.enable(5),v.morphNormals&&l.enable(6),v.morphColors&&l.enable(7),v.premultipliedAlpha&&l.enable(8),v.shadowMapEnabled&&l.enable(9),v.useLegacyLights&&l.enable(10),v.doubleSided&&l.enable(11),v.flipSided&&l.enable(12),v.useDepthPacking&&l.enable(13),v.dithering&&l.enable(14),v.transmission&&l.enable(15),v.sheen&&l.enable(16),v.opaque&&l.enable(17),v.pointsUvs&&l.enable(18),v.decodeVideoTexture&&l.enable(19),y.push(l.mask)})(E,m),E.push(n.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()},getUniforms:function(m){let E=_[m.type],y;if(E){let v=mn[E];y=Ea.clone(v.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,E){let y;for(let v=0,C=h.length;v<C;v++){let L=h[v];if(L.cacheKey===E){y=L,++y.usedTimes;break}}return y===void 0&&(y=new _0(n,E,m,a),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let E=h.indexOf(m);h[E]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function M0(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function S0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gu(){let n=[],e=0,t=[],i=[],r=[];function a(s,l,c,h,d,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:l,material:c,groupOrder:h,renderOrder:s.renderOrder,z:d,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=l,u.material=c,u.groupOrder=h,u.renderOrder=s.renderOrder,u.z=d,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,l,c,h,d,p){let u=a(s,l,c,h,d,p);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,l,c,h,d,p){let u=a(s,l,c,h,d,p);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,l=n.length;s<l;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,l){t.length>1&&t.sort(s||S0),i.length>1&&i.sort(l||mu),r.length>1&&r.sort(l||mu)}}}function E0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new gu,n.set(e,[r])):t>=i.length?(r=new gu,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function w0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Je};break;case"SpotLight":t={position:new N,direction:new N,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new N,halfWidth:new N,halfHeight:new N}}return n[e.id]=t,t}}}var T0=0;function A0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function R0(n,e){let t=new w0,i=(function(){let c={};return{get:function(h){if(c[h.id]!==void 0)return c[h.id];let d;switch(h.type){case"DirectionalLight":case"SpotLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3}}return c[h.id]=d,d}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new N);let a=new N,s=new wt,l=new wt;return{setup:function(c,h){let d=0,p=0,u=0;for(let Q=0;Q<9;Q++)r.probe[Q].set(0,0,0);let f=0,_=0,S=0,m=0,E=0,y=0,v=0,C=0,L=0,P=0,H=0;c.sort(A0);let q=h===!0?Math.PI:1;for(let Q=0,oe=c.length;Q<oe;Q++){let G=c[Q],$=G.color,se=G.intensity,Ce=G.distance,Fe=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)d+=$.r*se*q,p+=$.g*se*q,u+=$.b*se*q;else if(G.isLightProbe){for(let xe=0;xe<9;xe++)r.probe[xe].addScaledVector(G.sh.coefficients[xe],se);H++}else if(G.isDirectionalLight){let xe=t.get(G);if(xe.color.copy(G.color).multiplyScalar(G.intensity*q),G.castShadow){let ve=G.shadow,we=i.get(G);we.shadowBias=ve.bias,we.shadowNormalBias=ve.normalBias,we.shadowRadius=ve.radius,we.shadowMapSize=ve.mapSize,r.directionalShadow[f]=we,r.directionalShadowMap[f]=Fe,r.directionalShadowMatrix[f]=G.shadow.matrix,y++}r.directional[f]=xe,f++}else if(G.isSpotLight){let xe=t.get(G);xe.position.setFromMatrixPosition(G.matrixWorld),xe.color.copy($).multiplyScalar(se*q),xe.distance=Ce,xe.coneCos=Math.cos(G.angle),xe.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),xe.decay=G.decay,r.spot[S]=xe;let ve=G.shadow;if(G.map&&(r.spotLightMap[L]=G.map,L++,ve.updateMatrices(G),G.castShadow&&P++),r.spotLightMatrix[S]=ve.matrix,G.castShadow){let we=i.get(G);we.shadowBias=ve.bias,we.shadowNormalBias=ve.normalBias,we.shadowRadius=ve.radius,we.shadowMapSize=ve.mapSize,r.spotShadow[S]=we,r.spotShadowMap[S]=Fe,C++}S++}else if(G.isRectAreaLight){let xe=t.get(G);xe.color.copy($).multiplyScalar(se),xe.halfWidth.set(.5*G.width,0,0),xe.halfHeight.set(0,.5*G.height,0),r.rectArea[m]=xe,m++}else if(G.isPointLight){let xe=t.get(G);if(xe.color.copy(G.color).multiplyScalar(G.intensity*q),xe.distance=G.distance,xe.decay=G.decay,G.castShadow){let ve=G.shadow,we=i.get(G);we.shadowBias=ve.bias,we.shadowNormalBias=ve.normalBias,we.shadowRadius=ve.radius,we.shadowMapSize=ve.mapSize,we.shadowCameraNear=ve.camera.near,we.shadowCameraFar=ve.camera.far,r.pointShadow[_]=we,r.pointShadowMap[_]=Fe,r.pointShadowMatrix[_]=G.shadow.matrix,v++}r.point[_]=xe,_++}else if(G.isHemisphereLight){let xe=t.get(G);xe.skyColor.copy(G.color).multiplyScalar(se*q),xe.groundColor.copy(G.groundColor).multiplyScalar(se*q),r.hemi[E]=xe,E++}}m>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_FLOAT_1,r.rectAreaLTC2=Ye.LTC_FLOAT_2):(r.rectAreaLTC1=Ye.LTC_HALF_1,r.rectAreaLTC2=Ye.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_FLOAT_1,r.rectAreaLTC2=Ye.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_HALF_1,r.rectAreaLTC2=Ye.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=u;let W=r.hash;W.directionalLength===f&&W.pointLength===_&&W.spotLength===S&&W.rectAreaLength===m&&W.hemiLength===E&&W.numDirectionalShadows===y&&W.numPointShadows===v&&W.numSpotShadows===C&&W.numSpotMaps===L&&W.numLightProbes===H||(r.directional.length=f,r.spot.length=S,r.rectArea.length=m,r.point.length=_,r.hemi.length=E,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=C+L-P,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=H,W.directionalLength=f,W.pointLength=_,W.spotLength=S,W.rectAreaLength=m,W.hemiLength=E,W.numDirectionalShadows=y,W.numPointShadows=v,W.numSpotShadows=C,W.numSpotMaps=L,W.numLightProbes=H,r.version=T0++)},setupView:function(c,h){let d=0,p=0,u=0,f=0,_=0,S=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let y=c[m];if(y.isDirectionalLight){let v=r.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(S),d++}else if(y.isSpotLight){let v=r.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(S),v.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(S),u++}else if(y.isRectAreaLight){let v=r.rectArea[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(S),l.identity(),s.copy(y.matrixWorld),s.premultiply(S),l.extractRotation(s),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(l),v.halfHeight.applyMatrix4(l),f++}else if(y.isPointLight){let v=r.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(S),p++}else if(y.isHemisphereLight){let v=r.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(S),_++}}},state:r}}function vu(n,e){let t=new R0(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function C0(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new vu(n,e),t.set(i,[s])):r>=a.length?(s=new vu(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Oc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function P0(n,e,t){let i=new fa,r=new Ue,a=new Ue,s=new Ft,l=new Oc({depthPacking:3201}),c=new Nc,h={},d=t.maxTextureSize,p={[$n]:Mi,[Mi]:$n,2:2},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new mt;_.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ft(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let E=this.type;function y(P,H){let q=e.update(S);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ri(r.x,r.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(H,null,q,u,S,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(H,null,q,f,S,null)}function v(P,H,q,W){let Q=null,oe=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(oe!==void 0)Q=oe;else if(Q=q.isPointLight===!0?c:l,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){let G=Q.uuid,$=H.uuid,se=h[G];se===void 0&&(se={},h[G]=se);let Ce=se[$];Ce===void 0&&(Ce=Q.clone(),se[$]=Ce,H.addEventListener("dispose",L)),Q=Ce}return Q.visible=H.visible,Q.wireframe=H.wireframe,Q.side=W===Ln?H.shadowSide!==null?H.shadowSide:H.side:H.shadowSide!==null?H.shadowSide:p[H.side],Q.alphaMap=H.alphaMap,Q.alphaTest=H.alphaTest,Q.map=H.map,Q.clipShadows=H.clipShadows,Q.clippingPlanes=H.clippingPlanes,Q.clipIntersection=H.clipIntersection,Q.displacementMap=H.displacementMap,Q.displacementScale=H.displacementScale,Q.displacementBias=H.displacementBias,Q.wireframeLinewidth=H.wireframeLinewidth,Q.linewidth=H.linewidth,q.isPointLight===!0&&Q.isMeshDistanceMaterial===!0&&(n.properties.get(Q).light=q),Q}function C(P,H,q,W,Q){if(P.visible===!1)return;if(P.layers.test(H.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Q===Ln)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);let G=e.update(P),$=P.material;if(Array.isArray($)){let se=G.groups;for(let Ce=0,Fe=se.length;Ce<Fe;Ce++){let xe=se[Ce],ve=$[xe.materialIndex];if(ve&&ve.visible){let we=v(P,ve,W,Q);P.onBeforeShadow(n,P,H,q,G,we,xe),n.renderBufferDirect(q,null,G,we,P,xe),P.onAfterShadow(n,P,H,q,G,we,xe)}}}else if($.visible){let se=v(P,$,W,Q);P.onBeforeShadow(n,P,H,q,G,se,null),n.renderBufferDirect(q,null,G,se,P,null),P.onAfterShadow(n,P,H,q,G,se,null)}}let oe=P.children;for(let G=0,$=oe.length;G<$;G++)C(oe[G],H,q,W,Q)}function L(P){P.target.removeEventListener("dispose",L);for(let H in h){let q=h[H],W=P.target.uuid;W in q&&(q[W].dispose(),delete q[W])}}this.render=function(P,H,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let W=n.getRenderTarget(),Q=n.getActiveCubeFace(),oe=n.getActiveMipmapLevel(),G=n.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let $=E!==Ln&&this.type===Ln,se=E===Ln&&this.type!==Ln;for(let Ce=0,Fe=P.length;Ce<Fe;Ce++){let xe=P[Ce],ve=xe.shadow;if(ve===void 0){console.warn("THREE.WebGLShadowMap:",xe,"has no shadow.");continue}if(ve.autoUpdate===!1&&ve.needsUpdate===!1)continue;r.copy(ve.mapSize);let we=ve.getFrameExtents();if(r.multiply(we),a.copy(ve.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/we.x),r.x=a.x*we.x,ve.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/we.y),r.y=a.y*we.y,ve.mapSize.y=a.y)),ve.map===null||$===!0||se===!0){let pe=this.type!==Ln?{minFilter:Ti,magFilter:Ti}:{};ve.map!==null&&ve.map.dispose(),ve.map=new Ri(r.x,r.y,pe),ve.map.texture.name=xe.name+".shadowMap",ve.camera.updateProjectionMatrix()}n.setRenderTarget(ve.map),n.clear();let ee=ve.getViewportCount();for(let pe=0;pe<ee;pe++){let ke=ve.getViewport(pe);s.set(a.x*ke.x,a.y*ke.y,a.x*ke.z,a.y*ke.w),G.viewport(s),ve.updateMatrices(xe,pe),i=ve.getFrustum(),C(H,q,ve.camera,xe,this.type)}ve.isPointLightShadow!==!0&&this.type===Ln&&y(ve,q),ve.needsUpdate=!1}E=this.type,m.needsUpdate=!1,n.setRenderTarget(W,Q,oe)}}function L0(n,e,t){let i=t.isWebGL2,r=new function(){let O=!1,Me=new Ft,ie=null,ne=new Ft(0,0,0,0);return{setMask:function(De){ie===De||O||(n.colorMask(De,De,De,De),ie=De)},setLocked:function(De){O=De},setClear:function(De,Xe,We,qe,ht){ht===!0&&(De*=qe,Xe*=qe,We*=qe),Me.set(De,Xe,We,qe),ne.equals(Me)===!1&&(n.clearColor(De,Xe,We,qe),ne.copy(Me))},reset:function(){O=!1,ie=null,ne.set(-1,0,0,0)}}},a=new function(){let O=!1,Me=null,ie=null,ne=null;return{setTest:function(De){De?le(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(De){Me===De||O||(n.depthMask(De),Me=De)},setFunc:function(De){if(ie!==De){switch(De){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}ie=De}},setLocked:function(De){O=De},setClear:function(De){ne!==De&&(n.clearDepth(De),ne=De)},reset:function(){O=!1,Me=null,ie=null,ne=null}}},s=new function(){let O=!1,Me=null,ie=null,ne=null,De=null,Xe=null,We=null,qe=null,ht=null;return{setTest:function(tt){O||(tt?le(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(tt){Me===tt||O||(n.stencilMask(tt),Me=tt)},setFunc:function(tt,et,gt){ie===tt&&ne===et&&De===gt||(n.stencilFunc(tt,et,gt),ie=tt,ne=et,De=gt)},setOp:function(tt,et,gt){Xe===tt&&We===et&&qe===gt||(n.stencilOp(tt,et,gt),Xe=tt,We=et,qe=gt)},setLocked:function(tt){O=tt},setClear:function(tt){ht!==tt&&(n.clearStencil(tt),ht=tt)},reset:function(){O=!1,Me=null,ie=null,ne=null,De=null,Xe=null,We=null,qe=null,ht=null}}},l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,u=[],f=null,_=!1,S=null,m=null,E=null,y=null,v=null,C=null,L=null,P=new Je(0,0,0),H=0,q=!1,W=null,Q=null,oe=null,G=null,$=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Ce=!1,Fe=0,xe=n.getParameter(n.VERSION);xe.indexOf("WebGL")!==-1?(Fe=parseFloat(/^WebGL (\d)/.exec(xe)[1]),Ce=Fe>=1):xe.indexOf("OpenGL ES")!==-1&&(Fe=parseFloat(/^OpenGL ES (\d)/.exec(xe)[1]),Ce=Fe>=2);let ve=null,we={},ee=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),ke=new Ft().fromArray(ee),F=new Ft().fromArray(pe);function B(O,Me,ie,ne){let De=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(O,Xe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ie;We++)!i||O!==n.TEXTURE_3D&&O!==n.TEXTURE_2D_ARRAY?n.texImage2D(Me+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage3D(Me,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,De);return Xe}let Y={};function le(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function X(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}Y[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Y[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),le(n.DEPTH_TEST),a.setFunc(3),re(!1),be(1),le(n.CULL_FACE),K(0);let ce={[mr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)ce[103]=n.MIN,ce[104]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(ce[103]=O.MIN_EXT,ce[104]=O.MAX_EXT)}let Z={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[gc]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function K(O,Me,ie,ne,De,Xe,We,qe,ht,tt){if(O!==0){if(_===!1&&(le(n.BLEND),_=!0),O===5)De=De||Me,Xe=Xe||ie,We=We||ne,Me===m&&De===v||(n.blendEquationSeparate(ce[Me],ce[De]),m=Me,v=De),ie===E&&ne===y&&Xe===C&&We===L||(n.blendFuncSeparate(Z[ie],Z[ne],Z[Xe],Z[We]),E=ie,y=ne,C=Xe,L=We),qe.equals(P)!==!1&&ht===H||(n.blendColor(qe.r,qe.g,qe.b,ht),P.copy(qe),H=ht),S=O,q=!1;else if(O!==S||tt!==q){if(m===mr&&v===mr||(n.blendEquation(n.FUNC_ADD),m=mr,v=mr),tt)switch(O){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}else switch(O){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}E=null,y=null,C=null,L=null,P.set(0,0,0),H=0,S=O,q=tt}}else _===!0&&(X(n.BLEND),_=!1)}function re(O){W!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),W=O)}function be(O){O!==0?(le(n.CULL_FACE),O!==Q&&(O===1?n.cullFace(n.BACK):O===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),Q=O}function Ee(O,Me,ie){O?(le(n.POLYGON_OFFSET_FILL),G===Me&&$===ie||(n.polygonOffset(Me,ie),G=Me,$=ie)):X(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:le,disable:X,bindFramebuffer:function(O,Me){return d[O]!==Me&&(n.bindFramebuffer(O,Me),d[O]=Me,i&&(O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me)),!0)},drawBuffers:function(O,Me){let ie=u,ne=!1;if(O)if(ie=p.get(Me),ie===void 0&&(ie=[],p.set(Me,ie)),O.isWebGLMultipleRenderTargets){let De=O.texture;if(ie.length!==De.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,We=De.length;Xe<We;Xe++)ie[Xe]=n.COLOR_ATTACHMENT0+Xe;ie.length=De.length,ne=!0}}else ie[0]!==n.COLOR_ATTACHMENT0&&(ie[0]=n.COLOR_ATTACHMENT0,ne=!0);else ie[0]!==n.BACK&&(ie[0]=n.BACK,ne=!0);ne&&(t.isWebGL2?n.drawBuffers(ie):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ie))},useProgram:function(O){return f!==O&&(n.useProgram(O),f=O,!0)},setBlending:K,setMaterial:function(O,Me){O.side===2?X(n.CULL_FACE):le(n.CULL_FACE);let ie=O.side===Mi;Me&&(ie=!ie),re(ie),O.blending===1&&O.transparent===!1?K(0):K(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ne=O.stencilWrite;s.setTest(ne),ne&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ee(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:be,setLineWidth:function(O){O!==oe&&(Ce&&n.lineWidth(O),oe=O)},setPolygonOffset:Ee,setScissorTest:function(O){O?le(n.SCISSOR_TEST):X(n.SCISSOR_TEST)},activeTexture:function(O){O===void 0&&(O=n.TEXTURE0+se-1),ve!==O&&(n.activeTexture(O),ve=O)},bindTexture:function(O,Me,ie){ie===void 0&&(ie=ve===null?n.TEXTURE0+se-1:ve);let ne=we[ie];ne===void 0&&(ne={type:void 0,texture:void 0},we[ie]=ne),ne.type===O&&ne.texture===Me||(ve!==ie&&(n.activeTexture(ie),ve=ie),n.bindTexture(O,Me||Y[O]),ne.type=O,ne.texture=Me)},unbindTexture:function(){let O=we[ve];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},updateUBOMapping:function(O,Me){let ie=c.get(Me);ie===void 0&&(ie=new WeakMap,c.set(Me,ie));let ne=ie.get(O);ne===void 0&&(ne=n.getUniformBlockIndex(Me,O.name),ie.set(O,ne))},uniformBlockBinding:function(O,Me){let ie=c.get(Me).get(O);l.get(Me)!==ie&&(n.uniformBlockBinding(Me,ie,O.__bindingPointIndex),l.set(Me,ie))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},scissor:function(O){ke.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ke.copy(O))},viewport:function(O){F.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),F.copy(O))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ve=null,we={},d={},p=new WeakMap,u=[],f=null,_=!1,S=null,m=null,E=null,y=null,v=null,C=null,L=null,P=new Je(0,0,0),H=0,q=!1,W=null,Q=null,oe=null,G=null,$=null,ke.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function I0(n,e,t,i,r,a,s){let l=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,B){return f?new OffscreenCanvas(F,B):Ro("canvas")}function S(F,B,Y,le){let X=1;if((F.width>le||F.height>le)&&(X=le/Math.max(F.width,F.height)),X<1||B===!0){if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let ce=B?Ao:Math.floor,Z=ce(X*F.width),K=ce(X*F.height);p===void 0&&(p=_(Z,K));let re=Y?_(Z,K):p;return re.width=Z,re.height=K,re.getContext("2d").drawImage(F,0,0,Z,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Z+"x"+K+")."),re}return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F}return F}function m(F){return Ec(F.width)&&Ec(F.height)}function E(F,B){return F.generateMipmaps&&B&&F.minFilter!==Ti&&F.minFilter!==Ai}function y(F){n.generateMipmap(F)}function v(F,B,Y,le,X=!1){if(l===!1)return B;if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ce=B;if(B===n.RED&&(Y===n.FLOAT&&(ce=n.R32F),Y===n.HALF_FLOAT&&(ce=n.R16F),Y===n.UNSIGNED_BYTE&&(ce=n.R8)),B===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ce=n.R8UI),Y===n.UNSIGNED_SHORT&&(ce=n.R16UI),Y===n.UNSIGNED_INT&&(ce=n.R32UI),Y===n.BYTE&&(ce=n.R8I),Y===n.SHORT&&(ce=n.R16I),Y===n.INT&&(ce=n.R32I)),B===n.RG&&(Y===n.FLOAT&&(ce=n.RG32F),Y===n.HALF_FLOAT&&(ce=n.RG16F),Y===n.UNSIGNED_BYTE&&(ce=n.RG8)),B===n.RGBA){let Z=X?So:Wt.getTransfer(le);Y===n.FLOAT&&(ce=n.RGBA32F),Y===n.HALF_FLOAT&&(ce=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ce=Z===Zt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return ce!==n.R16F&&ce!==n.R32F&&ce!==n.RG16F&&ce!==n.RG32F&&ce!==n.RGBA16F&&ce!==n.RGBA32F||e.get("EXT_color_buffer_float"),ce}function C(F,B,Y){return E(F,Y)===!0||F.isFramebufferTexture&&F.minFilter!==Ti&&F.minFilter!==Ai?Math.log2(Math.max(B.width,B.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?B.mipmaps.length:1}function L(F){return F===Ti||F===rd||F===Il?n.NEAREST:n.LINEAR}function P(F){let B=F.target;B.removeEventListener("dispose",P),(function(Y){let le=i.get(Y);if(le.__webglInit===void 0)return;let X=Y.source,ce=u.get(X);if(ce){let Z=ce[le.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&q(Y),Object.keys(ce).length===0&&u.delete(X)}i.remove(Y)})(B),B.isVideoTexture&&d.delete(B)}function H(F){let B=F.target;B.removeEventListener("dispose",H),(function(Y){let le=Y.texture,X=i.get(Y),ce=i.get(le);if(ce.__webglTexture!==void 0&&(n.deleteTexture(ce.__webglTexture),s.memory.textures--),Y.depthTexture&&Y.depthTexture.dispose(),Y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(X.__webglFramebuffer[Z]))for(let K=0;K<X.__webglFramebuffer[Z].length;K++)n.deleteFramebuffer(X.__webglFramebuffer[Z][K]);else n.deleteFramebuffer(X.__webglFramebuffer[Z]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[Z])}else{if(Array.isArray(X.__webglFramebuffer))for(let Z=0;Z<X.__webglFramebuffer.length;Z++)n.deleteFramebuffer(X.__webglFramebuffer[Z]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let Z=0;Z<X.__webglColorRenderbuffer.length;Z++)X.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[Z]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(Y.isWebGLMultipleRenderTargets)for(let Z=0,K=le.length;Z<K;Z++){let re=i.get(le[Z]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),s.memory.textures--),i.remove(le[Z])}i.remove(le),i.remove(Y)})(B)}function q(F){let B=i.get(F);n.deleteTexture(B.__webglTexture);let Y=F.source;delete u.get(Y)[B.__cacheKey],s.memory.textures--}let W=0;function Q(F,B){let Y=i.get(F);if(F.isVideoTexture&&(function(le){let X=s.render.frame;d.get(le)!==X&&(d.set(le,X),le.update())})(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let le=F.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(le.complete!==!1)return void Fe(Y,F,B);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+B)}let oe={[rs]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},G={[Ti]:n.NEAREST,[rd]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[Ai]:n.LINEAR,[Wp]:n.LINEAR_MIPMAP_NEAREST,[oa]:n.LINEAR_MIPMAP_LINEAR},$={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function se(F,B,Y){if(Y?(n.texParameteri(F,n.TEXTURE_WRAP_S,oe[B.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,oe[B.wrapT]),F!==n.TEXTURE_3D&&F!==n.TEXTURE_2D_ARRAY||n.texParameteri(F,n.TEXTURE_WRAP_R,oe[B.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,G[B.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,G[B.minFilter])):(n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),F!==n.TEXTURE_3D&&F!==n.TEXTURE_2D_ARRAY||n.texParameteri(F,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),B.wrapS===Un&&B.wrapT===Un||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(F,n.TEXTURE_MAG_FILTER,L(B.magFilter)),n.texParameteri(F,n.TEXTURE_MIN_FILTER,L(B.minFilter)),B.minFilter!==Ti&&B.minFilter!==Ai&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),B.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,$[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(B.magFilter===Ti||B.minFilter!==Il&&B.minFilter!==oa||B.type===Zn&&e.has("OES_texture_float_linear")===!1||l===!1&&B.type===nn&&e.has("OES_texture_half_float_linear")===!1)return;(B.anisotropy>1||i.get(B).__currentAnisotropy)&&(n.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,r.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy)}}function Ce(F,B){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,B.addEventListener("dispose",P));let le=B.source,X=u.get(le);X===void 0&&(X={},u.set(le,X));let ce=(function(Z){let K=[];return K.push(Z.wrapS),K.push(Z.wrapT),K.push(Z.wrapR||0),K.push(Z.magFilter),K.push(Z.minFilter),K.push(Z.anisotropy),K.push(Z.internalFormat),K.push(Z.format),K.push(Z.type),K.push(Z.generateMipmaps),K.push(Z.premultiplyAlpha),K.push(Z.flipY),K.push(Z.unpackAlignment),K.push(Z.colorSpace),K.join()})(B);if(ce!==F.__cacheKey){X[ce]===void 0&&(X[ce]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),X[ce].usedTimes++;let Z=X[F.__cacheKey];Z!==void 0&&(X[F.__cacheKey].usedTimes--,Z.usedTimes===0&&q(B)),F.__cacheKey=ce,F.__webglTexture=X[ce].texture}return Y}function Fe(F,B,Y){let le=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(le=n.TEXTURE_3D);let X=Ce(F,B),ce=B.source;t.bindTexture(le,F.__webglTexture,n.TEXTURE0+Y);let Z=i.get(ce);if(ce.version!==Z.__version||X===!0){t.activeTexture(n.TEXTURE0+Y);let K=Wt.getPrimaries(Wt.workingColorSpace),re=B.colorSpace===vn?null:Wt.getPrimaries(B.colorSpace),be=B.colorSpace===vn||K===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ee=(function(et){return!l&&(et.wrapS!==Un||et.wrapT!==Un||et.minFilter!==Ti&&et.minFilter!==Ai)})(B)&&m(B.image)===!1,O=S(B.image,Ee,!1,r.maxTextureSize);O=ke(B,O);let Me=m(O)||l,ie=a.convert(B.format,B.colorSpace),ne,De=a.convert(B.type),Xe=v(B.internalFormat,ie,De,B.colorSpace,B.isVideoTexture);se(le,B,Me);let We=B.mipmaps,qe=l&&B.isVideoTexture!==!0&&Xe!==Zu,ht=Z.__version===void 0||X===!0,tt=C(B,O,Me);if(B.isDepthTexture)Xe=n.DEPTH_COMPONENT,l?Xe=B.type===Zn?n.DEPTH_COMPONENT32F:B.type===qn?n.DEPTH_COMPONENT24:B.type===_r?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:B.type===Zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),B.format===xr&&Xe===n.DEPTH_COMPONENT&&B.type!==bh&&B.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),B.type=qn,De=a.convert(B.type)),B.format===la&&Xe===n.DEPTH_COMPONENT&&(Xe=n.DEPTH_STENCIL,B.type!==_r&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),B.type=_r,De=a.convert(B.type))),ht&&(qe?t.texStorage2D(n.TEXTURE_2D,1,Xe,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,Xe,O.width,O.height,0,ie,De,null));else if(B.isDataTexture)if(We.length>0&&Me){qe&&ht&&t.texStorage2D(n.TEXTURE_2D,tt,Xe,We[0].width,We[0].height);for(let et=0,gt=We.length;et<gt;et++)ne=We[et],qe?t.texSubImage2D(n.TEXTURE_2D,et,0,0,ne.width,ne.height,ie,De,ne.data):t.texImage2D(n.TEXTURE_2D,et,Xe,ne.width,ne.height,0,ie,De,ne.data);B.generateMipmaps=!1}else qe?(ht&&t.texStorage2D(n.TEXTURE_2D,tt,Xe,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,O.width,O.height,ie,De,O.data)):t.texImage2D(n.TEXTURE_2D,0,Xe,O.width,O.height,0,ie,De,O.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){qe&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Xe,We[0].width,We[0].height,O.depth);for(let et=0,gt=We.length;et<gt;et++)ne=We[et],B.format!==gn?ie!==null?qe?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ne.width,ne.height,O.depth,ie,ne.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Xe,ne.width,ne.height,O.depth,0,ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?t.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ne.width,ne.height,O.depth,ie,De,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,et,Xe,ne.width,ne.height,O.depth,0,ie,De,ne.data)}else{qe&&ht&&t.texStorage2D(n.TEXTURE_2D,tt,Xe,We[0].width,We[0].height);for(let et=0,gt=We.length;et<gt;et++)ne=We[et],B.format!==gn?ie!==null?qe?t.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,et,Xe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?t.texSubImage2D(n.TEXTURE_2D,et,0,0,ne.width,ne.height,ie,De,ne.data):t.texImage2D(n.TEXTURE_2D,et,Xe,ne.width,ne.height,0,ie,De,ne.data)}else if(B.isDataArrayTexture)qe?(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Xe,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ie,De,O.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,O.width,O.height,O.depth,0,ie,De,O.data);else if(B.isData3DTexture)qe?(ht&&t.texStorage3D(n.TEXTURE_3D,tt,Xe,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ie,De,O.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,O.width,O.height,O.depth,0,ie,De,O.data);else if(B.isFramebufferTexture){if(ht)if(qe)t.texStorage2D(n.TEXTURE_2D,tt,Xe,O.width,O.height);else{let et=O.width,gt=O.height;for(let zt=0;zt<tt;zt++)t.texImage2D(n.TEXTURE_2D,zt,Xe,et,gt,0,ie,De,null),et>>=1,gt>>=1}}else if(We.length>0&&Me){qe&&ht&&t.texStorage2D(n.TEXTURE_2D,tt,Xe,We[0].width,We[0].height);for(let et=0,gt=We.length;et<gt;et++)ne=We[et],qe?t.texSubImage2D(n.TEXTURE_2D,et,0,0,ie,De,ne):t.texImage2D(n.TEXTURE_2D,et,Xe,ie,De,ne);B.generateMipmaps=!1}else qe?(ht&&t.texStorage2D(n.TEXTURE_2D,tt,Xe,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,De,O)):t.texImage2D(n.TEXTURE_2D,0,Xe,ie,De,O);E(B,Me)&&y(le),Z.__version=ce.version,B.onUpdate&&B.onUpdate(B)}F.__version=B.version}function xe(F,B,Y,le,X,ce){let Z=a.convert(Y.format,Y.colorSpace),K=a.convert(Y.type),re=v(Y.internalFormat,Z,K,Y.colorSpace);if(!i.get(B).__hasExternalTextures){let be=Math.max(1,B.width>>ce),Ee=Math.max(1,B.height>>ce);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,ce,re,be,Ee,B.depth,0,Z,K,null):t.texImage2D(X,ce,re,be,Ee,0,Z,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),pe(B)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,X,i.get(Y).__webglTexture,0,ee(B)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,X,i.get(Y).__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(F,B,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),B.depthBuffer&&!B.stencilBuffer){let le=l===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Y||pe(B)){let X=B.depthTexture;X&&X.isDepthTexture&&(X.type===Zn?le=n.DEPTH_COMPONENT32F:X.type===qn&&(le=n.DEPTH_COMPONENT24));let ce=ee(B);pe(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,le,B.width,B.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,le,B.width,B.height)}else n.renderbufferStorage(n.RENDERBUFFER,le,B.width,B.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,F)}else if(B.depthBuffer&&B.stencilBuffer){let le=ee(B);Y&&pe(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,B.width,B.height):pe(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,F)}else{let le=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let X=0;X<le.length;X++){let ce=le[X],Z=a.convert(ce.format,ce.colorSpace),K=a.convert(ce.type),re=v(ce.internalFormat,Z,K,ce.colorSpace),be=ee(B);Y&&pe(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,re,B.width,B.height):pe(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,re,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,re,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(F){let B=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!B.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");(function(le,X){if(X&&X.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,le),!X.depthTexture||!X.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(X.depthTexture).__webglTexture&&X.depthTexture.image.width===X.width&&X.depthTexture.image.height===X.height||(X.depthTexture.image.width=X.width,X.depthTexture.image.height=X.height,X.depthTexture.needsUpdate=!0),Q(X.depthTexture,0);let ce=i.get(X.depthTexture).__webglTexture,Z=ee(X);if(X.depthTexture.format===xr)pe(X)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else{if(X.depthTexture.format!==la)throw new Error("Unknown depthTexture format");pe(X)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0)}})(B.__webglFramebuffer,F)}else if(Y){B.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[le]),B.__webglDepthbuffer[le]=n.createRenderbuffer(),ve(B.__webglDepthbuffer[le],F,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer=n.createRenderbuffer(),ve(B.__webglDepthbuffer,F,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(F){return Math.min(r.maxSamples,F.samples)}function pe(F){let B=i.get(F);return l&&F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function ke(F,B){let Y=F.colorSpace,le=F.format,X=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===Mc||Y!==Dn&&Y!==vn&&(Wt.getTransfer(Y)===Zt?l===!1?e.has("EXT_sRGB")===!0&&le===gn?(F.format=Mc,F.minFilter=Ai,F.generateMipmaps=!1):B=Co.sRGBToLinear(B):le===gn&&X===yr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),B}this.allocateTextureUnit=function(){let F=W;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),W+=1,F},this.resetTextureUnits=function(){W=0},this.setTexture2D=Q,this.setTexture2DArray=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?Fe(Y,F,B):t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+B)},this.setTexture3D=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?Fe(Y,F,B):t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+B)},this.setTextureCube=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?(function(le,X,ce){if(X.image.length!==6)return;let Z=Ce(le,X),K=X.source;t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture,n.TEXTURE0+ce);let re=i.get(K);if(K.version!==re.__version||Z===!0){t.activeTexture(n.TEXTURE0+ce);let be=Wt.getPrimaries(Wt.workingColorSpace),Ee=X.colorSpace===vn?null:Wt.getPrimaries(X.colorSpace),O=X.colorSpace===vn||be===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,X.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,X.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Me=X.isCompressedTexture||X.image[0].isCompressedTexture,ie=X.image[0]&&X.image[0].isDataTexture,ne=[];for(let ot=0;ot<6;ot++)ne[ot]=Me||ie?ie?X.image[ot].image:X.image[ot]:S(X.image[ot],!1,!0,r.maxCubemapSize),ne[ot]=ke(X,ne[ot]);let De=ne[0],Xe=m(De)||l,We=a.convert(X.format,X.colorSpace),qe=a.convert(X.type),ht=v(X.internalFormat,We,qe,X.colorSpace),tt=l&&X.isVideoTexture!==!0,et=re.__version===void 0||Z===!0,gt,zt=C(X,De,Xe);if(se(n.TEXTURE_CUBE_MAP,X,Xe),Me){tt&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,zt,ht,De.width,De.height);for(let ot=0;ot<6;ot++){gt=ne[ot].mipmaps;for(let yt=0;yt<gt.length;yt++){let St=gt[yt];X.format!==gn?We!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,0,0,St.width,St.height,We,St.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,ht,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,0,0,St.width,St.height,We,qe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,ht,St.width,St.height,0,We,qe,St.data)}}}else{gt=X.mipmaps,tt&&et&&(gt.length>0&&zt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,zt,ht,ne[0].width,ne[0].height));for(let ot=0;ot<6;ot++)if(ie){tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ne[ot].width,ne[ot].height,We,qe,ne[ot].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ht,ne[ot].width,ne[ot].height,0,We,qe,ne[ot].data);for(let yt=0;yt<gt.length;yt++){let St=gt[yt].image[ot].image;tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,0,0,St.width,St.height,We,qe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,ht,St.width,St.height,0,We,qe,St.data)}}else{tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,We,qe,ne[ot]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ht,We,qe,ne[ot]);for(let yt=0;yt<gt.length;yt++){let St=gt[yt];tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,0,0,We,qe,St.image[ot]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,ht,We,qe,St.image[ot])}}}E(X,Xe)&&y(n.TEXTURE_CUBE_MAP),re.__version=K.version,X.onUpdate&&X.onUpdate(X)}le.__version=X.version})(Y,F,B):t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+B)},this.rebindTextures=function(F,B,Y){let le=i.get(F);B!==void 0&&xe(le.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&we(F)},this.setupRenderTarget=function(F){let B=F.texture,Y=i.get(F),le=i.get(B);F.addEventListener("dispose",H),F.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=B.version,s.memory.textures++);let X=F.isWebGLCubeRenderTarget===!0,ce=F.isWebGLMultipleRenderTargets===!0,Z=m(F)||l;if(X){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(l&&B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let re=0;re<B.mipmaps.length;re++)Y.__webglFramebuffer[K][re]=n.createFramebuffer()}else Y.__webglFramebuffer[K]=n.createFramebuffer()}else{if(l&&B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<B.mipmaps.length;K++)Y.__webglFramebuffer[K]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ce)if(r.drawBuffers){let K=F.texture;for(let re=0,be=K.length;re<be;re++){let Ee=i.get(K[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&F.samples>0&&pe(F)===!1){let K=ce?B:[B];Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let be=K[re];Y.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let Ee=a.convert(be.format,be.colorSpace),O=a.convert(be.type),Me=v(be.internalFormat,Ee,O,be.colorSpace,F.isXRRenderTarget===!0),ie=ee(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Me,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Y.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(Y.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),se(n.TEXTURE_CUBE_MAP,B,Z);for(let K=0;K<6;K++)if(l&&B.mipmaps&&B.mipmaps.length>0)for(let re=0;re<B.mipmaps.length;re++)xe(Y.__webglFramebuffer[K][re],F,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,re);else xe(Y.__webglFramebuffer[K],F,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(B,Z)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let K=F.texture;for(let re=0,be=K.length;re<be;re++){let Ee=K[re],O=i.get(Ee);t.bindTexture(n.TEXTURE_2D,O.__webglTexture),se(n.TEXTURE_2D,Ee,Z),xe(Y.__webglFramebuffer,F,Ee,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,0),E(Ee,Z)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(l?K=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(K,le.__webglTexture),se(K,B,Z),l&&B.mipmaps&&B.mipmaps.length>0)for(let re=0;re<B.mipmaps.length;re++)xe(Y.__webglFramebuffer[re],F,B,n.COLOR_ATTACHMENT0,K,re);else xe(Y.__webglFramebuffer,F,B,n.COLOR_ATTACHMENT0,K,0);E(B,Z)&&y(K),t.unbindTexture()}F.depthBuffer&&we(F)},this.updateRenderTargetMipmap=function(F){let B=m(F)||l,Y=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let le=0,X=Y.length;le<X;le++){let ce=Y[le];if(E(ce,B)){let Z=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,K=i.get(ce).__webglTexture;t.bindTexture(Z,K),y(Z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(F){if(l&&F.samples>0&&pe(F)===!1){let B=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],Y=F.width,le=F.height,X=n.COLOR_BUFFER_BIT,ce=[],Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(F),re=F.isWebGLMultipleRenderTargets===!0;if(re)for(let be=0;be<B.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let be=0;be<B.length;be++){ce.push(n.COLOR_ATTACHMENT0+be),F.depthBuffer&&ce.push(Z);let Ee=K.__ignoreDepthValues!==void 0&&K.__ignoreDepthValues;if(Ee===!1&&(F.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),re&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[be]),Ee===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Z]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])),re){let O=i.get(B[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,le,0,0,Y,le,X,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let be=0;be<B.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,K.__webglColorRenderbuffer[be]);let Ee=i.get(B[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=pe}function U0(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,l=Wt.getTransfer(a);if(r===yr)return n.UNSIGNED_BYTE;if(r===Wu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===bh)return n.UNSIGNED_SHORT;if(r===Vu)return n.INT;if(r===qn)return n.UNSIGNED_INT;if(r===Zn)return n.FLOAT;if(r===nn)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===gn)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===xr)return n.DEPTH_COMPONENT;if(r===la)return n.DEPTH_STENCIL;if(r===Mc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===ju)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===Yu)return n.RG_INTEGER;if(r===qu)return n.RGBA_INTEGER;if(r===Ul||r===Dl||r===Ol||r===Nl)if(l===Zt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===Ul)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===Ul)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===ad||r===sd||r===od||r===ld){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===ad)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===od)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ld)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Zu)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cd||r===hd){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===cd)return l===Zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===hd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===dd||r===ud||r===pd||r===fd||r===md||r===gd||r===vd||r===yd||r===_d||r===xd||r===bd||r===Md||r===Sd||r===Ed){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===dd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ud)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===md)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_d)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Md)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Sd)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ed)return l===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Bl||r===wd||r===Td){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Bl)return l===Zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Ad||r===Rd||r===Cd){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Bl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===_r?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Bc=class extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){s=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),E=this._getHandJoint(h,S);m!==null&&(E.matrix.fromArray(m.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=m.radius),E.visible=m!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=d.position.distanceTo(p.position),f=.02,_=.005;h.inputState.pinching&&u>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fc=class extends er{constructor(e,t){super();let i=this,r=null,a=1,s=null,l="local-floor",c=1,h=null,d=null,p=null,u=null,f=null,_=null,S=t.getContextAttributes(),m=null,E=null,y=[],v=[],C=new Ue,L=null,P=new vi;P.layers.enable(1),P.viewport=new Ft;let H=new vi;H.layers.enable(2),H.viewport=new Ft;let q=[P,H],W=new Bc;W.layers.enable(1),W.layers.enable(2);let Q=null,oe=null;function G(ee){let pe=v.indexOf(ee.inputSource);if(pe===-1)return;let ke=y[pe];ke!==void 0&&(ke.update(ee.inputSource,ee.frame,h||s),ke.dispatchEvent({type:ee.type,data:ee.inputSource}))}function $(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",se);for(let ee=0;ee<y.length;ee++){let pe=v[ee];pe!==null&&(v[ee]=null,y[ee].disconnect(pe))}Q=null,oe=null,e.setRenderTarget(m),f=null,u=null,p=null,r=null,E=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function se(ee){for(let pe=0;pe<ee.removed.length;pe++){let ke=ee.removed[pe],F=v.indexOf(ke);F>=0&&(v[F]=null,y[F].disconnect(ke))}for(let pe=0;pe<ee.added.length;pe++){let ke=ee.added[pe],F=v.indexOf(ke);if(F===-1){for(let Y=0;Y<y.length;Y++){if(Y>=v.length){v.push(ke),F=Y;break}if(v[Y]===null){v[Y]=ke,F=Y;break}}if(F===-1)break}let B=y[F];B&&B.connect(ke)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=y[ee];return pe===void 0&&(pe=new es,y[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=y[ee];return pe===void 0&&(pe=new es,y[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=y[ee];return pe===void 0&&(pe=new es,y[ee]=pe),pe.getHandSpace()},this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",$),r.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let pe={antialias:r.renderState.layers!==void 0||S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ri(f.framebufferWidth,f.framebufferHeight,{format:gn,type:yr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let pe=null,ke=null,F=null;S.depth&&(F=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?la:xr,ke=S.stencil?_r:qn);let B={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(B),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Ri(u.textureWidth,u.textureHeight,{format:gn,type:yr,depthTexture:new No(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0}),e.properties.get(E).__ignoreDepthValues=u.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,s=await r.requestReferenceSpace(l),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let Ce=new N,Fe=new N;function xe(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;W.near=H.near=P.near=ee.near,W.far=H.far=P.far=ee.far,Q===W.near&&oe===W.far||(r.updateRenderState({depthNear:W.near,depthFar:W.far}),Q=W.near,oe=W.far);let pe=ee.parent,ke=W.cameras;xe(W,pe);for(let F=0;F<ke.length;F++)xe(ke[F],pe);ke.length===2?(function(F,B,Y){Ce.setFromMatrixPosition(B.matrixWorld),Fe.setFromMatrixPosition(Y.matrixWorld);let le=Ce.distanceTo(Fe),X=B.projectionMatrix.elements,ce=Y.projectionMatrix.elements,Z=X[14]/(X[10]-1),K=X[14]/(X[10]+1),re=(X[9]+1)/X[5],be=(X[9]-1)/X[5],Ee=(X[8]-1)/X[0],O=(ce[8]+1)/ce[0],Me=Z*Ee,ie=Z*O,ne=le/(-Ee+O),De=ne*-Ee;B.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(De),F.translateZ(ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let Xe=Z+ne,We=K+ne,qe=Me-De,ht=ie+(le-De),tt=re*K/We*Xe,et=be*K/We*Xe;F.projectionMatrix.makePerspective(qe,ht,tt,et,Xe,We),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()})(W,P,H):W.projectionMatrix.copy(P.projectionMatrix),(function(F,B,Y){Y===null?F.matrix.copy(B.matrixWorld):(F.matrix.copy(Y.matrixWorld),F.matrix.invert(),F.matrix.multiply(B.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(B.projectionMatrix),F.projectionMatrixInverse.copy(B.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=2*ha*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)})(ee,W,pe)},this.getCamera=function(){return W},this.getFoveation=function(){if(u!==null||f!==null)return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)};let ve=null,we=new ep;we.setAnimationLoop((function(ee,pe){if(d=pe.getViewerPose(h||s),_=pe,d!==null){let ke=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let F=!1;ke.length!==W.cameras.length&&(W.cameras.length=0,F=!0);for(let B=0;B<ke.length;B++){let Y=ke[B],le=null;if(f!==null)le=f.getViewport(Y);else{let ce=p.getViewSubImage(u,Y);le=ce.viewport,B===0&&(e.setRenderTargetTextures(E,ce.colorTexture,u.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(E))}let X=q[B];X===void 0&&(X=new vi,X.layers.enable(B),X.viewport=new Ft,q[B]=X),X.matrix.fromArray(Y.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Y.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(le.x,le.y,le.width,le.height),B===0&&(W.matrix.copy(X.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),F===!0&&W.cameras.push(X)}}for(let ke=0;ke<y.length;ke++){let F=v[ke],B=y[ke];F!==null&&B!==void 0&&B.update(F,pe,h||s)}ve&&ve(ee,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),_=null})),this.setAnimationLoop=function(ee){ve=ee},this.dispose=function(){}}};function O0(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Mi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Mi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let l=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*l,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,$u(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,h.roughnessMapTransform)),e.get(d).envMap&&(h.envMapIntensity.value=d.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(h,d,p){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mi&&h.clearcoatNormalScale.value.negate())),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,h.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(h,d){d.matcap&&(h.matcap.value=d.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(h,d){let p=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale})(r,a)):a.isPointsMaterial?(function(h,d,p,u){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*p,h.scale.value=.5*u,d.map&&(h.map.value=d.map,t(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function N0(n,e,t,i){let r={},a={},s=[],l=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(p,u,f,_){let S=p.value,m=u+"_"+f;if(_[m]===void 0)return _[m]=typeof S=="number"||typeof S=="boolean"?S:S.clone(),!0;{let E=_[m];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return _[m]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function h(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function d(p){let u=p.target;u.removeEventListener("dispose",d);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let f=u.program;i.uniformBlockBinding(p,f)},update:function(p,u){let f=r[p.id];f===void 0&&((function(m){let E=m.uniforms,y=0,v=16;for(let L=0,P=E.length;L<P;L++){let H=Array.isArray(E[L])?E[L]:[E[L]];for(let q=0,W=H.length;q<W;q++){let Q=H[q],oe=Array.isArray(Q.value)?Q.value:[Q.value];for(let G=0,$=oe.length;G<$;G++){let se=h(oe[G]),Ce=y%v;Ce!==0&&v-Ce<se.boundary&&(y+=v-Ce),Q.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=y,y+=se.storage}}}let C=y%v;C>0&&(y+=v-C),m.__size=y,m.__cache={}})(p),f=(function(m){let E=(function(){for(let L=0;L<l;L++)if(s.indexOf(L)===-1)return s.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=E;let y=n.createBuffer(),v=m.__size,C=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y})(p),r[p.id]=f,p.addEventListener("dispose",d));let _=u.program;i.updateUBOMapping(p,_);let S=e.render.frame;a[p.id]!==S&&((function(m){let E=r[m.id],y=m.uniforms,v=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,L=y.length;C<L;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let H=0,q=P.length;H<q;H++){let W=P[H];if(c(W,C,H,v)===!0){let Q=W.__offset,oe=Array.isArray(W.value)?W.value:[W.value],G=0;for(let $=0;$<oe.length;$++){let se=oe[$],Ce=h(se);typeof se=="number"||typeof se=="boolean"?(W.__data[0]=se,n.bufferSubData(n.UNIFORM_BUFFER,Q+G,W.__data)):se.isMatrix3?(W.__data[0]=se.elements[0],W.__data[1]=se.elements[1],W.__data[2]=se.elements[2],W.__data[3]=0,W.__data[4]=se.elements[3],W.__data[5]=se.elements[4],W.__data[6]=se.elements[5],W.__data[7]=0,W.__data[8]=se.elements[6],W.__data[9]=se.elements[7],W.__data[10]=se.elements[8],W.__data[11]=0):(se.toArray(W.__data,G),G+=Ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,W.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=S)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var ss=class{constructor(e={}){let{canvas:t=Xp(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let f=new Uint32Array(4),_=new Int32Array(4),S=null,m=null,E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=Kn,this.toneMappingExposure=1;let v=this,C=!1,L=0,P=0,H=null,q=-1,W=null,Q=new Ft,oe=new Ft,G=null,$=new Je(0),se=0,Ce=t.width,Fe=t.height,xe=1,ve=null,we=null,ee=new Ft(0,0,Ce,Fe),pe=new Ft(0,0,Ce,Fe),ke=!1,F=new fa,B=!1,Y=!1,le=null,X=new wt,ce=new Ue,Z=new N,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function re(){return H===null?xe:1}let be,Ee,O,Me,ie,ne,De,Xe,We,qe,ht,tt,et,gt,zt,ot,yt,St,nr,on,rr,Si,yi,Mn,ye=i;function Bn(z,me){for(let Se=0;Se<z.length;Se++){let Oe=z[Se],Pe=t.getContext(Oe,me);if(Pe!==null)return Pe}return null}try{let z={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Pa,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",cn,!1),ye===null){let me=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&me.shift(),ye=Bn(me,z),ye===null)throw Bn(me)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ye instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ye.getShaderPrecisionFormat===void 0&&(ye.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function ln(){be=new vf(ye),Ee=new pf(ye,be,e),be.init(Ee),Si=new U0(ye,be,Ee),O=new L0(ye,be,Ee),Me=new xf(ye),ie=new M0,ne=new I0(ye,be,O,ie,Ee,Si,Me),De=new mf(v),Xe=new gf(v),We=new cf(ye,Ee),yi=new df(ye,be,We,Ee),qe=new yf(ye,We,Me,yi),ht=new Ef(ye,qe,We,Me),nr=new Sf(ye,Ee,ne),ot=new ff(ie),tt=new b0(v,De,Xe,be,Ee,yi,ot),et=new O0(v,ie),gt=new E0,zt=new C0(be,Ee),St=new hf(v,De,Xe,O,ht,u,c),yt=new P0(v,ht,Ee),Mn=new N0(ye,Me,Ee,O),on=new uf(ye,be,Me,Ee),rr=new _f(ye,be,Me,Ee),Me.programs=tt.programs,v.capabilities=Ee,v.extensions=be,v.properties=ie,v.renderLists=gt,v.shadowMap=yt,v.state=O,v.info=Me}ln();let ui=new Fc(v,ye);function Pa(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Qe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let z=Me.autoReset,me=yt.enabled,Se=yt.autoUpdate,Oe=yt.needsUpdate,Pe=yt.type;ln(),Me.autoReset=z,yt.enabled=me,yt.autoUpdate=Se,yt.needsUpdate=Oe,yt.type=Pe}function cn(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Tr(z){let me=z.target;me.removeEventListener("dispose",Tr),(function(Se){(function(Oe){let Pe=ie.get(Oe).programs;Pe!==void 0&&(Pe.forEach((function(je){tt.releaseProgram(je)})),Oe.isShaderMaterial&&tt.releaseShaderCache(Oe))})(Se),ie.remove(Se)})(me)}function xs(z,me,Se){z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=Mi,z.needsUpdate=!0,Zi(z,me,Se),z.side=$n,z.needsUpdate=!0,Zi(z,me,Se),z.side=2):Zi(z,me,Se)}this.xr=ui,this.getContext=function(){return ye},this.getContextAttributes=function(){return ye.getContextAttributes()},this.forceContextLoss=function(){let z=be.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=be.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(z){z!==void 0&&(xe=z,this.setSize(Ce,Fe,!1))},this.getSize=function(z){return z.set(Ce,Fe)},this.setSize=function(z,me,Se=!0){ui.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Ce=z,Fe=me,t.width=Math.floor(z*xe),t.height=Math.floor(me*xe),Se===!0&&(t.style.width=z+"px",t.style.height=me+"px"),this.setViewport(0,0,z,me))},this.getDrawingBufferSize=function(z){return z.set(Ce*xe,Fe*xe).floor()},this.setDrawingBufferSize=function(z,me,Se){Ce=z,Fe=me,xe=Se,t.width=Math.floor(z*Se),t.height=Math.floor(me*Se),this.setViewport(0,0,z,me)},this.getCurrentViewport=function(z){return z.copy(Q)},this.getViewport=function(z){return z.copy(ee)},this.setViewport=function(z,me,Se,Oe){z.isVector4?ee.set(z.x,z.y,z.z,z.w):ee.set(z,me,Se,Oe),O.viewport(Q.copy(ee).multiplyScalar(xe).floor())},this.getScissor=function(z){return z.copy(pe)},this.setScissor=function(z,me,Se,Oe){z.isVector4?pe.set(z.x,z.y,z.z,z.w):pe.set(z,me,Se,Oe),O.scissor(oe.copy(pe).multiplyScalar(xe).floor())},this.getScissorTest=function(){return ke},this.setScissorTest=function(z){O.setScissorTest(ke=z)},this.setOpaqueSort=function(z){ve=z},this.setTransparentSort=function(z){we=z},this.getClearColor=function(z){return z.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(z=!0,me=!0,Se=!0){let Oe=0;if(z){let Pe=!1;if(H!==null){let je=H.texture.format;Pe=je===qu||je===Yu||je===ju}if(Pe){let je=H.texture.type,nt=je===yr||je===qn||je===bh||je===_r||je===Wu||je===Xu,vt=St.getClearColor(),bt=St.getClearAlpha(),Et=vt.r,At=vt.g,Ct=vt.b;nt?(f[0]=Et,f[1]=At,f[2]=Ct,f[3]=bt,ye.clearBufferuiv(ye.COLOR,0,f)):(_[0]=Et,_[1]=At,_[2]=Ct,_[3]=bt,ye.clearBufferiv(ye.COLOR,0,_))}else Oe|=ye.COLOR_BUFFER_BIT}me&&(Oe|=ye.DEPTH_BUFFER_BIT),Se&&(Oe|=ye.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye.clear(Oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pa,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),gt.dispose(),zt.dispose(),ie.dispose(),De.dispose(),Xe.dispose(),ht.dispose(),yi.dispose(),Mn.dispose(),tt.dispose(),ui.dispose(),ui.removeEventListener("sessionstart",hn),ui.removeEventListener("sessionend",bs),le&&(le.dispose(),le=null),Sn.stop()},this.renderBufferDirect=function(z,me,Se,Oe,Pe,je){me===null&&(me=K);let nt=Pe.isMesh&&Pe.matrixWorld.determinant()<0,vt=(function(ei,Pi,_i,Pt,Lt){Pi.isScene!==!0&&(Pi=K),ne.resetTextureUnits();let ar=Pi.fog,Es=Pt.isMeshStandardMaterial?Pi.environment:null,hl=H===null?v.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Dn,Rr=(Pt.isMeshStandardMaterial?Xe:De).get(Pt.envMap||Es),Ph=Pt.vertexColors===!0&&!!_i.attributes.color&&_i.attributes.color.itemSize===4,Ua=!!_i.attributes.tangent&&(!!Pt.normalMap||Pt.anisotropy>0),dl=!!_i.morphAttributes.position,ul=!!_i.morphAttributes.normal,pl=!!_i.morphAttributes.color,ws=Kn;Pt.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(ws=v.toneMapping));let fl=_i.morphAttributes.position||_i.morphAttributes.normal||_i.morphAttributes.color,ml=fl!==void 0?fl.length:0,It=ie.get(Pt),gl=m.state.lights;if(B===!0&&(Y===!0||ei!==W)){let Li=ei===W&&Pt.id===q;ot.setState(Pt,ei,Li)}let Oi=!1;Pt.version===It.__version?It.needsLights&&It.lightsStateVersion!==gl.state.version||It.outputColorSpace!==hl||Lt.isBatchedMesh&&It.batching===!1?Oi=!0:Lt.isBatchedMesh||It.batching!==!0?Lt.isInstancedMesh&&It.instancing===!1?Oi=!0:Lt.isInstancedMesh||It.instancing!==!0?Lt.isSkinnedMesh&&It.skinning===!1?Oi=!0:Lt.isSkinnedMesh||It.skinning!==!0?Lt.isInstancedMesh&&It.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&It.instancingColor===!1&&Lt.instanceColor!==null||It.envMap!==Rr||Pt.fog===!0&&It.fog!==ar?Oi=!0:It.numClippingPlanes===void 0||It.numClippingPlanes===ot.numPlanes&&It.numIntersection===ot.numIntersection?(It.vertexAlphas!==Ph||It.vertexTangents!==Ua||It.morphTargets!==dl||It.morphNormals!==ul||It.morphColors!==pl||It.toneMapping!==ws||Ee.isWebGL2===!0&&It.morphTargetsCount!==ml)&&(Oi=!0):Oi=!0:Oi=!0:Oi=!0:Oi=!0:(Oi=!0,It.__version=Pt.version);let En=It.currentProgram;Oi===!0&&(En=Zi(Pt,Pi,Lt));let Ts=!1,sr=!1,or=!1,oi=En.getUniforms(),un=It.uniforms;if(O.useProgram(En.program)&&(Ts=!0,sr=!0,or=!0),Pt.id!==q&&(q=Pt.id,sr=!0),Ts||W!==ei){oi.setValue(ye,"projectionMatrix",ei.projectionMatrix),oi.setValue(ye,"viewMatrix",ei.matrixWorldInverse);let Li=oi.map.cameraPosition;Li!==void 0&&Li.setValue(ye,Z.setFromMatrixPosition(ei.matrixWorld)),Ee.logarithmicDepthBuffer&&oi.setValue(ye,"logDepthBufFC",2/(Math.log(ei.far+1)/Math.LN2)),(Pt.isMeshPhongMaterial||Pt.isMeshToonMaterial||Pt.isMeshLambertMaterial||Pt.isMeshBasicMaterial||Pt.isMeshStandardMaterial||Pt.isShaderMaterial)&&oi.setValue(ye,"isOrthographic",ei.isOrthographicCamera===!0),W!==ei&&(W=ei,sr=!0,or=!0)}if(Lt.isSkinnedMesh){oi.setOptional(ye,Lt,"bindMatrix"),oi.setOptional(ye,Lt,"bindMatrixInverse");let Li=Lt.skeleton;Li&&(Ee.floatVertexTextures?(Li.boneTexture===null&&Li.computeBoneTexture(),oi.setValue(ye,"boneTexture",Li.boneTexture,ne)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Lt.isBatchedMesh&&(oi.setOptional(ye,Lt,"batchingTexture"),oi.setValue(ye,"batchingTexture",Lt._matricesTexture,ne));let As=_i.morphAttributes;(As.position!==void 0||As.normal!==void 0||As.color!==void 0&&Ee.isWebGL2===!0)&&nr.update(Lt,_i,En),(sr||It.receiveShadow!==Lt.receiveShadow)&&(It.receiveShadow=Lt.receiveShadow,oi.setValue(ye,"receiveShadow",Lt.receiveShadow)),Pt.isMeshGouraudMaterial&&Pt.envMap!==null&&(un.envMap.value=Rr,un.flipEnvMap.value=Rr.isCubeTexture&&Rr.isRenderTargetTexture===!1?-1:1),sr&&(oi.setValue(ye,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&(Ni=or,(Ji=un).ambientLightColor.needsUpdate=Ni,Ji.lightProbe.needsUpdate=Ni,Ji.directionalLights.needsUpdate=Ni,Ji.directionalLightShadows.needsUpdate=Ni,Ji.pointLights.needsUpdate=Ni,Ji.pointLightShadows.needsUpdate=Ni,Ji.spotLights.needsUpdate=Ni,Ji.spotLightShadows.needsUpdate=Ni,Ji.rectAreaLights.needsUpdate=Ni,Ji.hemisphereLights.needsUpdate=Ni),ar&&Pt.fog===!0&&et.refreshFogUniforms(un,ar),et.refreshMaterialUniforms(un,Pt,xe,Fe,le),ra.upload(ye,Ia(It),un,ne));var Ji,Ni;if(Pt.isShaderMaterial&&Pt.uniformsNeedUpdate===!0&&(ra.upload(ye,Ia(It),un,ne),Pt.uniformsNeedUpdate=!1),Pt.isSpriteMaterial&&oi.setValue(ye,"center",Lt.center),oi.setValue(ye,"modelViewMatrix",Lt.modelViewMatrix),oi.setValue(ye,"normalMatrix",Lt.normalMatrix),oi.setValue(ye,"modelMatrix",Lt.matrixWorld),Pt.isShaderMaterial||Pt.isRawShaderMaterial){let Li=Pt.uniformsGroups;for(let Cr=0,Rs=Li.length;Cr<Rs;Cr++)if(Ee.isWebGL2){let Cs=Li[Cr];Mn.update(Cs,En),Mn.bind(Cs,En)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return En})(z,me,Se,Oe,Pe);O.setMaterial(Oe,nt);let bt=Se.index,Et=1;if(Oe.wireframe===!0){if(bt=qe.getWireframeAttribute(Se),bt===void 0)return;Et=2}let At=Se.drawRange,Ct=Se.attributes.position,xt=At.start*Et,Gi=(At.start+At.count)*Et;je!==null&&(xt=Math.max(xt,je.start*Et),Gi=Math.min(Gi,(je.start+je.count)*Et)),bt!==null?(xt=Math.max(xt,0),Gi=Math.min(Gi,bt.count)):Ct!=null&&(xt=Math.max(xt,0),Gi=Math.min(Gi,Ct.count));let dn=Gi-xt;if(dn<0||dn===1/0)return;let Hn;yi.setup(Pe,Oe,vt,Se,bt);let Yt=on;if(bt!==null&&(Hn=We.get(bt),Yt=rr,Yt.setIndex(Hn)),Pe.isMesh)Oe.wireframe===!0?(O.setLineWidth(Oe.wireframeLinewidth*re()),Yt.setMode(ye.LINES)):Yt.setMode(ye.TRIANGLES);else if(Pe.isLine){let ei=Oe.linewidth;ei===void 0&&(ei=1),O.setLineWidth(ei*re()),Pe.isLineSegments?Yt.setMode(ye.LINES):Pe.isLineLoop?Yt.setMode(ye.LINE_LOOP):Yt.setMode(ye.LINE_STRIP)}else Pe.isPoints?Yt.setMode(ye.POINTS):Pe.isSprite&&Yt.setMode(ye.TRIANGLES);if(Pe.isBatchedMesh)Yt.renderMultiDraw(Pe._multiDrawStarts,Pe._multiDrawCounts,Pe._multiDrawCount);else if(Pe.isInstancedMesh)Yt.renderInstances(xt,dn,Pe.count);else if(Se.isInstancedBufferGeometry){let ei=Se._maxInstanceCount!==void 0?Se._maxInstanceCount:1/0,Pi=Math.min(Se.instanceCount,ei);Yt.renderInstances(xt,dn,Pi)}else Yt.render(xt,dn)},this.compile=function(z,me,Se=null){Se===null&&(Se=z),m=zt.get(Se),m.init(),y.push(m),Se.traverseVisible((function(Pe){Pe.isLight&&Pe.layers.test(me.layers)&&(m.pushLight(Pe),Pe.castShadow&&m.pushShadow(Pe))})),z!==Se&&z.traverseVisible((function(Pe){Pe.isLight&&Pe.layers.test(me.layers)&&(m.pushLight(Pe),Pe.castShadow&&m.pushShadow(Pe))})),m.setupLights(v._useLegacyLights);let Oe=new Set;return z.traverse((function(Pe){let je=Pe.material;if(je)if(Array.isArray(je))for(let nt=0;nt<je.length;nt++){let vt=je[nt];xs(vt,Se,Pe),Oe.add(vt)}else xs(je,Se,Pe),Oe.add(je)})),y.pop(),m=null,Oe},this.compileAsync=function(z,me,Se=null){let Oe=this.compile(z,me,Se);return new Promise((Pe=>{function je(){Oe.forEach((function(nt){ie.get(nt).currentProgram.isReady()&&Oe.delete(nt)})),Oe.size!==0?setTimeout(je,10):Pe(z)}be.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)}))};let Ar=null;function hn(){Sn.stop()}function bs(){Sn.start()}let Sn=new ep;function La(z,me,Se,Oe){if(z.visible===!1)return;if(z.layers.test(me.layers)){if(z.isGroup)Se=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(me);else if(z.isLight)m.pushLight(z),z.castShadow&&m.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||F.intersectsSprite(z)){Oe&&Z.setFromMatrixPosition(z.matrixWorld).applyMatrix4(X);let je=ht.update(z),nt=z.material;nt.visible&&S.push(z,je,nt,Se,Z.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||F.intersectsObject(z))){let je=ht.update(z),nt=z.material;if(Oe&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Z.copy(z.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Z.copy(je.boundingSphere.center)),Z.applyMatrix4(z.matrixWorld).applyMatrix4(X)),Array.isArray(nt)){let vt=je.groups;for(let bt=0,Et=vt.length;bt<Et;bt++){let At=vt[bt],Ct=nt[At.materialIndex];Ct&&Ct.visible&&S.push(z,je,Ct,Se,Z.z,At)}}else nt.visible&&S.push(z,je,nt,Se,Z.z,null)}}let Pe=z.children;for(let je=0,nt=Pe.length;je<nt;je++)La(Pe[je],me,Se,Oe)}function gi(z,me,Se,Oe){let Pe=z.opaque,je=z.transmissive,nt=z.transparent;m.setupLightsView(Se),B===!0&&ot.setGlobalState(v.clippingPlanes,Se),je.length>0&&(function(vt,bt,Et,At){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;let xt=Ee.isWebGL2;le===null&&(le=new Ri(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?nn:yr,minFilter:oa,samples:xt?4:0})),v.getDrawingBufferSize(ce),xt?le.setSize(ce.x,ce.y):le.setSize(Ao(ce.x),Ao(ce.y));let Gi=v.getRenderTarget();v.setRenderTarget(le),v.getClearColor($),se=v.getClearAlpha(),se<1&&v.setClearColor(16777215,.5),v.clear();let dn=v.toneMapping;v.toneMapping=Kn,Fn(vt,Et,At),ne.updateMultisampleRenderTarget(le),ne.updateRenderTargetMipmap(le);let Hn=!1;for(let Yt=0,ei=bt.length;Yt<ei;Yt++){let Pi=bt[Yt],_i=Pi.object,Pt=Pi.geometry,Lt=Pi.material,ar=Pi.group;if(Lt.side===2&&_i.layers.test(At.layers)){let Es=Lt.side;Lt.side=Mi,Lt.needsUpdate=!0,Ms(_i,Et,At,Pt,Lt,ar),Lt.side=Es,Lt.needsUpdate=!0,Hn=!0}}Hn===!0&&(ne.updateMultisampleRenderTarget(le),ne.updateRenderTargetMipmap(le)),v.setRenderTarget(Gi),v.setClearColor($,se),v.toneMapping=dn})(Pe,je,me,Se),Oe&&O.viewport(Q.copy(Oe)),Pe.length>0&&Fn(Pe,me,Se),je.length>0&&Fn(je,me,Se),nt.length>0&&Fn(nt,me,Se),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Fn(z,me,Se){let Oe=me.isScene===!0?me.overrideMaterial:null;for(let Pe=0,je=z.length;Pe<je;Pe++){let nt=z[Pe],vt=nt.object,bt=nt.geometry,Et=Oe===null?nt.material:Oe,At=nt.group;vt.layers.test(Se.layers)&&Ms(vt,me,Se,bt,Et,At)}}function Ms(z,me,Se,Oe,Pe,je){z.onBeforeRender(v,me,Se,Oe,Pe,je),z.modelViewMatrix.multiplyMatrices(Se.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Pe.onBeforeRender(v,me,Se,Oe,z,je),Pe.transparent===!0&&Pe.side===2&&Pe.forceSinglePass===!1?(Pe.side=Mi,Pe.needsUpdate=!0,v.renderBufferDirect(Se,me,Oe,Pe,z,je),Pe.side=$n,Pe.needsUpdate=!0,v.renderBufferDirect(Se,me,Oe,Pe,z,je),Pe.side=2):v.renderBufferDirect(Se,me,Oe,Pe,z,je),z.onAfterRender(v,me,Se,Oe,Pe,je)}function Zi(z,me,Se){me.isScene!==!0&&(me=K);let Oe=ie.get(z),Pe=m.state.lights,je=m.state.shadowsArray,nt=Pe.state.version,vt=tt.getParameters(z,Pe.state,je,me,Se),bt=tt.getProgramCacheKey(vt),Et=Oe.programs;Oe.environment=z.isMeshStandardMaterial?me.environment:null,Oe.fog=me.fog,Oe.envMap=(z.isMeshStandardMaterial?Xe:De).get(z.envMap||Oe.environment),Et===void 0&&(z.addEventListener("dispose",Tr),Et=new Map,Oe.programs=Et);let At=Et.get(bt);if(At!==void 0){if(Oe.currentProgram===At&&Oe.lightsStateVersion===nt)return Ss(z,vt),At}else vt.uniforms=tt.getUniforms(z),z.onBuild(Se,vt,v),z.onBeforeCompile(vt,v),At=tt.acquireProgram(vt,bt),Et.set(bt,At),Oe.uniforms=vt.uniforms;let Ct=Oe.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(Ct.clippingPlanes=ot.uniform),Ss(z,vt),Oe.needsLights=(function(xt){return xt.isMeshLambertMaterial||xt.isMeshToonMaterial||xt.isMeshPhongMaterial||xt.isMeshStandardMaterial||xt.isShadowMaterial||xt.isShaderMaterial&&xt.lights===!0})(z),Oe.lightsStateVersion=nt,Oe.needsLights&&(Ct.ambientLightColor.value=Pe.state.ambient,Ct.lightProbe.value=Pe.state.probe,Ct.directionalLights.value=Pe.state.directional,Ct.directionalLightShadows.value=Pe.state.directionalShadow,Ct.spotLights.value=Pe.state.spot,Ct.spotLightShadows.value=Pe.state.spotShadow,Ct.rectAreaLights.value=Pe.state.rectArea,Ct.ltc_1.value=Pe.state.rectAreaLTC1,Ct.ltc_2.value=Pe.state.rectAreaLTC2,Ct.pointLights.value=Pe.state.point,Ct.pointLightShadows.value=Pe.state.pointShadow,Ct.hemisphereLights.value=Pe.state.hemi,Ct.directionalShadowMap.value=Pe.state.directionalShadowMap,Ct.directionalShadowMatrix.value=Pe.state.directionalShadowMatrix,Ct.spotShadowMap.value=Pe.state.spotShadowMap,Ct.spotLightMatrix.value=Pe.state.spotLightMatrix,Ct.spotLightMap.value=Pe.state.spotLightMap,Ct.pointShadowMap.value=Pe.state.pointShadowMap,Ct.pointShadowMatrix.value=Pe.state.pointShadowMatrix),Oe.currentProgram=At,Oe.uniformsList=null,At}function Ia(z){if(z.uniformsList===null){let me=z.currentProgram.getUniforms();z.uniformsList=ra.seqWithValue(me.seq,z.uniforms)}return z.uniformsList}function Ss(z,me){let Se=ie.get(z);Se.outputColorSpace=me.outputColorSpace,Se.batching=me.batching,Se.instancing=me.instancing,Se.instancingColor=me.instancingColor,Se.skinning=me.skinning,Se.morphTargets=me.morphTargets,Se.morphNormals=me.morphNormals,Se.morphColors=me.morphColors,Se.morphTargetsCount=me.morphTargetsCount,Se.numClippingPlanes=me.numClippingPlanes,Se.numIntersection=me.numClipIntersection,Se.vertexAlphas=me.vertexAlphas,Se.vertexTangents=me.vertexTangents,Se.toneMapping=me.toneMapping}Sn.setAnimationLoop((function(z){Ar&&Ar(z)})),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(z){Ar=z,ui.setAnimationLoop(z),z===null?Sn.stop():Sn.start()},ui.addEventListener("sessionstart",hn),ui.addEventListener("sessionend",bs),this.render=function(z,me){if(me!==void 0&&me.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),ui.enabled===!0&&ui.isPresenting===!0&&(ui.cameraAutoUpdate===!0&&ui.updateCamera(me),me=ui.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,me,H),m=zt.get(z,y.length),m.init(),y.push(m),X.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),F.setFromProjectionMatrix(X),Y=this.localClippingEnabled,B=ot.init(this.clippingPlanes,Y),S=gt.get(z,E.length),S.init(),E.push(S),La(z,me,0,v.sortObjects),S.finish(),v.sortObjects===!0&&S.sort(ve,we),this.info.render.frame++,B===!0&&ot.beginShadows();let Se=m.state.shadowsArray;if(yt.render(Se,z,me),B===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),St.render(S,z),m.setupLights(v._useLegacyLights),me.isArrayCamera){let Oe=me.cameras;for(let Pe=0,je=Oe.length;Pe<je;Pe++){let nt=Oe[Pe];gi(S,z,nt,nt.viewport)}}else gi(S,z,me);H!==null&&(ne.updateMultisampleRenderTarget(H),ne.updateRenderTargetMipmap(H)),z.isScene===!0&&z.onAfterRender(v,z,me),yi.resetDefaultState(),q=-1,W=null,y.pop(),m=y.length>0?y[y.length-1]:null,E.pop(),S=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(z,me,Se){ie.get(z.texture).__webglTexture=me,ie.get(z.depthTexture).__webglTexture=Se;let Oe=ie.get(z);Oe.__hasExternalTextures=!0,Oe.__hasExternalTextures&&(Oe.__autoAllocateDepthBuffer=Se===void 0,Oe.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,me){let Se=ie.get(z);Se.__webglFramebuffer=me,Se.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(z,me=0,Se=0){H=z,L=me,P=Se;let Oe=!0,Pe=null,je=!1,nt=!1;if(z){let vt=ie.get(z);vt.__useDefaultFramebuffer!==void 0?(O.bindFramebuffer(ye.FRAMEBUFFER,null),Oe=!1):vt.__webglFramebuffer===void 0?ne.setupRenderTarget(z):vt.__hasExternalTextures&&ne.rebindTextures(z,ie.get(z.texture).__webglTexture,ie.get(z.depthTexture).__webglTexture);let bt=z.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(nt=!0);let Et=ie.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Pe=Array.isArray(Et[me])?Et[me][Se]:Et[me],je=!0):Pe=Ee.isWebGL2&&z.samples>0&&ne.useMultisampledRTT(z)===!1?ie.get(z).__webglMultisampledFramebuffer:Array.isArray(Et)?Et[Se]:Et,Q.copy(z.viewport),oe.copy(z.scissor),G=z.scissorTest}else Q.copy(ee).multiplyScalar(xe).floor(),oe.copy(pe).multiplyScalar(xe).floor(),G=ke;if(O.bindFramebuffer(ye.FRAMEBUFFER,Pe)&&Ee.drawBuffers&&Oe&&O.drawBuffers(z,Pe),O.viewport(Q),O.scissor(oe),O.setScissorTest(G),je){let vt=ie.get(z.texture);ye.framebufferTexture2D(ye.FRAMEBUFFER,ye.COLOR_ATTACHMENT0,ye.TEXTURE_CUBE_MAP_POSITIVE_X+me,vt.__webglTexture,Se)}else if(nt){let vt=ie.get(z.texture),bt=me||0;ye.framebufferTextureLayer(ye.FRAMEBUFFER,ye.COLOR_ATTACHMENT0,vt.__webglTexture,Se||0,bt)}q=-1},this.readRenderTargetPixels=function(z,me,Se,Oe,Pe,je,nt){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=ie.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&nt!==void 0&&(vt=vt[nt]),vt){O.bindFramebuffer(ye.FRAMEBUFFER,vt);try{let bt=z.texture,Et=bt.format,At=bt.type;if(Et!==gn&&Si.convert(Et)!==ye.getParameter(ye.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ct=At===nn&&(be.has("EXT_color_buffer_half_float")||Ee.isWebGL2&&be.has("EXT_color_buffer_float"));if(!(At===yr||Si.convert(At)===ye.getParameter(ye.IMPLEMENTATION_COLOR_READ_TYPE)||At===Zn&&(Ee.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float"))||Ct))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");me>=0&&me<=z.width-Oe&&Se>=0&&Se<=z.height-Pe&&ye.readPixels(me,Se,Oe,Pe,Si.convert(Et),Si.convert(At),je)}finally{let bt=H!==null?ie.get(H).__webglFramebuffer:null;O.bindFramebuffer(ye.FRAMEBUFFER,bt)}}},this.copyFramebufferToTexture=function(z,me,Se=0){let Oe=Math.pow(2,-Se),Pe=Math.floor(me.image.width*Oe),je=Math.floor(me.image.height*Oe);ne.setTexture2D(me,0),ye.copyTexSubImage2D(ye.TEXTURE_2D,Se,0,0,z.x,z.y,Pe,je),O.unbindTexture()},this.copyTextureToTexture=function(z,me,Se,Oe=0){let Pe=me.image.width,je=me.image.height,nt=Si.convert(Se.format),vt=Si.convert(Se.type);ne.setTexture2D(Se,0),ye.pixelStorei(ye.UNPACK_FLIP_Y_WEBGL,Se.flipY),ye.pixelStorei(ye.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Se.premultiplyAlpha),ye.pixelStorei(ye.UNPACK_ALIGNMENT,Se.unpackAlignment),me.isDataTexture?ye.texSubImage2D(ye.TEXTURE_2D,Oe,z.x,z.y,Pe,je,nt,vt,me.image.data):me.isCompressedTexture?ye.compressedTexSubImage2D(ye.TEXTURE_2D,Oe,z.x,z.y,me.mipmaps[0].width,me.mipmaps[0].height,nt,me.mipmaps[0].data):ye.texSubImage2D(ye.TEXTURE_2D,Oe,z.x,z.y,nt,vt,me.image),Oe===0&&Se.generateMipmaps&&ye.generateMipmap(ye.TEXTURE_2D),O.unbindTexture()},this.copyTextureToTexture3D=function(z,me,Se,Oe,Pe=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let je=z.max.x-z.min.x+1,nt=z.max.y-z.min.y+1,vt=z.max.z-z.min.z+1,bt=Si.convert(Oe.format),Et=Si.convert(Oe.type),At;if(Oe.isData3DTexture)ne.setTexture3D(Oe,0),At=ye.TEXTURE_3D;else{if(!Oe.isDataArrayTexture&&!Oe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ne.setTexture2DArray(Oe,0),At=ye.TEXTURE_2D_ARRAY}ye.pixelStorei(ye.UNPACK_FLIP_Y_WEBGL,Oe.flipY),ye.pixelStorei(ye.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Oe.premultiplyAlpha),ye.pixelStorei(ye.UNPACK_ALIGNMENT,Oe.unpackAlignment);let Ct=ye.getParameter(ye.UNPACK_ROW_LENGTH),xt=ye.getParameter(ye.UNPACK_IMAGE_HEIGHT),Gi=ye.getParameter(ye.UNPACK_SKIP_PIXELS),dn=ye.getParameter(ye.UNPACK_SKIP_ROWS),Hn=ye.getParameter(ye.UNPACK_SKIP_IMAGES),Yt=Se.isCompressedTexture?Se.mipmaps[Pe]:Se.image;ye.pixelStorei(ye.UNPACK_ROW_LENGTH,Yt.width),ye.pixelStorei(ye.UNPACK_IMAGE_HEIGHT,Yt.height),ye.pixelStorei(ye.UNPACK_SKIP_PIXELS,z.min.x),ye.pixelStorei(ye.UNPACK_SKIP_ROWS,z.min.y),ye.pixelStorei(ye.UNPACK_SKIP_IMAGES,z.min.z),Se.isDataTexture||Se.isData3DTexture?ye.texSubImage3D(At,Pe,me.x,me.y,me.z,je,nt,vt,bt,Et,Yt.data):Se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ye.compressedTexSubImage3D(At,Pe,me.x,me.y,me.z,je,nt,vt,bt,Yt.data)):ye.texSubImage3D(At,Pe,me.x,me.y,me.z,je,nt,vt,bt,Et,Yt),ye.pixelStorei(ye.UNPACK_ROW_LENGTH,Ct),ye.pixelStorei(ye.UNPACK_IMAGE_HEIGHT,xt),ye.pixelStorei(ye.UNPACK_SKIP_PIXELS,Gi),ye.pixelStorei(ye.UNPACK_SKIP_ROWS,dn),ye.pixelStorei(ye.UNPACK_SKIP_IMAGES,Hn),Pe===0&&Oe.generateMipmaps&&ye.generateMipmap(At),O.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?ne.setTextureCube(z,0):z.isData3DTexture?ne.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?ne.setTexture2DArray(z,0):ne.setTexture2D(z,0),O.unbindTexture()},this.resetState=function(){L=0,P=0,H=null,O.reset(),yi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Mh?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===Qo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?br:Ju}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===br?Jt:Dn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Hc=class extends ss{};Hc.prototype.isWebGL1Renderer=!0;var Bo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var va=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},zc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ei=new N,Fo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array),a=Vt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kt=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,ja=new N,Kr=new N,Qr=new N,$r=new Ue,Ya=new Ue,sp=new wt,so=new N,qa=new N,oo=new N,yu=new Ue,oc=new Ue,_u=new Ue,$t=class extends ni{constructor(e=new Kt){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zc(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new Fo(i,3,0,!1)),Jr.setAttribute("uv",new Fo(i,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),sp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-Qr.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;lo(so.set(-.5,-.5,0),Qr,s,Kr,r,a),lo(qa.set(.5,-.5,0),Qr,s,Kr,r,a),lo(oo.set(.5,.5,0),Qr,s,Kr,r,a),yu.set(0,0),oc.set(1,0),_u.set(1,1);let l=e.ray.intersectTriangle(so,qa,oo,!1,ja);if(l===null&&(lo(qa.set(-.5,.5,0),Qr,s,Kr,r,a),oc.set(0,1),l=e.ray.intersectTriangle(so,oo,qa,!1,ja),l===null))return;let c=e.ray.origin.distanceTo(ja);c<e.near||c>e.far||t.push({distance:c,point:ja.clone(),uv:Jn.getInterpolation(ja,so,qa,oo,yu,oc,_u,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lo(n,e,t,i,r,a){$r.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ya.x=a*$r.x-r*$r.y,Ya.y=r*$r.x+a*$r.y):Ya.copy($r),n.copy(e),n.x+=Ya.x,n.y+=Ya.y,n.applyMatrix4(sp)}var Um=new N,Dm=new N;var Om=new N,Nm=new Ft,Bm=new Ft,Fm=new N,Hm=new wt,zm=new N,km=new an,Gm=new wt,Vm=new da;var Wm=new wt,Xm=new wt;var Ho=class extends rt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new wt,xu=new wt,co=[],bu=new rn,B0=new wt,Za=new ft,Ja=new an,os=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,B0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),bu.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),Ja.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(Ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),e.ray.intersectsSphere(Ja)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ea),xu.multiplyMatrices(i,ea),Za.matrixWorld=xu,Za.raycast(e,co);for(let s=0,l=co.length;s<l;s++){let c=co[s];c.instanceId=a,c.object=this,t.push(c)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var jm=new wt,Ym=new wt,qm=new wt,Zm=new wt,Jm=new fa,Km=new rn,Qm=new an,$m=new N,eg=new kc,tg=new ft;var bn=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mu=new N,Su=new N,Eu=new wt,lc=new da,ho=new an,ls=class extends ni{constructor(e=new mt,t=new bn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Mu.fromBufferAttribute(t,r-1),Su.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mu.distanceTo(Su);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),ho.radius+=a,e.ray.intersectsSphere(ho)===!1)return;Eu.copy(r).invert(),lc.copy(e.ray).applyMatrix4(Eu);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=new N,d=new N,p=new N,u=new N,f=this.isLineSegments?2:1,_=i.index,S=i.attributes.position;if(_!==null)for(let m=Math.max(0,s.start),E=Math.min(_.count,s.start+s.count)-1;m<E;m+=f){let y=_.getX(m),v=_.getX(m+1);if(h.fromBufferAttribute(S,y),d.fromBufferAttribute(S,v),lc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(u);C<e.near||C>e.far||t.push({distance:C,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,s.start),E=Math.min(S.count,s.start+s.count)-1;m<E;m+=f){if(h.fromBufferAttribute(S,m),d.fromBufferAttribute(S,m+1),lc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},wu=new N,Tu=new N,tr=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)wu.fromBufferAttribute(t,r),Tu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wu.distanceTo(Tu);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hi=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Au=new wt,Gc=new da,uo=new an,po=new N,di=class extends ni{constructor(e=new mt,t=new hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),uo.radius+=a,e.ray.intersectsSphere(uo)===!1)return;Au.copy(r).invert(),Gc.copy(e.ray).applyMatrix4(Au);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=i.index,d=i.attributes.position;if(h!==null)for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++){let f=h.getX(p);po.fromBufferAttribute(d,f),Ru(po,f,c,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(d.count,s.start+s.count);p<u;p++)po.fromBufferAttribute(d,p),Ru(po,p,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Ru(n,e,t,i,r,a,s){let l=Gc.distanceSqToPoint(n);if(l<t){let c=new N;Gc.closestPointToPoint(n,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;a.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:s})}}var On=class extends Ui{constructor(e,t,i,r,a,s,l,c,h){super(e,t,i,r,a,s,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let l,c=0,h=a-1;for(;c<=h;)if(r=Math.floor(c+(h-c)/2),l=i[r]-s,l<0)c=r+1;else{if(!(l>0)){h=r;break}h=r-1}if(r=h,i[r]===s)return r/(a-1);let d=i[r];return(r+(s-d)/(i[r+1]-d))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),c=t||(s.isVector2?new Ue:new N);return c.copy(l).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,r=[],a=[],s=[],l=new N,c=new wt;for(let f=0;f<=e;f++){let _=f/e;r[f]=this.getTangentAt(_,new N)}a[0]=new N,s[0]=new N;let h=Number.MAX_VALUE,d=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=h&&(h=d,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),u<=h&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(mi(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(l,_))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(mi(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let _=1;_<=e;_++)a[_].applyMatrix4(c.makeRotationAxis(r[_],f*_)),s[_].crossVectors(r[_],a[_])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cs=class extends qi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let i=t||new Ue,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*d-f*p+this.aX,h=u*p+f*d+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends cs{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,e=0,t=0,i=0;function r(a,s,l,c){n=a,e=l,t=-3*a+3*s-2*l-c,i=2*a-2*s+l+c}return{initCatmullRom:function(a,s,l,c,h){r(s,l,h*(l-a),h*(c-s))},initNonuniformCatmullRom:function(a,s,l,c,h,d,p){let u=(s-a)/h-(l-a)/(h+d)+(l-s)/d,f=(l-s)/d-(c-s)/(d+p)+(c-l)/p;u*=d,f*=d,r(s,l,u,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var fo=new N,cc=new Eh,hc=new Eh,dc=new Eh,Mr=class extends qi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,c,h=Math.floor(s),d=s-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:d===0&&h===a-1&&(h=a-2,d=1),this.closed||h>0?l=r[(h-1)%a]:(fo.subVectors(r[0],r[1]).add(r[0]),l=fo);let p=r[h%a],u=r[(h+1)%a];if(this.closed||h+2<a?c=r[(h+2)%a]:(fo.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);S<1e-4&&(S=1),_<1e-4&&(_=S),m<1e-4&&(m=S),cc.initNonuniformCatmullRom(l.x,p.x,u.x,c.x,_,S,m),hc.initNonuniformCatmullRom(l.y,p.y,u.y,c.y,_,S,m),dc.initNonuniformCatmullRom(l.z,p.z,u.z,c.z,_,S,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(l.x,p.x,u.x,c.x,this.tension),hc.initCatmullRom(l.y,p.y,u.y,c.y,this.tension),dc.initCatmullRom(l.z,p.z,u.z,c.z,this.tension));return i.set(cc.calc(d),hc.calc(d),dc.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),l=n*n;return(2*t-2*i+a+s)*(n*l)+(-3*t+3*i-2*a-s)*l+a*n+t}function ts(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function is(n,e,t,i,r){return(function(a,s){let l=1-a;return l*l*l*s})(n,e)+(function(a,s){let l=1-a;return 3*l*l*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var zo=class extends qi{constructor(e=new Ue,t=new Ue,i=new Ue,r=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ue){let i=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return i.set(is(e,r.x,a.x,s.x,l.x),is(e,r.y,a.y,s.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends qi{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return i.set(is(e,r.x,a.x,s.x,l.x),is(e,r.y,a.y,s.y,l.y),is(e,r.z,a.z,s.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends qi{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends qi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends qi{constructor(e=new Ue,t=new Ue,i=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ts(e,r.x,a.x,s.x),ts(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends qi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ts(e,r.x,a.x,s.x),ts(e,r.y,a.y,s.y),ts(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,c=r[s===0?s:s-1],h=r[s],d=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(Cu(l,c.x,h.x,d.x,p.x),Cu(l,c.y,h.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ue().fromArray(r))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Mr,CubicBezierCurve:zo,CubicBezierCurve3:Wc,EllipseCurve:cs,LineCurve:ko,LineCurve3:Xc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Vo,SplineCurve:Wo}),jc=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,l=this.curves[a],c=l.getLength(),h=c===0?0:1-s/c;return l.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(l);for(let h=0;h<c.length;h++){let d=c[h];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Xo[r.type]().fromJSON(r))}return this}},hs=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ko(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Go(this.currentPoint.clone(),new Ue(e,t),new Ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let l=new zo(this.currentPoint.clone(),new Ue(e,t),new Ue(i,r),new Ue(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,l,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,i,r,a,s,l,c),this}absellipse(e,t,i,r,a,s,l,c){let h=new cs(e,t,i,r,a,s,l,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jo=class n extends mt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=mi(r,0,2*Math.PI);let a=[],s=[],l=[],c=[],h=[],d=1/t,p=new N,u=new Ue,f=new N,_=new N,S=new N,m=0,E=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,E=e[y+1].y-e[y].y,f.x=1*E,f.y=-m,f.z=0*E,S.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(S.x,S.y,S.z);break;default:m=e[y+1].x-e[y].x,E=e[y+1].y-e[y].y,f.x=1*E,f.y=-m,f.z=0*E,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),c.push(f.x,f.y,f.z),S.copy(_)}for(let y=0;y<=t;y++){let v=i+y*d*r,C=Math.sin(v),L=Math.cos(v);for(let P=0;P<=e.length-1;P++){p.x=e[P].x*C,p.y=e[P].y,p.z=e[P].x*L,s.push(p.x,p.y,p.z),u.x=y/t,u.y=P/(e.length-1),l.push(u.x,u.y);let H=c[3*P+0]*C,q=c[3*P+1],W=c[3*P+0]*L;h.push(H,q,W)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let C=v+y*e.length,L=C,P=C+e.length,H=C+e.length+1,q=C+1;a.push(L,P,q),a.push(H,q,P)}this.setIndex(a),this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(l,2)),this.setAttribute("normal",new pt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Yc=class n extends jo{constructor(e=1,t=1,i=4,r=8){let a=new hs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},qc=class n extends mt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],c=[],h=new N,d=new Ue;s.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=i+p/t*r;h.x=e*Math.cos(f),h.y=e*Math.sin(f),s.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(s[u]/e+1)/2,d.y=(s[u+1]/e+1)/2,c.push(d.x,d.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yo=class n extends mt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),a=Math.floor(a);let d=[],p=[],u=[],f=[],_=0,S=[],m=i/2,E=0;function y(v){let C=_,L=new Ue,P=new N,H=0,q=v===!0?e:t,W=v===!0?1:-1;for(let oe=1;oe<=r;oe++)p.push(0,m*W,0),u.push(0,W,0),f.push(.5,.5),_++;let Q=_;for(let oe=0;oe<=r;oe++){let G=oe/r*c+l,$=Math.cos(G),se=Math.sin(G);P.x=q*se,P.y=m*W,P.z=q*$,p.push(P.x,P.y,P.z),u.push(0,W,0),L.x=.5*$+.5,L.y=.5*se*W+.5,f.push(L.x,L.y),_++}for(let oe=0;oe<r;oe++){let G=C+oe,$=Q+oe;v===!0?d.push($,$+1,G):d.push($+1,$,G),H+=3}h.addGroup(E,H,v===!0?1:2),E+=H}(function(){let v=new N,C=new N,L=0,P=(t-e)/i;for(let H=0;H<=a;H++){let q=[],W=H/a,Q=W*(t-e)+e;for(let oe=0;oe<=r;oe++){let G=oe/r,$=G*c+l,se=Math.sin($),Ce=Math.cos($);C.x=Q*se,C.y=-W*i+m,C.z=Q*Ce,p.push(C.x,C.y,C.z),v.set(se,P,Ce).normalize(),u.push(v.x,v.y,v.z),f.push(G,1-W),q.push(_++)}S.push(q)}for(let H=0;H<r;H++)for(let q=0;q<a;q++){let W=S[q][H],Q=S[q+1][H],oe=S[q+1][H+1],G=S[q][H+1];d.push(W,Q,G),d.push(Q,oe,G),L+=6}h.addGroup(E,L,0),E+=L})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zc=class n extends Yo{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,i,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class n extends mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function l(u,f,_,S){let m=S+1,E=[];for(let y=0;y<=m;y++){E[y]=[];let v=u.clone().lerp(_,y/m),C=f.clone().lerp(_,y/m),L=m-y;for(let P=0;P<=L;P++)E[y][P]=P===0&&y===m?v:v.clone().lerp(C,P/L)}for(let y=0;y<m;y++)for(let v=0;v<2*(m-y)-1;v++){let C=Math.floor(v/2);v%2==0?(c(E[y][C+1]),c(E[y+1][C]),c(E[y][C])):(c(E[y][C+1]),c(E[y+1][C+1]),c(E[y+1][C]))}}function c(u){a.push(u.x,u.y,u.z)}function h(u,f){let _=3*u;f.x=e[_+0],f.y=e[_+1],f.z=e[_+2]}function d(u,f,_,S){S<0&&u.x===1&&(s[f]=u.x-1),_.x===0&&_.z===0&&(s[f]=S/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new N,_=new N,S=new N;for(let m=0;m<t.length;m+=3)h(t[m+0],f),h(t[m+1],_),h(t[m+2],S),l(f,_,S,u)})(r),(function(u){let f=new N;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(u),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z})(i),(function(){let u=new N;for(let _=0;_<a.length;_+=3){u.x=a[_+0],u.y=a[_+1],u.z=a[_+2];let S=p(u)/2/Math.PI+.5,m=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(S,1-m)}var f;(function(){let _=new N,S=new N,m=new N,E=new N,y=new Ue,v=new Ue,C=new Ue;for(let L=0,P=0;L<a.length;L+=9,P+=6){_.set(a[L+0],a[L+1],a[L+2]),S.set(a[L+3],a[L+4],a[L+5]),m.set(a[L+6],a[L+7],a[L+8]),y.set(s[P+0],s[P+1]),v.set(s[P+2],s[P+3]),C.set(s[P+4],s[P+5]),E.copy(_).add(S).add(m).divideScalar(3);let H=p(E);d(y,P+0,_,H),d(v,P+2,S,H),d(C,P+4,m,H)}})(),(function(){for(let _=0;_<s.length;_+=6){let S=s[_+0],m=s[_+2],E=s[_+4],y=Math.max(S,m,E),v=Math.min(S,m,E);y>.9&&v<.1&&(S<.2&&(s[_+0]+=1),m<.2&&(s[_+2]+=1),E<.2&&(s[_+4]+=1))}})()})(),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(a.slice(),3)),this.setAttribute("uv",new pt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Jc=class n extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},mo=new N,go=new N,uc=new N,vo=new Jn,Kc=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ia*t),s=e.getIndex(),l=e.getAttribute("position"),c=s?s.count:l.count,h=[0,0,0],d=["a","b","c"],p=new Array(3),u={},f=[];for(let _=0;_<c;_+=3){s?(h[0]=s.getX(_),h[1]=s.getX(_+1),h[2]=s.getX(_+2)):(h[0]=_,h[1]=_+1,h[2]=_+2);let{a:S,b:m,c:E}=vo;if(S.fromBufferAttribute(l,h[0]),m.fromBufferAttribute(l,h[1]),E.fromBufferAttribute(l,h[2]),vo.getNormal(uc),p[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(E.x*r)},${Math.round(E.y*r)},${Math.round(E.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let y=0;y<3;y++){let v=(y+1)%3,C=p[y],L=p[v],P=vo[d[y]],H=vo[d[v]],q=`${C}_${L}`,W=`${L}_${C}`;W in u&&u[W]?(uc.dot(u[W].normal)<=a&&(f.push(P.x,P.y,P.z),f.push(H.x,H.y,H.z)),u[W]=null):q in u||(u[q]={index0:h[y],index1:h[v],normal:uc.clone()})}}for(let _ in u)if(u[_]){let{index0:S,index1:m}=u[_];mo.fromBufferAttribute(l,S),go.fromBufferAttribute(l,m),f.push(mo.x,mo.y,mo.z),f.push(go.x,go.y,go.z)}this.setAttribute("position",new pt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qo=class extends hs{constructor(e){super(e),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new hs().fromJSON(r))}return this}},F0=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Pu(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,c,h,d,p,u,f;if(i&&(a=(function(_,S,m,E){let y=[],v,C,L,P,H;for(v=0,C=S.length;v<C;v++)L=S[v]*E,P=v<C-1?S[v+1]*E:_.length,H=Pu(_,L,P,E,!1),H===H.next&&(H.steiner=!0),y.push(j0(H));for(y.sort(V0),v=0;v<y.length;v++)m=W0(y[v],m);return m})(n,e,a,t)),n.length>80*t){l=h=n[0],c=d=n[1];for(let _=t;_<r;_+=t)p=n[_],u=n[_+1],p<l&&(l=p),u<c&&(c=u),p>h&&(h=p),u>d&&(d=u);f=Math.max(h-l,d-c),f=f!==0?32767/f:0}return ds(a,s,t,l,c,f,0),s};function Pu(n,e,t,i,r){let a,s;if(r===(function(l,c,h,d){let p=0;for(let u=c,f=h-d;u<h;u+=d)p+=(l[f]-l[u])*(l[u+1]+l[f+1]),f=u;return p})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Lu(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Lu(a,n[a],n[a+1],s);return s&&el(s,s.next)&&(ps(s),s=s.next),s}function Er(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!el(i,i.next)&&ti(i.prev,i,i.next)!==0)i=i.next;else{if(ps(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ds(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(d,p,u,f){let _=d;do _.z===0&&(_.z=Qc(_.x,_.y,p,u,f)),_.prevZ=_.prev,_.nextZ=_.next,_=_.next;while(_!==d);_.prevZ.nextZ=null,_.prevZ=null,(function(S){let m,E,y,v,C,L,P,H,q=1;do{for(E=S,S=null,C=null,L=0;E;){for(L++,y=E,P=0,m=0;m<q&&(P++,y=y.nextZ,y);m++);for(H=q;P>0||H>0&&y;)P!==0&&(H===0||!y||E.z<=y.z)?(v=E,E=E.nextZ,P--):(v=y,y=y.nextZ,H--),C?C.nextZ=v:S=v,v.prevZ=C,C=v;E=y}C.nextZ=null,q*=2}while(L>1)})(_)})(n,i,r,a);let l,c,h=n;for(;n.prev!==n.next;)if(l=n.prev,c=n.next,a?z0(n,i,r,a):H0(n))e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ps(n),n=c.next,h=c.next;else if((n=c)===h){s?s===1?ds(n=k0(Er(n),e,t),e,t,i,r,a,2):s===2&&G0(n,e,t,i,r,a):ds(Er(n),e,t,i,r,a,1);break}}function H0(n){let e=n.prev,t=n,i=n.next;if(ti(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,l=e.y,c=t.y,h=i.y,d=r<a?r<s?r:s:a<s?a:s,p=l<c?l<h?l:h:c<h?c:h,u=r>a?r>s?r:s:a>s?a:s,f=l>c?l>h?l:h:c>h?c:h,_=i.next;for(;_!==e;){if(_.x>=d&&_.x<=u&&_.y>=p&&_.y<=f&&ta(r,l,a,c,s,h,_.x,_.y)&&ti(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function z0(n,e,t,i){let r=n.prev,a=n,s=n.next;if(ti(r,a,s)>=0)return!1;let l=r.x,c=a.x,h=s.x,d=r.y,p=a.y,u=s.y,f=l<c?l<h?l:h:c<h?c:h,_=d<p?d<u?d:u:p<u?p:u,S=l>c?l>h?l:h:c>h?c:h,m=d>p?d>u?d:u:p>u?p:u,E=Qc(f,_,e,t,i),y=Qc(S,m,e,t,i),v=n.prevZ,C=n.nextZ;for(;v&&v.z>=E&&C&&C.z<=y;){if(v.x>=f&&v.x<=S&&v.y>=_&&v.y<=m&&v!==r&&v!==s&&ta(l,d,c,p,h,u,v.x,v.y)&&ti(v.prev,v,v.next)>=0||(v=v.prevZ,C.x>=f&&C.x<=S&&C.y>=_&&C.y<=m&&C!==r&&C!==s&&ta(l,d,c,p,h,u,C.x,C.y)&&ti(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;v&&v.z>=E;){if(v.x>=f&&v.x<=S&&v.y>=_&&v.y<=m&&v!==r&&v!==s&&ta(l,d,c,p,h,u,v.x,v.y)&&ti(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;C&&C.z<=y;){if(C.x>=f&&C.x<=S&&C.y>=_&&C.y<=m&&C!==r&&C!==s&&ta(l,d,c,p,h,u,C.x,C.y)&&ti(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function k0(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!el(r,a)&&op(r,i,i.next,a)&&us(r,a)&&us(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ps(i),ps(i.next),i=n=a),i=i.next}while(i!==n);return Er(i)}function G0(n,e,t,i,r,a){let s=n;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&Y0(s,l)){let c=lp(s,l);return s=Er(s,s.next),c=Er(c,c.next),ds(s,e,t,i,r,a,0),void ds(c,e,t,i,r,a,0)}l=l.next}s=s.next}while(s!==n)}function V0(n,e){return n.x-e.x}function W0(n,e){let t=(function(r,a){let s,l=a,c=-1/0,h=r.x,d=r.y;do{if(d<=l.y&&d>=l.next.y&&l.next.y!==l.y){let m=l.x+(d-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(m<=h&&m>c&&(c=m,s=l.x<l.next.x?l:l.next,m===h))return s}l=l.next}while(l!==a);if(!s)return null;let p=s,u=s.x,f=s.y,_,S=1/0;l=s;do h>=l.x&&l.x>=u&&h!==l.x&&ta(d<f?h:c,d,u,f,d<f?c:h,d,l.x,l.y)&&(_=Math.abs(d-l.y)/(h-l.x),us(l,r)&&(_<S||_===S&&(l.x>s.x||l.x===s.x&&X0(s,l)))&&(s=l,S=_)),l=l.next;while(l!==p);return s})(n,e);if(!t)return e;let i=lp(t,n);return Er(i,i.next),Er(t,t.next)}function X0(n,e){return ti(n.prev,n,e.prev)<0&&ti(e.next,n,n.next)<0}function Qc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function j0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ta(n,e,t,i,r,a,s,l){return(r-s)*(e-l)>=(n-s)*(a-l)&&(n-s)*(i-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(i-l)}function Y0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&op(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(us(n,e)&&us(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,l=(t.y+i.y)/2;do r.y>l!=r.next.y>l&&r.next.y!==r.y&&s<(r.next.x-r.x)*(l-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(ti(n.prev,n,e.prev)||ti(n,e.prev,e))||el(n,e)&&ti(n.prev,n,n.next)>0&&ti(e.prev,e,e.next)>0)}function ti(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function el(n,e){return n.x===e.x&&n.y===e.y}function op(n,e,t,i){let r=_o(ti(n,e,t)),a=_o(ti(n,e,i)),s=_o(ti(t,i,n)),l=_o(ti(t,i,e));return r!==a&&s!==l||!(r!==0||!yo(n,t,e))||!(a!==0||!yo(n,i,e))||!(s!==0||!yo(t,n,i))||!(l!==0||!yo(t,e,i))}function yo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _o(n){return n>0?1:n<0?-1:0}function us(n,e){return ti(n.prev,n,n.next)<0?ti(n,e,n.next)>=0&&ti(n,n.prev,e)>=0:ti(n,e,n.prev)<0||ti(n,n.next,e)<0}function lp(n,e){let t=new $c(n.i,n.x,n.y),i=new $c(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Lu(n,e,t,i){let r=new $c(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ps(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $c(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Qn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Iu(e),Uu(i,e);let s=e.length;t.forEach(Iu);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Uu(i,t[c]);let l=F0(i,r);for(let c=0;c<l.length;c+=3)a.push(l.slice(c,c+3));return a}};function Iu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var eh=class n extends mt{constructor(e=new qo([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let l=0,c=e.length;l<c;l++)s(e[l]);function s(l){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,E=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:q0,v,C,L,P,H,q=!1;E&&(v=E.getSpacedPoints(d),q=!0,u=!1,C=E.computeFrenetFrames(d,!1),L=new N,P=new N,H=new N),u||(m=0,f=0,_=0,S=0);let W=l.extractPoints(h),Q=W.shape,oe=W.holes;if(!Qn.isClockWise(Q)){Q=Q.reverse();for(let Z=0,K=oe.length;Z<K;Z++){let re=oe[Z];Qn.isClockWise(re)&&(oe[Z]=re.reverse())}}let G=Qn.triangulateShape(Q,oe),$=Q;for(let Z=0,K=oe.length;Z<K;Z++){let re=oe[Z];Q=Q.concat(re)}function se(Z,K,re){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(K,re)}let Ce=Q.length,Fe=G.length;function xe(Z,K,re){let be,Ee,O,Me=Z.x-K.x,ie=Z.y-K.y,ne=re.x-Z.x,De=re.y-Z.y,Xe=Me*Me+ie*ie,We=Me*De-ie*ne;if(Math.abs(We)>Number.EPSILON){let qe=Math.sqrt(Xe),ht=Math.sqrt(ne*ne+De*De),tt=K.x-ie/qe,et=K.y+Me/qe,gt=((re.x-De/ht-tt)*De-(re.y+ne/ht-et)*ne)/(Me*De-ie*ne);be=tt+Me*gt-Z.x,Ee=et+ie*gt-Z.y;let zt=be*be+Ee*Ee;if(zt<=2)return new Ue(be,Ee);O=Math.sqrt(zt/2)}else{let qe=!1;Me>Number.EPSILON?ne>Number.EPSILON&&(qe=!0):Me<-Number.EPSILON?ne<-Number.EPSILON&&(qe=!0):Math.sign(ie)===Math.sign(De)&&(qe=!0),qe?(be=-ie,Ee=Me,O=Math.sqrt(Xe)):(be=Me,Ee=ie,O=Math.sqrt(Xe/2))}return new Ue(be/O,Ee/O)}let ve=[];for(let Z=0,K=$.length,re=K-1,be=Z+1;Z<K;Z++,re++,be++)re===K&&(re=0),be===K&&(be=0),ve[Z]=xe($[Z],$[re],$[be]);let we=[],ee,pe=ve.concat();for(let Z=0,K=oe.length;Z<K;Z++){let re=oe[Z];ee=[];for(let be=0,Ee=re.length,O=Ee-1,Me=be+1;be<Ee;be++,O++,Me++)O===Ee&&(O=0),Me===Ee&&(Me=0),ee[be]=xe(re[be],re[O],re[Me]);we.push(ee),pe=pe.concat(ee)}for(let Z=0;Z<m;Z++){let K=Z/m,re=f*Math.cos(K*Math.PI/2),be=_*Math.sin(K*Math.PI/2)+S;for(let Ee=0,O=$.length;Ee<O;Ee++){let Me=se($[Ee],ve[Ee],be);B(Me.x,Me.y,-re)}for(let Ee=0,O=oe.length;Ee<O;Ee++){let Me=oe[Ee];ee=we[Ee];for(let ie=0,ne=Me.length;ie<ne;ie++){let De=se(Me[ie],ee[ie],be);B(De.x,De.y,-re)}}}let ke=_+S;for(let Z=0;Z<Ce;Z++){let K=u?se(Q[Z],pe[Z],ke):Q[Z];q?(P.copy(C.normals[0]).multiplyScalar(K.x),L.copy(C.binormals[0]).multiplyScalar(K.y),H.copy(v[0]).add(P).add(L),B(H.x,H.y,H.z)):B(K.x,K.y,0)}for(let Z=1;Z<=d;Z++)for(let K=0;K<Ce;K++){let re=u?se(Q[K],pe[K],ke):Q[K];q?(P.copy(C.normals[Z]).multiplyScalar(re.x),L.copy(C.binormals[Z]).multiplyScalar(re.y),H.copy(v[Z]).add(P).add(L),B(H.x,H.y,H.z)):B(re.x,re.y,p/d*Z)}for(let Z=m-1;Z>=0;Z--){let K=Z/m,re=f*Math.cos(K*Math.PI/2),be=_*Math.sin(K*Math.PI/2)+S;for(let Ee=0,O=$.length;Ee<O;Ee++){let Me=se($[Ee],ve[Ee],be);B(Me.x,Me.y,p+re)}for(let Ee=0,O=oe.length;Ee<O;Ee++){let Me=oe[Ee];ee=we[Ee];for(let ie=0,ne=Me.length;ie<ne;ie++){let De=se(Me[ie],ee[ie],be);q?B(De.x,De.y+v[d-1].y,v[d-1].x+re):B(De.x,De.y,p+re)}}}function F(Z,K){let re=Z.length;for(;--re>=0;){let be=re,Ee=re-1;Ee<0&&(Ee=Z.length-1);for(let O=0,Me=d+2*m;O<Me;O++){let ie=Ce*O,ne=Ce*(O+1);le(K+be+ie,K+Ee+ie,K+Ee+ne,K+be+ne)}}}function B(Z,K,re){c.push(Z),c.push(K),c.push(re)}function Y(Z,K,re){X(Z),X(K),X(re);let be=r.length/3,Ee=y.generateTopUV(i,r,be-3,be-2,be-1);ce(Ee[0]),ce(Ee[1]),ce(Ee[2])}function le(Z,K,re,be){X(Z),X(K),X(be),X(K),X(re),X(be);let Ee=r.length/3,O=y.generateSideWallUV(i,r,Ee-6,Ee-3,Ee-2,Ee-1);ce(O[0]),ce(O[1]),ce(O[3]),ce(O[1]),ce(O[2]),ce(O[3])}function X(Z){r.push(c[3*Z+0]),r.push(c[3*Z+1]),r.push(c[3*Z+2])}function ce(Z){a.push(Z.x),a.push(Z.y)}(function(){let Z=r.length/3;if(u){let K=0,re=Ce*K;for(let be=0;be<Fe;be++){let Ee=G[be];Y(Ee[2]+re,Ee[1]+re,Ee[0]+re)}K=d+2*m,re=Ce*K;for(let be=0;be<Fe;be++){let Ee=G[be];Y(Ee[0]+re,Ee[1]+re,Ee[2]+re)}}else{for(let K=0;K<Fe;K++){let re=G[K];Y(re[2],re[1],re[0])}for(let K=0;K<Fe;K++){let re=G[K];Y(re[0]+Ce*d,re[1]+Ce*d,re[2]+Ce*d)}}i.addGroup(Z,r.length/3-Z,0)})(),(function(){let Z=r.length/3,K=0;F($,K),K+=$.length;for(let re=0,be=oe.length;re<be;re++){let Ee=oe[re];F(Ee,K),K+=Ee.length}i.addGroup(Z,r.length/3-Z,1)})()}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let l=t[a];r.shapes.push(l.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];i.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xo[r.type]().fromJSON(r)),new n(i,e.options)}},q0={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],l=e[3*i],c=e[3*i+1],h=e[3*r],d=e[3*r+1];return[new Ue(a,s),new Ue(l,c),new Ue(h,d)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],l=e[3*t+1],c=e[3*t+2],h=e[3*i],d=e[3*i+1],p=e[3*i+2],u=e[3*r],f=e[3*r+1],_=e[3*r+2],S=e[3*a],m=e[3*a+1],E=e[3*a+2];return Math.abs(l-d)<Math.abs(s-h)?[new Ue(s,1-c),new Ue(h,1-p),new Ue(u,1-_),new Ue(S,1-E)]:[new Ue(l,1-c),new Ue(d,1-p),new Ue(f,1-_),new Ue(m,1-E)]}},fs=class n extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},th=class n extends Sr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ya=class n extends mt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let l=[],c=[],h=[],d=[],p=e,u=(t-e)/(r=Math.max(1,r)),f=new N,_=new Ue;for(let S=0;S<=r;S++){for(let m=0;m<=i;m++){let E=a+m/i*s;f.x=p*Math.cos(E),f.y=p*Math.sin(E),c.push(f.x,f.y,f.z),h.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,d.push(_.x,_.y)}p+=u}for(let S=0;S<r;S++){let m=S*(i+1);for(let E=0;E<i;E++){let y=E+m,v=y,C=y+i+1,L=y+i+2,P=y+1;l.push(v,C,P),l.push(C,L,P)}}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ih=class n extends mt{constructor(e=new qo([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],l=0,c=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(l,c,d),l+=c,c=0;function h(d){let p=r.length/3,u=d.extractPoints(t),f=u.shape,_=u.holes;Qn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,E=_.length;m<E;m++){let y=_[m];Qn.isClockWise(y)===!0&&(_[m]=y.reverse())}let S=Qn.triangulateShape(f,_);for(let m=0,E=_.length;m<E;m++){let y=_[m];f=f.concat(y)}for(let m=0,E=f.length;m<E;m++){let y=f[m];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let m=0,E=S.length;m<E;m++){let y=S[m],v=y[0]+p,C=y[1]+p,L=y[2]+p;i.push(v,C,L),c+=3}}this.setIndex(i),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},nh=class n extends mt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+l,Math.PI),h=0,d=[],p=new N,u=new N,f=[],_=[],S=[],m=[];for(let E=0;E<=i;E++){let y=[],v=E/i,C=0;E===0&&s===0?C=.5/t:E===i&&c===Math.PI&&(C=-.5/t);for(let L=0;L<=t;L++){let P=L/t;p.x=-e*Math.cos(r+P*a)*Math.sin(s+v*l),p.y=e*Math.cos(s+v*l),p.z=e*Math.sin(r+P*a)*Math.sin(s+v*l),_.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),m.push(P+C,1-v),y.push(h++)}d.push(y)}for(let E=0;E<i;E++)for(let y=0;y<t;y++){let v=d[E][y+1],C=d[E][y],L=d[E+1][y],P=d[E+1][y+1];(E!==0||s>0)&&f.push(v,C,P),(E!==i-1||c<Math.PI)&&f.push(C,L,P)}this.setIndex(f),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(S,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rh=class n extends Sr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ah=class n extends mt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],l=[],c=[],h=[],d=new N,p=new N,u=new N;for(let f=0;f<=i;f++)for(let _=0;_<=r;_++){let S=_/r*a,m=f/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(_/r),h.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=r;_++){let S=(r+1)*f+_-1,m=(r+1)*(f-1)+_-1,E=(r+1)*(f-1)+_,y=(r+1)*f+_;s.push(S,m,y),s.push(m,E,y)}this.setIndex(s),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},sh=class n extends mt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],p=new N,u=new N,f=new N,_=new N,S=new N,m=new N,E=new N;for(let v=0;v<=i;++v){let C=v/i*a*Math.PI*2;y(C,a,s,e,f),y(C+.01,a,s,e,_),m.subVectors(_,f),E.addVectors(_,f),S.crossVectors(m,E),E.crossVectors(S,m),S.normalize(),E.normalize();for(let L=0;L<=r;++L){let P=L/r*Math.PI*2,H=-t*Math.cos(P),q=t*Math.sin(P);p.x=f.x+(H*E.x+q*S.x),p.y=f.y+(H*E.y+q*S.y),p.z=f.z+(H*E.z+q*S.z),c.push(p.x,p.y,p.z),u.subVectors(p,f).normalize(),h.push(u.x,u.y,u.z),d.push(v/i),d.push(L/r)}}for(let v=1;v<=i;v++)for(let C=1;C<=r;C++){let L=(r+1)*(v-1)+(C-1),P=(r+1)*v+(C-1),H=(r+1)*v+C,q=(r+1)*(v-1)+C;l.push(L,P,q),l.push(P,H,q)}function y(v,C,L,P,H){let q=Math.cos(v),W=Math.sin(v),Q=L/C*v,oe=Math.cos(Q);H.x=P*(2+oe)*.5*q,H.y=P*(2+oe)*W*.5,H.z=P*Math.sin(Q)*.5}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},_a=class n extends mt{constructor(e=new Vo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new N,c=new N,h=new Ue,d=new N,p=[],u=[],f=[],_=[];function S(m){d=e.getPointAt(m/t,d);let E=s.normals[m],y=s.binormals[m];for(let v=0;v<=r;v++){let C=v/r*Math.PI*2,L=Math.sin(C),P=-Math.cos(C);c.x=P*E.x+L*y.x,c.y=P*E.y+L*y.y,c.z=P*E.z+L*y.z,c.normalize(),u.push(c.x,c.y,c.z),l.x=d.x+i*c.x,l.y=d.y+i*c.y,l.z=d.z+i*c.z,p.push(l.x,l.y,l.z)}}(function(){for(let m=0;m<t;m++)S(m);S(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let E=0;E<=r;E++)h.x=m/t,h.y=E/r,f.push(h.x,h.y)})(),(function(){for(let m=1;m<=t;m++)for(let E=1;E<=r;E++){let y=(r+1)*(m-1)+(E-1),v=(r+1)*m+(E-1),C=(r+1)*m+E,L=(r+1)*(m-1)+E;_.push(y,v,L),_.push(v,C,L)}})()})(),this.setIndex(_),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oh=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new N,a=new N;if(e.index!==null){let s=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let h=0,d=c.length;h<d;++h){let p=c[h],u=p.start;for(let f=u,_=u+p.count;f<_;f+=3)for(let S=0;S<3;S++){let m=l.getX(f+S),E=l.getX(f+(S+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,E),Du(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,c=s.count/3;l<c;l++)for(let h=0;h<3;h++){let d=3*l+h,p=3*l+(h+1)%3;r.fromBufferAttribute(s,d),a.fromBufferAttribute(s,p),Du(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Du(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var ig=Object.freeze({__proto__:null,BoxGeometry:ki,CapsuleGeometry:Yc,CircleGeometry:qc,ConeGeometry:Zc,CylinderGeometry:Yo,DodecahedronGeometry:Jc,EdgesGeometry:Kc,ExtrudeGeometry:eh,IcosahedronGeometry:fs,LatheGeometry:jo,OctahedronGeometry:th,PlaneGeometry:Ci,PolyhedronGeometry:Sr,RingGeometry:ya,ShapeGeometry:ih,SphereGeometry:nh,TetrahedronGeometry:rh,TorusGeometry:ah,TorusKnotGeometry:sh,TubeGeometry:_a,WireframeGeometry:oh});var Nn=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function xo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;i:{n:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break i}if(e>=a)break t;{let l=t[1];e<l&&(i=2,a=l);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let l=i+s>>>1;e<t[l]?s=l:i=l+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends xa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pd,endingEnd:Pd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],c=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case Ld:a=e,l=2*t-i;break;case Id:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ld:s=e,c=2*i-t;break;case Id:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let h=.5*(i-t),d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-t)/(r-t),S=_*_,m=S*_,E=-u*m+2*u*S-u*_,y=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*_+1,v=(-1-f)*m+(1.5+f)*S+.5*_,C=f*m-f*S;for(let L=0;L!==l;++L)a[L]=E*s[d+L]+y*s[h+L]+v*s[c+L]+C*s[p+L];return a}},ch=class extends xa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(i-t)/(r-t),p=1-d;for(let u=0;u!==l;++u)a[u]=s[h+u]*p+s[c+u]*d;return a}},hh=class extends xa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,s),e=!1;break}s=c}if(r!==void 0&&Z0(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fl,a=e.length-1,s=1;for(let l=1;l<a;++l){let c=!1,h=e[l];if(h!==e[l+1]&&(l!==1||h!==e[0]))if(r)c=!0;else{let d=l*i,p=d-i,u=d+i;for(let f=0;f!==i;++f){let _=t[d+f];if(_!==t[p+f]||_!==t[u+f]){c=!0;break}}}if(c){if(l!==s){e[s]=e[l];let d=l*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[d+u]}++s}}if(a>0){e[s]=e[a];for(let l=a*i,c=s*i,h=0;h!==i;++h)t[c+h]=t[l+h];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.TimeBufferType=Float32Array,tn.prototype.ValueBufferType=Float32Array,tn.prototype.DefaultInterpolation=Mo;var gr=class extends tn{};gr.prototype.ValueTypeName="bool",gr.prototype.ValueBufferType=Array,gr.prototype.DefaultInterpolation=bo,gr.prototype.InterpolantFactoryMethodLinear=void 0,gr.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends tn{};dh.prototype.ValueTypeName="color";var uh=class extends tn{};uh.prototype.ValueTypeName="number";var ph=class extends xa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t),h=e*l;for(let d=h+l;h!==d;h+=4)zi.slerpFlat(a,0,s,h-l,s,h,c);return a}},ns=class extends tn{InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion",ns.prototype.DefaultInterpolation=Mo,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends tn{};vr.prototype.ValueTypeName="string",vr.prototype.ValueBufferType=Array,vr.prototype.DefaultInterpolation=bo,vr.prototype.InterpolantFactoryMethodLinear=void 0,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends tn{};fh.prototype.ValueTypeName="vector";var mh=class{constructor(e,t,i){let r=this,a,s=!1,l=0,c=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){c++,s===!1&&r.onStart!==void 0&&r.onStart(d,l,c),s=!0},this.itemEnd=function(d){l++,r.onProgress!==void 0&&r.onProgress(d,l,c),l===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=h.length;p<u;p+=2){let f=h[p],_=h[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return _}return null}}},J0=new mh,gh=class{constructor(e){this.manager=e!==void 0?e:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends ni{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var pc=new wt,Ou=new N,Nu=new N,ms=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=class extends ms{constructor(){super(new vi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*ha*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gs=class extends ba{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bu=new wt,Ka=new N,fc=new N,yh=class extends ms{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ka.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ka),fc.copy(i.position),fc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fc),i.updateMatrixWorld(),r.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Bu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},ir=class extends ba{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new yh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_h=class extends ms{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jo=class extends ba{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ng=new wt,rg=new wt,ag=new wt;var Ma=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Fu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Fu(){return(typeof performance>"u"?Date:performance).now()}var sg=new N,og=new zi,lg=new N,cg=new N;var hg=new N,dg=new zi,ug=new N,pg=new N;var wh="\\[\\]\\.:\\/",K0=new RegExp("["+wh+"]","g"),mc="[^"+wh+"]",Q0="[^"+wh.replace("\\.","")+"]",$0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",mc)+/(WCOD+)?/.source.replace("WCOD",Q0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc)+"$"),em=["material","materials","bones","map"],Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=$0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);em.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let s=e[r];if(s===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=class{constructor(n,e,t){let i=t||Qt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray],Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var mg=new Ue;var gg=new N,vg=new N;var yg=new N;var _g=new N,xg=new wt,bg=new wt;var Mg=new N,Sg=new Je,Eg=new Je;var wg=new N,Tg=new N,Ag=new N;var Rg=new N,Cg=new as;var Pg=new rn;var Lg=new N;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var J=null,tl=["// noel.js - a wish for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const halo = light.burst();","await halo.rings();","","const dust = halo.scatter();","await tree.fill(dust);"],st={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.48,bloomStart:4.34,bloomEnd:5.42,roseOut:5.26,cloudFull:6.36,skelStart:6.1,skelEnd:6.8,fillStart:6.4,fillEnd:9.25,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},Tt=Math.PI*2,hp=4.25,ii=(n,e,t)=>n<e?e:n>t?t:n,Bt=(n,e,t)=>{let i=ii((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ah=n=>1-Math.pow(1-n,3),im=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Nt=(n,e)=>n+Math.random()*(e-n),ys=(n,e,t)=>n+(e-n)*t,Ta=n=>"rgb("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+")";function il(n,e,t,i,r,a){a=Math.min(a,i/2,r/2),n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function nm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function rm(){if(!J||!J.ctx)return;let n=J.ctx,e=[J.lightSprite,J.cloudTex,J.redBauble,J.goldBauble,J.snowSprite];n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",n.globalAlpha=1;for(let t=0;t<e.length;t++){let i=e[t];i&&n.drawImage(i,0,0,i.width||64,i.height||64)}n.globalCompositeOperation="lighter",n.globalAlpha=.6,J.lightSprite&&n.drawImage(J.lightSprite,4,4,16,16),J.cloudTex&&n.drawImage(J.cloudTex,2,2,96,96),J.redBauble&&n.drawImage(J.redBauble,8,8,24,24),J.goldBauble&&n.drawImage(J.goldBauble,34,8,24,24),J.snowSprite&&n.drawImage(J.snowSprite,60,8,20,20),J.giftSprites&&(n.drawImage(J.giftSprites.front,86,8,32,24),n.drawImage(J.giftSprites.lid,122,8,32,24),n.drawImage(J.giftSprites.light,158,8,32,32)),n.globalAlpha=1,n.lineCap="round",n.lineJoin="round";for(let t of[17.5,9.5,7.3,4.55,.95])n.lineWidth=t,n.strokeStyle="rgba(255,214,234,0.9)",n.beginPath(),n.moveTo(4,4),n.quadraticCurveTo(16,10,34,6),n.stroke();n.fillStyle="rgba(255,230,244,0.9)",n.fillRect(10,10,7,7),n.beginPath(),n.arc(22,14,3,0,Tt),n.fill(),n.restore(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,J.canvas.width,J.canvas.height)}function cp(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,n),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,Tt),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,Tt),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),i}function am(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Tt),e.fill();for(let i=0;i<6;i++)e.save(),e.rotate(i*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,Tt),e.fill(),n}function sm(n){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let l=n?28:44;for(let p=0;p<l;p++){let u=Math.random()*Tt,f=Math.sqrt(Math.random())*501.76*.68,_=Math.cos(u)*f,S=Math.sin(u)*f*.74,m=501.76*Nt(.15,.31),E=s.createRadialGradient(_,S,0,_,S,m),y=Math.random(),v=y<.4?"255,174,214":y<.7?"255,208,232":y<.88?"240,164,226":"255,232,226";E.addColorStop(0,"rgba("+v+","+Nt(.12,.25).toFixed(3)+")"),E.addColorStop(.42,"rgba("+v+","+Nt(.06,.13).toFixed(3)+")"),E.addColorStop(1,"rgba("+v+",0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,m,0,Tt),s.fill()}s.filter="blur(10px)";for(let p=0;p<(n?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),f=501.76*Nt(.18,.6),_=Math.cos(u)*f,S=Math.sin(u)*f*.68,m=501.76*Nt(.055,.13),E=s.createRadialGradient(_,S,0,_,S,m);E.addColorStop(0,"rgba(255,235,246,"+Nt(.18,.32).toFixed(3)+")"),E.addColorStop(.52,"rgba(255,198,228,0.09)"),E.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,m,0,Tt),s.fill()}s.filter="none";let c=n?11e3:24e3;for(let p=0;p<c;p++){let u=Math.pow(Math.random(),.62),f=Math.random()*Tt,_=501.76*u,S=Math.cos(f)*_,m=Math.sin(f)*_,E=.55+.45*Math.pow(.5+.5*Math.sin(f*3+u*10),2),y=ii(1.05-u*.88,.12,1)*E,v=Math.random(),C=v<.56?"255,186,218":v<.8?"255,228,240":v<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+C+","+(Nt(.06,.28)*y).toFixed(3)+")";let L=Nt(.55,1.55);s.beginPath(),s.arc(S,m,L,0,Tt),s.fill()}for(let p=0;p<(n?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,f=Math.random()*Tt,_=Math.cos(f)*501.76*u,S=Math.sin(f)*501.76*u,m=Nt(.8,2),E=s.createRadialGradient(_,S,0,_,S,m*3.2);E.addColorStop(0,"rgba(255,244,250,"+Nt(.55,.9).toFixed(2)+")"),E.addColorStop(.35,"rgba(255,206,234,"+Nt(.18,.32).toFixed(2)+")"),E.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,m*3.2,0,Tt),s.fill()}let h=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);h.addColorStop(0,"rgba(255,196,226,0.08)"),h.addColorStop(.54,"rgba(255,182,220,0.12)"),h.addColorStop(.82,"rgba(250,162,214,0.06)"),h.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,Tt),s.fill(),s.globalCompositeOperation="destination-in";let d=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.64,"rgba(0,0,0,0.96)"),d.addColorStop(.84,"rgba(0,0,0,0.48)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.beginPath(),s.arc(0,0,501.76,0,Tt),s.fill(),a}function Th(n,e,t){let i=document.createElement("canvas");i.width=Math.max(1,Math.ceil(n.w*e)),i.height=Math.max(1,Math.ceil(n.h*e));let r=i.getContext("2d");return r.setTransform(e,0,0,e,-n.x*e,-n.y*e),r.lineCap="butt",r.lineJoin="miter",t(r),i}function om(n,e,t){let i=e*.78,r=e*.2,a=e*.085,s=-e*.49,l=t*.48,c=t*.5,h=c-l,d=s+i,p=n.createLinearGradient(s,h,s+i,c);p.addColorStop(0,"#fbd2df"),p.addColorStop(.35,"#f6b7cc"),p.addColorStop(.72,"#ea9cb7"),p.addColorStop(1,"#d57f9d"),n.fillStyle=p,il(n,s,h,i,l,e*.018),n.fill(),n.save(),il(n,s,h,i,l,e*.018),n.clip();let u=n.createLinearGradient(s,c,s+i*.86,h);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.4,"rgba(255,248,252,0.03)"),u.addColorStop(.56,"rgba(255,252,254,0.30)"),u.addColorStop(.66,"rgba(255,240,247,0.07)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(s,h,i,l);let f=n.createLinearGradient(0,h+l*.62,0,c);f.addColorStop(0,"rgba(120,36,68,0)"),f.addColorStop(1,"rgba(110,32,62,0.26)"),n.fillStyle=f,n.fillRect(s,h,i,l),n.restore(),n.strokeStyle="rgba(255,240,246,0.55)",n.lineWidth=Math.max(1,e*.006),n.beginPath(),n.moveTo(s+e*.015,h+e*.008),n.lineTo(d-e*.015,h+e*.008),n.stroke(),n.strokeStyle="rgba(140,56,86,0.35)",n.beginPath(),n.moveTo(s+e*.015,c-e*.008),n.lineTo(d-e*.015,c-e*.008),n.stroke();let _=n.createLinearGradient(d,h-a,d+r,c);_.addColorStop(0,"#e999b5"),_.addColorStop(.5,"#cf7695"),_.addColorStop(1,"#b25f7d"),n.fillStyle=_,n.beginPath(),n.moveTo(d,h),n.lineTo(d+r,h-a),n.lineTo(d+r,c-a),n.lineTo(d,c),n.closePath(),n.fill();let S=i*.14,m=s+i*.45,E=n.createLinearGradient(m,0,m+S,0);E.addColorStop(0,"#f6c9da"),E.addColorStop(.32,"#fff6fa"),E.addColorStop(.62,"#ffe4ee"),E.addColorStop(1,"#edb0c6"),n.fillStyle=E,n.fillRect(m,h,S,l),n.strokeStyle="rgba(222,148,176,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(m,h,S,l);let y=d+r*.08,v=i*.115,C=n.createLinearGradient(y,0,y+v,0);C.addColorStop(0,"#edb3c8"),C.addColorStop(.5,"#ffe4ee"),C.addColorStop(1,"#d891ac"),n.fillStyle=C,n.beginPath(),n.moveTo(y,h-a*.08),n.lineTo(y+v,h-a*.1),n.lineTo(y+v,c-a*.9),n.lineTo(y,c-a*.88),n.closePath(),n.fill();let L=h+l*.4,P=l*.13,H=n.createLinearGradient(0,L,0,L+P);H.addColorStop(0,"#ffe7f0"),H.addColorStop(.5,"#fff6fa"),H.addColorStop(1,"#f2bcd1"),n.fillStyle=H,n.fillRect(s,L,i,P),n.beginPath(),n.moveTo(d,L),n.lineTo(d+r,L-a),n.lineTo(d+r,L+P-a),n.lineTo(d,L+P),n.closePath(),n.fillStyle="rgba(236,168,194,0.9)",n.fill(),n.strokeStyle="rgba(214,140,168,0.5)",n.lineWidth=Math.max(.8,e*.004),n.beginPath(),n.moveTo(s,L),n.lineTo(s+i,L),n.moveTo(s,L+P),n.lineTo(s+i,L+P),n.stroke()}function lm(n,e,t){let i=e*.83,r=e*.2,a=e*.088,s=t*.16,l=-i*.5,c=l+i,h=l+i*.48+r*.3,d=i*.135,p=h-d*.5,u=n.createLinearGradient(p,0,p+d,0);u.addColorStop(0,"#f6c9da"),u.addColorStop(.32,"#fff6fa"),u.addColorStop(.62,"#ffe4ee"),u.addColorStop(1,"#edb0c6");let f=n.createLinearGradient(l,-s-a,c+r,-s);f.addColorStop(0,"#ffe1ec"),f.addColorStop(.55,"#fbc4d8"),f.addColorStop(1,"#f0a4c0"),n.fillStyle=f,n.beginPath(),n.moveTo(l,-s),n.lineTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(l+r,-s-a),n.closePath(),n.fill(),n.fillStyle=u,n.beginPath(),n.moveTo(p,-s),n.lineTo(p+d,-s),n.lineTo(p+d+r,-s-a),n.lineTo(p+r,-s-a),n.closePath(),n.fill();let _=n.createLinearGradient(c,-s,c+r,0);_.addColorStop(0,"#e294b0"),_.addColorStop(1,"#b96481"),n.fillStyle=_,n.beginPath(),n.moveTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(c+r,-a),n.lineTo(c,0),n.closePath(),n.fill();let S=n.createLinearGradient(l,-s,c,0);S.addColorStop(0,"#ffe3ee"),S.addColorStop(.38,"#fac0d5"),S.addColorStop(1,"#e999b6"),n.fillStyle=S,il(n,l,-s,i,s,e*.016),n.fill(),n.fillStyle=u,n.fillRect(p,-s,d,s),n.strokeStyle="rgba(228,156,184,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(p,-s,d,s),n.strokeStyle="rgba(255,244,249,0.6)",n.beginPath(),n.moveTo(l+e*.02,-s+e*.007),n.lineTo(c-e*.02,-s+e*.007),n.stroke(),n.save(),n.translate(h,-s-a*.62);let m=e*.2,E=t*.115;for(let v of[-1,1]){let C=n.createLinearGradient(0,0,v*m*.6,E*1.9);C.addColorStop(0,"#ffeaf2"),C.addColorStop(.6,"#f9c2d6"),C.addColorStop(1,"#eb9fbb"),n.fillStyle=C,n.beginPath(),n.moveTo(v*m*.12,E*.1),n.bezierCurveTo(v*m*.42,E*.55,v*m*.58,E*1.15,v*m*.72,E*1.72),n.lineTo(v*m*.5,E*1.52),n.lineTo(v*m*.38,E*1.86),n.bezierCurveTo(v*m*.3,E*1.22,v*m*.12,E*.62,-v*m*.04,E*.16),n.closePath(),n.fill(),n.strokeStyle="rgba(224,150,178,0.55)",n.lineWidth=Math.max(.8,e*.004),n.stroke()}for(let v of[-1,1]){n.save(),n.translate(v*m*.46,-E*.62),n.rotate(v*.3);let C=n.createRadialGradient(-v*m*.24,-E*.18,0,0,0,m*.72);C.addColorStop(0,"#fff8fb"),C.addColorStop(.45,"#ffe1ec"),C.addColorStop(.85,"#f7bdd3"),C.addColorStop(1,"#e89bb8"),n.fillStyle=C,n.beginPath(),n.ellipse(0,0,m*.6,E*.78,0,0,Tt),n.fill(),n.strokeStyle="rgba(222,148,176,0.60)",n.lineWidth=Math.max(1,e*.005),n.stroke(),n.beginPath(),n.ellipse(v*m*.03,E*.03,m*.3,E*.43,v*-.12,0,Tt);let L=n.createLinearGradient(0,-E*.45,0,E*.45);L.addColorStop(0,"rgba(98,16,44,0.42)"),L.addColorStop(.55,"rgba(132,34,66,0.25)"),L.addColorStop(1,"rgba(255,226,238,0.22)"),n.fillStyle=L,n.fill(),n.beginPath(),n.ellipse(v*m*.06,E*.06,m*.27,E*.34,0,.2,Tt*.86),n.strokeStyle="rgba(210,130,160,0.45)",n.lineWidth=Math.max(.8,e*.004),n.stroke(),n.beginPath(),n.ellipse(-v*m*.12,-E*.2,m*.22,E*.25,0,Math.PI*1.02,Math.PI*1.88),n.strokeStyle="rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,e*.005),n.stroke(),n.restore()}let y=n.createRadialGradient(-m*.06,-E*.1,0,0,0,m*.24);y.addColorStop(0,"#ffffff"),y.addColorStop(.55,"#ffe8f1"),y.addColorStop(1,"#eaa5bf"),n.fillStyle=y,n.beginPath(),n.ellipse(0,0,m*.22,E*.42,0,0,Tt),n.fill(),n.strokeStyle="rgba(214,138,166,0.66)",n.lineWidth=Math.max(.9,e*.0045),n.stroke(),n.restore()}function cm(n,e){let t=e*1.05,i=n.createRadialGradient(0,0,0,0,0,t);i.addColorStop(0,"rgba(255,247,251,0.76)"),i.addColorStop(.3,"rgba(255,212,232,0.48)"),i.addColorStop(.66,"rgba(255,150,200,0.18)"),i.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,t,0,Tt),n.fill()}function hm(){if(!J||!J.gift)return;let n=J.gift,e=n.w,t=n.h,i=Math.max(1.5,Math.min(3,J.dpr*1.5)),r={x:-.53*e,y:-.03*t,w:1.06*e,h:.59*t},a={x:-.47*e,y:-.42*t,w:1.14*e,h:.49*t},s=e*2.1,l=Math.max(1,Math.min(1.5,640/s));J.giftSprites={frontBox:r,lidBox:a,front:Th(r,i,c=>om(c,e,t)),lid:Th(a,i,c=>lm(c,e,t)),light:Th({x:-e*1.05,y:-e*1.05,w:s,h:s},l,c=>cm(c,e))}}function dm(n,e,t,i){let r=Bt(st.lidStart,st.lidEnd,e),a=.9+.1*Bt(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,l=t.h,c=t.x,h=t.y,d=J.minD,p=.35+.65*Bt(.2,.7,e),u=n.createRadialGradient(c,h-l*.1,0,c,h-l*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),n.fillStyle=u,n.beginPath(),n.arc(c,h-l*.1,s*1.95,0,Tt),n.fill();let f=(.1+.84*Bt(st.lidStart-.12,st.lidStart+.22,e))*(1-Bt(st.flashEnd,st.flashEnd+.5,e));if(f>.01){let Q=h-l*.52-r*l*.22,oe=n.createLinearGradient(c-s*2.6,0,c+s*2.6,0);oe.addColorStop(0,"rgba(255,150,200,0)"),oe.addColorStop(.5,"rgba(255,222,238,"+.62*f+")"),oe.addColorStop(1,"rgba(255,150,200,0)"),n.fillStyle=oe,n.fillRect(c-s*2.6,Q-Math.max(.8,l*.012),s*5.2,Math.max(1.6,l*.024))}n.save(),n.translate(c,h),n.scale(a,a);let _=s*.78,S=s*.2,m=s*.085,E=-s*.49,y=l*.48,v=l*.5,C=v-y,L=E+_,P=J.giftSprites;n.beginPath(),n.moveTo(E,C),n.lineTo(L,C),n.lineTo(L+S,C-m),n.lineTo(E+S,C-m),n.closePath();let H=n.createLinearGradient(0,C-m,0,C);if(H.addColorStop(0,"#5a2338"),H.addColorStop(1,"#8e3f5c"),n.fillStyle=H,n.fill(),r>.01&&P){let Q=E+_*.46,oe=C-m*.5;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=r;let G=s*1.05;n.drawImage(P.light,Q-G,oe-G*.66,G*2,G*2*.66),n.restore()}P&&n.drawImage(P.front,P.frontBox.x,P.frontBox.y,P.frontBox.w,P.frontBox.h);let q=r*l*.33,W=l*.16;if(n.save(),n.translate(0,C-m*.35-q),n.rotate(-r*.17),n.translate(0,(1-r)*W),P&&n.drawImage(P.lid,P.lidBox.x,P.lidBox.y,P.lidBox.w,P.lidBox.h),n.restore(),e>st.lidStart-.18&&e<st.flashEnd+.55){let Q=Bt(st.lidStart-.18,st.lidStart+.2,e)*(1-Bt(st.flashEnd,st.flashEnd+.55,e));for(let oe=0;oe<16;oe++){let G=oe*2.399,$=s*(.42+.55*(oe*37%10)/10),se=Math.cos(G)*$,Ce=-l*.45+Math.sin(G)*$*.62,Fe=.4+.6*Math.sin(e*9+oe*1.7),xe=Math.max(1,s*.012*(.6+.5*Fe));n.globalAlpha=Q*(.35+.45*Fe),n.fillStyle=oe%3===0?"#ffe0ee":"#fff4fa",n.fillRect(se-xe/2,Ce-xe/2,xe,xe)}n.globalAlpha=1}n.restore()}function um(n,e,t,i,r){let a=r?11:12.5,s=r?15:18,l=13,c=11,h=20,d=1-Bt(5.35,5.95,e);if(d<=.01)return;let p=Math.min(318,t*.42),u=h+tl.length*s+c*2;n.save(),n.globalAlpha=d*.92,n.fillStyle="rgba(6,10,18,0.70)",il(n,22,22,p,u,9),n.fill(),n.strokeStyle="rgba(150,190,235,0.16)",n.lineWidth=1,n.stroke(),n.textAlign="left",n.textBaseline="top",n.font="700 "+(a+1)+"px Consolas,Menlo,monospace",n.fillStyle="#e7c98e",n.fillText("noel.js",22+l,22+c),n.font=a+"px Consolas,Menlo,monospace";let f=tl.reduce((E,y)=>E+y.length,0),S=Math.floor(Bt(.25,st.codeEnd,e)*f),m=null;for(let E=0;E<tl.length;E++){let y=tl[E],v=y.slice(0,Math.max(0,Math.min(y.length,S)));S-=y.length,v&&(n.fillStyle=y.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",n.fillText(v,22+l,22+c+h+E*s)),S<0&&!m&&(m={x:22+l+(v?n.measureText(v).width:0),y:22+c+h+E*s}),S===0&&!m&&(m={x:22+l+(v?n.measureText(v).width:0),y:22+c+h+E*s})}m&&Math.floor(e*2.2)%2===0&&(n.fillStyle="#e8f4ff",n.fillText("|",m.x,m.y)),n.restore()}function pm(n,e){let t=n*.5,i=e*.095,r=e*.83,a=n*.215,s=[];for(let l=0;l<9;l++){let c=l/8,h=r-(r-e*.29)*Math.pow(c,1.05),d=e*(.105*(1-c*.55));s.push({cy:h,top:h-d,hw:a*(1-c*.86)*(l===8?.5:1),t:c})}return{cx:t,topY:i,bottomY:r,tiers:s,w:n,h:e}}function dp(n){return[n.x+n.w*(-.49+.78*.46),n.y+n.h*.02-n.w*.085*.5]}function fm(n,e,t,i,r){let a=e.bottomY+i*.028,s=e.topY+i*.03,l=Math.max(e.baseHW*1.045,r*.16),c=a-(a-s)*Math.pow(ii(n,0,1),.9),h=l*Math.pow(1-ii(n,0,1),.86)+r*.005,d=-Math.PI/2+n*Tt*hp;return[e.cx+Math.cos(d)*h,c+Math.sin(d)*h*.215,h]}function Rh(n,e,t){let i=J.skel,r=J.minD,[a,s]=fm(n,i,e,t,r),l=J.gift,[c,h]=dp(l),d=Bt(0,.105,n);return[c+(a-c)*d,h+(s-h)*d]}function up(n,e){let t=n.tiers.slice().sort((i,r)=>r.cy-i.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let i=0;i<t.length-1;i++){let r=t[i],a=t[i+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),l=s*s*(3-2*s);return Math.max(2,ys(r.hw,a.hw,l))}}return Math.max(2,t[t.length-1].hw)}function mm(n){let e=[],t=J.isMobile?300:460,i=n.bottomY+(n.topY-n.bottomY)*.015,r=n.topY+(n.bottomY-n.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let l=s/t,c=ys(i,r,Math.pow(l,.94)),h=up(n,c)*.925,d=-Math.PI*.62+l*Tt*a;e.push([n.cx+Math.cos(d)*h,c+Math.sin(d)*h*.165])}return e}function pp(){let n=Math.random();return n<.42?[255,154,200]:n<.68?[255,196,222]:n<.84?[240,110,162]:n<.94?[255,232,242]:[255,214,170]}function gm(n){let e=Math.random();return n===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:n===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:n===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:n===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:n===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:n===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function vm(n,e,t,i){let r=ii(i||0,0,Math.max(0,t-.002)),a=Math.max(18,Math.floor(460*Math.max(.04,t-r))),s=[];for(let l=0;l<=a;l++)s.push(Rh(r+(t-r)*l/a,n,e));return s}function ym(n,e,t,i,r,a,s){if(t<=5e-4||s<=.01)return;let l=ii(i||0,0,Math.max(0,t-.002)),c=vm(r,a,t,l),h=J.sc;n.save(),n.lineCap="round",n.lineJoin="round";let d=(u,f)=>{n.lineWidth=u*h,n.strokeStyle=f,n.beginPath(),n.moveTo(c[0][0],c[0][1]);for(let _=1;_<c.length-1;_++){let S=(c[_][0]+c[_+1][0])*.5,m=(c[_][1]+c[_+1][1])*.5;n.quadraticCurveTo(c[_][0],c[_][1],S,m)}n.lineTo(c[c.length-1][0],c[c.length-1][1]),n.stroke()};d(17.5,"rgba(255,126,186,"+.06*s+")"),d(9.5,"rgba(255,180,216,"+.105*s+")"),d(7.3,"rgba(186,30,46,"+.96*s+")"),d(4.55,"rgba(249,235,210,"+.99*s+")"),d(.95,"rgba(255,253,242,"+.72*s+")");let p=Math.floor((J.isMobile?54:104)*Math.min(1,t*1.25));n.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let f=(u+.5)/p,_=Math.min(.34,t-l),S=Math.max(l,t-.34)+f*_,m=Math.min(c.length-1,Math.floor(ii((S-l)/Math.max(t-l,1e-4),0,1)*(c.length-1))),E=c[m],y=u*2.17,v=.35+.65*Math.sin(e*4.1+y);if(v<=.02)continue;let C=Math.sin(y*2.9)*10*h,L=(.8+1.9*(.5+.5*Math.sin(y*1.3)))*h;n.globalAlpha=ii(s*v,0,1)*.85,n.fillStyle=u%4===0?"#ffc3df":u%4===1?"#fff1f8":u%4===2?"#ff8fc4":"#ffe6c8",n.fillRect(E[0]+C,E[1]+Math.cos(y*1.7)*7,L,L)}n.restore()}function _m(n,e,t,i,r,a){if(r<=.01)return;let s=25*a,l=n.createRadialGradient(e,t,0,e,t,s);l.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),l.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),l.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),l.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=l,n.beginPath(),n.arc(e,t,s,0,Tt),n.fill();let c=r*(.62+.18*Math.sin(i*9)),h=n.createLinearGradient(e-s*3.4,0,e+s*3.4,0);h.addColorStop(0,"rgba(255,160,210,0)"),h.addColorStop(.5,"rgba(255,232,244,"+c+")"),h.addColorStop(1,"rgba(255,160,210,0)"),n.fillStyle=h,n.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),n.globalAlpha=c,n.fillStyle="#fff0f6",n.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),n.globalAlpha=1}function wr(n,e){let t=Math.sin(n*127.1+e*311.7+.137)*43758.5453123;return t-Math.floor(t)}function xm(n){let e=n?[82,62,44]:[176,132,104],t=[];for(let i=0;i<3;i++){let r=e[i];for(let a=0;a<r;a++){let s=i*1e3+a,l=wr(s,5),c=l<.46?[255,243,250]:l<.74?[255,210,234]:l<.92?[255,164,214]:[255,228,190];t.push({a:a/r*Tt+(wr(s,1)-.5)*.055+i*.41,layer:i,rj:.955+.09*wr(s,2),size:.85+2.05*Math.pow(wr(s,3),1.7),ph:wr(s,4)*Tt,sp:2.1+3.6*wr(s,6),lift:.55+.85*wr(s,7),col:c})}}return t}function bm(n,e,t){let i=st.climbEnd-.14,r=st.roseOut+.38;if(e<i||e>r)return;let a=ii((e-i)/(r-i),0,1),s=J.roseHoldX,l=J.roseHoldY,c=J.minD,h=Bt(0,.14,a),d=1-Bt(.64,1,a);if(h*d<=.01)return;let p=Ah(ii((e-i)/.38,0,1)),u=h*d*p;n.save(),n.globalCompositeOperation="lighter",n.translate(s,l),n.scale(1,.19);let f=n.createRadialGradient(0,0,c*.08,0,0,c*.48);f.addColorStop(0,"rgba(255,214,238,0)"),f.addColorStop(.68,"rgba(255,164,214,"+.04*u+")"),f.addColorStop(.86,"rgba(255,222,242,"+.095*u+")"),f.addColorStop(1,"rgba(255,150,205,0)"),n.fillStyle=f,n.beginPath(),n.arc(0,0,c*.48,0,Tt),n.fill(),n.restore();let _=[1,.7,1.22],S=[0,.075,.035],m=[1,.68,.38],E=[.55,1.05,.32];n.save(),n.globalCompositeOperation="lighter";let y=J.bloomRings||[];for(let v=0;v<y.length;v++){let C=y[v],L=C.layer,P=ii((a-S[L])/(1-S[L]),0,1),H=Ah(ii((e-i-S[L]*.55)/.36,0,1)),q=Bt(.27,.96,P),W=Bt(0,.17,P),Q=1-Bt(.61,1,P),oe=W*Q*m[L];if(oe<=.012)continue;let G=.58+.42*Math.sin(e*C.sp+C.ph),$=ii(oe*(.46+.54*G),0,1);if($<=.015)continue;let se=c*(.06+.34*H+.075*q)*_[L],Ce=c*(.022+.058*H+.028*q)*_[L],Fe=C.a+(L===2?e*.2:0),xe=.5-.5*Math.sin(Fe),ve=l+[.004,-.016,.012][L]*c-q*E[L]*c*.03,we=s+Math.cos(Fe)*se*C.rj+Math.cos(Fe)*q*c*.016*C.lift,ee=ve+Math.sin(Fe)*Ce*C.rj-q*c*(.008+.04*xe)*C.lift*(L===1?1.15:1),pe=C.size*t*(.78+.38*G);if(n.globalAlpha=$,C.size>2.15){let ke=pe*5.4;n.globalAlpha=$*.48,n.drawImage(J.lightSprite,we-ke/2,ee-ke/2,ke,ke),n.globalAlpha=$}n.fillStyle=Ta(C.col),n.beginPath(),n.arc(we,ee,pe*.62,0,Tt),n.fill(),C.size>2.05&&L===0&&(n.globalAlpha=$*.55,n.fillRect(we-pe*1.25,ee-pe*.14,pe*2.5,pe*.28),n.fillRect(we-pe*.14,ee-pe*1.25,pe*.28,pe*2.5))}n.restore()}function Mm(n,e,t){let i=Bt(st.roseOut-.34,st.roseOut+.46,e)*t;if(i<=.01)return;let r=J.cloud,a=J.w,s=J.h,l=.042*e;n.save(),n.translate(r.x,r.y),n.scale(1,r.sq);let c=n.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);c.addColorStop(0,"rgba(255,192,224,"+.17*i+")"),c.addColorStop(.5,"rgba(255,164,212,"+.1*i+")"),c.addColorStop(.82,"rgba(240,136,200,"+.035*i+")"),c.addColorStop(1,"rgba(240,136,200,0)"),n.fillStyle=c,n.beginPath(),n.arc(0,0,r.R*1.16,0,Tt),n.fill(),n.rotate(l),n.globalCompositeOperation="lighter",n.globalAlpha=i*.8;let h=r.R*2;n.drawImage(J.cloudTex,-r.R,-r.R,h,h),n.rotate(.8-l*1.5),n.globalAlpha=i*.3,n.drawImage(J.cloudTex,-r.R*.88,-r.R*.88,h*.88,h*.88),n.rotate(-2.1+l*.8),n.globalAlpha=i*.13;let d=h*1.08;n.drawImage(J.cloudTex,-d/2,-d/2,d,d),n.restore()}function vs(n,e){return 1}function Sm(n,e,t,i,r){if(i<=.001)return;let a=30*r*(.55+.45*i),s=.94+.06*Math.sin(performance.now()*.0022),l=n.createRadialGradient(e,t,0,e,t,a*3.3);l.addColorStop(0,"rgba(255,247,214,"+.68*i+")"),l.addColorStop(.26,"rgba(255,218,146,"+.34*i+")"),l.addColorStop(.62,"rgba(255,192,108,"+.11*i+")"),l.addColorStop(1,"rgba(255,178,90,0)"),n.fillStyle=l,n.beginPath(),n.arc(e,t,a*3.3,0,Tt),n.fill();let c=(u,f,_,S)=>{n.beginPath();for(let m=0;m<u*2;m++){let E=-Math.PI/2+S+m*Math.PI/u,y=m%2===0?f:_,v=e+Math.cos(E)*y,C=t+Math.sin(E)*y;m===0?n.moveTo(v,C):n.lineTo(v,C)}n.closePath()};n.save(),n.globalCompositeOperation="lighter",(u=>{let f=n.createLinearGradient(e-u,0,e+u,0);f.addColorStop(0,"rgba(255,214,140,0)"),f.addColorStop(.5,"rgba(255,246,214,"+.66*i+")"),f.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=f,n.fillRect(e-u,t-.9*r,u*2,1.8*r),n.save(),n.translate(e,t),n.rotate(Math.PI/2),n.fillStyle=f,n.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),n.restore()})(a*2.6),n.restore(),n.save(),n.shadowColor="rgba(255,188,84,0.88)",n.shadowBlur=a*.62;let d=n.createLinearGradient(e,t-a,e,t+a);d.addColorStop(0,"rgba(255,242,178,"+.96*i+")"),d.addColorStop(.48,"rgba(255,205,98,"+.96*i+")"),d.addColorStop(1,"rgba(224,146,48,"+.92*i+")"),n.fillStyle=d,c(5,a*s,a*.43*s,0),n.fill(),n.restore();let p=n.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+i+")"),p.addColorStop(.42,"rgba(255,246,204,"+i+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*i+")"),n.fillStyle=p,c(5,a*.72*s,a*.3*s,0),n.fill(),n.fillStyle="rgba(255,255,248,"+.96*i+")",n.beginPath(),n.arc(e,t,a*.13,0,Tt),n.fill()}function Em(){let e=J.isMobile?3600:9e3,t=[];for(let i=0;i<e;i++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Nt(3.2,5.4):a===5?Nt(3,5.1):a===6?Nt(2.3,4.3):a===1?Nt(1.35,2.45):a===4?Nt(1.05,2.5):a===0?Nt(2,4.8):Nt(1.05,2.1);t.push({idx:i,kind:a,size:s,color:gm(a),pink:pp(),delay:Math.random(),cloudAngle:Math.random()*Tt,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Nt(-.8,.8),burstAngle:Math.random()*Tt,burstDist:.14+.86*Math.random(),burstSpin:Nt(-1.4,1.4),swirl:Nt(-1,1),lift:Nt(.5,1),tw:Math.random()*Tt,twSpeed:Nt(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function wm(){let n=J.skel,e=J.treeRibbonPts,t=J.minD,i=n.bottomY+(n.topY-n.bottomY)*.012,r=n.topY+(n.bottomY-n.topY)*.072;for(let a of J.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*Tt,u=J.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=n.cx+Math.cos(p)*u,a.ty=n.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),l=ys(i,r,s),c=up(n,l)*(.91+.075*Math.random()),h=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(h=(h<0?-1:1)*(.52+.45*Math.random()));let d=n.cx+h*c;if(a.tx=d,a.ty=l,a.tnx=h,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=ii(.43*s+.33*(1-Math.abs(h))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Nt(-2.2,2.2),a.ty=u[1]+Nt(-2.2,2.2),a.tnx=(u[0]-n.cx)/Math.max(1,n.baseHW||t*.2),a.tny=.6,a.order=ii(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function Tm(n,e){if(e<st.bloomStart)return;let t=J.skel,i=J.w,r=J.h,a=J.minD,s=J.cloud,l=J.sc,c=s.x,h=s.y,d=s.R,p=s.R*s.sq,u=J.roseHoldX,f=J.roseHoldY,_=J.isMobile?420:880,S=st.bloomStart+.42,m=Bt(st.bloomStart+.34,st.bloomStart+.62,e),E=Bt(st.roseOut-.06,st.roseOut+.42,e);n.save(),n.globalCompositeOperation="lighter";for(let y=0;y<J.parts.length;y++){if(y>=_&&e<st.roseOut)continue;let v=J.parts[y],C=v.cloudAngle+v.cloudSpin*e,L=v.cloudR,P=c+Math.cos(C)*d*L,H=h+Math.sin(C)*p*L,q=Ah(ii((e-S-v.delay*.16)/.72,0,1)),W=v.burstAngle,Q=v.burstDist>.42?.8+.2*v.burstDist:.24+.55*v.burstDist,oe=.5-.5*Math.sin(W),G=u+Math.cos(W)*a*(.035+.56*q*Q),$=f+Math.sin(W)*a*(.018+.038*q*Q)-q*a*(.01+.032*oe)*v.lift;G+=Math.cos(W)*E*a*.03*Q,$-=E*a*(.012+.026*oe)*Q*v.lift;let se=y<_?m*(.2+.66*q)*(.48+.52*Math.sin(e*v.twSpeed+v.tw))*(1-.5*E):0;se<0&&(se=0);let Ce=v.pink[0],Fe=v.pink[1],xe=v.pink[2],ve=Ce,we=Fe,ee=xe,pe=Bt(st.roseOut+v.delay*.24,st.cloudFull+v.delay*.16,e);if(pe>0){let Y=Math.sin(pe*Math.PI)*a*.022*v.swirl;G+=(P-G)*pe+Y,$+=(H-$)*pe+Math.sin(pe*Math.PI)*a*.025;let le=pe*(.38+.44*Math.sin(e*v.twSpeed+v.tw));se=y<_?Math.max(se*(1-pe),le):le*Bt(st.roseOut,st.roseOut+.26,e)}let ke=0;if(e>=st.fillStart){let Y=st.fillStart+v.order*1.38,le=Bt(Y,Y+.95,e);if(ke=le,le>0){let X=1-le,ce=(v.tx-t.cx)/Math.max(1,t.baseHW),Z=a*.042*v.lift,K=c+ii(ce,-1.5,1.5)*d*(.22+.3*v.cloudR)+v.swirl*a*.012,re=h+(v.cloudR-.46)*p*.85,be=v.tx,Ee=v.ty,O=ys(K,be,.32)+v.swirl*a*.05,Me=ys(re,Ee,.3)-Z,ie=be+(ce>=0?1:-1)*a*.03*(.3+.7*(1-v.tny)),ne=Ee+a*.02,De=X*X*X*K+3*X*X*le*O+3*X*le*le*ie+le*le*le*be,Xe=X*X*X*re+3*X*X*le*Me+3*X*le*le*ne+le*le*le*Ee;G=De,$=Xe;let We=Bt(.16,.82,le);ve=Ce+(v.color[0]-Ce)*We,we=Fe+(v.color[1]-Fe)*We,ee=xe+(v.color[2]-xe)*We,le>=1?(G=v.tx+Math.sin(e*.8+v.tw)*1.1,$=v.ty+Math.sin(e*1.15+v.tw)*.9,se=.78+.22*Math.sin(e*v.twSpeed+v.tw)):se=(.6+.4*Math.sin(e*v.twSpeed+v.tw))*Bt(0,.14,le)}}if(se<=.015)continue;let F=vs(G,$);if(F<=.015)continue;se*=F,se>1&&(se=1);let B=ke>=.9;if(n.globalCompositeOperation=B&&(v.kind===0||v.kind===2||v.kind===3||v.kind===5||v.kind===6)?"source-over":"lighter",n.globalAlpha=se*(B?1:.82),B&&v.kind===1){let Y=v.size*3.7*l;n.globalAlpha=se*.86,n.drawImage(J.lightSprite,G-Y/2,$-Y/2,Y,Y),n.globalAlpha=se,n.fillStyle=Ta([Math.min(255,ve+18),Math.min(255,we+18),Math.min(255,ee+18)]);let le=v.size*1.05*l;n.fillRect(G-le/2,$-le/2,le,le)}else if(B&&(v.kind===2||v.kind===5)){let Y=v.size*1.14*l*v.sprite;n.drawImage(v.kind===2?J.redBauble:J.goldBauble,G-Y,$-Y,Y*2,Y*2)}else if(B&&v.kind===6){let Y=v.size*1.35*l*v.sprite;n.globalAlpha=se*.92,n.drawImage(J.snowSprite,G-Y,$-Y,Y*2,Y*2)}else if(B&&v.kind===4){let Y=v.size*1.05*l;n.fillStyle=Ta([ve,we,ee]),n.fillRect(G-Y*.16,$-Y*1.35,Y*.32,Y*2.7),n.fillRect(G-Y*1.35,$-Y*.16,Y*2.7,Y*.32)}else if(B&&v.kind===0){let Y=v.size*l;n.fillStyle=Ta([ve,we,ee]),n.fillRect(G-Y*.62,$-Y*.32,Y*1.24,Y*.64),n.fillStyle="rgba(106,154,116,"+.55*se+")",n.fillRect(G-Y*.2,$-Y*.58,Y*.4,Y*1.16)}else{let Y=v.size*l*(B?1:.66);n.fillStyle=Ta([ve,we,ee]),n.fillRect(G-Y/2,$-Y/2,Y,Y)}}n.restore()}function Am(n,e,t,i){let r=J.fallers,a=J.isMobile?300:640;if(e>=st.climbStart&&e<=st.climbEnd+.05&&n>0){J.emitAcc+=n*(J.isMobile?170:330);let l=J.sNow;for(;J.emitAcc>=1;){if(J.emitAcc-=1,l<=.01)continue;let c=Math.max(0,l-Math.pow(Math.random(),1.6)*.07),h=Rh(c,t,i),d=Math.sin(c*Tt*hp-Math.PI/2),p={x:h[0]+Nt(-13,13),y:h[1]+Nt(-11,11),vx:Nt(-24,28)-d*10,vy:Nt(10,38),g:Nt(10,24),life:0,max:Nt(2.8,5),size:Nt(1.75,3.45),ph:Nt(0,Tt),col:pp(),swirl:Nt(-1,1)};r.length>=a?r[J.emitIdx++%a]=p:r.push(p)}}Rm(n,e)}function Rm(n,e){let t=J.fallers;if(t.length){J.ctx.save(),J.ctx.globalCompositeOperation="lighter";for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.life+=n,r.life>=r.max||r.y>J.h+20){t.splice(i,1);continue}r.vy+=r.g*n,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*n,r.y+=r.vy*n;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let l=vs(r.x,r.y);if(l<=.01)continue;s*=l*Bt(0,.12,a);let c=r.size*J.sc;if(J.ctx.globalAlpha=s,r.size>2.35){let h=c*5.6;J.ctx.globalAlpha=s*.55,J.ctx.drawImage(J.lightSprite,r.x-h/2,r.y-h/2,h,h),J.ctx.globalAlpha=s}J.ctx.fillStyle=Ta(r.col),J.ctx.beginPath(),J.ctx.arc(r.x,r.y,c*.62,0,Tt),J.ctx.fill(),r.size>2&&(J.ctx.globalAlpha=s*.5,J.ctx.fillRect(r.x-c*1.5,r.y-c*.16,c*3,c*.32),J.ctx.fillRect(r.x-c*.16,r.y-c*1.5,c*.32,c*3))}J.ctx.restore()}}function fp(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(n,e),i=null;try{i=J.getSkeleton&&J.getSkeleton()}catch{}(!i||!i.tiers||!i.tiers.length)&&(i=pm(n,e)),i.baseHW=i.tiers[0].hw,J.w=n,J.h=e,J.minD=t,J.skel=i,J.sc=ii(t/900,.72,1.22);let r=ii(t*.225,142,238)*(J.isMobile?.88:1),a=r*.88;J.gift={w:r,h:a,x:i.cx,y:Math.min(e-a*.95,i.bottomY-a*.44)},hm(),J.roseR=ii(t*.166,88,176),J.roseHoldX=i.cx,J.roseHoldY=i.topY+e*.03,J.cloud={x:n*.5,y:Math.min(e*.93,i.bottomY+e*.095),R:n*.575,sq:J.isMobile?.265:.205},J.revealCx=i.cx,J.revealCy=i.topY+(i.bottomY-i.topY)*.52,J.feather=Math.max(150,t*.34),J.maxR=Math.hypot(Math.max(J.revealCx,n-J.revealCx),Math.max(J.revealCy,e-J.revealCy))+J.feather*.72,J.treeRibbonPts=mm(i),wm()}function mp(n){if(J||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let e=!!(n&&n.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"#03040b",contain:"strict",isolation:"isolate"});let i=document.createElement("div");Object.assign(i.style,{position:"absolute",inset:"0",willChange:"auto"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),i.appendChild(r),i.appendChild(a),t.appendChild(i),document.body.appendChild(t);let s=a.getContext("2d"),l=Math.min(window.devicePixelRatio||1,2),c=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*l)),a.height=Math.max(1,Math.floor(window.innerHeight*l)),J&&fp()};J={active:!0,start:performance.now(),stage:t,veil:i,dark:r,canvas:a,ctx:s,dpr:l,isMobile:e,getSkeleton:n&&n.getSkeleton||null,onFinish:n&&n.onFinish||null,onReveal:n&&n.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:c},J.cloudTex=sm(e),J.lightSprite=nm(),J.redBauble=cp("#ff6b5d","#a41622","#ffd4b2"),J.goldBauble=cp("#ffe28a","#b7781e","#fff9dd"),J.snowSprite=am(),J.bloomRings=xm(e),J.parts=Em(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:J.skel,roseHoldY:J.roseHoldY,roseHoldX:J.roseHoldX,roseR:J.roseR,cloud:J.cloud,gift:J.gift,parts:J.parts.length})),J.bgStars=[];for(let h=0;h<90;h++)J.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*Tt});return c(),rm(),window.addEventListener("resize",c),t.addEventListener("pointerdown",()=>gp(),{once:!0}),nl(),!0}function nl(){if(!J||!J.active)return;let n=Math.max(0,(performance.now()-J.start)/1e3),e=J.lastT==null?0:ii(n-J.lastT,0,.05);J.lastT=n;let{ctx:t,dpr:i,isMobile:r}=J,a=window.innerWidth,s=window.innerHeight;(a!==J.w||s!==J.h)&&fp();let l=J.minD,c=J.sc,h=J.skel;t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a,s);let d=window.__NOEL_PERF__?window.__noelPerfLog||(window.__noelPerfLog=[]):null,p=d?performance.now():0,u=d?v=>{let C=performance.now();d.push({T:+n.toFixed(3),name:v,ms:+(C-p).toFixed(2)}),p=C}:null;if(n>=st.revealStart){if(!J.revealed){J.revealed=!0,J.stage.style.background="transparent",J.veil.style.willChange="mask-image, -webkit-mask-image";try{J.onReveal&&J.onReveal()}catch{}}J.revealK=Bt(st.revealStart,st.revealEnd,n),J.holeR=(J.maxR+J.feather*.45)*Math.pow(J.revealK,1.12);let v=Math.max(0,J.holeR-J.feather*.32),C=J.holeR+J.feather,L="radial-gradient(circle at "+J.revealCx.toFixed(1)+"px "+J.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+v.toFixed(1)+"px, rgba(0,0,0,1) "+C.toFixed(1)+"px)";J.veil.style.webkitMaskImage=L,J.veil.style.maskImage=L}if(J.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let v=0;v<J.bgStars.length;v++){let C=J.bgStars[v],L=C.x*a,P=C.y*s,H=vs(L,P);H<=.01||(t.globalAlpha=C.a*H*(.65+.35*Math.sin(n*1.7+C.ph)),t.fillStyle="#a9c0dd",t.fillRect(L,P,C.r,C.r))}t.restore()}let f=vs(Math.max(0,h.cx-a*.5),s*.5)*1;um(t,n,a,s,r),u&&u("code");let _=ii((n-st.climbStart)/(st.climbEnd-st.climbStart),0,1),S=n<st.climbStart?0:n>=st.climbEnd?1:im(_);J.sNow=S;let m=Rh(S,a,s),E=1,y=1-Bt(1.6,2.42,n);if(y>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=y,t.globalCompositeOperation="source-over",dm(t,n,J.gift,c),t.restore()),u&&u("gift"),n>st.roseOut-.34&&Mm(t,n,1),u&&u("cloud"),n>=st.climbStart){let C=(1-Bt(st.fillStart+.35,st.fillStart+1.65,n))*vs(h.cx,s*.5),L=Bt(1.95,2.65,n)*.076;S>L+.01&&ym(t,n,S,L,a,s,C);let H=(1-Bt(st.roseOut-.02,st.roseOut+.4,n))*Bt(st.flash-.08,st.flash+.12,n);if(H>.01){t.save(),t.globalCompositeOperation="lighter";let q=Bt(st.climbEnd-.18,st.climbEnd+.12,n)*(1-Bt(st.roseOut,st.roseOut+.34,n));_m(t,m[0],m[1],n,H,c*(1+.24*q)),t.restore()}if(n>=st.flash-.08&&n<=st.flashEnd){let q=Math.sin(ii((n-st.flash)/.36,0,1)*Math.PI),[W,Q]=dp(J.gift);t.save(),t.globalCompositeOperation="lighter";let oe=t.createRadialGradient(W,Q,0,W,Q,J.gift.w*1.45);oe.addColorStop(0,"rgba(255,255,255,"+.94*q+")"),oe.addColorStop(.34,"rgba(255,206,232,"+.56*q+")"),oe.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=oe,t.beginPath(),t.arc(W,Q,J.gift.w*1.45,0,Tt),t.fill(),t.restore()}}u&&u("climb"),Am(e,n,a,s),u&&u("fallers"),Tm(t,n),u&&u("stardust"),bm(t,n,c),u&&u("rings"),Sm(t,h.cx,h.topY,Bt(st.fillEnd-.1,st.fillEnd+.54,n)*E,c),u&&u("apex"),n>=st.total&&gp()}function gp(){if(!J||!J.active)return;J.active=!1;try{J.resize&&window.removeEventListener("resize",J.resize)}catch{}let n=J.stage;if(n){n.style.pointerEvents="none";try{n.remove()}catch{}}let e=J.onFinish;if(J.onFinish=null,J.onReveal=null,e)try{e()}catch{}}var rl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cm=new ma(-1,1,1,-1,0,1),Ch=class extends mt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},Pm=new Ch,Aa=class{constructor(e){this._mesh=new ft(Pm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var al=class extends sn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ea.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Aa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var _s=class extends sn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,l;this.inverse?(s=0,l=1):(s=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},sl=class extends sn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ol=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ue);this._width=i.width,this._height=i.height,t=new Ri(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new al(rl),this.copyPass.material.blending=zu,this.clock=new Ma}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}_s!==void 0&&(s instanceof _s?i=!0:s instanceof sl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ll=class extends sn{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Je}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var vp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ra=class n extends sn{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Je(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ri(a,s,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Ri(a,s,{type:nn});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ri(a,s,{type:nn});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let l=vp;this.highPassUniforms=Ea.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ue(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=rl;this.copyUniforms=Ea.clone(d.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Je,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new Aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ue(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ra.BlurDirectionX=new Ue(1,0);Ra.BlurDirectionY=new Ue(0,1);var cl=class extends va{constructor(e=null){super();let t=new ki;t.deleteAttribute("uv");let i=new Nn({side:Mi}),r=new Nn,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new ir(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let l=new ft(t,i);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);let c=new ft(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new ft(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let d=new ft(t,r);d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),this.add(d);let p=new ft(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new ft(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new ft(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let _=new ft(t,Ca(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);let S=new ft(t,Ca(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);let m=new ft(t,Ca(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let E=new ft(t,Ca(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);let y=new ft(t,Ca(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let v=new ft(t,Ca(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ca(n){let e=new ri;return e.color.setScalar(n),e}if(!window.__TREE_APP_BOOTED__){let h=function(){return i?Promise.resolve(null):new Promise(o=>{let b=indexedDB.open(t,1);b.onupgradeneeded=x=>{let M=x.target.result;M.objectStoreNames.contains("photos")||M.createObjectStore("photos",{keyPath:"id"}),M.objectStoreNames.contains("music")||M.createObjectStore("music",{keyPath:"id"})},b.onsuccess=x=>{c=x.target.result,o(c)},b.onerror=()=>o(null)})},d=function(o){if(!c)return null;let b=c.transaction("photos","readwrite"),x=Date.now()+Math.random().toString();return b.objectStore("photos").add({id:x,data:o}),x},p=function(){return i?Promise.resolve(i.photos||[]):c?new Promise(o=>{c.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=b=>o(b.target.result)}):Promise.resolve([])},u=function(o){c&&c.transaction("photos","readwrite").objectStore("photos").delete(o)},f=function(){c&&c.transaction("photos","readwrite").objectStore("photos").clear()},_=function(o){if(!c)return;c.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:o})},S=function(){return i&&i.music?Promise.resolve(m(i.music)):c?new Promise(o=>{c.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=b=>o(b.target.result?b.target.result.data:null)}):Promise.resolve(null)},m=function(o){for(var b=o.split(","),x=b[0].match(/:(.*?);/)[1],M=atob(b[1]),T=M.length,g=new Uint8Array(T);T--;)g[T]=M.charCodeAt(T);return new Blob([g],{type:x})},xs=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=$e?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let o=document.getElementById("input-line2");if(o.tagName==="INPUT"){let g=document.createElement("textarea");g.id="input-line2",g.className="input-glass",g.placeholder="第二行文字，可输入多行",g.setAttribute("oninput","updateTextConfig()"),o.replaceWith(g)}let b=document.getElementById("font-select");if(!b.querySelector('option[value="cyber"]')){let g=document.createElement("option");g.value="cyber",g.textContent="赛博浪漫",b.appendChild(g)}if(!document.getElementById("cyber-code")){let g=document.createElement("div");g.id="cyber-code",g.setAttribute("aria-hidden","true"),g.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(g)}let x=La();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=x.line1,document.getElementById("display-line2").innerText=x.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let M=document.querySelector('button[onclick="triggerPhotoGrab()"]');M&&(M.textContent="放大照片 (X)");let T=document.querySelector("#mb-grab span");T&&(T.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",g=>{Ar(g.target.files),g.target.value=""}),$e||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},Ar=function(o){Array.from(o||[]).forEach(b=>{if(!b.type.startsWith("image/"))return;let x=new FileReader;x.onload=M=>{let T=d(M.target.result);Ps(M.target.result,T)},x.readAsDataURL(b)})},hn=function(){let o=document.getElementById("photo-panel-list");if(!o)return;let b=P.filter(x=>x.type==="PHOTO");document.getElementById("photo-panel-count").textContent=b.length+" 张",o.innerHTML="",b.forEach((x,M)=>{let T=document.createElement("button");T.className="photo-list-button"+(a.focusTarget===x.mesh?" active":"");let g=document.createElement("img");g.alt="",g.src=x.source||x.roundTexture?.image?.toDataURL()||"";let A=document.createElement("span");A.textContent="回忆 "+String(M+1).padStart(2,"0"),T.append(g,A),T.addEventListener("click",()=>focusPhotoById(x.photoId)),o.appendChild(T)})},Sn=function(){let o=document.getElementById("title-container"),b=!1,x=0,M=0,T=A=>{let R=o.getBoundingClientRect();b=!0,x=A.clientX-R.left,M=A.clientY-R.top,o.style.transform="none",o.style.right="auto",o.style.left=R.left+"px",o.style.top=R.top+"px"},g=A=>{if(!b)return;let R=window.innerWidth,w=window.innerHeight;o.style.left=Math.max(-30,Math.min(R-60,Math.round(A.clientX-x)))+"px",o.style.top=Math.max(0,Math.min(w-70,Math.round(A.clientY-M)))+"px"};o.addEventListener("pointerdown",A=>{try{o.setPointerCapture(A.pointerId)}catch{}T(A)}),o.addEventListener("pointermove",g),["pointerup","pointercancel","pointerleave"].forEach(A=>o.addEventListener(A,()=>{b=!1}))},La=function(){return{line1:"Merry Christmas",line2:$e?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},gi=function(o,b,x){let M=Dt.clamp((x-o)/(b-o),0,1);return M*M*(3-2*M)},Fn=function(o){re.forEach(b=>{let x=b.userData.introKind==="core"?b.geometry.index?.count||b.geometry.attributes.position.count:b.userData.count;if(!x)return;let M=Math.floor(x*o);b.geometry.setDrawRange(0,b.userData.introKind==="core"?Math.floor(M/3)*3:M)})},Ms=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(Qe.active=!0,Qe.start=performance.now(),Qe.tree=0,Qe.ribbon=0,Qe.heart=0,Qe.ground=0,Qe.dust=0,Qe.photos=0,Qe.codeTyped=-1,Qe.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(o=>({element:o,html:o.innerHTML,text:o.textContent})),Qe.codeTotal=Qe.codeLines.reduce((o,b)=>o+b.text.length,0),Qe.line1=document.getElementById("display-line1").innerText,Qe.line2=document.getElementById("display-line2").innerText,Qe.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Fn(0))},Zi=function(){Qe.active&&(Qe.active=!1,Qe.tree=1,Qe.ribbon=1,Qe.heart=1,Qe.ground=1,Qe.dust=1,Qe.photos=1,Qe.codeLines.forEach(o=>{o.element.innerHTML=o.html}),document.getElementById("display-line1").innerText=Qe.line1,document.getElementById("display-line2").innerText=Qe.line2,document.getElementById("display-line2").style.opacity=Qe.line2Opacity,ie?.userData.lidGroup&&(ie.userData.lidGroup.position.y=0),ie?.userData.light&&(ie.userData.light.intensity=.6),Fn(1))},Ia=function(){cn=!1,Zi(),!$e&&!Tr&&(Tr=!0,setTimeout(()=>{Vi==="idle"&&Os()},450))},Ss=function(){if(!Qe.active)return;let o=(performance.now()-Qe.start)/1e3;if(o>=10){Zi();return}Qe.tree=gi(2.2,7,o),Qe.ribbon=gi(.6,3.8,o),Qe.heart=gi(6.7,7.7,o),Qe.ground=gi(2.6,4.4,o),Qe.dust=gi(3.8,7.8,o),Qe.photos=gi(4.8,6.5,o);let b=Math.floor(gi(0,6.4,o)*Qe.codeTotal);if(b!==Qe.codeTyped){Qe.codeTyped=b;let x=b,M=-1;Qe.codeLines.forEach((g,A)=>{let R=Math.max(0,Math.min(g.text.length,x));g.element.textContent=g.text.slice(0,R),x-=R,R<g.text.length&&M<0&&(M=A)}),M<0&&(M=Qe.codeLines.length-1);let T=Qe.codeLines[M];if(T){let g=document.createElement("span");g.className="code-cursor",g.textContent=T.element.textContent,T.element.replaceChildren(g)}}document.getElementById("display-line1").textContent=Qe.line1.slice(0,Math.floor(gi(7,8.7,o)*Qe.line1.length)),document.getElementById("display-line2").textContent=Qe.line2.slice(0,Math.floor(gi(8.1,9.8,o)*Qe.line2.length)),ie?.userData.lidGroup&&(ie.userData.lidGroup.position.y=.65*gi(.2,1.1,o)*(1-gi(3.8,5.4,o))),ie?.userData.light&&(ie.userData.light.intensity=.6+4*gi(.4,1.4,o)*(1-gi(4.5,7,o))),Fn(Qe.ribbon)},z=function(){let o=window.innerWidth,b=window.innerHeight;if(!L||!y||!r||!r.particles)return null;L.updateMatrixWorld(!0),y.updateMatrixWorld(!0);let x=r.particles.treeHeight,M=r.particles.treeRadius,T=(w,I,D=0)=>{let U=new N(w,I,D).applyMatrix4(L.matrixWorld).project(y);return[(U.x*.5+.5)*o,(1-(U.y*.5+.5))*b]},g=[];for(let w=0;w<=8;w++){let I=w/8,D=-x/2+3.8+I*(x-4.5),U=4-I*1.1,j=M*Math.pow(1-I,.86)+.18,V=D-U*.52,k=T(0,V),de=T(j*1.02,V),fe=T(0,D);g.push({cy:k[1],top:fe[1],hw:Math.abs(de[0]-k[0]),t:I})}g.sort((w,I)=>I.cy-w.cy);let A=T(0,x/2+1.45,0),R=T(0,-x/2+3.8-4*.52,0);return{cx:T(0,0,0)[0],topY:A[1],bottomY:R[1],tiers:g,w:o,h:b}},me=function(){let o=JSON.parse(localStorage.getItem("v16_text_config")),b=La(),x=o&&o.line1==="把回忆，"&&o.line2==="藏进一树星光。"&&(o.fontKey||"style1")==="style1"||o&&o.line1==="Merry Christmas"&&typeof o.line2=="string"&&(o.line2.includes("折成一棵粉色的树")||o.line2.includes("极光与星海")||o.line2.includes("发光的树"));o&&!x?(document.getElementById("input-line1").value=o.line1||"",document.getElementById("input-line2").value=o.line2||"",document.getElementById("font-select").value=o.fontKey||"cyber",document.getElementById("slider-fontsize").value=o.size||100,document.getElementById("color-picker").value=o.color||"#ffd5ea",Se(o.fontKey,o.line1,o.line2,o.size,o.color)):(x&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=b.line1,document.getElementById("input-line2").value=b.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",Se("cyber",b.line1,b.line2,100,"#e8f3ff"))},Se=function(o,b,x,M,T){let g=l[o]||l.style1,A=document.getElementById("display-line1"),R=document.getElementById("display-line2"),w=document.getElementById("title-container"),I=Number(M)||100;if(w.classList.toggle("cyber-copy",o==="cyber"),A.innerText=b,R.innerText=x,A.style.color=T,R.style.color=T,A.style.textTransform=g.transform,R.style.textTransform=g.transform,o==="cyber"){w.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",A.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",R.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",A.style.fontSize=($e?.37:.52)*I+"px",R.style.fontSize=($e?.17:.185)*I+"px",A.style.letterSpacing="1px",R.style.letterSpacing=$e?"2px":"3px",A.style.lineHeight="1.15",R.style.lineHeight=$e?"1.55":"1.75",A.style.whiteSpace="nowrap",R.style.whiteSpace="pre-line",R.style.marginTop=$e?"8px":"20px",R.style.opacity=".88",A.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",R.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}w.style.fontFamily=g.font,A.style.fontFamily="inherit",R.style.fontFamily="inherit",A.style.letterSpacing=g.spacing,R.style.letterSpacing=g.spacing,A.style.textShadow=g.shadow,R.style.textShadow=g.shadow,A.style.lineHeight="1.45",R.style.lineHeight="1.45",A.style.whiteSpace="nowrap",R.style.whiteSpace="pre-line",R.style.marginTop="2px",R.style.opacity="1";let D=$e?.34:.48;A.style.fontSize=D*I+"px",R.style.fontSize=D*I+"px"},Oe=function(){if(!(zt||!ce.src))try{gt||(gt=new(window.AudioContext||window.webkitAudioContext));let o=gt.createMediaElementSource(ce);zt=gt.createAnalyser(),zt.fftSize=256,zt.smoothingTimeConstant=.78,o.connect(zt),zt.connect(gt.destination),ot=new Uint8Array(zt.frequencyBinCount)}catch(o){console.warn("audio analyser unavailable",o),zt=null}},Pe=function(){Oe(),gt&&gt.state==="suspended"&&gt.resume()},je=function(o){document.getElementById("play-btn").innerText=o?"⏸":"⏯"},nt=function(){let o=document.getElementById("gesture-hint");if(!o)return;let x={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,M=typeof $e<"u"&&$e,T=window.__treeDebug&&window.__treeDebug.gestureState,g={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},A={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},R;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)R=" · "+a.gestureNotice;else if(a.gestureLock){let D=T&&T.holdCandidate&&T.holdCandidate!==T.lockedMode&&T.holdMs>60?T.holdCandidate:null;if(D){let U=Math.min(99,Math.round(T.holdMs/Ut.switchHoldMs*100)),j=Math.max(0,(Ut.switchHoldMs-T.holdMs)/1e3);R=M?" · 🔒 保持"+g[D]+" "+U+"% → "+A[D]:" · 🔒 保持「"+g[D]+"」"+U+"%（再保持 "+j.toFixed(1)+" 秒 → "+A[D]+"）"}else{let U=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";R=M?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+x+U+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?R=M?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?R=M?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?R=M?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?R=M?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":R=M?" · 可做手势选择":" · 未锁定，可做手势选择";let w=typeof Uh=="function"?Uh():"",I="状态: "+x+R+w;o.innerText!==I&&(o.innerText=I)},vt=function(){let o=document.getElementById("canvas-container");E=new va;let b=document.createElement("canvas");b.width=768,b.height=768;let x=b.getContext("2d"),M=x.createRadialGradient(414,300,22,384,384,590);M.addColorStop(0,"#3d695e"),M.addColorStop(.28,"#335f55"),M.addColorStop(.55,"#2b5149"),M.addColorStop(.8,"#22413b"),M.addColorStop(1,"#17322e"),x.fillStyle=M,x.fillRect(0,0,768,768);let T=xt(17170);for(let A=0;A<8200;A++){let R=T()*768,w=T()*768,I=.012+T()*.024;x.fillStyle=T()<.54?`rgba(214,238,226,${I})`:`rgba(8,30,27,${I})`,x.fillRect(R,w,1+T()*1.6,1+T()*1.6)}let g=new On(b);g.colorSpace=Jt,E.background=g,E.fog=new Bo(1982779,.00125),y=new vi(42,window.innerWidth/window.innerHeight,.1,1e3),y.position.set(0,$e?1:2,$e?68:48),v=new ss({antialias:!$e,alpha:!1,powerPreference:"high-performance"}),v.setSize(window.innerWidth,window.innerHeight),v.setPixelRatio(Math.min(window.devicePixelRatio,$e?1.25:1.5)),v.toneMapping=xh,v.toneMappingExposure=1.06,o.appendChild(v.domElement),L=new kt,L.position.set(0,$e?-2.2:2.35,0),E.add(L)},bt=function(){let o=new ga(v);E.environment=o.fromScene(new cl,.04).texture},Et=function(){E.add(new Jo(16773338,.88));let o=new ir(16763257,2.2,26);o.position.set(0,4,7),L.add(o);let b=new gs(16770227,720);b.position.set(26,36,42),b.angle=.52,b.penumbra=.55,E.add(b);let x=new gs(10999237,380);x.position.set(-28,16,22),E.add(x);let M=new Zo(16773595,.82);M.position.set(0,0,50),E.add(M)},At=function(){let o=new ll(E,y),b=new Ra(new Ue(window.innerWidth,window.innerHeight),1.5,.4,.85);b.threshold=.66,b.strength=$e?.46:.6,b.radius=.58,C=new ol(v),C.addPass(o),C.addPass(b)},Ct=function(){let o=(ut,qt=!1)=>{let Ht=new On(ut);return Ht.colorSpace=Jt,Ht.needsUpdate=!0,qt&&(Ht.wrapS=Ht.wrapT=rs),Ht},b=document.createElement("canvas");b.width=128,b.height=128;let x=b.getContext("2d");x.fillStyle="#ffffff",x.fillRect(0,0,128,128),x.fillStyle="#880000",x.beginPath();for(let ut=-128;ut<256;ut+=32)x.moveTo(ut,0),x.lineTo(ut+32,128),x.lineTo(ut+16,128),x.lineTo(ut-16,0);x.fill(),se=o(b,!0),se.repeat.set(3,3);let M=document.createElement("canvas");M.width=256,M.height=256;let T=M.getContext("2d"),g=T.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.15,"rgba(255,246,220,.68)"),g.addColorStop(.42,"rgba(255,205,125,.18)"),g.addColorStop(1,"rgba(255,177,82,0)"),T.fillStyle=g,T.fillRect(0,0,256,256),Ce=o(M);let A=document.createElement("canvas");A.width=128,A.height=128;let R=A.getContext("2d"),w=R.createRadialGradient(64,64,0,64,64,64);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.12,"rgba(255,247,226,.95)"),w.addColorStop(.34,"rgba(255,216,140,.30)"),w.addColorStop(1,"rgba(255,188,94,0)"),R.fillStyle=w,R.fillRect(0,0,128,128),Fe=o(A);let I=(ut,qt,Ht,ai,Ii,ji,pi)=>{ut.beginPath();for(let Gn=0;Gn<10;Gn++){let Ir=-Math.PI/2+Gn*Math.PI/5,Ur=Gn%2===0?ai:Ii,Ha=qt+Math.cos(Ir)*Ur,za=Ht+Math.sin(Ir)*Ur;Gn===0?ut.moveTo(Ha,za):ut.lineTo(Ha,za)}ut.closePath(),ut.fillStyle=ji,pi&&(ut.strokeStyle=pi,ut.lineWidth=Math.max(2,ai*.045),ut.stroke()),ut.fill()},D=document.createElement("canvas");D.width=256,D.height=256;let U=D.getContext("2d");U.drawImage(M,32,32,192,192),U.save(),U.shadowColor="#ffd47c",U.shadowBlur=26,I(U,128,128,78,32,"#fff1bd","#ffd37a"),U.restore(),I(U,128,128,43,18,"#ffffff",null),xe=o(D);let j=document.createElement("canvas");j.width=512,j.height=512;let V=j.getContext("2d"),k=V.createRadialGradient(256,256,0,256,256,256);k.addColorStop(0,"rgba(255,249,224,.96)"),k.addColorStop(.17,"rgba(255,214,120,.52)"),k.addColorStop(.48,"rgba(255,170,60,.13)"),k.addColorStop(1,"rgba(255,150,40,0)"),V.fillStyle=k,V.fillRect(0,0,512,512),V.save(),V.shadowColor="#ffce5a",V.shadowBlur=42;let de=V.createRadialGradient(256,248,6,256,256,175);de.addColorStop(0,"#fffbe8"),de.addColorStop(.42,"#ffedaa"),de.addColorStop(.74,"#f4c348"),de.addColorStop(1,"#d3931d"),I(V,256,256,176,61,de,"#ffe9a0"),V.restore(),V.save(),V.shadowColor="#fff6d0",V.shadowBlur=16,I(V,256,256,92,34,"rgba(255,250,226,.92)",null),V.restore(),we=o(j);let fe=document.createElement("canvas");fe.width=512,fe.height=128;let ue=fe.getContext("2d"),Ie=ue.createLinearGradient(0,0,512,0);Ie.addColorStop(0,"rgba(255,196,96,0)"),Ie.addColorStop(.28,"rgba(255,211,126,.14)"),Ie.addColorStop(.465,"rgba(255,239,197,.86)"),Ie.addColorStop(.5,"rgba(255,255,255,1)"),Ie.addColorStop(.535,"rgba(255,239,197,.86)"),Ie.addColorStop(.72,"rgba(255,211,126,.14)"),Ie.addColorStop(1,"rgba(255,196,96,0)"),ue.fillStyle=Ie,ue.fillRect(0,58,512,12);let Be=ue.createLinearGradient(0,0,0,128);Be.addColorStop(0,"rgba(0,0,0,0)"),Be.addColorStop(.43,"rgba(0,0,0,.16)"),Be.addColorStop(.5,"rgba(0,0,0,1)"),Be.addColorStop(.57,"rgba(0,0,0,.16)"),Be.addColorStop(1,"rgba(0,0,0,0)"),ue.globalCompositeOperation="destination-in",ue.fillStyle=Be,ue.fillRect(0,0,512,128),ee=o(fe);let Ze=document.createElement("canvas");Ze.width=256,Ze.height=256;let Ae=Ze.getContext("2d"),Ge=(ut,qt,Ht)=>{Ae.save(),Ae.translate(128,128),Ae.strokeStyle=ut,Ae.lineWidth=qt,Ae.lineCap="round",Ae.shadowColor="#cfe9df",Ae.shadowBlur=Ht;for(let ai=0;ai<6;ai++)Ae.save(),Ae.rotate(ai*Math.PI/3),Ae.beginPath(),Ae.moveTo(0,-106),Ae.lineTo(0,106),Ae.moveTo(0,-68),Ae.lineTo(-22,-88),Ae.moveTo(0,-68),Ae.lineTo(22,-88),Ae.moveTo(0,-40),Ae.lineTo(-17,-56),Ae.moveTo(0,-40),Ae.lineTo(17,-56),Ae.stroke(),Ae.restore();Ae.restore()};Ge("#b9dfd1",12,16),Ge("#ffffff",6,8),Ae.fillStyle="#ffffff",Ae.beginPath(),Ae.arc(128,128,11,0,Math.PI*2),Ae.fill(),pe=o(Ze);let _e=document.createElement("canvas");_e.width=256,_e.height=256;let he=_e.getContext("2d");he.save(),he.shadowColor="#ffd77d",he.shadowBlur=20;let ge=he.createLinearGradient(66,75,190,210);ge.addColorStop(0,"#fff3bd"),ge.addColorStop(.38,"#e9b954"),ge.addColorStop(.72,"#c7892d"),ge.addColorStop(1,"#ffe29a"),he.strokeStyle="#ffe4a0",he.lineWidth=13,he.beginPath(),he.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),he.stroke(),he.fillStyle=ge,he.beginPath(),he.moveTo(102,92),he.bezierCurveTo(89,110,90,143,74,173),he.quadraticCurveTo(60,185,52,185),he.quadraticCurveTo(128,203,204,185),he.quadraticCurveTo(196,185,182,173),he.bezierCurveTo(166,143,167,110,154,92),he.quadraticCurveTo(128,75,102,92),he.closePath(),he.fill(),he.strokeStyle="rgba(255,244,197,.72)",he.lineWidth=5,he.beginPath(),he.moveTo(88,170),he.quadraticCurveTo(128,184,168,170),he.stroke(),he.restore(),he.fillStyle="#f3bf5b",he.beginPath(),he.arc(128,199,13,0,Math.PI*2),he.fill(),ke=o(_e);let He=document.createElement("canvas");He.width=256,He.height=256;let Ne=He.getContext("2d");Ne.save(),Ne.shadowColor="rgba(255,228,176,.82)",Ne.shadowBlur=20;let Ke=Ne.createLinearGradient(70,45,190,225);Ke.addColorStop(0,"#fffdf5"),Ke.addColorStop(.38,"#fff2d6"),Ke.addColorStop(.72,"#e2c285"),Ke.addColorStop(1,"#a9864e"),Ne.fillStyle=Ke,Ne.beginPath(),Ne.moveTo(128,26),Ne.bezierCurveTo(154,70,198,112,193,164),Ne.bezierCurveTo(188,214,159,232,128,232),Ne.bezierCurveTo(97,232,68,214,63,164),Ne.bezierCurveTo(58,112,102,70,128,26),Ne.closePath(),Ne.fill(),Ne.restore(),Ne.fillStyle="rgba(255,255,255,.48)",Ne.beginPath(),Ne.moveTo(128,43),Ne.lineTo(151,112),Ne.lineTo(128,194),Ne.lineTo(108,112),Ne.closePath(),Ne.fill(),Ne.fillStyle="rgba(255,255,255,.22)",Ne.beginPath(),Ne.moveTo(75,151),Ne.lineTo(108,112),Ne.lineTo(128,194),Ne.lineTo(83,197),Ne.closePath(),Ne.fill(),Ne.fillStyle="rgba(86,61,28,.16)",Ne.beginPath(),Ne.moveTo(181,151),Ne.lineTo(151,112),Ne.lineTo(128,194),Ne.lineTo(173,197),Ne.closePath(),Ne.fill(),Ne.strokeStyle="rgba(255,255,255,.78)",Ne.lineWidth=5,Ne.beginPath(),Ne.moveTo(128,31),Ne.bezierCurveTo(154,72,194,114,190,164),Ne.stroke(),F=o(He);let _t=document.createElement("canvas");_t.width=256,_t.height=256;let Ve=_t.getContext("2d");Ve.save(),Ve.shadowColor="rgba(255,255,255,.65)",Ve.shadowBlur=14;let at=Ve.createRadialGradient(102,92,10,128,132,102);at.addColorStop(0,"#ffffff"),at.addColorStop(.28,"#f2f2f2"),at.addColorStop(.62,"#b9b9b9"),at.addColorStop(1,"#6e6e6e"),Ve.fillStyle=at,Ve.beginPath(),Ve.arc(128,136,94,0,Math.PI*2),Ve.fill(),Ve.restore(),Ve.fillStyle="rgba(255,255,255,.85)",Ve.beginPath(),Ve.ellipse(98,98,26,16,-.6,0,Math.PI*2),Ve.fill(),Ve.fillStyle="rgba(255,255,255,.3)",Ve.beginPath(),Ve.ellipse(158,178,20,11,-.5,0,Math.PI*2),Ve.fill(),Ve.fillStyle="#d8d8d8",Ve.fillRect(116,30,24,16),Ve.strokeStyle="#a8a8a8",Ve.lineWidth=3,Ve.strokeRect(116,30,24,16),Ve.strokeStyle="#e8e8e8",Ve.lineWidth=5,Ve.beginPath(),Ve.arc(128,26,10,Math.PI,Math.PI*2),Ve.stroke(),B=o(_t);let Ot=document.createElement("canvas");Ot.width=256,Ot.height=256;let Te=Ot.getContext("2d");Te.save(),Te.translate(148,128),Te.shadowColor="rgba(255,220,220,.55)",Te.shadowBlur=10,Te.strokeStyle="#fdfdfd",Te.lineWidth=32,Te.lineCap="round",Te.beginPath(),Te.moveTo(0,96),Te.lineTo(0,-52),Te.arc(-44,-52,44,0,Math.PI,!0),Te.stroke(),Te.strokeStyle="#d92b1f",Te.lineWidth=32,Te.setLineDash([24,20]),Te.beginPath(),Te.moveTo(0,96),Te.lineTo(0,-52),Te.arc(-44,-52,44,0,Math.PI,!0),Te.stroke(),Te.restore(),Y=o(Ot);let te=document.createElement("canvas");te.width=128,te.height=128;let ae=te.getContext("2d");ae.fillStyle="#ffffff",ae.strokeStyle="#b8b8b8",ae.lineWidth=3,ae.beginPath(),ae.moveTo(64,58),ae.bezierCurveTo(30,26,10,40,18,64),ae.bezierCurveTo(22,82,44,84,64,62),ae.closePath(),ae.fill(),ae.stroke(),ae.beginPath(),ae.moveTo(64,58),ae.bezierCurveTo(98,26,118,40,110,64),ae.bezierCurveTo(106,82,84,84,64,62),ae.closePath(),ae.fill(),ae.stroke(),ae.beginPath(),ae.moveTo(58,66),ae.lineTo(44,104),ae.lineTo(56,100),ae.lineTo(62,74),ae.closePath(),ae.fill(),ae.stroke(),ae.beginPath(),ae.moveTo(70,66),ae.lineTo(84,104),ae.lineTo(72,100),ae.lineTo(66,74),ae.closePath(),ae.fill(),ae.stroke(),ae.beginPath(),ae.arc(64,60,10,0,Math.PI*2),ae.fillStyle="#f4f4f4",ae.fill(),ae.stroke(),ve=o(te);let Re=document.createElement("canvas");Re.width=512,Re.height=256;let Le=Re.getContext("2d");Le.clearRect(0,0,512,256);let ze=xt(17171);Le.lineCap="round",Le.lineJoin="round",Le.strokeStyle="#263b2b",Le.lineWidth=7,Le.beginPath(),Le.moveTo(7,130),Le.bezierCurveTo(150,116,340,142,503,127),Le.stroke(),Le.strokeStyle="#61734a",Le.lineWidth=2,Le.beginPath(),Le.moveTo(10,126),Le.bezierCurveTo(154,112,340,137,500,123),Le.stroke();let lt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let ut=.03;ut<1;ut+=.032){let qt=20+ut*455,Ht=130+Math.sin(ut*4.1)*12,ai=(22+Math.pow(Math.sin(Math.PI*Math.min(1,ut*1.02)),.68)*88)*(.76+ze()*.28);for(let Ii of[-1,1]){if(ze()<.14)continue;let ji=ai*(.62+ze()*.38),pi=qt+ji*(.36+ze()*.24),Gn=Ht+Ii*ji*(.68+ze()*.2);Le.strokeStyle=ze()<.5?"#314a31":"#4a5d39",Le.lineWidth=2.1+ze()*1.3,Le.beginPath(),Le.moveTo(qt,Ht),Le.quadraticCurveTo(qt+ji*.24,Ht+Ii*ji*.35,pi,Gn),Le.stroke();for(let Ir=0;Ir<11;Ir++){let Ur=Ir/10,Ha=qt+(pi-qt)*Ur,za=Ht+(Gn-Ht)*Ur+Ii*Math.sin(Ur*Math.PI)*5;for(let Ll=0;Ll<2;Ll++){let id=(Ll?.5:-.5)+(ze()-.5)*.36,nd=7+ze()*15;Le.strokeStyle=lt[Math.min(lt.length-1,Math.floor(ze()*lt.length))],Le.globalAlpha=.72+ze()*.25,Le.lineWidth=1.1+ze()*1.85,Le.beginPath(),Le.moveTo(Ha,za),Le.lineTo(Ha+Math.cos(id)*nd+(ze()-.5)*3,za+Math.sin(id)*nd+Ii*2.5),Le.stroke()}}Le.globalAlpha=1}}for(let ut=0;ut<720;ut++){let qt=10+ze()*496,Ht=Math.sin(Math.PI*Math.min(1,qt/512))*.68+.28,ai=130+(ze()-.5)*170*Ht,Ii=-Math.PI*.5+(ze()-.5)*2.75,ji=10+ze()*20;Le.strokeStyle=lt[Math.floor(ze()*lt.length)],Le.globalAlpha=.42+ze()*.42,Le.lineWidth=1.2+ze()*2.1,Le.beginPath(),Le.moveTo(qt,ai),Le.lineTo(qt+Math.cos(Ii)*ji,ai+Math.sin(Ii)*ji),Le.stroke()}Le.globalAlpha=1,le=o(Re);let it=document.createElement("canvas");it.width=512,it.height=96;let ct=it.getContext("2d"),Gt=ct.createLinearGradient(0,0,0,96);Gt.addColorStop(0,"#d9ccb0"),Gt.addColorStop(.14,"#f7efdc"),Gt.addColorStop(.5,"#f3ead5"),Gt.addColorStop(.86,"#f7efdc"),Gt.addColorStop(1,"#d2c3a6"),ct.fillStyle=Gt,ct.fillRect(0,0,512,96);for(let ut=16;ut<82;ut+=5)ct.fillStyle=ut%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",ct.fillRect(0,ut,512,1);ct.fillStyle="#b82e28",ct.fillRect(0,0,512,13),ct.fillRect(0,83,512,13),ct.fillStyle="#8d1f1d",ct.fillRect(0,0,512,3),ct.fillRect(0,93,512,3),ct.fillStyle="#d7aa58",ct.fillRect(0,15,512,3),ct.fillRect(0,78,512,3),ct.fillStyle="rgba(255,255,255,.28)",ct.fillRect(0,22,512,2);for(let ut=32;ut<512;ut+=64)ct.fillStyle="rgba(115,89,56,.15)",ct.fillRect(ut,20,1,56),ct.fillStyle="rgba(255,255,255,.2)",ct.fillRect(ut+2,20,1,56);X=o(it,!0)},xt=function(o){let b=o>>>0;return()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296)},Gi=function(){return new jt({transparent:!0,depthWrite:!1,blending:dt,side:Di,toneMapped:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},dn=function({z:o,baseY:b,width:x,maxPeak:M,seed:T,bottomColor:g,midColor:A,topColor:R,opacity:w}){let I=xt(T),D=$e?88:148,U=x/(D-1),j=-x/2,V=[];for(let ae of[-1,1])for(let Re=0;Re<6;Re++){let Le=ae*x*(.075+I()*.39),ze=Re===0?1:Re===1?.82:.36+I()*.34;V.push({x:Le,h:M*ze*(.76+I()*.25),w:M*(Re<2?1.55+I()*.55:.88+I()*.5)})}V.push({x:-x*.035,h:M*.23,w:M*1.25},{x:x*.07,h:M*.19,w:M*1.05});let k=[];for(let ae=0;ae<D;ae++){let Re=j+ae*U,Le=Math.abs(Re)/(x*.5),ze=M*(.065+.045*Math.min(1,Le));for(let lt of V){let it=lt.h*Math.max(0,1-Math.abs(Re-lt.x)/lt.w);it>ze&&(ze=it)}ze*=.93+.055*Math.sin(Re*1.17+T*.13)+.035*Math.sin(Re*2.83+T*.07),ze+=Math.abs(Math.sin(Re*1.62+T))*M*.032*(.22+Le),ae%3===0&&(ze*=1.04+I()*.055),k.push(Math.max(M*.025,ze))}let de=[0,.3,.62,.86,1],fe=[],ue=[],Ie=[],Be=new Je,Ze=new Je(g),Ae=new Je(A),Ge=new Je(R);for(let ae=0;ae<D;ae++){let Re=j+ae*U,Le=k[ae],ze=Dt.clamp((Le/M-.18)/.58,0,1);for(let lt=0;lt<de.length;lt++){let it=de[lt],ct=lt===3?Math.sin(Re*2.1+T)*.22:Math.sin(Re*1.13+T*.7+lt)*.1;fe.push(Re+Math.sin(Re*1.7+lt)*.18,b+Le*it+ct,o),lt===0?Be.copy(Ze):lt===1?Be.copy(Ze).lerp(Ae,.5):lt===2?Be.copy(Ae).lerp(Ge,.18):Be.copy(Ae).lerp(Ge,.5+ze*.38),Be.offsetHSL(0,0,(I()-.5)*.035),ue.push(Be.r,Be.g,Be.b)}}for(let ae=0;ae<D-1;ae++)for(let Re=0;Re<de.length-1;Re++){let Le=ae*5+Re,ze=(ae+1)*5+Re,lt=ae*5+Re+1,it=(ae+1)*5+Re+1;(ae+Re)%2===0?Ie.push(Le,ze,lt,ze,it,lt):Ie.push(Le,ze,it,Le,it,lt)}let _e=new mt;_e.setAttribute("position",new pt(fe,3)),_e.setAttribute("color",new pt(ue,3)),_e.setIndex(Ie);let he=_e.toNonIndexed();_e.dispose();let ge=he.attributes.color;for(let ae=0;ae<ge.count;ae+=3){let Re=.85+I()*.22;for(let Le=0;Le<3;Le++){let ze=(ae+Le)*3;ge.array[ze]*=Re,ge.array[ze+1]*=Re,ge.array[ze+2]*=Math.min(1.25,Re*1.04)}}ge.needsUpdate=!0;let He=new ri({vertexColors:!0,transparent:!0,opacity:w,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Di});He.userData.baseOpacity=w;let Ne=new ft(he,He);Ne.renderOrder=-12;let Ke=new kt;Ke.add(Ne);let _t=$e?90:210,Ve=new Float32Array(_t*3),at=new Float32Array(_t*3),Ot=new Je;for(let ae=0;ae<_t;ae++){let Re=Math.floor(I()*(D-1)),Le=.28+I()*.72,ze=k[Re]*Le,lt=j+Re*U+(I()-.5)*U;Ve[ae*3]=lt,Ve[ae*3+1]=b+ze+.25,Ve[ae*3+2]=o+.55+I()*.3,Ot.set(I()<.34?15398143:10274047).multiplyScalar(.58+I()*.34),at[ae*3]=Ot.r,at[ae*3+1]=Ot.g,at[ae*3+2]=Ot.b}let Te=new mt;Te.setAttribute("position",new rt(Ve,3)),Te.setAttribute("color",new rt(at,3));let te=new di(Te,new hi({map:Fe,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:dt,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return te.userData.baseOpacity=.34,te.renderOrder=-11,Ke.add(te),Ke},Hn=function(){return new jt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,side:Di,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new Ft(0,0,9,0)},uRippleB:{value:new Ft(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},Yt=function(){return new jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:dt,side:Di,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},ei=function({z:o,baseY:b,width:x,maxPeak:M,seed:T,bottomColor:g,midColor:A,topColor:R,opacity:w}){let I=M+8,D=new jt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Di,uniforms:{uSeed:{value:T*.0137},uHeight:{value:I},uPeak:{value:M},uFade:{value:1},uLow:{value:new Je(g)},uMid:{value:new Je(A)},uHigh:{value:new Je(R)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`});D.userData.baseOpacity=w;let U=new ft(new Ci(x,I,1,1),D);U.position.set(0,b+I*.5,o),U.frustumCulled=!1;let j=new kt;return j.add(U),j},Pi=function(){return new jt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,fog:!1,side:Di,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new Ft(0,0,9,0)},uRippleB:{value:new Ft(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},_i=function(){let o=new kt;o.name="ReferenceWinterScene",E.add(o);let b=$e?-16:-13.65,x=new jt({transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uBlend:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uBlend;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    void main(){
                        vec2 p=vUv-.5;float r=length(p*vec2(1.0,1.22));
                        vec3 teal=mix(vec3(.22,.395,.355),vec3(.075,.175,.155),smoothstep(.02,.72,r));
                        vec3 night=mix(vec3(.008,.017,.046),vec3(.002,.006,.020),smoothstep(.10,.72,r));
                        night+=vec3(.010,.019,.042)*exp(-pow((vUv.y-.25)*4.8,2.0));
                        float dust=hash21(floor(vUv*vec2(620.0,360.0)))*.0025;
                        gl_FragColor=vec4(mix(teal,night,uBlend)-dust*uBlend,1.0);
                    }`}),M=new ft(new Ci(210,125),x);M.position.set(0,0,-120),M.frustumCulled=!1,M.renderOrder=-100,M.visible=!1,E.add(M);let T=Yt(),g=new ft(new Ci($e?270:235,96),T);g.position.set(0,$e?26:25,-121),g.renderOrder=-17,o.add(g);let A=$e?720:1750,R=new Float32Array(A*3),w=new Float32Array(A*3),I=new Je,D=xt(771877);for(let he=0;he<A;he++){R[he*3]=(D()-.5)*240,R[he*3+1]=b+12+Math.pow(D(),.72)*78,R[he*3+2]=-112+D()*4;let ge=D();I.set(ge<.5?14477823:ge<.78?16777215:ge<.92?10469618:16770736),I.multiplyScalar(.42+D()*.55),w[he*3]=I.r,w[he*3+1]=I.g,w[he*3+2]=I.b}let U=new mt;U.setAttribute("position",new rt(R,3)),U.setAttribute("color",new rt(w,3));let j=new di(U,new hi({map:Fe,size:$e?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:dt,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-22,o.add(j);let V=ei({z:-126,baseY:b,width:340,maxPeak:23,seed:337,bottomColor:463654,midColor:1057087,topColor:3100543,opacity:.4});V.renderOrder=-15,o.add(V);let k=ei({z:-109,baseY:b,width:305,maxPeak:25,seed:4207,bottomColor:397343,midColor:859449,topColor:3692676,opacity:.96});k.renderOrder=-14,o.add(k);let de=ei({z:-89,baseY:b,width:255,maxPeak:18.5,seed:9913,bottomColor:331035,midColor:727344,topColor:2836077,opacity:1});de.renderOrder=-13,o.add(de),V.traverse(he=>{he.renderOrder=-15}),k.traverse(he=>{he.renderOrder=-14}),de.traverse(he=>{he.renderOrder=-13});let fe=new $t(new Kt({map:Ce,color:3102096,transparent:!0,opacity:.22,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));fe.scale.set(300,7,1),fe.position.set(0,b+3.2,-104),fe.renderOrder=-11,o.add(fe);let ue=Pi(),Ie=new ft(new Ci(320,210),ue);Ie.rotation.x=-Math.PI/2,Ie.position.set(0,b,-35),Ie.renderOrder=-12,o.add(Ie);let Be=new $t(new Kt({map:Ce,color:4157365,transparent:!0,opacity:.34,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Be.scale.set(190,8,1),Be.position.set(0,b+2.2,-112),Be.renderOrder=-10,o.add(Be);let Ze=new kt;Ze.visible=!1,o.add(Ze);let Ae=new $t(new Kt({map:Ce,color:7913471,transparent:!0,opacity:.42,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ae.scale.set(6,6,1),Ze.add(Ae);let Ge=new $t(new Kt({map:Fe,color:15003647,transparent:!0,opacity:1,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ge.scale.set(1.8,1.8,1),Ge.renderOrder=4,Ze.add(Ge);let _e=[];for(let he=0;he<8;he++){let ge=new $t(new Kt({map:he<2?xe:Ce,color:he<2?16770222:8043007,transparent:!0,opacity:0,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ge.renderOrder=3,Ze.add(ge),_e.push(ge)}return{group:o,skyPlane:M,baseY:b,auroraMaterial:T,lakeMaterial:ue,skyStars:j,hazeMountains:V,farMountains:k,nearMountains:de,footHaze:fe,horizonGlow:Be,fallingStar:Ze,fallStarCore:Ge,fallStarGlow:Ae,fallTrail:_e,rippleA:ue.uniforms.uRippleA.value,rippleB:ue.uniforms.uRippleB.value,lastImpactCycle:-1}},Pt=function(o,b,x=qe){let M=Xe;if(!M||qe<=.002)return;M.auroraMaterial.uniforms.uTime.value=o,M.lakeMaterial.uniforms.uTime.value=o,M.auroraMaterial.uniforms.uFade.value=x,M.auroraMaterial.uniforms.uStrength.value=.72,M.lakeMaterial.uniforms.uFade.value=x,M.rippleA.z<6.5&&(M.rippleA.z+=b),M.rippleB.z<6.5&&(M.rippleB.z+=b);let T=14,g=(o-.8)/T,A=Math.floor(g),R=g-A,w=.15,I=3.65,D=A>=0&&R>=w&&R<=I+.08;if(M.fallingStar.visible=D&&x>.55,D){let U=Dt.clamp((R-w)/(I-w),0,1),j=Math.pow(U,1.55),V=A%2===0?-1:1,k=V*2.8,de=M.baseY+43,fe=-76,ue=V*($e?10.5:14),Ie=M.baseY+.25,Be=-22,Ze=(_e,he)=>{let ge=Math.pow(he,1.55);_e.position.set(Dt.lerp(k,ue,ge),Dt.lerp(de,Ie,ge*ge),Dt.lerp(fe,Be,ge))},Ae=j;M.fallStarCore.position.set(Dt.lerp(k,ue,Ae),Dt.lerp(de,Ie,Ae*Ae),Dt.lerp(fe,Be,Ae)),M.fallStarGlow.position.copy(M.fallStarCore.position);let Ge=Dt.smoothstep(U,.76,1);M.fallStarCore.scale.setScalar(1.8*(1-.34*U)),M.fallStarCore.material.opacity=(1-Ge*.65)*x,M.fallStarGlow.scale.setScalar(6-1.5*U),M.fallStarGlow.material.opacity=.42*(1-Ge*.5)*x,M.fallTrail.forEach((_e,he)=>{let ge=Math.max(0,j-he*.028);Ze(_e,ge),_e.visible=ge>.015,_e.scale.setScalar(Math.max(.55,(he<2?1.25:2.15)-he*.19)),_e.material.opacity=Math.max(0,.4-he*.045)*(1-Ge*.55)*x})}if(A>=0&&R>=I&&M.lastImpactCycle!==A){M.lastImpactCycle=A;let U=A%2===0?-1:1,j=U*($e?10.5:14),V=-22;A%2===0?M.rippleA.set(j,V,0,1):M.rippleB.set(j,V,0,1)}},Lt=function(){let o=new kt;o.name="WinterMemoriesBackground",E.add(o);let b=xt(20261222),x=[],M=[],T=[],g=(k,de,fe,ue,Ie,Be,Ze)=>{let Ae=new $t(new Kt({map:Ce,color:k,transparent:!0,opacity:ue,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Ae.scale.set(de,fe,1),Ae.position.set(Ie,Be,Ze),Ae.renderOrder=-7,Ae.userData.baseOpacity=ue,o.add(Ae),T.push(Ae)};g(16762485,34,9,.24,0,-10.8,-22),g(15266527,20,8,.12,0,2,-58),g(16767128,14,5,.16,-14,-7,-28),g(16767128,12,4.5,.14,15,-6.5,-27);let A=$e?34:82;for(let k=0;k<A;k++){let de=b(),fe=de<.62,ue=de>=.62&&de<.83,Ie=de>=.83&&de<.94,Be=fe?b()<.48?16758878:16765057:ue?16772294:Ie?13625565:16777215,Ze=new $t(new Kt({map:Ce,color:Be,transparent:!0,opacity:.05+b()*.12,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Ae=(b()-.5)*82,Ge=-16+b()*46,_e=-68+b()*46,he=1.1+Math.pow(b(),2.25)*6.4;Ze.position.set(Ae,Ge,_e),Ze.scale.set(he,he,1),Ze.renderOrder=-6,o.add(Ze),x.push({sprite:Ze,baseX:Ae,baseY:Ge,baseOpacity:Ze.material.opacity,phase:b()*Math.PI*2,speed:.11+b()*.22,drift:.3+b()*.9,rise:.05+b()*.12})}let R=$e?70:220,w=new Float32Array(R*3),I=new Float32Array(R*3),D=new Je;for(let k=0;k<R;k++){w[k*3]=(b()-.5)*118,w[k*3+1]=-16+b()*48,w[k*3+2]=-76+b()*55;let de=b();D.set(de<.38?16777215:de<.68?16772552:de<.86?13757151:16761975).multiplyScalar(.58+b()*.38),I[k*3]=D.r,I[k*3+1]=D.g,I[k*3+2]=D.b}let U=new mt;U.setAttribute("position",new rt(w,3)),U.setAttribute("color",new rt(I,3));let j=new di(U,new hi({map:Fe,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:dt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-6,j.userData.baseOpacity=.6,o.add(j);let V=$e?20:58;for(let k=0;k<V;k++){let de=b()<.18,fe=de?.72+b()*.52:.26+b()*.56,ue=new $t(new Kt({map:pe,color:b()<.24?14216932:16777215,transparent:!0,opacity:de?.25+b()*.24:.18+b()*.3,blending:Sa,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Ie=(b()-.5)*92,Be=-16+b()*44,Ze=-56+b()*45;ue.position.set(Ie,Be,Ze),ue.scale.set(fe,fe,1),ue.material.rotation=(b()-.5)*.9,ue.renderOrder=-5,o.add(ue),M.push({sprite:ue,baseX:Ie,phase:b()*Math.PI*2,vy:.45+b()*1.05,sway:.22+b()*.65,rot:(b()-.5)*.25,baseOpacity:ue.material.opacity})}De={group:o,bokeh:x,snowflakes:M,dots:j,hazes:T}},ar=function(o,b){let x=De;!x||!x.bokeh||(x.group.visible=ht>.01,x.group.visible&&(x.bokeh.forEach((M,T)=>{M.sprite.position.x=M.baseX+Math.sin(o*M.speed+M.phase)*M.drift,M.sprite.position.y=M.baseY+Math.sin(o*M.speed*.63+M.phase*1.7)*.42+M.rise*((o*.12+T*.37)%1-.5),M.sprite.material.opacity=M.baseOpacity*(.72+.28*Math.sin(o*(.7+M.speed)+M.phase*2.1))*ht}),x.snowflakes.forEach(M=>{M.sprite.position.y-=M.vy*b,M.sprite.position.x=M.baseX+Math.sin(o*.48+M.phase)*M.sway,M.sprite.material.rotation+=M.rot*b,M.sprite.material.opacity=M.baseOpacity*(.82+.18*Math.sin(o*.8+M.phase))*ht,M.sprite.position.y<-18&&(M.sprite.position.y=29+M.phase*.08)}),x.dots.material.opacity=x.dots.userData.baseOpacity*ht,x.hazes.forEach(M=>{M.material.opacity=M.userData.baseOpacity*ht})))},Es=function(){let o=new kt;o.name="CinematicMilkyWay",o.position.set(0,1.6,-22),o.visible=!1,L.add(o);let b=new jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:dt,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`}),x=new ft(new Ci(112,50),b);x.frustumCulled=!1,x.renderOrder=-20,o.add(x);let M=xt(172501),T=[],g=document.createElement("canvas");g.width=128,g.height=128;let A=g.getContext("2d"),R=A.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.1,"rgba(244,249,255,.98)"),R.addColorStop(.25,"rgba(192,216,255,.58)"),R.addColorStop(.52,"rgba(112,148,232,.11)"),R.addColorStop(1,"rgba(80,120,220,0)"),A.fillStyle=R,A.fillRect(0,0,128,128);let w=new On(g);w.colorSpace=Jt,w.needsUpdate=!0;let I=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,M())))*Math.cos(Math.PI*2*M()),D=(U,j,V,k)=>{let de=new Float32Array(j*3),fe=new Float32Array(j*3),ue=new Je;for(let Ae=0;Ae<j;Ae++){let Ge,_e,he=0;if(U==="field")Ge=(M()*2-1)*55,_e=(M()*2-1)*24;else{Ge=(M()*2-1)*55;let _t=Math.exp(-Math.pow((Ge+13)/13,2)),Ve=(U==="bright"?1.9:2.35)+_t*(U==="bright"?2.7:3.65),at=I()*Ve*(U==="bright"?.66:1);M()<.17&&(at*=1.65),_e=.0982*Ge+at,he=(M()-.5)*2.5}de[Ae*3]=Ge,de[Ae*3+1]=Math.max(-24.2,Math.min(24.2,_e)),de[Ae*3+2]=he;let ge=M(),He=Math.exp(-Math.pow((Ge+13)/13,2)),Ne;ge<.48?Ne=M()<.42?16777215:14477567:ge<.67?Ne=10402047:ge<.81?Ne=11970018:ge<.89?Ne=15185351:Ne=He>.28||M()<.38?16768945:13950716;let Ke=U==="bright"?.98+M()*.52:.52+M()*.55+He*.1;ue.setHex(Ne).multiplyScalar(Ke),fe[Ae*3]=ue.r,fe[Ae*3+1]=ue.g,fe[Ae*3+2]=ue.b}let Ie=new mt;Ie.setAttribute("position",new rt(de,3)),Ie.setAttribute("color",new rt(fe,3));let Be=new hi({map:w,size:V,vertexColors:!0,transparent:!0,opacity:k,blending:dt,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Ze=new di(Ie,Be);Ze.frustumCulled=!1,Ze.renderOrder=-19+T.length*.01,o.add(Ze),T.push({points:Ze,baseOpacity:k,phase:M()*Math.PI*2})};$e?(D("tiny",4300,.145,.72),D("medium",430,.245,.88),D("bright",38,.44,1),D("field",150,.17,.7)):(D("tiny",9800,.1,.72),D("medium",1150,.17,.88),D("bright",98,.31,1),D("field",390,.12,.7)),We={group:o,material:b,starLayers:T}},hl=function(){let o=new kt;o.name="CinematicMilkyWayParticles",o.position.set(0,7,-24),o.visible=!1;let b=new ua(-.035,.025,.085);o.rotation.copy(b),L.add(o);let x=xt(172526),M=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,x())))*Math.cos(Math.PI*2*x()),T=Math.PI*2,g=-5.8,A=Dt.clamp,R=Te=>{let te=document.createElement("canvas");te.width=te.height=128;let ae=te.getContext("2d");Te(ae);let Re=new On(te);return Re.colorSpace=Jt,Re.minFilter=Ai,Re.magFilter=Ai,Re.needsUpdate=!0,Re},w=R(Te=>{let te=Te.createRadialGradient(64,64,0,64,64,64);te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.07,"rgba(255,255,255,.99)"),te.addColorStop(.17,"rgba(255,255,255,.68)"),te.addColorStop(.34,"rgba(255,255,255,.25)"),te.addColorStop(.66,"rgba(255,255,255,.045)"),te.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=te,Te.fillRect(0,0,128,128),Te.globalCompositeOperation="lighter";let ae=Te.createLinearGradient(8,0,120,0);ae.addColorStop(0,"rgba(255,255,255,0)"),ae.addColorStop(.5,"rgba(255,255,255,.32)"),ae.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=ae,Te.fillRect(8,61,112,6);let Re=Te.createLinearGradient(0,8,0,120);Re.addColorStop(0,"rgba(255,255,255,0)"),Re.addColorStop(.5,"rgba(255,255,255,.26)"),Re.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=Re,Te.fillRect(61,8,6,112)}),I=R(Te=>{let te=Te.createRadialGradient(64,64,0,64,64,64);te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.08,"rgba(255,255,255,.94)"),te.addColorStop(.2,"rgba(255,255,255,.34)"),te.addColorStop(.56,"rgba(255,255,255,.045)"),te.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=te,Te.fillRect(0,0,128,128),Te.globalCompositeOperation="lighter";let ae=Te.createLinearGradient(0,0,128,0);ae.addColorStop(0,"rgba(255,255,255,0)"),ae.addColorStop(.38,"rgba(255,255,255,.06)"),ae.addColorStop(.5,"rgba(255,255,255,.78)"),ae.addColorStop(.62,"rgba(255,255,255,.06)"),ae.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=ae,Te.fillRect(0,61,128,6);let Re=Te.createLinearGradient(0,0,0,128);Re.addColorStop(0,"rgba(255,255,255,0)"),Re.addColorStop(.38,"rgba(255,255,255,.05)"),Re.addColorStop(.5,"rgba(255,255,255,.55)"),Re.addColorStop(.62,"rgba(255,255,255,.05)"),Re.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=Re,Te.fillRect(61,0,6,128)}),D=R(Te=>{let te=Te.createRadialGradient(64,64,0,64,64,64);te.addColorStop(0,"rgba(255,255,255,.94)"),te.addColorStop(.14,"rgba(255,255,255,.68)"),te.addColorStop(.34,"rgba(255,255,255,.32)"),te.addColorStop(.64,"rgba(255,255,255,.09)"),te.addColorStop(1,"rgba(255,255,255,0)"),Te.fillStyle=te,Te.fillRect(0,0,128,128)}),U=`
                attribute float aSize;attribute float aPhase;attribute float aTwinkle;attribute vec3 aColor;
                uniform float uTime,uPixelScale,uSpin,uPointMax;uniform vec2 uOrbitCenter;
                varying vec3 vColor;varying float vPulse;
                void main(){
                    vec3 p=position;vec2 rel=p.xy-uOrbitCenter;float radius=length(rel);
                    float angle=uTime*uSpin*(1.32/(0.78+radius*0.034));
                    float ca=cos(angle),sa=sin(angle);p.xy=uOrbitCenter+mat2(ca,-sa,sa,ca)*rel;
                    vec4 mv=modelViewMatrix*vec4(p,1.0);
                    float pulse=.76+aTwinkle*.24*sin(uTime*(.58+aPhase*.88)+aPhase*6.2831853);
                    vPulse=pulse;vColor=aColor;
                    gl_PointSize=clamp(aSize*uPixelScale/max(8.0,-mv.z),1.0,uPointMax);
                    gl_Position=projectionMatrix*mv;
                }`,j=`
                uniform sampler2D uMap;uniform float uOpacity;uniform vec3 uTint;
                varying vec3 vColor;varying float vPulse;
                void main(){
                    vec4 tex=texture2D(uMap,gl_PointCoord);float alpha=tex.a*uOpacity*(.78+.22*vPulse);
                    if(alpha<.002)discard;
                    gl_FragColor=vec4(vColor*uTint*tex.rgb*(.72+.28*vPulse),alpha);
                }`,V=(Te,te,ae,Re,Le=16777215,ze=g)=>new jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:dt,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uPixelScale:{value:1},uOpacity:{value:0},uSpin:{value:ae},uPointMax:{value:Re*v.getPixelRatio()},uOrbitCenter:{value:new Ue(ze,0)},uMap:{value:Te},uTint:{value:new Je(Le)}},vertexShader:U,fragmentShader:j}),k=[],de=new Je,fe=(Te,te,ae,Re,Le,ze,lt=o)=>{let it=new Float32Array(te*3),ct=new Float32Array(te*3),Gt=new Float32Array(te),ut=new Float32Array(te),qt=new Float32Array(te),Ht={x:0,y:0,z:0,size:0,hex:16777215,gain:1,twinkle:.5};for(let pi=0;pi<te;pi++)ae(pi,Ht),it[pi*3]=Ht.x,it[pi*3+1]=Ht.y,it[pi*3+2]=Ht.z,de.setHex(Ht.hex).multiplyScalar(Ht.gain),ct[pi*3]=de.r,ct[pi*3+1]=de.g,ct[pi*3+2]=de.b,Gt[pi]=Ht.size,ut[pi]=x(),qt[pi]=A(Ht.twinkle,0,1);let ai=new mt;ai.setAttribute("position",new rt(it,3)),ai.setAttribute("aColor",new rt(ct,3)),ai.setAttribute("aSize",new rt(Gt,1)),ai.setAttribute("aPhase",new rt(ut,1)),ai.setAttribute("aTwinkle",new rt(qt,1));let Ii=new di(ai,Re);Ii.frustumCulled=!1,Ii.renderOrder=ze,lt.add(Ii);let ji={name:Te,count:te,points:Ii,material:Re,baseOpacity:Re.userData.baseOpacity,pointMaxCss:Le};return k.push(ji),ji},ue=(Te,te,ae,Re,Le=16777215,ze=g)=>{let lt=V(Te,te,ae,Re,Le,ze);return lt.userData.baseOpacity=te,lt},Ie=Te=>Math.exp(-Math.pow((Te-g)/9.2,2)),Be=Te=>Math.sin((Te+5)*.085+.4)*1.22+Math.sin(Te*.205-.55)*.42,Ze=[16251135,13360383,9349631,7440362,10783705,8085702,13864887,12939157,16765067,6930389],Ae=Array.from({length:34},()=>{let Te=Math.floor(x()*3),te=11+Math.pow(x(),.74)*42,ae=Te*T/3+te*.105+M()*.06,Re=A(Math.cos(ae)*te,-50,50),Le=A(Math.sin(ae)*te*.29+Be(Re),-9,9),ze=M()*3.8;return{x:Re,y:Le,z:ze,spread:1.15+x()*2.2,hex:Ze[Math.floor(x()*Ze.length)]}}),Ge=(Te,te)=>{let ae=Ae[Math.floor(x()*Ae.length)];if(te==="bright"&&x()<.6||te==="medium"&&x()<.18||te==="flare"&&x()<.7){Te.x=A(ae.x+M()*ae.spread,-59,59),Te.y=A(ae.y+M()*ae.spread*.66,-13,13),Te.z=A(ae.z+M()*1.55,-11,8);return}if(te==="halo"){Te.x=(x()*2-1)*57,Te.y=M()*8.8,Te.z=M()*6.2-1;return}let Re=x()*2-1,Le=Math.sign(Re)*Math.pow(Math.abs(Re),1.08)*58,ze=Ie(Le),lt=Be(Le),it=1.62+ze*4.5+.66*(1-Math.abs(Le)/58),ct=lt+M()*it*(te==="bright"?.7:.68),Gt=M()*(.72+ze*2.3+.55*(1-Math.abs(Le)/58))+Math.sin(Le*.075+.5)*1.1,ut=lt+Math.sin((Le+2)*.165)*.6;Math.abs(ct-ut)<.55&&x()<.63&&(ct=ut+(ct>=ut?1:-1)*(.72+x()*1.5)),Te.x=A(Le,-59,59),Te.y=A(ct,-13.5,13.5),Te.z=A(Gt,-11,8)},_e=(Te,te,ae)=>{let Re=Ie(te),Le=x(),ze;Re>.46&&Le<.63?ze=Le<.21?16773842:Le<.43?16766358:16758633:Le<.31?ze=x()<.42?16251135:13623039:Le<.53?ze=x()<.5?9349375:7440618:Le<.69?ze=x()<.48?11046620:8085446:Le<.83?ze=x()<.45?13996474:13004696:Le<.92?ze=16765067:ze=7390423,Te.hex=ze,Te.gain=ae==="bright"?.98+x()*.42:ae==="flare"?1+x()*.32:ae==="medium"?.72+x()*.62+Re*.13:.56+x()*.58+Re*.11},he=(Te,te)=>{let ae=Ie(te),Re=x(),Le;ae>.4&&Re<.57?Le=Re<.25?16773062:Re<.56?16763776:16755041:Re<.36?Le=x()<.48?6256858:3624878:Re<.58?Le=x()<.5?8280773:5127836:Re<.79?Le=x()<.5?13200541:10178440:Re<.92?Le=5021624:Le=16761466,Te.hex=Le,Te.gain=.34+x()*.44+ae*.1},ge=$e?{nebula:320,tiny:11e3,medium:2600,bright:110,flare:26,field:650,foreground:30,starOutline:760,starFill:180,starGlow:52}:{nebula:760,tiny:3e4,medium:7600,bright:360,flare:76,field:3200,foreground:110,starOutline:1800,starFill:520,starGlow:130};fe("nebula",ge.nebula,(Te,te)=>{Ge(te,"halo"),x()<.78&&Ge(te,"medium"),te.size=2.7+Math.pow(x(),1.62)*9.2,te.twinkle=.15+x()*.25,he(te,te.x)},ue(D,.128,.0045,150),150,-20),fe("tinyStars",ge.tiny,(Te,te)=>{Ge(te,x()<.1?"halo":"tiny"),te.size=.032+Math.pow(x(),2.55)*.125,te.twinkle=.35+x()*.65,_e(te,te.x,"tiny")},ue(w,.8,.012,18),18,-19.8),fe("mediumStars",ge.medium,(Te,te)=>{Ge(te,"medium"),te.size=.105+Math.pow(x(),1.86)*.38,te.twinkle=.42+x()*.58,_e(te,te.x,"medium")},ue(w,.74,.01,26),26,-19.6),fe("brightStars",ge.bright,(Te,te)=>{Ge(te,"bright"),te.size=.44+Math.pow(x(),1.86)*1.72,te.twinkle=.44+x()*.56,_e(te,te.x,"bright")},ue(w,.86,.008,58),58,-19.4),fe("flareStars",ge.flare,(Te,te)=>{Ge(te,"flare"),te.size=.82+Math.pow(x(),1.55)*1.95,te.twinkle=.36+x()*.64,_e(te,te.x,"flare"),x()<.22&&(te.hex=x()<.62?16769709:16774108,te.gain=1.08+x()*.28)},ue(I,.58,.007,76),76,-19.3),fe("deepField",ge.field,(Te,te)=>{te.x=(x()*2-1)*68,te.y=(x()*2-1)*18,te.z=-17+x()*29,te.size=.035+Math.pow(x(),2.75)*.19,te.twinkle=.28+x()*.72;let ae=x();te.hex=ae<.48?16054271:ae<.7?12440319:ae<.85?10850011:ae<.94?16765850:7390423,te.gain=.54+x()*.58},ue(w,.54,.003,22),22,-19.2),fe("foregroundBokeh",ge.foreground,(Te,te)=>{te.x=(x()*2-1)*34,te.y=(x()*2-1)*13,te.z=11+x()*13,te.size=.22+Math.pow(x(),1.7)*.9,te.twinkle=.12+x()*.22;let ae=x();te.hex=ae<.55?12571647:ae<.82?16765850:12886498,te.gain=.25+x()*.32},ue(w,.23,.002,42),42,-19.1);let He=new kt;He.name="ParticleConstellation",He.position.set($e?6:10.2,$e?3.6:5.7,6.2),He.scale.setScalar($e?.58:1.42),o.add(He);let Ne=Array.from({length:10},(Te,te)=>{let ae=-Math.PI/2+te*Math.PI/5,Re=te%2===0?4.6:2.05;return[Math.cos(ae)*Re,Math.sin(ae)*Re]}),Ke=[];for(let Te=0;Te<10;Te++){let te=Ne[Te],ae=Ne[(Te+1)%10];Ke.push({a:te,b:ae,len:Math.hypot(ae[0]-te[0],ae[1]-te[1])})}let _t=(Te,te)=>{let ae=!1;for(let Re=0,Le=9;Re<10;Le=Re++){let ze=Ne[Re][0],lt=Ne[Re][1],it=Ne[Le][0],ct=Ne[Le][1];lt>te!=ct>te&&Te<(it-ze)*(te-lt)/(ct-lt)+ze&&(ae=!ae)}return ae},Ve=(Te,te)=>{let ae=x()*Ke.reduce((qt,Ht)=>qt+Ht.len,0),Re=Ke[0];for(let qt of Ke)if(ae-=qt.len,ae<=0){Re=qt;break}let Le=x(),ze=Re.b[0]-Re.a[0],lt=Re.b[1]-Re.a[1],it=Math.max(.001,Re.len),ct=-lt/it,Gt=ze/it,ut=(x()*2-1)*te+(x()<.16?M()*te*.75:0);Te.x=Re.a[0]+ze*Le+ct*ut+M()*te*.22,Te.y=Re.a[1]+lt*Le+Gt*ut+M()*te*.22};fe("starGlow",ge.starGlow,(Te,te)=>{Ve(te,.34),te.z=M()*.7,te.size=.42+Math.pow(x(),1.5)*1.08,te.twinkle=.18+x()*.35,te.hex=x()<.7?16766086:16772029,te.gain=.58+x()*.35},ue(D,.26,.0012,64,16777215,0),64,-19,He),fe("starInnerDust",ge.starFill,(Te,te)=>{let ae=0,Re=0,Le=0;do ae=(x()*2-1)*4.65,Re=(x()*2-1)*4.65,Le++;while(!_t(ae,Re)&&Le<30);te.x=ae,te.y=Re,te.z=M()*.55,te.size=.032+Math.pow(x(),2.4)*.12,te.twinkle=.42+x()*.58,te.hex=x()<.62?16766340:x()<.84?16773058:16777215,te.gain=.52+x()*.68},ue(w,.68,0,20,16777215,0),20,-18.9,He),fe("starOutline",ge.starOutline,(Te,te)=>{Ve(te,.075),te.z=M()*.48,te.size=.042+Math.pow(x(),2.15)*.28,te.twinkle=.4+x()*.6;let ae=x();te.hex=ae<.54?16764530:ae<.82?16772013:ae<.94?16777215:16756564,te.gain=.74+x()*.68},ue(w,.96,0,34,16777215,0),34,-18.8,He);let at=k.filter(Te=>Te.points.parent===o).reduce((Te,te)=>Te+te.count,0),Ot=k.filter(Te=>Te.points.parent===He).reduce((Te,te)=>Te+te.count,0);We={group:o,layers:k,baseRotation:b,constellation:He,constellationBasePos:He.position.clone(),constellationBaseScale:He.scale.x,particleCount:at+Ot,galaxyParticleCount:at,constellationParticleCount:Ot,depthRange:{min:-17,max:24}}},Rr=function(o,b){qe+=((a.mode==="GALAXY"?1:0)-qe)*(1-Math.exp(-3.35*b)),qe<8e-4&&(qe=0);let x=Dt.smoothstep(qe,.1,.92),M=Dt.smoothstep(qe,.08,.8),T=Dt.smoothstep(qe,.04,.9);ht=Dt.clamp(1-Dt.smoothstep(qe,.16,.92),0,1);let g=Xe;if(g){let R=qe>.002&&M>.001;g.group.visible=R,g.skyPlane.visible=qe>.002,qe>.002&&(g.skyPlane.position.copy(y.position),g.skyPlane.quaternion.copy(y.quaternion),g.skyPlane.translateZ(-120),g.skyPlane.material.uniforms.uBlend.value=x,g.skyStars.visible=!1,g.skyStars.material.opacity=0),R&&(g.footHaze.material.opacity=.22*M,g.horizonGlow.material.opacity=.34*M,[g.hazeMountains,g.farMountains,g.nearMountains].forEach(w=>w.children.forEach(I=>{let D=I.isMesh?I.material.userData.baseOpacity:I.userData.baseOpacity;if(D==null)return;let U=D*M;I.material.opacity=U,I.material.uniforms&&I.material.uniforms.uFade&&(I.material.uniforms.uFade.value=U)})),Pt(o,b,M))}let A=We;if(A){let R=qe>.002;if(A.group.visible=R,R){let w=Number.isFinite(a.camX)?a.camX:0,I=Number.isFinite(a.camY)?a.camY:0,D=v.getPixelRatio(),U=D*window.innerHeight/(2*Math.tan(21*Math.PI/180));A.group.position.set(0,7,-24),A.group.rotation.set(A.baseRotation.x-I*.0038,A.baseRotation.y+w*.0042,A.baseRotation.z+Math.sin(o*.045)*.0024+w*.0018),A.layers.forEach((j,V)=>{let k=j.material.uniforms;k.uTime.value=o,k.uPixelScale.value=U,k.uPointMax.value=j.pointMaxCss*D,k.uOpacity.value=j.baseOpacity*T*(.965+.035*Math.sin(o*(.46+V*.07)+V*1.37))}),A.constellation&&(A.constellation.position.copy(A.constellationBasePos),A.constellation.position.y+=Math.sin(o*.42)*.12,A.constellation.scale.setScalar(A.constellationBaseScale*(1+.018*Math.sin(o*.82)+yt*.035)),A.constellation.rotation.z=Math.sin(o*.21)*.018-w*.003)}}},Ph=function(){let o=$e,b=o?{slots:2,rays:96,samples:6,size:.46}:{slots:4,rays:156,samples:8,size:.34},x=[14937599,9352703,11000008,16767395,15118533,12957164],M=new kt;M.name="TreeFireworks",M.visible=!1,M.renderOrder=-1,E.add(M);let T=[];for(let g=0;g<b.slots;g++){let A=new kt;A.visible=!1,M.add(A);let R=b.rays*(b.samples-1),w=new mt;w.setAttribute("position",new rt(new Float32Array(R*6),3).setUsage(Xt)),w.setAttribute("color",new rt(new Float32Array(R*6),3).setUsage(Xt));let I=new bn({vertexColors:!0,transparent:!0,opacity:1,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),D=new tr(w,I);D.frustumCulled=!1,D.renderOrder=-1,A.add(D);let U=new mt;U.setAttribute("position",new rt(new Float32Array(b.rays*3),3).setUsage(Xt)),U.setAttribute("color",new rt(new Float32Array(b.rays*3),3).setUsage(Xt));let j=new hi({map:Fe,size:b.size,vertexColors:!0,transparent:!0,opacity:1,blending:dt,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}),V=new di(U,j);V.frustumCulled=!1,V.renderOrder=-1,A.add(V);let k=9,de=new mt;de.setAttribute("position",new rt(new Float32Array(k*6),3).setUsage(Xt)),de.setAttribute("color",new rt(new Float32Array(k*6),3).setUsage(Xt));let fe=new tr(de,new bn({vertexColors:!0,transparent:!0,opacity:1,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));fe.frustumCulled=!1,fe.renderOrder=-1,A.add(fe);let ue=new mt;ue.setAttribute("position",new rt(new Float32Array(3),3).setUsage(Xt)),ue.setAttribute("color",new rt(new Float32Array(3),3).setUsage(Xt));let Ie=new di(ue,new hi({map:Fe,size:b.size*1.05,vertexColors:!0,transparent:!0,opacity:1,blending:dt,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));Ie.frustumCulled=!1,Ie.renderOrder=-1,A.add(Ie);let Be=new $t(new Kt({map:Ce,color:16777215,transparent:!0,opacity:0,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Be.renderOrder=-1,A.add(Be);let Ze=Array.from({length:b.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:3.4,trail:.06,brightness:1,lifeScale:1,phase:0,crackle:!1,color:new Je}));T.push({active:!1,phase:"",age:0,life:2.5,riseDur:.6,center:new N,start:new N,color:new Je,innerColor:new Je,white:new Je(16777215),rays:Ze,group:A,burstLines:D,burstTips:V,riseLine:fe,riseTips:Ie,flash:Be,px:new Float32Array(b.samples),py:new Float32Array(b.samples),pz:new Float32Array(b.samples)})}et={root:M,slots:T,cfg:b,palette:x,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:xt(172525)}},Ua=function(o,b,x){let M=Dt.clamp((x-o)/(b-o),0,1);return M*M*(3-2*M)},dl=function(o,b,x,M){let T=M.rnd,g=$e;o.active=!0,o.phase="rise",o.age=0,o.life=2.45+T()*.72,o.center.copy(b),o.start.set(b.x*.56+(T()-.5)*4.2,-16.4,b.z-3.4),o.riseDur=.42+T()*.34,o.color.setHex(x),o.innerColor.copy(o.color).lerp(o.white,.58);let A=g?9.2+T()*3.1:11.4+T()*4;for(let R=0;R<o.rays.length;R++){let w=o.rays[R],I=1-2*(R+.5)/o.rays.length,D=Math.sqrt(Math.max(0,1-I*I)),U=R*2.39996323;w.dx=Math.cos(U)*D,w.dy=I,w.dz=Math.sin(U)*D*.88;let j=T(),V=.76+T()*.34;j<.68?(w.speed=A*V,w.trail=.064+T()*.025,w.tipMix=T()<.14?.55:0):j<.9?(w.speed=A*(.41+T()*.2),w.trail=.05+T()*.022,w.tipMix=.34+T()*.2):(w.speed=A*(.16+T()*.19),w.trail=.036+T()*.018,w.tipMix=.64),w.drag=1.02+T()*.3,w.gravity=3+T()*.85,w.brightness=.82+T()*.42,w.lifeScale=.8+T()*.24,w.phase=T()*Math.PI*2,w.crackle=j>.9&&T()<.42||R%23===0,w.color.copy(o.color).lerp(o.innerColor,w.tipMix).multiplyScalar(w.brightness)}o.burstLines.visible=!1,o.burstTips.visible=!1,o.riseLine.visible=!0,o.riseTips.visible=!0,o.flash.visible=!1,o.group.visible=!0},ul=function(o,b){let x=o.rnd,M=-o.lastSide;M||(M=x()<.5?-1:1),o.lastSide=M;let T,g,A;x()<.16?(T=(x()-.5)*10,g=15+x()*3.2,A=-24-x()*7):$e?(T=M*(6.2+x()*2.9),g=4.6+x()*6.3,A=-15-x()*10):(T=M*(15.5+x()*7),g=3.8+x()*8.4,A=-15-x()*12);let w=(o.lastPalette+1+Math.floor(x()*(o.palette.length-1)))%o.palette.length;o.lastPalette=w,dl(b,new N(T,g,A),o.palette[w],o)},pl=function(o){o.phase="burst",o.age=0,o.riseLine.visible=!1,o.riseTips.visible=!1,o.burstLines.visible=!0,o.burstTips.visible=!0,o.flash.visible=!0,o.flash.position.copy(o.center),o.flash.material.color.copy(o.color).lerp(o.white,.35),o.flash.scale.setScalar(9),o.flash.material.opacity=.82},ws=function(o,b,x){if(o.age+=b,o.phase==="rise"){let V=o.riseDur,k=Dt.clamp(o.age/V,0,1),de=Ae=>{let Ge=1-Math.pow(1-Dt.clamp(Ae,0,1),1.85);return[Dt.lerp(o.start.x,o.center.x,Ge)+Math.sin(Ge*Math.PI)*.32,Dt.lerp(o.start.y,o.center.y,Ge),Dt.lerp(o.start.z,o.center.z,Ge)]},fe=o.riseLine.geometry.attributes.position.array,ue=o.riseLine.geometry.attributes.color.array;for(let Ae=0;Ae<9;Ae++){let Ge=de(k-Ae*.036/V),_e=de(k-(Ae+1)*.036/V),he=Ae*6,ge=Math.pow(1-Ae/10,1.55)*1.05,He=Math.pow(1-(Ae+1)/10,1.55)*1.05;fe[he]=Ge[0],fe[he+1]=Ge[1],fe[he+2]=Ge[2],fe[he+3]=_e[0],fe[he+4]=_e[1],fe[he+5]=_e[2],ue[he]=o.color.r*.6*ge+.35*ge,ue[he+1]=o.color.g*.6*ge+.32*ge,ue[he+2]=o.color.b*.6*ge+.27*ge,ue[he+3]=o.color.r*.6*He+.35*He,ue[he+4]=o.color.g*.6*He+.32*He,ue[he+5]=o.color.b*.6*He+.27*He}o.riseLine.geometry.attributes.position.needsUpdate=!0,o.riseLine.geometry.attributes.color.needsUpdate=!0,o.riseLine.geometry.setDrawRange(0,18);let Ie=de(k),Be=o.riseTips.geometry.attributes.position.array,Ze=o.riseTips.geometry.attributes.color.array;Be[0]=Ie[0],Be[1]=Ie[1],Be[2]=Ie[2],Ze[0]=(o.color.r*.65+.35)*1.35,Ze[1]=(o.color.g*.65+.33)*1.35,Ze[2]=(o.color.b*.65+.3)*1.35,o.riseTips.geometry.attributes.position.needsUpdate=!0,o.riseTips.geometry.attributes.color.needsUpdate=!0,k>=1&&pl(o);return}let M=o.age;if(M>=o.life){o.active=!1,o.group.visible=!1;return}let T=1-It(o.life*.5,o.life,M),g=It(0,.045,M),A=1+.36*Math.exp(-M*4.2),R=o.burstLines.geometry.attributes.position.array,w=o.burstLines.geometry.attributes.color.array,I=o.burstTips.geometry.attributes.position.array,D=o.burstTips.geometry.attributes.color.array,U=x.cfg.samples,j=0;for(let V=0;V<o.rays.length;V++){let k=o.rays[V],de=o.life*k.lifeScale,fe=1-It(de*.6,de,M),ue=k.crackle&&M>.42?.4+.6*(.5+.5*Math.sin(M*31+k.phase)):1,Ie=.94+.06*Math.sin(M*10+k.phase),Be=T*fe*g*A*ue*Ie,Ze=Math.exp(-k.drag*M),Ae=(1-Ze)/k.drag,Ge=o.center.x+k.dx*k.speed*Ae,_e=o.center.y+k.dy*k.speed*Ae-k.gravity*(M-Ae)/k.drag,he=o.center.z+k.dz*k.speed*Ae;I[V*3]=Ge,I[V*3+1]=_e,I[V*3+2]=he,D[V*3]=k.color.r*Be*1.48,D[V*3+1]=k.color.g*Be*1.48,D[V*3+2]=k.color.b*Be*1.48;for(let ge=0;ge<U;ge++){let He=Math.max(0,M-ge*k.trail),Ne=Math.exp(-k.drag*He),Ke=(1-Ne)/k.drag;o.px[ge]=o.center.x+k.dx*k.speed*Ke,o.py[ge]=o.center.y+k.dy*k.speed*Ke-k.gravity*(He-Ke)/k.drag,o.pz[ge]=o.center.z+k.dz*k.speed*Ke}for(let ge=0;ge<U-1;ge++){let He=ge/(U-1),Ne=(ge+1)/(U-1),Ke=Math.pow(1-He,1.55),_t=Math.pow(1-Ne,1.55),Ve=Be*1.26,at=j*6;R[at]=o.px[ge],R[at+1]=o.py[ge],R[at+2]=o.pz[ge],R[at+3]=o.px[ge+1],R[at+4]=o.py[ge+1],R[at+5]=o.pz[ge+1],w[at]=k.color.r*Ve*Ke,w[at+1]=k.color.g*Ve*Ke,w[at+2]=k.color.b*Ve*Ke,w[at+3]=k.color.r*Ve*_t,w[at+4]=k.color.g*Ve*_t,w[at+5]=k.color.b*Ve*_t,j++}}if(o.burstLines.geometry.attributes.position.needsUpdate=!0,o.burstLines.geometry.attributes.color.needsUpdate=!0,o.burstLines.geometry.setDrawRange(0,j*2),o.burstTips.geometry.attributes.position.needsUpdate=!0,o.burstTips.geometry.attributes.color.needsUpdate=!0,o.burstTips.geometry.setDrawRange(0,o.rays.length),M<.24){let V=1-M/.24;o.flash.material.opacity=.82*V*V,o.flash.scale.setScalar(9+23*(M/.24))}else if(M<o.life*.56){let V=1-(M-.24)/(o.life*.56-.24);o.flash.material.opacity=.045*V,o.flash.scale.setScalar(18+M*2.8)}else o.flash.material.opacity=0},fl=function(o,b){let x=et;if(!x)return;if(!(a.mode==="TREE"&&ne>.72&&!Qe.active&&!cn)){x.wasVisible&&(x.slots.forEach(T=>{T.active=!1,T.group.visible=!1}),x.root.visible=!1),x.wasVisible=!1,x.nextSpawn=0,x.lastSide=0;return}if(x.wasVisible||(x.wasVisible=!0,x.root.visible=!0,x.nextSpawn=o+.18,x.lastSide=0),o>=x.nextSpawn){let T=x.slots.find(g=>!g.active);T?(ul(x,T),x.nextSpawn=o+($e?1.3:.78)+x.rnd()*($e?.58:.62),x.rnd()<.26&&(x.nextSpawn=o+.14)):x.nextSpawn=o+.24}x.slots.forEach(T=>{T.active&&ws(T,b,x)})},ml=function(){let o=$e,b=o?{slots:3,rays:88,samples:8,size:.21,rise:7}:{slots:5,rays:124,samples:10,size:.15,rise:8},x=[16120063,10274047,16768688,12824319,15773385,11458559],M=new kt;M.name="TreeFireworks",M.visible=!1,E.add(M);let T=[],g={vertexColors:!0,transparent:!0,opacity:1,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1};for(let A=0;A<b.slots;A++){let R=new kt;R.visible=!1,M.add(R);let w=b.rays*(b.samples-1),I=new mt;I.setAttribute("position",new rt(new Float32Array(w*6),3).setUsage(Xt)),I.setAttribute("color",new rt(new Float32Array(w*6),3).setUsage(Xt));let D=new tr(I,new bn(g));D.frustumCulled=!1,R.add(D);let U=new mt;U.setAttribute("position",new rt(new Float32Array(b.rays*3),3).setUsage(Xt)),U.setAttribute("color",new rt(new Float32Array(b.rays*3),3).setUsage(Xt));let j=new di(U,new hi({map:Fe,size:b.size,vertexColors:!0,transparent:!0,opacity:.96,blending:dt,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.frustumCulled=!1,R.add(j);let V=new mt;V.setAttribute("position",new rt(new Float32Array(b.rise*6),3).setUsage(Xt)),V.setAttribute("color",new rt(new Float32Array(b.rise*6),3).setUsage(Xt));let k=new tr(V,new bn(g));k.frustumCulled=!1,R.add(k);let de=new mt;de.setAttribute("position",new rt(new Float32Array(3),3).setUsage(Xt)),de.setAttribute("color",new rt(new Float32Array(3),3).setUsage(Xt));let fe=new di(de,new hi({map:Fe,size:b.size*1.15,vertexColors:!0,transparent:!0,opacity:.9,blending:dt,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));fe.frustumCulled=!1,R.add(fe);let ue=new $t(new Kt({map:Ce,color:16777215,transparent:!0,opacity:0,blending:dt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));R.add(ue);let Ie=Array.from({length:b.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:2,trail:.15,brightness:1,lifeScale:1,phase:0,crackle:!1,tipMix:0,color:new Je}));T.push({active:!1,phase:"",age:0,life:3,riseDur:.4,center:new N,start:new N,curve:0,color:new Je,innerColor:new Je,white:new Je(16777215),rays:Ie,group:R,burstLines:D,burstTips:j,riseLine:k,riseTips:fe,flash:ue,px:new Float32Array(b.samples),py:new Float32Array(b.samples),pz:new Float32Array(b.samples)})}et={root:M,slots:T,cfg:b,palette:x,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:xt(172525)}},It=function(o,b,x){let M=Dt.clamp((x-o)/(b-o),0,1);return M*M*(3-2*M)},gl=function(o,b,x,M){let T=M.rnd,g=$e;o.active=!0,o.phase="rise",o.age=0,o.life=2.75+T()*.85,o.center.copy(b),o.start.set(b.x+(T()-.5)*2.2,Math.max(-12.2,b.y-(g?6.5:7.5+T()*2.2)),b.z-1.8),o.curve=(T()-.5)*1.4,o.riseDur=(g?.34:.3)+T()*.18,o.color.setHex(x),o.innerColor.copy(o.color).lerp(o.white,.62);let A=g?9.4+T()*3.2:12.4+T()*4.2;for(let R=0;R<o.rays.length;R++){let w=o.rays[R],I=1-2*(R+.5)/o.rays.length,D=Math.sqrt(Math.max(0,1-I*I)),U=R*2.39996323;w.dx=Math.cos(U)*D,w.dy=I*.96,w.dz=Math.sin(U)*D*.68;let j=T(),V=.78+T()*.3;j<.62?(w.speed=A*V,w.trail=.15+T()*.065,w.tipMix=T()<.1?.44:0):j<.89?(w.speed=A*(.45+T()*.22),w.trail=.13+T()*.055,w.tipMix=.28+T()*.26):(w.speed=A*(.16+T()*.2),w.trail=.1+T()*.045,w.tipMix=.58+T()*.18),w.drag=.72+T()*.3,w.gravity=1.45+T()*.72,w.brightness=.68+T()*.38,w.lifeScale=.8+T()*.22,w.phase=T()*Math.PI*2,w.crackle=j>.91&&T()<.34||R%31===0,w.color.copy(o.color).lerp(o.innerColor,w.tipMix).multiplyScalar(w.brightness)}o.burstLines.visible=!1,o.burstTips.visible=!1,o.riseLine.visible=!0,o.riseTips.visible=!0,o.flash.visible=!1,o.group.visible=!0},Oi=function(o,b){let x=o.rnd,M=-o.lastSide;M||(M=x()<.5?-1:1),o.lastSide=M;let T,g,A;x()<.13?(T=(x()-.5)*11,g=17.2+x()*2.6,A=-25-x()*6):$e?(T=M*(7+x()*3.1),g=5.4+x()*5.8,A=-18-x()*8):(T=M*(23+x()*8.5),g=5+x()*8.4,A=-17-x()*10);let w=(o.lastPalette+1+Math.floor(x()*(o.palette.length-1)))%o.palette.length;o.lastPalette=w,gl(b,new N(T,g,A),o.palette[w],o)},En=function(o){o.phase="burst",o.age=0,o.riseLine.visible=!1,o.riseTips.visible=!1,o.burstLines.visible=!0,o.burstTips.visible=!0,o.flash.visible=!0,o.flash.position.copy(o.center),o.flash.material.color.copy(o.color).lerp(o.white,.55),o.flash.scale.setScalar(2.2),o.flash.material.opacity=.52},Ts=function(o,b,x){if(o.age+=b,o.phase==="rise"){let V=o.riseDur,k=Dt.clamp(o.age/V,0,1),de=x.cfg.rise,fe=_e=>{let he=1-Math.pow(1-Dt.clamp(_e,0,1),1.55);return[Dt.lerp(o.start.x,o.center.x,he)+Math.sin(he*Math.PI)*o.curve,Dt.lerp(o.start.y,o.center.y,he)+Math.sin(he*Math.PI)*.25,Dt.lerp(o.start.z,o.center.z,he)]},ue=o.riseLine.geometry.attributes.position.array,Ie=o.riseLine.geometry.attributes.color.array,Be=.105/V;for(let _e=0;_e<de;_e++){let he=fe(k-_e*Be/de),ge=fe(k-(_e+1)*Be/de),He=_e*6,Ne=Math.pow(1-_e/(de+.8),1.55)*.62,Ke=Math.pow(1-(_e+1)/(de+.8),1.55)*.62;ue[He]=he[0],ue[He+1]=he[1],ue[He+2]=he[2],ue[He+3]=ge[0],ue[He+4]=ge[1],ue[He+5]=ge[2],Ie[He]=(o.color.r*.55+.4)*Ne,Ie[He+1]=(o.color.g*.55+.37)*Ne,Ie[He+2]=(o.color.b*.55+.31)*Ne,Ie[He+3]=(o.color.r*.55+.4)*Ke,Ie[He+4]=(o.color.g*.55+.37)*Ke,Ie[He+5]=(o.color.b*.55+.31)*Ke}o.riseLine.geometry.attributes.position.needsUpdate=!0,o.riseLine.geometry.attributes.color.needsUpdate=!0,o.riseLine.geometry.setDrawRange(0,de*2);let Ze=fe(k),Ae=o.riseTips.geometry.attributes.position.array,Ge=o.riseTips.geometry.attributes.color.array;Ae[0]=Ze[0],Ae[1]=Ze[1],Ae[2]=Ze[2],Ge[0]=(o.color.r*.58+.38)*1.02,Ge[1]=(o.color.g*.58+.36)*1.02,Ge[2]=(o.color.b*.58+.32)*1.02,o.riseTips.geometry.attributes.position.needsUpdate=!0,o.riseTips.geometry.attributes.color.needsUpdate=!0,k>=1&&En(o);return}let M=o.age;if(M>=o.life){o.active=!1,o.group.visible=!1;return}let T=1-Ua(o.life*.52,o.life,M),g=Ua(0,.035,M),A=1+.25*Math.exp(-M*5),R=o.burstLines.geometry.attributes.position.array,w=o.burstLines.geometry.attributes.color.array,I=o.burstTips.geometry.attributes.position.array,D=o.burstTips.geometry.attributes.color.array,U=x.cfg.samples,j=0;for(let V=0;V<o.rays.length;V++){let k=o.rays[V],de=o.life*k.lifeScale,fe=1-Ua(de*.62,de,M),ue=k.crackle&&M>.38?.38+.62*(.5+.5*Math.sin(M*29+k.phase)):1,Ie=.95+.05*Math.sin(M*9+k.phase),Be=T*fe*g*A*ue*Ie,Ze=Math.exp(-k.drag*M),Ae=(1-Ze)/k.drag,Ge=o.center.x+k.dx*k.speed*Ae,_e=o.center.y+k.dy*k.speed*Ae-k.gravity*(M-Ae)/k.drag,he=o.center.z+k.dz*k.speed*Ae;I[V*3]=Ge,I[V*3+1]=_e,I[V*3+2]=he,D[V*3]=k.color.r*Be*1.02,D[V*3+1]=k.color.g*Be*1.02,D[V*3+2]=k.color.b*Be*1.02;for(let ge=0;ge<U;ge++){let He=Math.max(0,M-ge*k.trail/Math.max(1,U-1)),Ne=Math.exp(-k.drag*He),Ke=(1-Ne)/k.drag;o.px[ge]=o.center.x+k.dx*k.speed*Ke,o.py[ge]=o.center.y+k.dy*k.speed*Ke-k.gravity*(He-Ke)/k.drag,o.pz[ge]=o.center.z+k.dz*k.speed*Ke}for(let ge=0;ge<U-1;ge++){let He=ge/(U-1),Ne=(ge+1)/(U-1),Ke=Math.pow(1-He,1.42),_t=Math.pow(1-Ne,1.42),Ve=Be*.58,at=j*6;R[at]=o.px[ge],R[at+1]=o.py[ge],R[at+2]=o.pz[ge],R[at+3]=o.px[ge+1],R[at+4]=o.py[ge+1],R[at+5]=o.pz[ge+1],w[at]=k.color.r*Ve*Ke,w[at+1]=k.color.g*Ve*Ke,w[at+2]=k.color.b*Ve*Ke,w[at+3]=k.color.r*Ve*_t,w[at+4]=k.color.g*Ve*_t,w[at+5]=k.color.b*Ve*_t,j++}}if(o.burstLines.geometry.attributes.position.needsUpdate=!0,o.burstLines.geometry.attributes.color.needsUpdate=!0,o.burstLines.geometry.setDrawRange(0,j*2),o.burstTips.geometry.attributes.position.needsUpdate=!0,o.burstTips.geometry.attributes.color.needsUpdate=!0,o.burstTips.geometry.setDrawRange(0,o.rays.length),M<.1){let V=1-M/.1;o.flash.material.opacity=.52*V*V,o.flash.scale.setScalar(2.2+4.8*(M/.1))}else if(M<o.life*.32){let V=1-(M-.1)/(o.life*.32-.1);o.flash.material.opacity=.025*V,o.flash.scale.setScalar(5.2+M*1.8)}else o.flash.material.opacity=0},sr=function(o,b){let x=et;if(!x)return;if(!(a.mode==="TREE"&&ne>.72&&!Qe.active&&!cn)){x.wasVisible&&(x.slots.forEach(T=>{T.active=!1,T.group.visible=!1}),x.root.visible=!1),x.wasVisible=!1,x.nextSpawn=0,x.lastSide=0;return}if(x.wasVisible||(x.wasVisible=!0,x.root.visible=!0,x.nextSpawn=o+.22,x.lastSide=0),o>=x.nextSpawn){let T=x.slots.find(g=>!g.active);T?(Oi(x,T),x.nextSpawn=o+($e?1.25:.72)+x.rnd()*($e?.55:.58),x.rnd()<.24&&(x.nextSpawn=o+.17)):x.nextSpawn=o+.22}x.slots.forEach(T=>{T.active&&Ts(T,b,x)})},or=function(){if(q&&(E.remove(q),q.geometry.dispose(),q.material.dispose(),q=null,Q=[]),r.snow.count<=0)return;let o=new fs(r.snow.sizeBase,0),b=new ri({color:14216703,transparent:!0,opacity:.72,blending:dt,depthWrite:!1,toneMapped:!1});q=new os(o,b,r.snow.count),q.instanceMatrix.setUsage(Xt);for(let x=0;x<r.snow.count;x++){W.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),W.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let M=.5+Math.random()*r.snow.sizeVar;W.scale.set(M,M,M),W.updateMatrix(),q.setMatrixAt(x,W.matrix),Q.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}E.add(q)},un=function(o,b){let x=new Ci(1,1),M=new ri({map:Fe,transparent:!0,opacity:b?.58:.76,depthWrite:!1,blending:dt,side:Di,toneMapped:!1}),T=new os(x,M,o);T.instanceMatrix.setUsage(Xt),T.frustumCulled=!1;let g={mesh:T,particles:[],isDust:b,baseOpacity:M.opacity};K.push(g),L.add(T);let A=new Je;for(let R=0;R<o;R++){let w=new ni,I=new oi(w,b?"DUST":"SPARK",b);I.batch=g,I.instanceIndex=R;let D=b?.024+Math.random()*.065:I.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;w.scale.setScalar(D),I.baseScale=D,w.position.copy(b?I.posScatter:I.posTree),w.quaternion.copy(y.quaternion),w.updateMatrix(),T.setMatrixAt(R,w.matrix);let U=Math.random();b?A.set(U<.36?16770489:U<.61?14151395:U<.85?16777215:16762746):I.isRim?A.set(U<.3?16765820:U<.52?16770989:U<.72?16759904:U<.89?16774358:16751697):A.set(U<.17?1523503:U<.35?2119228:U<.53?2844743:U<.69?3700561:U<.82?4950364:U<.9?6919787:U<.96?14728310:16767377),A.multiplyScalar(b?.78:I.isRim?1.08:1),T.setColorAt(R,A),g.particles.push(I),P.push(I)}if(T.instanceColor){g.winterColors=new Float32Array(T.instanceColor.array);let R=new Float32Array(g.winterColors.length),w=new Je;for(let I=0;I<g.particles.length;I++){let D=g.particles[I],U=D.seed,j=Math.exp(-Math.pow((D.posGalaxy.x+13)/13,2)),V;U<.48?V=U*31%1<.4?16777215:14477567:U<.67?V=10402047:U<.81?V=11970018:U<.89?V=15185351:V=j>.3||U*17%1<.4?16768945:13950716;let k=(b?.55:.68)+U*7.37%1*(b?.26:.46)+j*.08;w.setHex(V).multiplyScalar(k),R[I*3]=w.r,R[I*3+1]=w.g,R[I*3+2]=w.b}g.galaxyColors=R}T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0)},As=function(){let o=r.particles.treeHeight,b=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((U,j)=>{let V=[];for(let ge=0;ge<=280;ge++){let He=ge/280,Ne=He*Math.PI*2*U.turns+U.phase,Ke=Math.max(.1,b*Math.pow(1-He,.87)*U.scale);V.push(new N(Math.cos(Ne)*Ke,-o/2+.62+He*(o-1.08)+Math.sin(Ne*1.9+U.phase)*U.wave,Math.sin(Ne)*Ke))}let k=new Mr(V),de=new ri({color:U.core,transparent:!0,opacity:U.coreOpacity,blending:dt,depthWrite:!1,toneMapped:!1,fog:!1}),fe=new ft(new _a(k,380,U.width,6,!1),de);fe.userData.baseOpacity=U.coreOpacity,fe.userData.introKind="core",L.add(fe),re.push(fe);let ue=$e?Math.floor(U.dust*.42):U.dust,Ie=new Float32Array(ue*3),Be=new Float32Array(ue*3),Ze=new Je,Ae=new N;for(let ge=0;ge<ue;ge++){let He=ge/(ue-1);k.getPoint(Dt.clamp(He+(Math.random()-.5)*.002,0,1),Ae);let Ne=j===0?.13:.1;Ae.x+=(Math.random()-.5)*Ne,Ae.y+=(Math.random()-.5)*Ne*.8,Ae.z+=(Math.random()-.5)*Ne,Ie.set([Ae.x,Ae.y,Ae.z],ge*3);let Ke=Math.random();Ze.set(U.colors[Ke<.52?0:Ke<.84?1:2]).multiplyScalar(Ke<.84?1.08:1.2),Be.set([Ze.r,Ze.g,Ze.b],ge*3)}let Ge=new mt;Ge.setAttribute("position",new rt(Ie,3)),Ge.setAttribute("color",new rt(Be,3));let _e=new hi({map:Fe,size:U.size,vertexColors:!0,transparent:!0,opacity:.7,blending:dt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),he=new di(Ge,_e);he.userData.baseOpacity=.7,he.userData.introKind="dust",he.userData.count=ue,L.add(he),re.push(he)}),Me=new kt,Me.position.set(0,o/2+1.45,0);let M=(U,j,V,k,de,fe=0,ue=0)=>{let Ie=new $t(new Kt({map:U,color:j,transparent:!0,opacity:de,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:fe}));return Ie.scale.set(V,k,1),Ie.position.z=ue,Ie.renderOrder=9,Me.add(Ie),Ie},T=M(Ce,10471679,11.5,11.5,.66,0,-.15),g=M(we,16777215,5.3,5.3,1,0,.12),A=M(ee,15004415,34,6.8,.98,0,.18);M(ee,13033727,21,4.6,.88,Math.PI/2,.16),M(ee,11128063,13,3.4,.46,.72,.1),M(ee,11128063,12,3.2,.4,-.72,.1),Me.userData={halo:T,star:g,flareH:A};let R=new ir(13624319,3.1,12);Me.add(R),L.add(Me);let w=xt(17120),I=[8378111,16747716,10466559,16765578];for(let U=1;U<=8;U++){let j=U/8,V=-o/2+3.8+j*(o-4.5),k=4-j*1.1,de=b*Math.pow(1-j,.86)+.18,fe=U>=7?6:U>=4?8:9,ue=U*.73;for(let Ie=0;Ie<fe;Ie++){let Be=Ie/fe*Math.PI*2+ue+(w()-.5)*.32,Ze=.88+.11*Math.sin(Be*6+U*1.7)+.065*Math.sin(Be*11-j),Ae=de*Ze*.95+.2,Ge=V-k*(.55+.11*Math.sin(Be*3+U)),_e=w(),he,ge=16777215,He,Ne=.97,Ke=!1;_e<.3?(he=ke,He=1.42):_e<.56?(he=pe,ge=15923455,He=1.78,Ne=.96):_e<.78?(he=xe,ge=16769696,He=1.26,Ne=.98,Ke=!0):_e<.94?(he=F,ge=I[Math.floor(w()*I.length)],He=1.2,Ne=.96):(he=xe,ge=16777215,He=.72,Ne=.9,Ke=!0),He*=.9+w()*.24;let _t=new Kt({map:he,color:ge,transparent:!0,opacity:Ne,blending:Ke?dt:Sa,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(w()-.5)*.22}),Ve=new $t(_t);Ve.position.set(Math.cos(Be)*Ae,Ge,Math.sin(Be)*Ae),Ve.scale.set(He,He,1),Ve.renderOrder=3,Ve.userData={baseOpacity:Ne,baseY:Ge,phase:w()*Math.PI*2,baseRotation:_t.rotation,spin:(w()-.5)*.08},L.add(Ve),Ee.push(Ve)}}let D=$e?7:11;for(let U=0;U<D;U++){let j=[16777215,12574975,16770216][U%3],V=new $t(new Kt({map:xe,color:j,transparent:!0,opacity:.9,blending:dt,depthWrite:!1,toneMapped:!1,fog:!1})),k=(U+.5)/D;V.userData={radius:(b*Math.pow(1-k,.86)+.18)*(1.14+Math.random()*.3),height:-o/2+3.4+k*(o-4.2),speed:(.3+Math.random()*.32)*(U%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},V.renderOrder=4,L.add(V),O.push(V)}createGiftAndGround(o)},Ji=function(o){let b=-o/2-1.3;for(let[I,D,U,j]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let V=new ri({color:j,transparent:!0,opacity:U,blending:dt,depthWrite:!1,side:Di,toneMapped:!1,fog:!1}),k=new ft(new ya(I,I+D,128),V);k.rotation.x=-Math.PI/2,k.position.y=b,k.userData.baseOpacity=U,L.add(k),be.push(k)}let x=(I,D,U,j,V,k,de)=>{let fe=new $t(new Kt({map:Ce,color:I,transparent:!0,opacity:j,blending:dt,depthWrite:!1,toneMapped:!1,fog:!1}));fe.scale.set(D,U,1),fe.position.set(V,k,de),fe.userData.baseOpacity=j,L.add(fe),be.push(fe)};x(9419007,21,3.2,.32,0,b+.12,-.5),x(16769704,9,1.35,.26,.4,b+.18,.4);let M=$e?560:1650,T=new Float32Array(M*3),g=new Float32Array(M*3),A=new Je;for(let I=0;I<M;I++){let D=I%5,U=1.6+Math.pow(Math.random(),.72)*14.5,j=D/5*Math.PI*2+U*.57+(Math.random()-.5)*.62;T[I*3]=Math.cos(j)*U,T[I*3+1]=b+(Math.random()-.5)*.34+Math.sin(U*1.4)*.12,T[I*3+2]=Math.sin(j)*U;let V=Math.random();A.set(V<.48?11128063:V<.74?16777215:V<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),g[I*3]=A.r,g[I*3+1]=A.g,g[I*3+2]=A.b}let R=new mt;R.setAttribute("position",new rt(T,3)),R.setAttribute("color",new rt(g,3));let w=new di(R,new hi({map:Fe,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:dt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));w.userData.baseOpacity=.8,w.userData.spin=.15,L.add(w),be.push(w),ie=null},Ni=function(){let o=r.particles.treeHeight,b=r.particles.treeRadius,x=new ri({map:le,color:9739917,transparent:!0,alphaTest:.12,side:Di,depthWrite:!0,toneMapped:!1,fog:!1}),M=xt(17177);for(let _e=0;_e<=8;_e++){let he=_e/8,ge=-o/2+3.8+he*(o-4.5),He=4-he*1.1,Ne=b*Math.pow(1-he,.86)+.18,Ke=_e===8?10:_e<2?18:16;for(let _t=0;_t<Ke;_t++){let Ve=_t/Ke*Math.PI*2+_e*.57+(M()-.5)*.22,at=.86+.12*Math.sin(Ve*6+_e*1.7)+.06*Math.sin(Ve*11-he),Ot=Ne*at*(.92+M()*.12)+.34,Te=Math.max(2.15,Ot*(.48+M()*.07)),te=new Ci(Ot,Te);te.translate(Ot/2,0,0);let ae=new ft(te,x);ae.rotation.order="YXZ",ae.rotation.y=-Ve;let Re=-.075-M()*.075-(1-he)*.03;ae.rotation.z=Re,ae.position.set(0,ge-He*(.3+M()*.07),0),ae.renderOrder=-2,ae.userData={bough:!0,baseOpacity:.95,baseTilt:Re,phase:M()*Math.PI*2},L.add(ae),re.push(ae)}}let T=[],g=4.6,A=.66;for(let _e=0;_e<=420;_e++){let he=_e/420,ge=he*Math.PI*2*g+A,He=Math.max(.42,b*Math.pow(1-he,.87)*.82+.34);T.push(new N(Math.cos(ge)*He,-o/2+1.25+he*(o-3.42)+Math.sin(ge*1.85+A)*.16,Math.sin(ge)*He))}let R=new Mr(T),w=460,I=new Float32Array((w+1)*6),D=new Float32Array((w+1)*4),U=[],j=.64;for(let _e=0;_e<=w;_e++){let he=_e/w,ge=R.getPoint(he),He=R.getTangent(he).normalize(),Ne=new N(ge.x,0,ge.z).normalize(),Ke=new N().crossVectors(He,Ne);Ke.lengthSq()<1e-5?Ke.set(0,1,0):Ke.normalize(),Ke.y<0&&Ke.negate();let _t=ge.clone().addScaledVector(Ne,.27),Ve=_t.clone().addScaledVector(Ke,j*.5),at=_t.clone().addScaledVector(Ke,-j*.5);if(I.set([Ve.x,Ve.y,Ve.z,at.x,at.y,at.z],_e*6),D.set([he*6.2,0,he*6.2,1],_e*4),_e<w){let Ot=_e*2;U.push(Ot,Ot+1,Ot+2,Ot+1,Ot+3,Ot+2)}}let V=new mt;V.setAttribute("position",new rt(I,3)),V.setAttribute("uv",new rt(D,2)),V.setIndex(U),V.computeVertexNormals();let k=new ft(V,new ri({map:X,color:12103320,transparent:!0,opacity:.99,side:Di,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:Sa}));k.renderOrder=1,k.userData={baseOpacity:.99,introKind:"core"},L.add(k),re.push(k),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((_e,he)=>{let ge=[];for(let Le=0;Le<=280;Le++){let ze=Le/280,lt=ze*Math.PI*2*_e.turns+_e.phase,it=Math.max(.12,b*Math.pow(1-ze,.87)*_e.scale+.25);ge.push(new N(Math.cos(lt)*it,-o/2+.62+ze*(o-1.08)+Math.sin(lt*1.9+_e.phase)*_e.wave,Math.sin(lt)*it))}let He=new Mr(ge),Ne=new ri({color:_e.core,transparent:!0,opacity:_e.coreOpacity,blending:dt,depthWrite:!1,toneMapped:!1,fog:!1}),Ke=new ft(new _a(He,380,_e.width,6,!1),Ne);Ke.userData.baseOpacity=_e.coreOpacity,Ke.userData.introKind="core",L.add(Ke),re.push(Ke);let _t=$e?Math.floor(_e.dust*.42):_e.dust,Ve=new Float32Array(_t*3),at=new Float32Array(_t*3),Ot=new Je,Te=new N;for(let Le=0;Le<_t;Le++){let ze=Le/(_t-1);He.getPoint(Dt.clamp(ze+(Math.random()-.5)*.002,0,1),Te);let lt=he===0?.095:.08;Te.x+=(Math.random()-.5)*lt,Te.y+=(Math.random()-.5)*lt*.8,Te.z+=(Math.random()-.5)*lt,Ve.set([Te.x,Te.y,Te.z],Le*3);let it=Math.random();Ot.set(_e.colors[Math.floor(it*_e.colors.length)]).multiplyScalar(.92+Math.random()*.24),at.set([Ot.r,Ot.g,Ot.b],Le*3)}let te=new mt;te.setAttribute("position",new rt(Ve,3)),te.setAttribute("color",new rt(at,3));let ae=new hi({map:Fe,size:_e.size,vertexColors:!0,transparent:!0,opacity:.64,blending:dt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Re=new di(te,ae);Re.userData.baseOpacity=.64,Re.userData.introKind="dust",Re.userData.count=_t,L.add(Re),re.push(Re)}),Me=new kt,Me.position.set(0,o/2+1.45,0);let fe=(_e,he,ge,He,Ne,Ke=0,_t=0)=>{let Ve=new $t(new Kt({map:_e,color:he,transparent:!0,opacity:Ne,blending:dt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Ke}));return Ve.scale.set(ge,He,1),Ve.position.z=_t,Ve.renderOrder=9,Me.add(Ve),Ve},ue=fe(Ce,16762484,7.2,7.2,.25,0,-.15),Ie=fe(we,13021563,4.5,4.5,1,0,.12),Be=fe(ee,16767377,11.2,2.5,.28,0,.18);fe(ee,16762997,7.6,2,.2,Math.PI/2,.16),fe(ee,16766086,5.4,1.55,.12,.72,.1),fe(ee,16766086,5,1.45,.1,-.72,.1),Me.userData={halo:ue,star:Ie,flareH:Be};let Ze=new ir(16761966,2.2,13);Me.add(Ze),L.add(Me);let Ae=xt(17120);for(let _e=1;_e<=8;_e++){let he=_e/8,ge=-o/2+3.8+he*(o-4.5),He=4-he*1.1,Ne=b*Math.pow(1-he,.86)+.18,Ke=_e>=7?8:_e>=4?9:10,_t=_e*.73;for(let Ve=0;Ve<Ke;Ve++){let at=Ve/Ke*Math.PI*2+_t+(Ae()-.5)*.32,Ot=.88+.11*Math.sin(at*6+_e*1.7)+.065*Math.sin(at*11-he),Te=Ne*Ot+.4,te=ge-He*(.49+.11*Math.sin(at*3+_e)),ae=Ae(),Re,Le=16777215,ze,lt=.97,it=!1;ae<.25?(Re=B,Le=13185577,ze=1.34):ae<.47?(Re=B,Le=15053895,ze=1.26):ae<.55?(Re=B,Le=15783316,ze=1.22):ae<.6?(Re=B,Le=2058312,ze=1.2):ae<.74?(Re=Y,ze=1.48):ae<.83?(Re=ke,ze=1.58):ae<.92?(Re=xe,Le=16765562,ze=1.42,lt=.98,it=!0):ae<.98?(Re=F,Le=16770738,ze=1.54,lt=.97):(Re=pe,Le=16774365,ze=1.75,lt=.92),ze*=1.02+Ae()*.24;let ct=new Kt({map:Re,color:Le,transparent:!0,opacity:lt,blending:it?dt:Sa,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ae()-.5)*.22}),Gt=new $t(ct);Gt.position.set(Math.cos(at)*Te,te,Math.sin(at)*Te),Gt.scale.set(ze,ze,1),Gt.renderOrder=3,Gt.userData={baseOpacity:lt,baseY:te,phase:Ae()*Math.PI*2,baseRotation:ct.rotation,spin:(Ae()-.5)*.08},L.add(Gt),Ee.push(Gt)}}let Ge=$e?8:13;for(let _e=0;_e<Ge;_e++){let he=[16768928,16773063,16777215][_e%3],ge=new $t(new Kt({map:xe,color:he,transparent:!0,opacity:.9,blending:dt,depthWrite:!1,toneMapped:!1,fog:!1})),He=(_e+.5)/Ge;ge.userData={radius:(b*Math.pow(1-He,.86)+.18)*(1.04+Math.random()*.24),height:-o/2+3.4+He*(o-4.2),speed:(.26+Math.random()*.28)*(_e%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},ge.renderOrder=4,L.add(ge),O.push(ge)}Li(o)},Li=function(o){let b=-o/2-.55;for(let[D,U,j,V]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let k=new ri({color:V,transparent:!0,opacity:j,blending:dt,depthWrite:!1,side:Di,toneMapped:!1,fog:!1}),de=new ft(new ya(D,D+U,128),k);de.rotation.x=-Math.PI/2,de.position.y=b,de.userData.baseOpacity=j,L.add(de),be.push(de)}let x=(D,U,j,V,k,de,fe)=>{let ue=new $t(new Kt({map:Ce,color:D,transparent:!0,opacity:V,blending:dt,depthWrite:!1,toneMapped:!1,fog:!1}));ue.scale.set(U,j,1),ue.position.set(k,de,fe),ue.userData.baseOpacity=V,L.add(ue),be.push(ue)};x(16762228,25,4.6,.32,0,b+.15,-.8),x(16772559,11,2,.2,.2,b+.2,.3);let M=$e?480:1350,T=new Float32Array(M*3),g=new Float32Array(M*3),A=new Je;for(let D=0;D<M;D++){let U=D%5,j=1.6+Math.pow(Math.random(),.72)*13.5,V=U/5*Math.PI*2+j*.57+(Math.random()-.5)*.62;T[D*3]=Math.cos(V)*j,T[D*3+1]=b+(Math.random()-.5)*.34+Math.sin(j*1.4)*.12,T[D*3+2]=Math.sin(V)*j;let k=Math.random();A.set(k<.52?16769704:k<.76?16774364:k<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),g[D*3]=A.r,g[D*3+1]=A.g,g[D*3+2]=A.b}let R=new mt;R.setAttribute("position",new rt(T,3)),R.setAttribute("color",new rt(g,3));let w=new di(R,new hi({map:Fe,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:dt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));w.userData.baseOpacity=.58,w.userData.spin=.11,L.add(w),be.push(w),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(D=>{let U=new kt,j=b+D.s/2-.05,V=new Nn({color:D.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),k=new ft(new ki(D.s,D.s,D.s),V);U.add(k);let de=new Nn({color:new Je(D.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),fe=D.s*.155;U.add(new ft(new ki(fe,D.s+.025,D.s+.025),de)),U.add(new ft(new ki(D.s+.025,D.s+.025,fe),de));let ue=new ft(new ki(D.s+.03,D.s*.12,D.s+.03),new Nn({color:new Je(D.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));ue.position.y=D.s*.44,U.add(ue);let Ie=new $t(new Kt({map:ve,color:new Je(D.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Ie.scale.set(D.s*.72,D.s*.72,1),Ie.position.y=D.s/2+D.s*.18,U.add(Ie),U.position.set(D.x,j,D.z),U.rotation.y=D.r,U.userData.baseOpacity=1,L.add(U),be.push(U)}),ie=null},Cr=function(){un(r.particles.count,!1),Ni(),H.parent!==L&&L.add(H)},Rs=function(){un(r.particles.dustCount,!0)},Cs=function(){let o=(g,A,R,w,I,D)=>{let U=xt(D);for(let j=0;j<w;j++){let V=U()*A,k=U()*R,de=3+Math.pow(U(),1.8)*Math.min(A,R)*.085,fe=g.createRadialGradient(V,k,0,V,k,de);fe.addColorStop(0,I[Math.floor(U()*I.length)]),fe.addColorStop(.34,I[Math.floor(U()*I.length)]),fe.addColorStop(1,"rgba(255,255,255,0)"),g.globalAlpha=.17+U()*.48,g.fillStyle=fe,g.beginPath(),g.arc(V,k,de,0,Math.PI*2),g.fill()}g.globalAlpha=1},b=(g,A,R,w,I)=>{let D=xt(I);for(let U=0;U<w;U++){let j=D()*A,V=D()*R,k=.8+D()*3.4;g.fillStyle=`rgba(255,255,255,${.28+D()*.6})`,g.beginPath(),g.arc(j,V,k,0,Math.PI*2),g.fill()}},x=(g,A,R,w,I)=>{g.fillStyle=I;for(let D=0;D<4;D++){let U=R-w*(D/4),j=w*(.46-D*.065);g.beginPath(),g.moveTo(A,U-w*.32),g.lineTo(A-j*.46,U+j*.23),g.lineTo(A+j*.46,U+j*.23),g.closePath(),g.fill()}g.fillStyle="#3a3028",g.fillRect(A-3,R-2,6,w*.15)},M=(g,A,R,w,I,D)=>{let U=116*w,j=62*w;g.fillStyle=I,g.fillRect(A-U/2,R-j,U,j),g.fillStyle="#4d2d24",g.beginPath(),g.moveTo(A-U*.58,R-j),g.lineTo(A,R-j-48*w),g.lineTo(A+U*.58,R-j),g.closePath(),g.fill(),g.fillStyle="rgba(250,252,251,.94)",g.beginPath(),g.moveTo(A-U*.59,R-j+3),g.lineTo(A,R-j-50*w),g.lineTo(A+U*.59,R-j+3),g.lineTo(A+U*.44,R-j-4),g.lineTo(A,R-j-34*w),g.lineTo(A-U*.44,R-j-4),g.closePath(),g.fill(),g.fillStyle=D,g.fillRect(A-9*w,R-j+8*w,18*w,j-8*w),g.fillRect(A-U*.42,R-j*.56,U*.84,8*w)},T=(g,A)=>{let R=document.createElement("canvas");R.width=512,R.height=384;let w=R.getContext("2d");A(w,512,384);let I=w.createRadialGradient(256,180,70,256,192,350);I.addColorStop(.5,"rgba(0,0,0,0)"),I.addColorStop(1,"rgba(8,18,16,.42)"),w.fillStyle=I,w.fillRect(0,0,512,384);let D=xt(Number(g.slice(-2))||1);for(let U=0;U<1300;U++)w.fillStyle=D()<.5?`rgba(255,255,255,${.018+D()*.035})`:`rgba(0,0,0,${.018+D()*.03})`,w.fillRect(D()*512,D()*384,1+D()*1.3,1+D()*1.3);Ps(R.toDataURL("image/jpeg",.92),g)};T("memory-01",(g,A,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#29395f"),w.addColorStop(.46,"#805c65"),w.addColorStop(.65,"#e3aa7d"),w.addColorStop(1,"#e9e7df"),g.fillStyle=w,g.fillRect(0,0,A,R),g.fillStyle="#3a4055",g.beginPath(),g.moveTo(0,250),g.lineTo(85,168),g.lineTo(150,222),g.lineTo(242,146),g.lineTo(326,232),g.lineTo(414,174),g.lineTo(512,250),g.lineTo(512,310),g.lineTo(0,310),g.fill(),g.fillStyle="rgba(255,245,228,.76)",g.beginPath(),g.moveTo(242,146),g.lineTo(270,186),g.lineTo(244,199),g.lineTo(218,182),g.closePath(),g.fill(),g.beginPath(),g.moveTo(85,168),g.lineTo(112,199),g.lineTo(85,211),g.lineTo(60,194),g.closePath(),g.fill(),w=g.createLinearGradient(0,255,0,384),w.addColorStop(0,"#dce5e4"),w.addColorStop(1,"#f8f7f2"),g.fillStyle=w,g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(130,268,250,286),g.quadraticCurveTo(388,250,512,288),g.lineTo(512,384),g.lineTo(0,384),g.fill(),M(g,305,295,.68,"#6c3d2d","#d5a54d"),g.fillStyle="#ffd77f",g.fillRect(274,256,14,18),g.fillRect(324,256,14,18),x(g,64,308,126,"#263d34"),x(g,116,304,92,"#30483d"),x(g,446,305,116,"#273d35"),o(g,A,R,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),b(g,A,R,44,12)}),T("memory-02",(g,A,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#6f6045"),w.addColorStop(.5,"#c99a5e"),w.addColorStop(.72,"#e8c995"),w.addColorStop(1,"#f3e8d4"),g.fillStyle=w,g.fillRect(0,0,A,R),o(g,A,R,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let I=xt(22);for(let D=0;D<11;D++){let U=20+D*46+I()*18,j=6+I()*8;g.fillStyle="rgba(241,226,198,.88)",g.fillRect(U,86+I()*25,j,238);for(let V=0;V<5;V++)g.fillStyle="rgba(58,48,40,.46)",g.fillRect(U-2,110+I()*190,j+4,5+I()*6)}w=g.createLinearGradient(0,285,0,384),w.addColorStop(0,"rgba(246,235,213,.85)"),w.addColorStop(1,"#fbf7ed"),g.fillStyle=w,g.fillRect(0,300,A,84),b(g,A,R,36,23)}),T("memory-03",(g,A,R)=>{let w=g.createRadialGradient(252,170,16,252,180,285);w.addColorStop(0,"#315d4a"),w.addColorStop(.52,"#17382f"),w.addColorStop(1,"#081b19"),g.fillStyle=w,g.fillRect(0,0,A,R),g.strokeStyle="#1f4d36",g.lineCap="round";for(let I=0;I<20;I++)g.lineWidth=3+I*7%8,g.beginPath(),g.moveTo(I<10?-10:522,I<10?30+I*28:360-I*24),g.quadraticCurveTo(I%2?420:90,90+I%5*32,140+I*29%260,160+I*17%150),g.stroke();o(g,A,R,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),w=g.createRadialGradient(226,152,10,262,184,110),w.addColorStop(0,"#ffab91"),w.addColorStop(.26,"#e24332"),w.addColorStop(.72,"#a91f20"),w.addColorStop(1,"#5e1118"),g.fillStyle=w,g.beginPath(),g.arc(256,188,92,0,Math.PI*2),g.fill(),g.fillStyle="rgba(255,255,255,.38)",g.beginPath(),g.ellipse(222,149,29,15,-.55,0,Math.PI*2),g.fill(),g.fillStyle="#d8a64d",g.fillRect(237,82,38,24),g.fillStyle="#f4d58c",g.fillRect(244,76,24,8),b(g,A,R,28,32)}),T("memory-04",(g,A,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#ab3d31"),w.addColorStop(.5,"#7e2023"),w.addColorStop(1,"#2c0b10"),g.fillStyle=w,g.fillRect(0,0,A,R),o(g,A,R,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),g.save(),g.translate(256,214),g.rotate(-.07),g.fillStyle="#c9342b",g.fillRect(-124,-86,248,172),g.fillStyle="#e54a35",g.fillRect(-124,-86,248,18),g.fillStyle="#f3e4c5",g.fillRect(-18,-88,36,176),g.fillRect(-126,-10,252,34),g.fillStyle="#d9ad58",g.fillRect(-8,-88,5,176),g.fillRect(-126,-3,252,5),g.strokeStyle="#f3e4c5",g.lineWidth=18,g.lineCap="round",g.beginPath(),g.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),g.stroke(),g.beginPath(),g.ellipse(38,-103,31,22,.38,0,Math.PI*2),g.stroke(),g.restore(),b(g,A,R,18,42)}),T("memory-05",(g,A,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#6d8390"),w.addColorStop(.56,"#b8c8ca"),w.addColorStop(1,"#f2f3ef"),g.fillStyle=w,g.fillRect(0,0,A,R),g.fillStyle="#eef2ef",g.beginPath(),g.moveTo(0,256),g.quadraticCurveTo(130,232,260,254),g.quadraticCurveTo(384,224,512,252),g.lineTo(512,384),g.lineTo(0,384),g.fill(),x(g,58,278,138,"#2a443b"),x(g,112,280,102,"#355045"),x(g,462,278,134,"#2c443d"),x(g,410,282,92,"#3c554b"),M(g,260,278,1,"#744938","#a8362d"),g.fillStyle="#ffd982",g.fillRect(220,234,24,25),g.fillRect(284,234,24,25),g.fillStyle="#f5efe0",g.fillRect(246,252,28,26),b(g,A,R,92,51)}),T("memory-06",(g,A,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#334962"),w.addColorStop(.45,"#b98167"),w.addColorStop(.68,"#edc391"),w.addColorStop(1,"#f0e9da"),g.fillStyle=w,g.fillRect(0,0,A,R),g.fillStyle="#364255",g.beginPath(),g.moveTo(0,238),g.lineTo(112,170),g.lineTo(208,226),g.lineTo(318,154),g.lineTo(400,222),g.lineTo(512,180),g.lineTo(512,296),g.lineTo(0,296),g.fill(),g.fillStyle="rgba(248,245,236,.84)",g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(120,260,260,286),g.quadraticCurveTo(400,260,512,290),g.lineTo(512,384),g.lineTo(0,384),g.fill(),M(g,142,306,1.08,"#a53c2d","#f1dec0"),g.fillStyle="#ffd884",g.fillRect(98,266,25,23),g.fillRect(164,266,25,23);for(let I=292;I<500;I+=38)g.fillStyle="#6f5543",g.fillRect(I,280,5,60),g.fillRect(I,290,38,5);x(g,458,312,120,"#293e37"),o(g,A,R,12,["rgba(255,221,153,.7)"],61),b(g,A,R,30,62)}),T("memory-07",(g,A,R)=>{let w=g.createRadialGradient(256,180,20,256,190,290);w.addColorStop(0,"#2d5b45"),w.addColorStop(.65,"#14372e"),w.addColorStop(1,"#061715"),g.fillStyle=w,g.fillRect(0,0,A,R),o(g,A,R,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let I=xt(72);for(let D=0;D<22;D++)g.save(),g.translate(40+I()*432,50+I()*280),g.rotate(I()*Math.PI*2),g.fillStyle=D%3?"#235b3d":"#37744d",g.beginPath(),g.ellipse(0,0,34+I()*16,11+I()*7,0,0,Math.PI*2),g.fill(),g.strokeStyle="rgba(170,203,156,.34)",g.lineWidth=2,g.beginPath(),g.moveTo(-24,0),g.lineTo(24,0),g.stroke(),g.restore();for(let D=0;D<36;D++){let U=48+I()*416,j=55+I()*270,V=7+I()*9,k=g.createRadialGradient(U-3,j-4,1,U,j,V);k.addColorStop(0,"#ff9c82"),k.addColorStop(.35,"#d93932"),k.addColorStop(1,"#76171d"),g.fillStyle=k,g.beginPath(),g.arc(U,j,V,0,Math.PI*2),g.fill()}b(g,A,R,42,73)}),T("memory-08",(g,A,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#1f4840"),w.addColorStop(.55,"#163a35"),w.addColorStop(1,"#0c2524"),g.fillStyle=w,g.fillRect(0,0,A,R),o(g,A,R,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),g.fillStyle="rgba(13,41,34,.8)";for(let D=0;D<6;D++){let U=250+D*21;g.beginPath(),g.moveTo(256,U-225),g.lineTo(256-(38+D*27),U),g.lineTo(256+(38+D*27),U),g.closePath(),g.fill()}let I=xt(82);for(let D=0;D<48;D++){let U=256+(I()-.5)*(90+I()*90),j=100+I()*210,V=2+I()*7,k=g.createRadialGradient(U,j,0,U,j,V);k.addColorStop(0,"rgba(255,250,220,.95)"),k.addColorStop(.35,"rgba(255,211,115,.62)"),k.addColorStop(1,"rgba(255,180,80,0)"),g.fillStyle=k,g.beginPath(),g.arc(U,j,V,0,Math.PI*2),g.fill()}b(g,A,R,34,83)})},Ps=function(o,b){let x=new Image;x.decoding="async",x.onload=()=>{try{let T=x.naturalWidth||x.width||1,g=x.naturalHeight||x.height||1,A=Math.min(1,1024/Math.max(T,g)),R=Math.max(2,Math.round(T*A)),w=Math.max(2,Math.round(g*A)),I=document.createElement("canvas");I.width=R,I.height=w;let D=I.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});D.imageSmoothingEnabled=!0,D.imageSmoothingQuality="high",D.fillStyle="#000",D.fillRect(0,0,R,w),D.drawImage(x,0,0,R,w);let U=new On(I);U.colorSpace=Jt,U.magFilter=Ai,U.minFilter=oa,U.generateMipmaps=!0,U.anisotropy=Math.min(8,v&&v.capabilities?v.capabilities.getMaxAnisotropy():1),U.needsUpdate=!0,Lh(U,b,{width:R,height:w},o)}catch(M){console.warn("photo bake failed, fallback to raw texture",M);let T=new Ui(x);T.colorSpace=Jt,T.needsUpdate=!0,Lh(T,b,x,o)}},x.onerror=()=>console.warn("photo decode failed",b),x.src=o},Lm=function(o){let b=document.createElement("canvas");b.width=384,b.height=384;let x=b.getContext("2d"),M=o.naturalWidth||o.width,T=o.naturalHeight||o.height,g=Math.min(M,T),A=(M-g)/2,R=(T-g)/2;x.beginPath(),x.arc(192,192,190,0,Math.PI*2),x.clip(),x.drawImage(o,A,R,g,g,0,0,384,384);let w=new On(b);return w.colorSpace=Jt,w.anisotropy=Math.min(8,v.capabilities.getMaxAnisotropy()),w},Lh=function(o,b,x,M){let T=x.width/x.height,g=4.9,A=4.9;T>1?A=g/T:g=A*T;let R=new kt,w=new kt,I=new kt,D=(j,V,k,de,fe,ue)=>{let Ie=new kt,Be=j+k*2,Ze=V+k+de,Ae=new ft(new Ci(Be,Ze),new ri({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ae.renderOrder=6,Ae.position.set(.055,-.06,-.03),Ie.add(Ae);let Ge=new ft(new Ci(Be,Ze),new ri({color:12827819,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Di}));Ge.renderOrder=8,Ie.add(Ge);let _e=new ft(new Ci(j,V),new ri({map:o,color:14209733,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Di}));_e.renderOrder=9,_e.position.set(0,(de-k)/2,.02),Ie.add(_e);let he=new $t(new Kt({map:Ce,color:fe,transparent:!0,opacity:ue,blending:dt,depthWrite:!1}));return he.scale.set(Be*2.3,Ze*2.3,1),he.position.z=-.12,he.renderOrder=5,Ie.add(he),Ie};w.add(D(g*.78,A*.78,g*.045,A*.2,16770749,.05)),I.add(D(g,A,g*.075,A*.22,16769966,.07)),I.visible=!1,R.add(w,I),R.userData={circle:w,focus:I,tilt:(Math.random()-.5)*.17},R.scale.setScalar(.9),H.add(R);let U=new oi(R,"PHOTO",!1);U.photoId=b,U.texture=o,U.source=M,R.position.copy(U.posTree),P.push(U),hn()},yp=function(){tt="tree",K.forEach(o=>{L.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose()}),K=[],re.forEach(o=>{L.remove(o),o.geometry.dispose(),o.material.dispose()}),re=[],be.forEach(o=>{L.remove(o),o.traverse?o.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()}):(o.geometry?.dispose(),o.material?.dispose())}),be=[],Ee.forEach(o=>{L.remove(o),o.material?.dispose()}),Ee=[],O.forEach(o=>{L.remove(o),o.material?.dispose()}),O=[],Me&&(L.remove(Me),Me.traverse(o=>{o.material&&o.material.dispose()}),Me=null),ie&&(L.remove(ie),ie.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),ie=null),P=P.filter(o=>o.type==="PHOTO")},Uh=function(){if(Vi==="live"){if(Bi==="loading")return" · "+(Oa||"手势模型加载中…");if(Bi==="error")return" · 手势模型加载失败：点『重试』"}switch(Vi){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},pn=function(o,b){Vi=o,window.CAM_STATE=o;let x=document.getElementById("cam-status");if(x){x.classList.toggle("active",o==="live");let A=o==="live"?"#00ff00":o==="requesting"?"#ffcc00":"#ff3333";x.style.background=A,x.style.boxShadow="0 0 6px "+A}let M={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},T=document.getElementById("cam-msg");if(T){let A=b?(M[o]||o)+" · "+b:M[o]||o;Bi==="loading"?A+=" · "+(Oa||"模型加载中"):Bi==="error"?A+=" · 手势模型失败":Bi==="ready"&&o==="live"&&(A+=" · 手势就绪"),T.innerText=A}let g=document.getElementById("cam-retry");g&&g.classList.toggle("show",o!=="live"&&o!=="requesting"||Bi==="error"),nt(),yl()},yl=function(){let o=document.getElementById("gesture-start");if(!o)return;let b=Vi!=="live"||Bi==="error"||Bi==="idle";o.classList.toggle("show",b),Vi!=="live"?o.innerText="✋ 开启手势识别":Bi==="error"&&(o.innerText="⟳ 重试手势模型")},_l=function(){try{return JSON.parse(localStorage.getItem(Dh)||"null")||{}}catch{return{}}},xl=function(o){try{localStorage.setItem(Dh,JSON.stringify(Object.assign(_l(),o)))}catch{}},Us=function(o,b,x){let M=x&&x[b],T=M?o.findIndex(g=>g.key===M):-1;return T<=0?o.slice():[o[T],...o.slice(0,T),...o.slice(T+1)]},bl=function(o,b,x){let M=null,T=new Promise((g,A)=>{M=setTimeout(()=>A(new Error((x||"操作")+"超时")),b)});return Promise.race([o,T]).finally(()=>{M&&clearTimeout(M)})},zn=function(o){Oa=o||"",Bi==="loading"&&(pn(Vi,""),nt())},Ds=function(o,b){Bi=o,Ih=b||"",window.MODEL_STATE=o,pn(Vi,"")},Ep=function(){let o=document.getElementById("webcam-canvas"),b=o.getContext("2d",{willReadFrequently:!0});function x(){$.readyState>=2&&b.drawImage($,0,0,o.width,o.height),requestAnimationFrame(x)}x()},Hh=function(o,b,x){let M=o.x-b.x,T=o.y-b.y,g=(o.z||0)-(b.z||0),A=x.x-b.x,R=x.y-b.y,w=(x.z||0)-(b.z||0),I=Math.hypot(M,T,g)||1e-6,D=Math.hypot(A,R,w)||1e-6,U=(M*A+T*R+g*w)/(I*D);return Math.acos(Math.max(-1,Math.min(1,U)))*180/Math.PI},Tp=function(o){if(typeof o=="string")return o;let b=Array.isArray(o)?o[0]:o;return String(b&&(b.name||b.categoryName||b.label||b.displayName)||"")},Tl=function(o,b,x){if(!o||o.length<21)return b!=null&&(El[b]=null),null;let M=(it,ct)=>Math.hypot(it.x-ct.x,it.y-ct.y,(it.z||0)-(ct.z||0)),T=M(o[0],o[9]),g=M(o[5],o[17]),A=Math.max(T,g*.9,1e-4),R=wp.map(it=>{let ct=Hh(o[it.tip],o[it.pip],o[it.mcp]),Gt=M(o[it.tip],o[it.mcp])/A,ut=M(o[it.tip],o[0])/Math.max(M(o[it.pip],o[0]),1e-4),qt=wl((ct-60)/105),Ht=wl((Gt-.4)/.85),ai=wl((ut-.95)/.55);return .5*qt+.3*Ht+.2*ai}),w=R;if(b!=null){let it=El[b];it&&(w=R.map((ct,Gt)=>it[Gt]*.4+ct*.6)),El[b]=w}let I=w.reduce((it,ct)=>it+ct,0)/w.length,D=w.filter(it=>it<Ut.foldedFinger).length,U=w.filter(it=>it>Ut.openFinger).length,j=M(o[4],o[8])/A,V=Hh(o[4],o[3],o[2]),k=M(o[4],o[5])/A,de=Math.min(M(o[4],o[7]),M(o[8],o[3]),M(o[4],o[8]))/A,fe=[4,8,12,16,20],ue=0,Ie=0,Be=0;for(let it of fe)ue+=o[it].x,Ie+=o[it].y,Be+=o[it].z||0;ue/=5,Ie/=5,Be/=5;let Ze=0,Ae=0,Ge=0;for(let it=0;it<5;it++){let ct=o[fe[it]];Ze+=Math.hypot(ct.x-ue,ct.y-Ie,(ct.z||0)-Be),Ae+=M(ct,o[0]);for(let Gt=it+1;Gt<5;Gt++)Ge=Math.max(Ge,M(ct,o[fe[Gt]]))}let _e=Ze/5/A,he=Ae/5/A,ge=Ge/A,He=_e<=Ut.fivePinchMaxSpread&&ge<=Ut.fivePinchMaxPair&&he>=Ut.fivePinchMinReach,Ne=o[5].x-o[0].x,Ke=o[5].y-o[0].y,_t=o[17].x-o[0].x,Ve=o[17].y-o[0].y,at=(Ne*Ve-Ke*_t)/Math.max(1e-6,Math.hypot(Ne,Ke)*Math.hypot(_t,Ve)),Ot=Tp(x),Te=Ot==="Right"&&at>Ut.palmFacingMin||Ot==="Left"&&at<-Ut.palmFacingMin,te=!He&&w[0]>.5&&w[1]<.68&&w[2]<.25&&w[3]<.3&&de<.72&&j<.95,ae=w.filter(it=>it>.78).length,Re=V>Ut.thumbUpMinAngle&&k>Ut.thumbUpMinReach,Le=D>=3&&ae===0&&w[0]<Ut.fistIndexMax&&!te&&!He&&!Re&&he<Ut.fistMaxReach,ze=Le&&D>=4&&I<.3,lt=U>=3&&I>Ut.openAverage;return{fist:Le,fistStrong:ze,fivePinch:He,thumbUp:Re,open:lt,palmFacing:Te,palmSin:at,handedness:Ot,tipSpread:_e,tipReach:he,tipMaxPair:ge,pinch:j<Ut.pinchStartRatio,fingerHeart:te,pinchRatio:j,tipNear:de,thumbAngle:V,thumbReach:k,extension:w,extensions:w,curls:w,average:I}},zh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Ba=function(o){o.fistFrames=0,o.openFrames=0,o.pinchFrames=0,o.pinchReleaseFrames=0,o.pinchLatched=!1,o.heartFrames=0,o.galaxyFrames=0,o.lostFrames=0,o.holdCandidate=null,o.holdMs=0,o.lastT=0},kh=function(o){if(!o||!o.extension)return!1;let b=o.extension;return b[0]>Ut.fistIndexMax&&b[1]<Ki.otherFolded&&b[2]<Ki.otherFolded&&b[3]<Ki.otherFolded&&o.pinchRatio>Ki.notPinching},Gh=function(o,b){return a.mode!=="GALAXY"||a.dragging?!1:[o,b].filter(M=>M&&!M.fivePinch&&typeof M.pinchRatio=="number"&&M.pinchRatio<Ut.pinchEndRatio).length===1},Al=function(){let o=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[o(),o()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Ap=function(o){let b=Al();o.slots=b.slots,o.lastTrigger=-1e9,o.lastDirection=null,o.movingSlot=-1,o.poseActive=!1},Rp=function(o){return(o[0].x+o[5].x+o[9].x+o[13].x+o[17].x)/5},Cp=function(o){return(o[0].y+o[5].y+o[9].y+o[13].y+o[17].y)/5},Rl=function(o,b){return!!o&&!!b&&b.length>=21&&!!o.open&&!!o.palmFacing&&!o.fivePinch&&!(typeof o.pinchRatio=="number"&&o.pinchRatio<Ut.pinchEndRatio)},Vh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},Wh=function(o){o.active=!1,o.lastX=[null,null],o.lastY=[null,null],o.driver=-1,o.cands=[],o.moved=!1,o.lastMoveAt=-1e9},Xh=function(o,b,x,M,T,g){let A=!!b!=!!x,R=[];if(a.mode==="GALAXY"&&!a.dragging&&A&&(Rl(b,M)&&R.push(0),Rl(x,T)&&R.push(1)),!R.length)return Wh(o),!1;let w=[null,null],I=[null,null];for(let Ie of R){let Be=Ie===0?M:T;w[Ie]=Rp(Be),I[Ie]=Cp(Be)}if(!(o.active&&o.cands.length===R.length&&o.cands.every((Ie,Be)=>Ie===R[Be])))return o.active=!0,o.cands=R.slice(),o.lastX=w.slice(),o.lastY=I.slice(),o.driver=R.length===1?R[0]:-1,o.moved=!1,!1;let U=R[0],j=w[U]-o.lastX[U],V=I[U]-o.lastY[U];if(o.moved=!1,Math.hypot(j,V)<fn.startDelta)return!1;if(Math.abs(j)>fn.maxStep||Math.abs(V)>fn.maxStep)return o.lastX=w.slice(),o.lastY=I.slice(),o.driver=-1,!1;o.lastX=w.slice(),o.lastY=I.slice(),o.driver=U;let k=Number.isFinite(a.camX)?a.camX:0,de=Number.isFinite(a.camY)?a.camY:0,fe=Math.max(-fn.maxOffset,Math.min(fn.maxOffset,k+j*fn.gain)),ue=Math.max(-fn.maxOffset,Math.min(fn.maxOffset,de+V*fn.gain));return a.camX=fe,a.camY=ue,o.moved=fe!==k||ue!==de,o.moved&&(o.lastMoveAt=typeof g=="number"?g:performance.now()),o.moved},jh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},Cl=function(o){o.active=!1,o.spread=null,o.zone="",o.moved=!1,o.lastMoveAt=-1e9},Yh=function(o,b,x,M,T,g,A){let R=!!b!=!!x,w=R?b||x:null,I=R?b?M:T:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&R&&!!w&&!!I&&I.length>=21))return Cl(o),!1;if(w.fist||w.fingerHeart)return o.active=!1,o.spread=null,o.zone="",o.moved=!1,!1;let U=typeof w.tipSpread=="number"&&Number.isFinite(w.tipSpread)?w.tipSpread:null;if(U==null)return Cl(o),!1;let j=kn.smooth;o.spread=o.spread==null?U:o.spread*(1-j)+U*j;let V=kn.openSpread-kn.pinchSpread,k=(o.spread-kn.pinchSpread)/V;k=Math.max(0,Math.min(1,k)),k=k*k*(3-2*k);let de=kn.maxZ+(kn.minZ-kn.maxZ)*k,fe=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(g)?g:48;return o.zone=k<.35?"out":k>.65?"in":"mid",o.moved=Math.abs(de-fe)>.3,o.active=o.zone!=="in"||o.moved||Number.isFinite(g)&&Math.abs(de-g)>.8,a.camZ=de,o.moved&&(o.lastMoveAt=typeof A=="number"?A:performance.now()),o.moved},qh=function(o,b,x,M,T,g){let A=typeof g=="number"?g:performance.now(),R=a.mode==="FOCUS"||a.mode==="GALAXY",w=!!b!=!!x,I=!(typeof P<"u"&&Array.isArray(P))||P.some(j=>j.type==="PHOTO"),D=R&&w&&!a.dragging&&I,U=null;o.movingSlot=-1,o.poseActive=!1;for(let j=0;j<2;j++){let V=o.slots[j],k=j===0?b:x,de=j===0?M:T;if(!(D&&!!k&&!!de&&de.length>=21&&kh(k))){V.missed++,V.moved=!1,V.missed>=2&&(V.active=!1,V.triggered=!1,V.anchorT=0,V.lastSeen=0,V.lastDx=0);continue}V.missed=0,o.poseActive=!0;let ue=1-de[8].x,Ie=de[8].y;if(V.triggered){V.lastSeen=A;continue}if(!V.active){V.active=!0,V.anchorX=ue,V.anchorY=Ie,V.anchorT=A,V.lastSeen=A,V.moved=!1,V.lastDx=0;continue}if(A-V.lastSeen>Ki.gapResetMs){V.anchorX=ue,V.anchorY=Ie,V.anchorT=A,V.lastSeen=A,V.moved=!1,V.lastDx=0;continue}V.lastSeen=A;let Be=ue-V.anchorX,Ze=Ie-V.anchorY,Ae=A-V.anchorT;if(Ae>Ki.maxDurationMs||Math.abs(V.lastDx)>.03&&V.lastDx*Be<0){V.anchorX=ue,V.anchorY=Ie,V.anchorT=A,V.moved=!1,V.lastDx=0;continue}if(V.lastDx=Be,Math.abs(Be)>=Ki.startDistance&&Math.abs(Be)>=Math.abs(Ze)*1.25&&(V.moved=!0),!!V.moved&&(o.movingSlot=j,Math.abs(Be)>=Ki.triggerDistance&&Math.abs(Be)>=Math.abs(Ze)*Ki.horizontalRatio)){V.triggered=!0,V.moved=!1,V.lastDx=0;let Ge=Be<0?"NEXT":"PREV";A-o.lastTrigger>=Ki.cooldownMs&&(o.lastTrigger=A,o.lastDirection=Ge,U={direction:Ge,slot:j,dx:Be,dy:Ze,dt:Ae});break}}return U},Pl=function(o,b,x,M){let T=typeof M=="number"?M:performance.now(),g=o.lastT?Math.min(90,Math.max(0,T-o.lastT)):33;if(o.lastT=T,!b&&!x)return o.lostFrames++,o.lostFrames<Ut.lostFrames?(o.lockedMode&&o.holdMs>0&&(o.holdMs=Math.max(0,o.holdMs-g*.3),o.holdMs===0&&(o.holdCandidate=null)),null):(Ba(o),o.lockedMode=a.gestureLock||o.lockedMode,"HANDS_LOST");o.lostFrames=0;let A=!!(b&&b.fivePinch||x&&x.fivePinch),R=!!(b&&b.fist&&!b.fivePinch&&b.average<.4||x&&x.fist&&!x.fivePinch&&x.average<.4),w=!R&&!!(b&&b.fingerHeart||x&&x.fingerHeart),I=!!(b&&x&&b.open&&x.open),D=!!(b&&b.open||x&&x.open),U=!!b!=!!x&&!!(b&&b.open&&b.palmFacing||x&&x.open&&x.palmFacing),j=[b&&b.pinchRatio,x&&x.pinchRatio].filter(ue=>typeof ue=="number"),V=j.some(ue=>ue<Ut.pinchStartRatio),k=j.some(ue=>ue<Ut.pinchEndRatio),de=(o.pinchLatched?k:V)&&!R&&!w&&!A;if(o.pinchLatched){if(de)o.pinchReleaseFrames=0;else if(o.pinchReleaseFrames++,o.pinchReleaseFrames>=Ut.pinchReleaseFrames)return o.pinchLatched=!1,o.pinchFrames=0,o.pinchReleaseFrames=0,o.holdCandidate=null,o.holdMs=0,"PINCH_END"}if(de&&!o.pinchLatched){if(o.pinchFrames++,o.pinchFrames>=Ut.pinchFrames)return o.pinchLatched=!0,o.pinchFrames=0,o.pinchReleaseFrames=0,o.holdCandidate=null,o.holdMs=0,"PINCH_START"}else de||(o.pinchFrames=0);if(o.lockedMode){let ue=null;if(R?ue="TREE":I?ue="GALAXY":w?ue="HEART":D&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&U)&&(ue="SCATTER"),de||o.pinchLatched||!R&&A||!ue||ue===o.lockedMode)return o.holdMs=Math.max(0,o.holdMs-g*1.8),o.holdMs===0&&(o.holdCandidate=null),null;if(o.holdCandidate!==ue&&(o.holdCandidate=ue,o.holdMs=0),o.holdMs=Math.min(Ut.switchHoldMs,o.holdMs+g),o.holdMs>=Ut.switchHoldMs){let Ie=ue;return o.lockedMode=Ie,a.gestureLock=Ie,o.holdCandidate=null,o.holdMs=0,a.gestureNotice="已切换到“"+(Pp[Ie]||Ie)+"”",a.gestureNoticeUntil=performance.now()+1600,Ie}return null}if(de||o.pinchLatched)return null;if(A&&!R)return o.fistFrames=Math.max(0,o.fistFrames-1),o.openFrames=0,o.heartFrames=0,o.galaxyFrames=0,null;let fe=ue=>(o.lockedMode=ue,a.gestureLock=ue,o.holdCandidate=null,o.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,ue);if(R)return o.fistFrames=Math.min(Ut.fistFrames+1,o.fistFrames+1),o.openFrames=0,o.heartFrames=0,o.galaxyFrames=0,o.fistFrames>=Ut.fistFrames?fe("TREE"):null;if(o.fistFrames=Math.max(0,o.fistFrames-1),w)return o.heartFrames++,o.openFrames=0,o.galaxyFrames=0,o.heartFrames>=Ut.heartFrames?(o.pinchLatched=!1,fe("HEART")):null;if(o.heartFrames=0,I)return o.galaxyFrames++,o.openFrames=0,o.galaxyFrames>=Ut.galaxyFrames?fe("GALAXY"):null;if(o.galaxyFrames=0,D&&a.mode==="HEART")return o.openFrames=0,null;if(D&&!(a.mode==="GALAXY"&&U)){if(o.openFrames++,o.openFrames>=Ut.openFrames)return o.pinchLatched=!1,fe("SCATTER")}else o.openFrames=0;return null},Jh=function(o,b){return Zh.set(1-2*o.x,1-2*o.y,.5).unproject(y).sub(y.position).normalize(),b.copy(y.position).addScaledVector(Zh,Xi.depth)},Ip=function(o,b,x){let M,T,g;return o===2?(M=x?1:0,T=x?.86:0,g=x?.55:0):o===1?(M=x?1:.86,T=x?.72:.68,g=x?.3:.42):(M=x?.48:.42,T=x?.72:.66,g=x?1:.98),[M*b,T*b,g*b]},Up=function(){if(Xi.group)return;let o=new kt;for(let R of Lp){let w=new mt;w.setAttribute("position",new rt(new Float32Array(Xi.max*3),3).setUsage(Xt)),w.setAttribute("color",new rt(new Float32Array(Xi.max*3),3).setUsage(Xt)),w.setDrawRange(0,0);let I=new ls(w,new bn({vertexColors:!0,transparent:!0,opacity:.55,blending:dt,depthTest:!1,depthWrite:!1,toneMapped:!1})),D=new di(w,new hi({size:.3,map:Ce,vertexColors:!0,transparent:!0,blending:dt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));I.frustumCulled=D.frustumCulled=!1,I.renderOrder=901,D.renderOrder=901;let U=new $t(new Kt({map:Ce,color:12181247,transparent:!0,opacity:.8,blending:dt,depthTest:!1,depthWrite:!1,toneMapped:!1}));U.renderOrder=902,U.visible=!1,o.add(I,D,U),Xi.traces.push({tip:R,geo:w,line:I,dots:D,halo:U,pts:[]})}let b=new mt;b.setAttribute("position",new rt(new Float32Array(wn.length*6),3).setUsage(Xt)),b.setAttribute("color",new rt(new Float32Array(wn.length*6),3).setUsage(Xt));let x=new tr(b,new bn({vertexColors:!0,transparent:!0,opacity:.3,blending:dt,depthTest:!1,depthWrite:!1,toneMapped:!1}));x.frustumCulled=!1,x.renderOrder=901,x.visible=!1,o.add(x);let M=new mt;M.setAttribute("position",new rt(new Float32Array(wn.length*Fa*3),3).setUsage(Xt)),M.setAttribute("color",new rt(new Float32Array(wn.length*Fa*3),3).setUsage(Xt));let T=new di(M,new hi({size:.12,map:Ce,vertexColors:!0,transparent:!0,blending:dt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));T.frustumCulled=!1,T.renderOrder=902,T.visible=!1,o.add(T);let g=new mt;g.setAttribute("position",new rt(new Float32Array(63),3).setUsage(Xt)),g.setAttribute("color",new rt(new Float32Array(63),3).setUsage(Xt));let A=new di(g,new hi({size:.24,map:Ce,vertexColors:!0,transparent:!0,blending:dt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));A.frustumCulled=!1,A.renderOrder=902,A.visible=!1,o.add(A),E.add(o),Xi.group=o,Xi.bones=x,Xi.beads=T,Xi.joints=A,window.LIGHT_PAINT=Xi},Kh=function(o,b){let x=Xi;if(!x.group)return;if(!o){x.lastSeen=0;return}let M=performance.now();x.lastSeen=M,x.fingerHeart=!!(b&&b.fingerHeart),b&&b.extension&&(x.ext=b.extension);let T=Math.hypot((o[5].x-o[17].x)*2,(o[5].y-o[17].y)*2);x.palm=Math.max(.5,T*x.depth*Math.tan(y.fov*Math.PI/360));let g=x.joints.geometry.attributes.position.array;for(let A=0;A<21;A++)Jh(o[A],lr),g[A*3]=lr.x,g[A*3+1]=lr.y,g[A*3+2]=lr.z;x.joints.geometry.attributes.position.needsUpdate=!0;for(let A of x.traces){Jh(o[A.tip],lr);let R=A.pts[A.pts.length-1];(!R||R.p.distanceToSquared(lr)>.004)&&(A.pts.push({p:lr.clone(),t:M}),A.pts.length>x.max&&A.pts.shift())}},Dp=function(){let o=Xi;if(!o.group)return;let b=performance.now(),x=b-o.lastSeen<160,M=o.life*1e3;for(let D of o.traces){for(;D.pts.length&&b-D.pts[0].t>M;)D.pts.shift();let U=D.pts.length,j=D.geo.attributes.position.array,V=D.geo.attributes.color.array;for(let de=0;de<U;de++){let fe=D.pts[de],ue=Math.pow(Math.max(0,1-(b-fe.t)/M),1.6);j[de*3]=fe.p.x,j[de*3+1]=fe.p.y,j[de*3+2]=fe.p.z,V[de*3]=.52*ue,V[de*3+1]=.76*ue,V[de*3+2]=ue}D.geo.setDrawRange(0,U),D.geo.attributes.position.needsUpdate=!0,D.geo.attributes.color.needsUpdate=!0,D.dots.material.size=Math.max(.04,o.palm*.07);let k=D.pts[U-1];if(D.halo.visible=x&&!!k,k){D.halo.position.copy(k.p);let de=o.palm*.26;D.halo.scale.set(de,de,1)}}if(o.bones.visible=o.beads.visible=o.joints.visible=x,!x)return;let T=o.joints.geometry.attributes.position.array,g=o.bones.geometry.attributes.position.array,A=o.bones.geometry.attributes.color.array,R=o.beads.geometry.attributes.position.array,w=o.beads.geometry.attributes.color.array;for(let D=0;D<wn.length;D++){let U=wn[D][0],j=wn[D][1],V=wn[D][2],k=wn[D][3],de=T[U*3],fe=T[U*3+1],ue=T[U*3+2],Ie=T[j*3],Be=T[j*3+1],Ze=T[j*3+2],Ae=k>=0?.25+.75*Math.min(1,Math.max(0,o.ext[k]||0)):o.fingerHeart?1:.55,Ge=Ip(V,Ae,o.fingerHeart);g[D*6]=de,g[D*6+1]=fe,g[D*6+2]=ue,g[D*6+3]=Ie,g[D*6+4]=Be,g[D*6+5]=Ze;for(let _e=0;_e<2;_e++)A[D*6+_e*3]=Ge[0],A[D*6+_e*3+1]=Ge[1],A[D*6+_e*3+2]=Ge[2];for(let _e=1;_e<=Fa;_e++){let he=_e/(Fa+1),ge=(D*Fa+(_e-1))*3;R[ge]=de+(Ie-de)*he,R[ge+1]=fe+(Be-fe)*he,R[ge+2]=ue+(Ze-ue)*he,w[ge]=Ge[0],w[ge+1]=Ge[1],w[ge+2]=Ge[2]}}o.bones.geometry.attributes.position.needsUpdate=!0,o.bones.geometry.attributes.color.needsUpdate=!0,o.beads.geometry.attributes.position.needsUpdate=!0,o.beads.geometry.attributes.color.needsUpdate=!0;let I=o.joints.geometry.attributes.color.array;for(let D=0;D<21;D++){let U=D===4||D===8||D===12||D===16||D===20?1:.7;I[D*3]=U,I[D*3+1]=(o.fingerHeart?.74:.5)*U,I[D*3+2]=(o.fingerHeart?.36:.66)*U}o.joints.geometry.attributes.color.needsUpdate=!0,o.joints.material.size=Math.max(.05,o.palm*(o.fingerHeart?.1:.09)),o.beads.material.size=Math.max(.03,o.palm*.055)},Qh=function(){let o=null,b=1/0,x=a.hand.detected?a.hand.sx:0,M=a.hand.detected?a.hand.sy:0;return P.filter(T=>T.type==="PHOTO").forEach(T=>{T.mesh.updateMatrixWorld();let g=new N;T.mesh.getWorldPosition(g);let A=g.project(y),R=Math.hypot(A.x-x,A.y+M);A.z>-1&&A.z<1&&R<b&&(b=R,o=T.mesh)}),o},Op=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let o=Qh();return o?(a.focusTarget===o&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=o,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},cr=function(o){if(!a.dragging)return;a.dragging=!1;let b=a.dragMesh;a.dragMesh=null;let M=performance.now()-a.dragStart<450||a.dragMoved<.12;o&&b&&M?(setMode("FOCUS"),a.focusType=0,a.focusTarget=b,hn(),nt()):b&&a.mode==="FOCUS"&&setMode("SCATTER")},$h=function(o,b){let x=document.getElementById("gesture-badge");if(!x)return;let M="未检测到手",T=Lr.movingSlot>=0,g=Lr.poseActive,A=o&&o.fingerHeart||b&&b.fingerHeart,R=a.mode==="GALAXY"&&Ns.active&&performance.now()-Ns.lastMoveAt<260,w=a.mode==="GALAXY"&&!!o!=!!b&&!!(o&&o.open&&o.palmFacing||b&&b.open&&b.palmFacing),I=a.mode==="SCATTER"||a.mode==="HEART"?Bs.zone:"";if(T?M="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&g&&(!A||a.mode==="FOCUS")?M="☝ 食指左右滑":R?M="✋ 手心上下左右移画面":w?M="✋ 掌心朝镜头 · 上下左右移画面":I==="out"?M="🤏 五指捏合 · 缩小":I==="in"?M="🖐 五指张开 · 放大":I==="mid"?M="🤏 五指开合缩放":o&&o.fist||b&&b.fist?M="握拳":o&&b&&o.open&&b.open?M="双手张开":A?M="比心 🫰":o&&o.pinchRatio<Ut.pinchStartRatio||b&&b.pinchRatio<Ut.pinchStartRatio?M="捏合":o&&o.open||b&&b.open?M="张手":(o||b)&&(M="手掌"),a.gestureLock&&M!=="未检测到手"){let D=Wi,U="";D&&D.holdCandidate&&D.holdCandidate!==D.lockedMode&&D.holdMs>60&&(U=" "+Math.min(99,Math.round(D.holdMs/Ut.switchHoldMs*100))+"%"),M="🔒 "+M+U}x.innerText!==M&&(x.innerText=M),x.classList.toggle("show",Bi==="ready")},ed=function(o){let b=o.landmarks&&o.landmarks[0],x=o.landmarks&&o.landmarks[1],M=Tl(b,0,o.handednesses&&o.handednesses[0]),T=Tl(x,1,o.handednesses&&o.handednesses[1]),g=performance.now();Xh(Ns,M,T,b,x,g),Yh(Bs,M,T,b,x,y.position.z,g);let A=qh(Lr,M,T,b,x,g);if($h(M,T),A&&(A.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=A.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Ba(Wi),nt()),!M&&!T){Pl(Wi,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,cr(!1),Kh(null));return}a.hand.detected=!0,a.hand2.detected=!!(M&&T);let R=a.dragging?Ut.pinchEndRatio:Ut.pinchStartRatio,w=M&&M.pinchRatio<R?b:T&&T.pinchRatio<R?x:null,I=w||b||x,D=w?w===b?M:T:M||T,U=w?{x:(I[4].x+I[8].x)/2,y:(I[4].y+I[8].y)/2}:I[9];if(a.hand.x=(U.x-.5)*2,a.hand.y=(U.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&ln.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let k=a.hand.sx-a.dragStartX,de=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(k,de))}let j=a.mode==="FOCUS"&&Lr.poseActive||a.mode==="GALAXY"&&(Lr.movingSlot>=0||!!(A&&A.direction));if(j){let k=Wi.lockedMode||a.gestureLock;Ba(Wi),Wi.lockedMode=k}let V=j?null:Pl(Wi,M,T);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),V||"-",M?[+M.average.toFixed(2),M.fist?1:0,M.open?1:0,M.fingerHeart?1:0]:null,T?[+T.average.toFixed(2),T.fist?1:0,T.open?1:0,T.fingerHeart?1:0]:null,Wi.fistFrames,Wi.openFrames,Math.round(Wi.holdMs),Wi.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),V==="HANDS_LOST"?cr(!1):V==="TREE"?(cr(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=g,nt()):V==="SCATTER"?(cr(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=g,nt()):V==="HEART"?(cr(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=g,nt()):V==="GALAXY"?(cr(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=g,nt()):V==="PINCH_START"?Gh(M,T)&&Op():V==="PINCH_END"&&a.dragging&&cr(!0),M&&T&&(a.mode==="GALAXY"||a.mode==="HEART")){let k=Math.abs(b[0].x-x[0].x),de=M.pinchRatio<.58,fe=T.pinchRatio<.58,ue=a.mode==="HEART"&&$e?20:16,Ie=a.mode==="HEART"?$e?88:90:$e?88:80;if(de&&fe){a.hand2.span=0;let Be={x:(b[4].x+b[8].x)/2,y:(b[4].y+b[8].y)/2},Ze={x:(x[4].x+x[8].x)/2,y:(x[4].y+x[8].y)/2},Ae=Math.hypot(Be.x-Ze.x,Be.y-Ze.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(ue,Math.min(Ie,(a.camZ!=null?a.camZ:y.position.z)-(Ae-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=Ae}else if(a.mode==="GALAXY"&&M.open&&T.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let Be=k-a.hand2.span;a.camZ=Math.max(ue,Math.min(Ie,(a.camZ!=null?a.camZ:y.position.z)-Be*52))}a.hand2.span=k}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;Kh(I,D)},td=function(){requestAnimationFrame(td);let o=Math.min(oe.getDelta(),.05);if(cn){nl();return}let b=oe.getElapsedTime();if(Ss(),nl(),Rr(b,o),ar(b,o),zt&&Z){zt.getByteFrequencyData(ot);let w=0;for(let D=2;D<14;D++)w+=ot[D];let I=Math.min(1,w/12/150);yt+=(I-yt)*Math.min(1,o*6)}else yt+=(0-yt)*Math.min(1,o*2.5);if(q&&a.mode==="TREE"){q.visible=!0;for(let w=0;w<r.snow.count;w++){q.getMatrixAt(w,W.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);let I=Q[w];W.position.y-=I.vy*r.snow.speed*o,W.position.x+=Math.sin(b*.5+w)*2.5*o,W.position.z+=Math.cos(b*.3+w)*1.5*o,W.rotation.x+=I.rx*o,W.rotation.y+=I.ry*o,W.rotation.z+=I.rz*o,W.position.y<-25&&(W.position.y=40,W.position.x=(Math.random()-.5)*r.snow.range,W.position.z=(Math.random()-.5)*r.snow.range),W.updateMatrix(),q.setMatrixAt(w,W.matrix)}q.instanceMatrix.needsUpdate=!0}else q&&(q.visible=!1);if(s.x!==0||s.y!==0){let w=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*w*o,a.rotation.y+=s.y*w*o}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!Bs.active){let I=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=I*o*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=I*o*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=I*o*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=I*o*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*o,a.rotation.x+=(0-a.rotation.x)*2*o):a.mode==="GALAXY"?(a.rotation.y+=(0-a.rotation.y)*2.2*o,a.rotation.x+=(0-a.rotation.x)*2.2*o):a.rotation.y+=.1*o;a.mode==="HEART"&&Bn.lerp(ln,1-Math.exp(-4*o));let x=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==x&&(window.__particleBlendMode=x,K.forEach(w=>{if(w.isDust)return;let I=w.mesh.material,D=x!=="glow";I.blending=D?Sa:dt,I.opacity=D?w.baseOpacity*(x==="heart"?.9:.96):w.baseOpacity,I.needsUpdate=!0}));let M=a.mode==="GALAXY"?"galaxy":"tree";tt!==M&&(tt=M,K.forEach(w=>{let I=M==="galaxy"?w.galaxyColors:w.winterColors;I&&w.mesh.instanceColor&&(w.mesh.instanceColor.array.set(I),w.mesh.instanceColor.needsUpdate=!0)}));let T=$e?68:48,g=T;a.mode==="GALAXY"&&(g=T*.88),a.camZ!=null&&(g=a.camZ),y.position.z+=(g-y.position.z)*(1-Math.exp(-2.4*o));let A=Number.isFinite(a.camX)?a.camX:0;y.position.x+=(A-y.position.x)*(1-Math.exp(-3.2*o));let R=($e?1:2)+(Number.isFinite(a.camY)?a.camY:0);y.position.y+=(R-y.position.y)*(1-Math.exp(-3.2*o)),L.rotation.y=a.rotation.y,L.rotation.x=a.rotation.x,L.updateMatrixWorld(!0),y.updateMatrixWorld(),L.getWorldQuaternion(nr).invert(),St.copy(nr).multiply(y.quaternion),ne=Dt.lerp(ne,a.mode==="TREE"?1:0,1-Math.exp(-5*o)),re.forEach(w=>{w.visible=ne>.01,w.material.opacity=w.userData.baseOpacity*ne*(1+yt*.25),w.userData.bough&&(w.rotation.z=w.userData.baseTilt+Math.sin(b*1.45+w.userData.phase)*.01+yt*(.022*Math.sin(b*3.1+w.userData.phase)+.01))}),be.forEach(w=>{w.visible=ne>.01&&Qe.ground>.01,w.material&&(w.material.opacity=w.userData.baseOpacity*ne*Qe.ground),w.userData.spin&&(w.rotation.y=b*w.userData.spin)}),Me&&(Me.visible=ne>.01&&Qe.heart>.01,Me.scale.setScalar(ne*Qe.heart*(1+.05*Math.sin(b*2.2)))),Ee.forEach(w=>{let I=w.userData,D=ne>.01&&Qe.heart>.01;w.visible=D,D&&(w.material.opacity=I.baseOpacity*ne*Qe.heart*(.92+.08*Math.sin(b*1.8+I.phase)),w.position.y=I.baseY+Math.sin(b*1.15+I.phase)*.07,w.material.rotation=I.baseRotation+Math.sin(b*.75+I.phase)*.045)}),O.forEach(w=>{let I=w.userData,D=ne>.01&&Qe.heart>.01;if(w.visible=D,!D)return;let U=b*I.speed+I.phase;w.position.set(Math.cos(U)*I.radius,I.height+Math.sin(b*.9+I.tw)*.32,Math.sin(U)*I.radius);let j=.78+.22*Math.sin(b*2.6+I.tw)+yt*.3;w.scale.set(I.baseScale*j,I.baseScale*j,1),w.material.opacity=.9*ne*Qe.heart*(.72+.28*Math.sin(b*3.1+I.tw*2))}),ie&&(ie.visible=ne>.01,ie.scale.setScalar(1.05*ne)),P.forEach(w=>w.update(o,a.mode,a.focusTarget)),K.forEach(w=>{w.mesh.instanceMatrix.needsUpdate=!0;let I=w.baseOpacity*(w.isDust?Qe.dust:1);a.mode==="TREE"&&!w.isDust?I*=1.06:a.mode==="HEART"&&!w.isDust?I*=.9:a.mode==="GALAXY"&&(I*=ht),w.mesh.material.opacity=I}),Dp(),sr(b,o),C.render()};window.__TREE_APP_BOOTED__=!0;let n=null,e=null,t="GrandTreeDB_v17_Clean",i=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},l={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},c,E,y,v,C,L,P=[],H=new kt,q,W=new ni,Q=[],oe=new Ma,G,$,se,Ce,Fe,xe,ve,we,ee,pe,ke,F,B,Y,le,X,ce=new Audio;ce.loop=!0;let Z=!1,K=[],re=[],be=[],Ee=[],O=[],Me,ie,ne=1,De=null,Xe=null,We=null,qe=0,ht=1,tt="tree",et=null,gt=null,zt=null,ot=null,yt=0,St=new zi,nr=new zi,on=new N,rr=new N,Si=new N,yi=new N,Mn=new N,ye=new N,Bn=new N,ln=new N,ui=new N,Pa=new N,Qe={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88},cn=!1,Tr=!1;window.focusPhotoById=o=>{let b=P.find(x=>x.type==="PHOTO"&&String(x.photoId)===String(o));return b?(setMode("FOCUS"),a.focusType=0,a.focusTarget=b.mesh,hn(),nt(),!0):!1},window.focusNextPhoto=()=>{let o=P.filter(x=>x.type==="PHOTO");if(!o.length)return!1;let b=o.findIndex(x=>x.mesh===a.focusTarget);return focusPhotoById(o[(b+1)%o.length].photoId)},window.focusPrevPhoto=()=>{let o=P.filter(M=>M.type==="PHOTO");if(!o.length)return!1;let b=o.findIndex(M=>M.mesh===a.focusTarget),x=b<0?o.length-1:(b-1+o.length)%o.length;return focusPhotoById(o[x].photoId)};async function bs(){i&&(document.body.classList.add("exported-mode"),r=i.config,setTimeout(()=>Se(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),xs(),vt(),bt(),Et(),Ct(),Lt(),Xe=_i(),Xe.group.visible=!1,hl(),ml(),Up(),Cr(),Rs(),or(),Cs(),At(),setupEvents(),cn=!1,td(),cn=!!mp({isMobile:$e,onFinish:Ia,onReveal:Ia,getSkeleton:z});let o=document.getElementById("loader");o&&(o.style.opacity=0,setTimeout(()=>o.remove(),500));try{await h(),i||me();let b=await p();b?.length>0&&(H.clear(),P=P.filter(M=>M.type!=="PHOTO"),b.forEach(M=>Ps(M.data,M.id)));let x=await S();x&&(ce.src=URL.createObjectURL(x),i&&document.body.addEventListener("click",()=>{Z||toggleMusicPlay()},{once:!0}),je(!1))}catch(b){console.warn(b)}$e?yl():cn||(Tr=!0,setTimeout(()=>{Vi==="idle"&&Os()},700)),Sn(),setMode("TREE"),Ms()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=Zi,window.updateTextConfig=()=>{let o=document.getElementById("font-select").value,b=document.getElementById("input-line1").value,x=document.getElementById("input-line2").value,M=document.getElementById("slider-fontsize").value,T=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:o,line1:b,line2:x,size:M,color:T})),Se(o,b,x,M,T)},window.toggleMusicPlay=()=>{if(!ce.src)return alert("请先上传音乐");Z?(ce.pause(),Z=!1):(Pe(),ce.play(),Z=!0),je(Z)},window.replayMusic=()=>{ce.src&&(Pe(),ce.currentTime=0,ce.play(),Z=!0,je(!0))},window.updateVolume=o=>{ce.volume=o/100},window.updateRotationSpeed=o=>{r.interaction.rotationSpeed=parseFloat(o)},window.setMode=function(o,b=!1){if(Qe.active&&Zi(),!b){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let M=window.__treeDebug&&window.__treeDebug.gestureState;M&&(M.lockedMode=null,Ba(M))}let x=a.mode;a.mode=o,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,o==="HEART"&&(Bn.set(0,0,0),ln.set(0,0,0),x!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",o==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",o==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",o==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",o==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",o==="FOCUS"),hn(),nt()},window.triggerPhotoGrab=()=>{Qe.active&&Zi(),a.focusType=Math.floor(Math.random()*4);let o=Qh();return o?(setMode("FOCUS"),a.focusTarget=o,hn(),!0):!1},window.startRotate=o=>{o==="up"&&(s.x=-1),o==="down"&&(s.x=1),o==="left"&&(s.y=-1),o==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),v.setSize(window.innerWidth,window.innerHeight),C.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",o=>{let b=o.target.files;b.length&&Array.from(b).forEach(x=>{let M=new FileReader;M.onload=T=>{let g=T.target.result,A=d(g);Ps(g,A)},M.readAsDataURL(x)})}),document.getElementById("music-input").addEventListener("change",o=>{let b=o.target.files[0];b&&(_(b),ce.src=URL.createObjectURL(b),Pe(),ce.play().then(()=>{Z=!0,je(!0)}).catch(console.error))}),window.addEventListener("keydown",o=>{if(o.target.tagName==="INPUT"||o.target.tagName==="TEXTAREA"||o.target.tagName==="SELECT")return;let b=o.key.toLowerCase(),x=o.code;b==="h"&&window.toggleUI(),x==="Space"&&(o.preventDefault(),setMode("TREE")),b==="z"&&setMode("SCATTER"),b==="x"&&triggerPhotoGrab(),b==="c"&&setMode("HEART"),b==="v"&&setMode("GALAXY"),x==="ArrowUp"&&(s.x=-1),x==="ArrowDown"&&(s.x=1),x==="ArrowLeft"&&(s.y=-1),x==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",o=>{let b=o.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(b)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),or()},window.updateSnowSpeed=o=>{r.snow.speed=parseFloat(o)};class oi{constructor(b,x,M=!1){this.mesh=b,this.type=x,this.isDust=M,this.posTree=new N,this.posScatter=new N,this.posHeart=new N,this.posGalaxy=new N,this.baseScale=b.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let T=x==="PHOTO"?.3:2;this.spinSpeed=new N((Math.random()-.5)*T,(Math.random()-.5)*T,(Math.random()-.5)*T),this.calcPos()}calcPos(){let b=r.particles.treeHeight;if(this.type==="PHOTO"){let M=P.filter(R=>R.type==="PHOTO").length,T=.12+M%8*.108,g=M*2.399+.58,A=r.particles.treeRadius*Math.pow(1-T,.82)+.95;this.posTree.set(Math.cos(g)*A,(T-.5)*b,Math.sin(g)*A)}else{let T=Array.from({length:9},(Ae,Ge)=>Math.pow(.12+.88*(1-Ge/8),1.3)),g=T.reduce((Ae,Ge)=>Ae+Ge,0),A=this.seed*g,R=0;for(;R<8&&(A-=T[R])>0;)R++;let w=R/8,I=-b/2+3.8+w*(b-4.5),D=4-w*1.1,U=Math.random()<.36;this.isRim=U;let j=Math.random()*Math.PI*2,V=r.particles.treeRadius*Math.pow(1-w,.86)+.18,k=.86+.13*Math.sin(j*6+R*1.7)+.075*Math.sin(j*11-R),de=Math.random()<.62,fe=U?.88+Math.random()*.16:de?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,ue=V*fe*k,Ie=(Math.sin(j*6+R*1.7)*.3+Math.sin(j*11-R)*.13)*fe,Be=U?Math.abs(Math.sin(j*6+R*1.7))*D*.14:0,Ze=U?I-D*(.94+Math.random()*.13)+Ie-Be:I-D*fe*(.82+Math.random()*.18)+Ie+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(j)*ue,Ze,Math.sin(j)*ue),!U&&Math.random()<.24){let Ae=Math.pow(Math.random(),1.35),Ge=Math.random()*Math.PI*2,_e=r.particles.treeRadius*Math.pow(1-Ae,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Ge)*_e,-b/2+Ae*b,Math.sin(Ge)*_e)}}let x=Math.random()*Math.PI*2;if(this.isDust){let M=24+Math.random()*38;this.posScatter.set(Math.cos(x)*M,Math.sin(x)*M*.68,-12-Math.random()*48)}else{let M=9+Math.random()*13,T=Math.acos(2*Math.random()-1);this.posScatter.set(M*Math.sin(T)*Math.cos(x),M*Math.sin(T)*Math.sin(x),M*Math.cos(T))}if(this.type==="PHOTO"){let T=P.filter(A=>A.type==="PHOTO").length*2.4+.6,g=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(T)*g,Math.sin(T*1.3)*3.2+1.6,Math.sin(T)*g)}else{let M=r.particles.treeHeight/3.35,T=(V,k,de)=>{let fe=V*V+2.25*de*de+k*k-1;return fe*fe*fe-V*V*k*k*k-.1125*de*de*k*k*k},g=0,A=0,R=0,w=0;do g=Math.random()*2-1,A=Math.random()*2-1,R=Math.random()*2-1,w=g*g+A*A+R*R;while(w>1||w<1e-6);let I=1/Math.sqrt(w);g*=I,A*=I,R*=I;let D=.02,U=2;for(let V=0;V<16;V++){let k=(D+U)*.5;T(g*k,A*k,R*k)<=0?D=k:U=k}let j=D*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(g*j*M,A*j*M+2.2,R*j*M)}{let M=()=>{let T=Math.max(1e-5,Math.random()),g=Math.random();return Math.sqrt(-2*Math.log(T))*Math.cos(Math.PI*2*g)};if(this.isDust){let T=(Math.random()*2-1)*54,g=Math.exp(-Math.pow((T+13)/13,2));this.posGalaxy.set(T,T*.0982+1.6+M()*(2.5+g*3.3)+(Math.random()-.5)*5.5,-10+Math.random()*18)}else if(this.type==="PHOTO"){let T=P.filter(g=>g.type==="PHOTO").length;if($e){let g=T%4-1.5,A=Math.floor(T/4)%2===0?1:-1;this.posGalaxy.set(g*3.9+Math.sin(T*1.7)*.18,A>0?13.2:-5.5+Math.cos(T*1.3)*.4,-1+T%3*.6-Math.abs(g)*.18)}else{let g=T%8-3.5;this.posGalaxy.set(g*6.05-1.4+Math.sin(T*1.7)*.25,-2.85+Math.cos(T*1.3)*.38+Math.floor(T/8)*.55,-1.2+T%3*.42-Math.abs(g)*.12)}}else{let T=(Math.random()*2-1)*53,g=Math.exp(-Math.pow((T+13)/13,2)),A=Math.random()<.2?1.75:1;this.posGalaxy.set(T,T*.0982+1.6+M()*(2.25+g*3.65)*A+(Math.random()-.5)*.7,-8+Math.random()*17)}}}update(b,x,M){let T=a.dragMesh===this.mesh,g=!T&&x==="FOCUS"&&this.mesh===M,A=1,R=this.posTree;if(this.isDust?R=x==="GALAXY"?this.posGalaxy:this.posScatter:T?(Si.set(a.hand.sx,-a.hand.sy,.5).unproject(y).sub(y.position).normalize(),yi.copy(y.position).addScaledVector(Si,$e?16:21),R=L.worldToLocal(yi)):x==="HEART"?R=ui.copy(this.posHeart).add(Bn):x==="GALAXY"?R=this.posGalaxy:(x==="SCATTER"||x==="FOCUS"&&!g)&&(R=this.posScatter),g&&(on.set(0,.4,-13.5),y.localToWorld(on),R=L.worldToLocal(on)),x==="TREE"&&!Qe.active&&!this.isDust&&this.type!=="PHOTO"&&!T){let D=r.particles.treeHeight,U=Dt.clamp((this.posTree.y+D/2)/D,0,1),j=oe.elapsedTime,V=(.05+yt*.5)*(.25+U*.75);Pa.set(this.posTree.x+Math.sin(j*2.1+this.twinkle*4+U*3)*V,this.posTree.y+Math.sin(j*1.6+this.twinkle*2.6)*V*.35,this.posTree.z+Math.cos(j*1.7+this.twinkle*3+U*2.2)*V*.7),R=Pa}if(Qe.active&&x==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let D=r.particles.treeHeight,U=Dt.clamp((this.posTree.y+D/2)/D,0,1),j=-D/2-.95;A=gi(U,U+.12,Qe.tree*1.12),rr.set(this.posTree.x*A,j+(this.posTree.y-j)*A,this.posTree.z*A),R=rr}if(this.type==="PHOTO"&&!T&&!g&&(x==="SCATTER"||x==="GALAXY"||x==="HEART")){let D=oe.elapsedTime,U=x==="GALAXY"?.8:1;Mn.set(Math.sin(D*.4*U+this.twinkle*3)*.95*U,Math.cos(D*.33*U+this.twinkle*2)*.75*U,Math.sin(D*.29*U+this.twinkle)*.6*U),R=ye.copy(R).add(Mn)}let w=1-Math.exp(-(g?8:T?11:4.2)*b);this.mesh.position.lerp(R,w);let I=this.baseScale;this.isDust?I=this.baseScale*(.78+.3*Math.sin(oe.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!g,this.mesh.userData.focus.visible=g,this.mesh.lookAt(y.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(g?.3:1)),g?(I=$e?1.42:1.95,this.mesh.rotateZ(Math.sin(oe.elapsedTime*.7)*.012)):T?(I=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(oe.elapsedTime*1.6)*.05)):x==="SCATTER"?I=this.baseScale*1.28:x==="GALAXY"?I=this.baseScale*($e?.52:.66):x==="HEART"?I=this.baseScale*1.06:x==="FOCUS"?I=this.baseScale*.62:I=this.baseScale*(1+.035*Math.sin(oe.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(St),I=this.baseScale*(.86+.22*Math.sin(oe.elapsedTime*3+this.twinkle)),x==="TREE"&&(I*=1+yt*.22*Math.sin(oe.elapsedTime*3.2+this.twinkle*2)),x==="FOCUS"?I*=.6:x==="GALAXY"&&(I*=this.isDust?.72:.86)),Qe.active&&x==="TREE"&&(this.type==="PHOTO"?I*=Qe.photos:this.isDust||(I*=A)),this.mesh.scale.setScalar(Dt.lerp(this.mesh.scale.x,I,1-Math.exp(-7*b))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{yp(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),Cr(),Rs(),or()};let Vi="idle",Bi="idle",Ih="",Pr=null,vl=!1;async function Ls(){if(vl)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return pn("no-device"),!1;vl=!0;try{Pr&&(Pr.getTracks().forEach(x=>{try{x.stop()}catch{}}),Pr=null),pn("requesting");let o=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Pr=o,$=document.getElementById("webcam-video"),$.srcObject=o,await $.play().catch(()=>{}),Ep();let b=o.getVideoTracks()[0];return b&&b.addEventListener("ended",()=>pn("ended")),pn("live"),!0}catch(o){let b=o&&o.name||"";return b==="NotAllowedError"||b==="SecurityError"||b==="PermissionDeniedError"?pn("denied","在地址栏摄像头图标里允许"):b==="NotReadableError"||b==="TrackStartError"||b==="AbortError"?(pn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{Vi==="busy"&&Ls()},4e3)):b==="NotFoundError"||b==="DevicesNotFoundError"||b==="OverconstrainedError"?pn("no-device"):pn("error",b||String(o)),console.warn("camera unavailable",o),!1}finally{vl=!1}}let Dh="grand_tree_gesture_loader_v177",_p=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],xp=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],Oh=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Is=null,Da=null,Oa="",bp=0;async function Mp(o,b,x){let M=new AbortController,T=null,g=()=>{T&&clearTimeout(T),T=setTimeout(()=>M.abort(),b||8e3)};g();try{let A=await fetch(o,{cache:"force-cache",signal:M.signal});if(!A.ok)throw new Error("HTTP "+A.status);if(A.body&&A.body.getReader){let w=A.body.getReader(),I=[],D=0,U=Number(A.headers.get("content-length"))||7819105,j=x?"（"+x+"）":"",V=-1;for(;;){g();let fe=await w.read();if(fe.done)break;I.push(fe.value),D+=fe.value.length;let ue=Math.min(99,Math.round(D/U*100));bp=ue,(ue===99||ue-V>=3)&&(V=ue,zn("下载手部模型"+j+" "+ue+"%"))}if(D<1e6)throw new Error("模型文件不完整");let k=new Uint8Array(D),de=0;for(let fe of I)k.set(fe,de),de+=fe.length;return k}let R=new Uint8Array(await A.arrayBuffer());if(R.length<1e6)throw new Error("模型文件不完整");return R}catch(A){throw A&&A.name==="AbortError"?new Error("下载超时"+(x?"（"+x+"）":"")):A}finally{T&&clearTimeout(T)}}async function Nh(o,b){let x=new AbortController,M=null,T=()=>{M&&clearTimeout(M),M=setTimeout(()=>x.abort(),7e3)};T();try{let g=await fetch(o,{cache:"force-cache",signal:x.signal});if(!g.ok)return!1;let A=g.body&&g.body.getReader?g.body.getReader():null;if(!A)return!0;let R=Number(g.headers.get("content-length"))||0,w=0,I=-1;for(;;){T();let D=await A.read();if(D.done)break;if(w+=D.value.length,b&&R>0){let U=Math.min(99,Math.round(w/R*100));(U-I>=2||U===99)&&(I=U,b(U))}}return!0}catch{return!1}finally{M&&clearTimeout(M)}}async function Sp(o,b){try{let M=await n.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([Nh(o.base+"/vision_"+M+".js"),Nh(o.base+"/vision_"+M+".wasm",b)])}catch{}}async function Ml(){if(G)return G;if(Da)return Da;Ds("loading"),Da=(async()=>{let o=null,b=_l();if(!e){let T=!1;for(let g of Us(_p,"bundle",b))try{zn("加载识别组件（"+g.label+"）");let A=await bl(import(g.url),15e3,"识别组件加载");if(!A.FilesetResolver||!A.HandLandmarker)throw new Error("识别组件内容异常");n=A.FilesetResolver,e=A.HandLandmarker,xl({bundle:g.key}),T=!0;break}catch(A){o=A,console.warn("vision bundle failed:",g.key,A)}if(!T)throw o||new Error("识别组件加载失败")}if(!Is){let T=Us(xp,"model",b),g=Us(Oh,"wasm",b),A=!1,R=!1,w=0,I=Sp(g[0],U=>{w=U,A&&U<99&&zn("预载识别引擎（"+g[0].label+"） "+U+"%")}).then(()=>{R=!0}),D=null;for(let U of T)try{if(zn("下载手部模型（"+U.label+"）"),D=await Mp(U.url,8e3,U.label),D){xl({model:U.key});break}}catch(j){o=j,console.warn("hand model source failed:",U.key,j)}if(!D)throw I.catch(()=>{}),o||new Error("手部模型下载失败");A=!0,!R&&w<99&&zn("预载识别引擎（"+g[0].label+"） "+w+"%"),await I,Is=D}zn("启动识别引擎");let x=T=>({baseOptions:{modelAssetBuffer:Is.slice(),delegate:T},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),M=Us(Oh,"wasm",_l());for(let T of M)try{zn("启动 GPU 识别引擎（"+T.label+"）");let g=await n.forVisionTasks(T.base);if(T.bust){let R="?v="+T.bust;g.wasmLoaderPath+=R,g.wasmBinaryPath+=R}let A=null;try{A=await bl(e.createFromOptions(g,x("GPU")),9e3,"GPU 识别引擎")}catch(R){console.warn("GPU delegate failed/timeout, retry CPU:",T.key,R),zn("切换 CPU 识别引擎（"+T.label+"）"),A=await bl(e.createFromOptions(g,x("CPU")),12e3,"CPU 识别引擎")}return G=A,xl({wasm:T.key}),Ds("ready"),Oa="",G}catch(g){o=g,console.warn("hand model load failed on:",T.key,g)}throw Ds("error",String(o&&o.message||o||"unknown")),o||new Error("hand model failed")})();try{return await Da}finally{Da=null,Oa="",nt()}}async function Os(){if(!(!await Ls()&&Vi!=="live"))try{await Ml(),Na()}catch(b){console.warn("hand model failed",b)}}(function(){let b=document.getElementById("cam-retry");b&&b.addEventListener("click",async()=>{if(Vi!=="live"&&await Ls(),!G)try{await Ml(),Na()}catch{}})})(),(function(){let b=document.getElementById("gesture-start");b&&b.addEventListener("click",async()=>{b.innerText="正在开启…";try{await Os()}catch(x){console.warn(x)}yl()})})(),window.addEventListener("pagehide",()=>{Pr&&Pr.getTracks().forEach(o=>{try{o.stop()}catch{}})});let Bh=-1,Fh=0,Sl=0;async function Na(){if(Na.running)return;Na.running=!0;function o(){if($&&G&&$.readyState>=2&&$.currentTime!==Bh){let b=performance.now();if(b-Fh>=($e?66:33)){Fh=b,Bh=$.currentTime;try{let x=G.detectForVideo($,b);Sl=0,ed(x),nt(),document.getElementById("cam-status").classList.toggle("active",x.landmarks.length>0)}catch{++Sl>=8&&(Sl=0,G=null,Ds("error","detect"))}}}requestAnimationFrame(o)}o()}let Ut=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),wp=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],El=[null,null],wl=o=>o<0?0:o>1?1:o,Ki=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Lr=Al(),fn=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),Ns=Vh(),kn=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),Bs=jh(),Pp={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Wi=zh();window.__treeDebug={analyzeHand:Tl,processGestures:ed,advanceGesture:Pl,createGestureState:zh,resetGestureState:Ba,refreshHint:nt,updateGestureBadge:$h,GESTURE_TUNING:Ut,PHOTO_SWIPE_TUNING:Ki,GALAXY_PAN_TUNING:fn,SCATTER_PINCH_ZOOM_TUNING:kn,STATE:a,getMusicBeat:()=>yt,gestureState:Wi,photoSwipeState:Lr,galaxyPanState:Ns,scatterPinchZoomState:Bs,createPhotoSwipeState:Al,resetPhotoSwipeState:Ap,updatePhotoSwipe:qh,createGalaxyPanState:Vh,resetGalaxyPanState:Wh,updateGalaxyPan:Xh,isGalaxyPanHand:Rl,createScatterPinchZoomState:jh,resetScatterPinchZoomState:Cl,updateScatterPinchZoom:Yh,isIndexOnlySwipePose:kh,canPinchGrabPhoto:Gh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:ln,HandLandmarker:e,FilesetResolver:n,loadHandModel:Ml,startCamera:Ls,initMediaPipe:Os,predictWebcam:Na,get modelState(){return Bi},get modelError(){return Ih},get modelBytes(){return Is},get cameraX(){return y?y.position.x:null},get cameraY(){return y?y.position.y:null},get cameraZ(){return y?y.position.z:null},snapGalaxyPreview:()=>{a.mode!=="GALAXY"&&setMode("GALAXY"),qe=1,ht=0,ne=0,P.forEach(o=>{o.mesh.position.copy(o.posGalaxy),o.type==="PHOTO"&&o.mesh.scale.setScalar(o.baseScale*($e?.52:.66))})},getGalaxyBlend:()=>qe,getGalaxyParticleStats:()=>We?{particleCount:We.particleCount,galaxyParticleCount:We.galaxyParticleCount,constellationParticleCount:We.constellationParticleCount,depthRange:We.depthRange,layers:We.layers.map(o=>({name:o.name,count:o.count,renderOrder:o.points.renderOrder}))}:null,getFireworkSummary:()=>et?{visible:et.root.visible,active:et.slots.filter(o=>o.active).map(o=>({phase:o.phase,age:+o.age.toFixed(2),x:+o.center.x.toFixed(1),y:+o.center.y.toFixed(1),life:+o.life.toFixed(2)}))}:null};let Xi={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},wn=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Fa=4,Lp=[4,8,12,16,20],Zh=new N,lr=new N;window.setupEvents=()=>{window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),v.setSize(window.innerWidth,window.innerHeight),C.setSize(window.innerWidth,window.innerHeight)});let o=b=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let x=a.camZ!=null?a.camZ:y.position.z,M=a.mode==="HEART"&&$e?20:16;return a.camZ=Math.max(M,Math.min($e?88:90,x+b)),!0};window.addEventListener("wheel",b=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||b.target&&b.target.closest&&b.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(b.preventDefault(),o(b.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{Qe.active&&Zi()},{capture:!0}),document.getElementById("file-input").addEventListener("change",b=>{Ar(b.target.files),b.target.value=""}),document.getElementById("music-input").addEventListener("change",b=>{let x=b.target.files[0];x&&(_(x),ce.src=URL.createObjectURL(x),Pe(),ce.play().then(()=>{Z=!0,je(!0)}).catch(console.error))}),window.addEventListener("keydown",b=>{if(b.target.tagName==="INPUT"||b.target.tagName==="TEXTAREA"||b.target.tagName==="SELECT")return;let x=b.code,M=b.key.toLowerCase();M==="h"&&window.toggleUI(),x==="Space"&&(b.preventDefault(),setMode("TREE")),M==="z"&&setMode("SCATTER"),M==="x"&&triggerPhotoGrab(),M==="c"&&setMode("HEART"),M==="v"&&setMode("GALAXY"),(M==="+"||M==="=")&&o(-5),(M==="-"||M==="_")&&o(5),x==="ArrowUp"&&(s.x=-1),x==="ArrowDown"&&(s.x=1),x==="ArrowLeft"&&(s.y=-1),x==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",b=>{let x=b.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(x)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let o=document.getElementById("photo-grid");o.innerHTML="";let b=await p();!b||b.length===0?o.innerHTML='<div style="color:#888;">暂无照片</div>':b.forEach(x=>{let M=document.createElement("div");M.className="photo-item";let T=document.createElement("img");T.className="photo-thumb",T.src=x.data;let g=document.createElement("div");g.className="delete-x",g.innerText="X",g.onclick=A=>{A.stopPropagation(),confirmDelete(x.id,M)},M.appendChild(T),M.appendChild(g),o.appendChild(M)})},window.confirmDelete=(o,b)=>{u(o),b.remove();let x=P.find(M=>M.photoId===o);x&&(a.focusTarget===x.mesh&&setMode("TREE"),H.remove(x.mesh),P.splice(P.indexOf(x),1),hn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),P.filter(o=>o.type==="PHOTO").forEach(o=>H.remove(o.mesh)),P=P.filter(o=>o.type!=="PHOTO"),setMode("TREE"),hn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let $e=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=$e,$e){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let o=(M,T,g)=>{let A=document.getElementById(M);A&&(g&&(A.max=g),A.value=T)};o("slider-tree",9e3,14e3),o("slider-dust",1e3,3e3),o("slider-snow-count",0,1500);let b=document.getElementById("left-sidebar"),x=document.querySelector(".bottom-left-panel");b&&x&&(b.appendChild(x),b.classList.remove("panel-hidden"),x.classList.remove("panel-hidden")),window.__sheet=function(M){let T=document.getElementById("left-sidebar");if(!T)return;T.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",T.style.transform=M?"none":"translateY(calc(100% + 130px))",T.style.opacity=M?"1":"0",T.style.pointerEvents=M?"auto":"none",window.__sheetOpen=!!M,a.uiVisible=!!M;let g=document.getElementById("mb-settings");g&&(g.style.borderColor=M?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=M?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(M=>{/\((SPACE|Z|X)\)/i.test(M.textContent||"")&&(M.textContent=M.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",M=>M.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let o=document.documentElement,b=o.requestFullscreen||o.webkitRequestFullscreen,x=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(x)try{x.call(document)}catch{}}else{if(!b){window.toggleUI();return}try{let T=b.call(o);T&&T.catch&&T.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let b=document.getElementById("canvas-container");if(b){b.style.touchAction="none";let T=new Map,g=0;b.addEventListener("pointerdown",R=>{T.set(R.pointerId,{x:R.clientX,y:R.clientY});try{b.setPointerCapture(R.pointerId)}catch{}}),b.addEventListener("pointermove",R=>{let w=T.get(R.pointerId);if(!w)return;let I=R.clientX-w.x,D=R.clientY-w.y;if(w.x=R.clientX,w.y=R.clientY,T.size===1)a.rotation.y+=I*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+D*.004)),s={x:0,y:0};else if(T.size===2){let U=[...T.values()],j=Math.hypot(U[0].x-U[1].x,U[0].y-U[1].y);if(g&&y){let V=a.mode==="HEART"?20:26;y.position.z=Math.max(V,Math.min(88,y.position.z-(j-g)*.22)),a.camZ=y.position.z}g=j}},{passive:!0});let A=R=>{T.delete(R.pointerId),T.size<2&&(g=0)};["pointerup","pointercancel","pointerleave"].forEach(R=>b.addEventListener(R,A))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(T=>{let g=(T.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!g)return;let A=g[1];T.onmousedown=null,T.onmouseup=null,T.onmouseleave=null,T.addEventListener("pointerdown",R=>{R.preventDefault(),window.startRotate(A)}),["pointerup","pointercancel","pointerleave"].forEach(R=>T.addEventListener(R,()=>window.stopRotate()))});let x=(T,g)=>{let A=document.getElementById(T);A&&A.addEventListener("click",g)};x("mb-tree",()=>window.setMode("TREE")),x("mb-scatter",()=>window.setMode("SCATTER")),x("mb-heart",()=>window.setMode("HEART")),x("mb-galaxy",()=>window.setMode("GALAXY")),x("mb-grab",()=>window.triggerPhotoGrab()),x("mb-cam",()=>window.toggleCameraDisplay()),x("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let M=()=>{ce&&ce.src&&ce.play().then(()=>{Z=!0,je(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",M)};document.addEventListener("pointerdown",M)})(),bs()}})();
