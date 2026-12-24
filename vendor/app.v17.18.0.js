/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var ku=1,kp=2,Ln=3,Qn=0,Ei=1,Ni=2;var Gu=0,Ea=1,ht=2;var pr=100;var mc=204,gc=205;var Vu=0,Gp=1,Vp=2,Jn=0,Wp=1,xh=2,Xp=3,jp=4,Yp=5,qp=6;var Wu=300,sa=301,oa=302,vc=303,yc=304,qo=306,ss=1e3,Un=1001,xc=1002,Ii=1003,sd=1004;var Ll=1005;var _i=1006,Zp=1007;var la=1008;var gr=1009;var _h=1012,Xu=1013,Yn=1014,qn=1015,sn=1016,ju=1017,Yu=1018,vr=1020;var mn=1023;var yr=1026,ca=1027;var qu=1029;var Zu=1031,Ju=1033,Il=33776,Ul=33777,Dl=33778,Ol=33779,od=35840,ld=35841,cd=35842,hd=35843,Ku=36196,dd=37492,ud=37496,pd=37808,fd=37809,md=37810,gd=37811,vd=37812,yd=37813,xd=37814,_d=37815,bd=37816,Md=37817,Sd=37818,Ed=37819,wd=37820,Td=37821,Nl=36492,Ad=36494,Rd=36495;var Cd=36284,Pd=36285,Ld=36286;var yo=2300,xo=2301,Bl=2302,Id=2400,Ud=2401,Dd=2402;var Qu=3e3,xr=3001;var gn="",qt="srgb",Dn="srgb-linear",bh="display-p3",Zo="display-p3-linear",_o="linear",Kt="srgb",bo="rec709",Mo="p3";var Or=7680;var _c=35044,Yt=35048;var Od="300 es",bc=1035,ha=2e3,So=2001,$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,na=Math.PI/180,da=180/Math.PI;function yn(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Mi[255&n]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]+"-"+Mi[255&e]+Mi[e>>8&255]+"-"+Mi[e>>16&15|64]+Mi[e>>24&255]+"-"+Mi[63&t|128]+Mi[t>>8&255]+"-"+Mi[t>>16&255]+Mi[t>>24&255]+Mi[255&i]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]).toLowerCase()}function yi(n,e,t){return Math.max(e,Math.min(t,n))}function Mc(n,e){return(n%e+e)%e}function es(n,e,t){return(1-t)*n+t*e}function Sc(n){return(n&n-1)==0&&n!==0}function Eo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:na,RAD2DEG:da,generateUUID:yn,clamp:yi,euclideanModulo:Mc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:es,damp:function(n,e,t,i){return es(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Mc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Nd=n);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*na},radToDeg:function(n){return n*da},isPowerOfTwo:Sc,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:Eo,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,l=a(t/2),c=s(t/2),h=a((e+i)/2),d=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),f=a((i-e)/2),b=s((i-e)/2);switch(r){case"XYX":n.set(l*d,c*p,c*u,l*h);break;case"YZY":n.set(c*u,l*d,c*p,l*h);break;case"ZXZ":n.set(c*p,c*u,l*d,l*h);break;case"XZX":n.set(l*d,c*b,c*f,l*h);break;case"YXY":n.set(c*f,l*d,c*b,l*h);break;case"ZYZ":n.set(c*b,c*f,l*d,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Vt,denormalize:vn},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class n{constructor(e,t,i,r,a,s,l,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,c,h)}set(e,t,i,r,a,s,l,c,h){let d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[3],c=i[6],h=i[1],d=i[4],p=i[7],u=i[2],f=i[5],b=i[8],S=r[0],m=r[3],E=r[6],_=r[1],v=r[4],P=r[7],U=r[2],I=r[5],H=r[8];return a[0]=s*S+l*_+c*U,a[3]=s*m+l*v+c*I,a[6]=s*E+l*P+c*H,a[1]=h*S+d*_+p*U,a[4]=h*m+d*v+p*I,a[7]=h*E+d*P+p*H,a[2]=u*S+f*_+b*U,a[5]=u*m+f*v+b*I,a[8]=u*E+f*P+b*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*s*d-t*l*h-i*a*d+i*l*c+r*a*h-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=d*s-l*h,u=l*c-d*a,f=h*a-s*c,b=t*p+i*u+r*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=p*S,e[1]=(r*h-d*i)*S,e[2]=(l*i-r*s)*S,e[3]=u*S,e[4]=(d*t-r*c)*S,e[5]=(r*a-l*t)*S,e[6]=f*S,e[7]=(i*c-h*t)*S,e[8]=(s*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,l){let c=Math.cos(a),h=Math.sin(a);return this.set(i*c,i*h,-i*(c*s+h*l)+s+e,-r*h,r*c,-r*(-h*s+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Pt;function $u(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jp(){let n=wo("canvas");return n.style.display="block",n}var Bd={};function ts(n){n in Bd||(Bd[n]=!0,console.warn(n))}var Fd=new Pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hd=new Pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Os={[Dn]:{transfer:_o,primaries:bo,toReference:n=>n,fromReference:n=>n},[qt]:{transfer:Kt,primaries:bo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Zo]:{transfer:_o,primaries:Mo,toReference:n=>n.applyMatrix3(Hd),fromReference:n=>n.applyMatrix3(Fd)},[bh]:{transfer:Kt,primaries:Mo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Hd),fromReference:n=>n.applyMatrix3(Fd).convertLinearToSRGB()}},Kp=new Set([Dn,Zo]),Wt={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Kp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Os[e].toReference;return(0,Os[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Os[n].primaries},getTransfer:function(n){return n===gn?_o:Os[n].transfer}};function ra(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Hl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Nr,To=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=wo("canvas")),Nr.width=e.width,Nr.height=e.height;let i=Nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ra(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ra(t[i]/255)):t[i]=ra(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qp=0,Ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=yn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(zl(r[s].image)):a.push(zl(r[s]))}else a=zl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?To.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,Oi=class n extends $n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,l=1023,c=1009,h=n.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=yn(),this.name="",this.source=new Ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(ts("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===xr?qt:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ts("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qt?xr:Qu}set encoding(e){ts("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xr?qt:gn}};Oi.DEFAULT_IMAGE=null,Oi.DEFAULT_MAPPING=Wu,Oi.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,h=c[0],d=c[4],p=c[8],u=c[1],f=c[5],b=c[9],S=c[2],m=c[6],E=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(b-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(b+m)<.1&&Math.abs(h+f+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,P=(f+1)/2,U=(E+1)/2,I=(d+u)/4,H=(p+S)/4,q=(b+m)/4;return v>P&&v>U?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=I/i,a=H/i):P>U?P<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(P),i=I/r,a=q/r):U<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(U),i=H/a,r=q/a),this.set(i,r,a,t),this}let _=Math.sqrt((m-b)*(m-b)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-b)/_,this.y=(p-S)/_,this.z=(u-d)/_,this.w=Math.acos((h+f+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends $n{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(ts("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===xr?qt:gn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Oi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ao(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ro=class extends Oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wc=class extends Oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,l){let c=i[r+0],h=i[r+1],d=i[r+2],p=i[r+3],u=a[s+0],f=a[s+1],b=a[s+2],S=a[s+3];if(l===0)return e[t+0]=c,e[t+1]=h,e[t+2]=d,void(e[t+3]=p);if(l===1)return e[t+0]=u,e[t+1]=f,e[t+2]=b,void(e[t+3]=S);if(p!==S||c!==u||h!==f||d!==b){let m=1-l,E=c*u+h*f+d*b+p*S,_=E>=0?1:-1,v=1-E*E;if(v>Number.EPSILON){let U=Math.sqrt(v),I=Math.atan2(U,E*_);m=Math.sin(m*I)/U,l=Math.sin(l*I)/U}let P=l*_;if(c=c*m+u*P,h=h*m+f*P,d=d*m+b*P,p=p*m+S*P,m===1-l){let U=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=U,h*=U,d*=U,p*=U}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let l=i[r],c=i[r+1],h=i[r+2],d=i[r+3],p=a[s],u=a[s+1],f=a[s+2],b=a[s+3];return e[t]=l*b+d*p+c*f-h*u,e[t+1]=c*b+d*u+h*p-l*f,e[t+2]=h*b+d*f+l*u-c*p,e[t+3]=d*b-l*p-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,c=Math.sin,h=l(i/2),d=l(r/2),p=l(a/2),u=c(i/2),f=c(r/2),b=c(a/2);switch(s){case"XYZ":this._x=u*d*p+h*f*b,this._y=h*f*p-u*d*b,this._z=h*d*b+u*f*p,this._w=h*d*p-u*f*b;break;case"YXZ":this._x=u*d*p+h*f*b,this._y=h*f*p-u*d*b,this._z=h*d*b-u*f*p,this._w=h*d*p+u*f*b;break;case"ZXY":this._x=u*d*p-h*f*b,this._y=h*f*p+u*d*b,this._z=h*d*b+u*f*p,this._w=h*d*p-u*f*b;break;case"ZYX":this._x=u*d*p-h*f*b,this._y=h*f*p+u*d*b,this._z=h*d*b-u*f*p,this._w=h*d*p+u*f*b;break;case"YZX":this._x=u*d*p+h*f*b,this._y=h*f*p+u*d*b,this._z=h*d*b-u*f*p,this._w=h*d*p-u*f*b;break;case"XZY":this._x=u*d*p-h*f*b,this._y=h*f*p-u*d*b,this._z=h*d*b+u*f*p,this._w=h*d*p+u*f*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],l=t[5],c=t[9],h=t[2],d=t[6],p=t[10],u=i+l+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-h)*f,this._z=(s-r)*f}else if(i>l&&i>p){let f=2*Math.sqrt(1+i-l-p);this._w=(d-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+h)/f}else if(l>p){let f=2*Math.sqrt(1+l-i-p);this._w=(a-h)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+p-i-l);this._w=(s-r)/f,this._x=(a+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+s*l+r*h-a*c,this._y=r*d+s*c+a*l-i*h,this._z=a*d+s*h+i*c-r*l,this._w=s*d-i*l-r*c-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,l=s*e._w+i*e._x+r*e._y+a*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-l*l;if(c<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,l),p=Math.sin((1-t)*d)/h,u=Math.sin(t*d)/h;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,l=e.z,c=e.w,h=2*(s*r-l*i),d=2*(l*t-a*r),p=2*(a*i-s*t);return this.x=t+c*h+s*p-l*d,this.y=i+c*d+l*h-a*p,this.z=r+c*p+a*d-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,l=t.y,c=t.z;return this.x=r*c-a*l,this.y=a*s-i*c,this.z=i*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new N,zd=new Vi,on=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,tn):tn.fromBufferAttribute(a,s),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ns.copy(i.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Va),Bs.subVectors(this.max,Va),Br.subVectors(e.a,Va),Fr.subVectors(e.b,Va),Hr.subVectors(e.c,Va),Gn.subVectors(Fr,Br),Vn.subVectors(Hr,Fr),lr.subVectors(Br,Hr);let t=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-lr.z,lr.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,lr.z,0,-lr.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-lr.y,lr.x,0];return!!Gl(t,Br,Fr,Hr,Bs)&&(t=[1,0,0,0,1,0,0,0,1],!!Gl(t,Br,Fr,Hr,Bs)&&(Fs.crossVectors(Gn,Vn),t=[Fs.x,Fs.y,Fs.z],Gl(t,Br,Fr,Hr,Bs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(tn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Tn=[new N,new N,new N,new N,new N,new N,new N,new N],tn=new N,Ns=new on,Br=new N,Fr=new N,Hr=new N,Gn=new N,Vn=new N,lr=new N,Va=new N,Bs=new N,Fs=new N,cr=new N;function Gl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){cr.fromArray(n,a);let l=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),c=e.dot(cr),h=t.dot(cr),d=i.dot(cr);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var ef=new on,Wa=new N,Vl=new N,ln=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ef.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wa.subVectors(e,this.center);let t=Wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Wa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wa.copy(e.center).add(Vl)),this.expandByPoint(Wa.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new N,Wl=new N,Hs=new N,Wn=new N,Xl=new N,zs=new N,jl=new N,ua=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wl.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Wl);let a=.5*e.distanceTo(t),s=-this.direction.dot(Hs),l=Wn.dot(this.direction),c=-Wn.dot(Hs),h=Wn.lengthSq(),d=Math.abs(1-s*s),p,u,f,b;if(d>0)if(p=s*c-l,u=s*l-c,b=a*d,p>=0)if(u>=-b)if(u<=b){let S=1/d;p*=S,u*=S,f=p*(p+s*u+2*l)+u*(s*p+u+2*c)+h}else u=a,p=Math.max(0,-(s*u+l)),f=-p*p+u*(u+2*c)+h;else u=-a,p=Math.max(0,-(s*u+l)),f=-p*p+u*(u+2*c)+h;else u<=-b?(p=Math.max(0,-(-s*a+l)),u=p>0?-a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h):u<=b?(p=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+h):(p=Math.max(0,-(s*a+l)),u=p>0?a:Math.min(Math.max(-a,-c),a),f=-p*p+u*(u+2*c)+h);else u=s>0?-a:a,p=Math.max(0,-(s*u+l)),f=-p*p+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Wl).addScaledVector(Hs,u),f}intersectSphere(e,t){An.subVectors(e.center,this.origin);let i=An.dot(this.direction),r=An.dot(An)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=i-s,c=i+s;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,l,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(l=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(l=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),i>c||l>r?null:((l>i||i!=i)&&(i=l),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,i,r,a){Xl.subVectors(t,e),zs.subVectors(i,e),jl.crossVectors(Xl,zs);let s,l=this.direction.dot(jl);if(l>0){if(r)return null;s=1}else{if(!(l<0))return null;s=-1,l=-l}Wn.subVectors(this.origin,e);let c=s*this.direction.dot(zs.crossVectors(Wn,zs));if(c<0)return null;let h=s*this.direction.dot(Xl.cross(Wn));if(h<0||c+h>l)return null;let d=-s*Wn.dot(jl);return d<0?null:this.at(d/l,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class n{constructor(e,t,i,r,a,s,l,c,h,d,p,u,f,b,S,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,c,h,d,p,u,f,b,S,m)}set(e,t,i,r,a,s,l,c,h,d,p,u,f,b,S,m){let E=this.elements;return E[0]=e,E[4]=t,E[8]=i,E[12]=r,E[1]=a,E[5]=s,E[9]=l,E[13]=c,E[2]=h,E[6]=d,E[10]=p,E[14]=u,E[3]=f,E[7]=b,E[11]=S,E[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),a=1/zr.setFromMatrixColumn(e,1).length(),s=1/zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*d,f=s*p,b=l*d,S=l*p;t[0]=c*d,t[4]=-c*p,t[8]=h,t[1]=f+b*h,t[5]=u-S*h,t[9]=-l*c,t[2]=S-u*h,t[6]=b+f*h,t[10]=s*c}else if(e.order==="YXZ"){let u=c*d,f=c*p,b=h*d,S=h*p;t[0]=u+S*l,t[4]=b*l-f,t[8]=s*h,t[1]=s*p,t[5]=s*d,t[9]=-l,t[2]=f*l-b,t[6]=S+u*l,t[10]=s*c}else if(e.order==="ZXY"){let u=c*d,f=c*p,b=h*d,S=h*p;t[0]=u-S*l,t[4]=-s*p,t[8]=b+f*l,t[1]=f+b*l,t[5]=s*d,t[9]=S-u*l,t[2]=-s*h,t[6]=l,t[10]=s*c}else if(e.order==="ZYX"){let u=s*d,f=s*p,b=l*d,S=l*p;t[0]=c*d,t[4]=b*h-f,t[8]=u*h+S,t[1]=c*p,t[5]=S*h+u,t[9]=f*h-b,t[2]=-h,t[6]=l*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,f=s*h,b=l*c,S=l*h;t[0]=c*d,t[4]=S-u*p,t[8]=b*p+f,t[1]=p,t[5]=s*d,t[9]=-l*d,t[2]=-h*d,t[6]=f*p+b,t[10]=u-S*p}else if(e.order==="XZY"){let u=s*c,f=s*h,b=l*c,S=l*h;t[0]=c*d,t[4]=-p,t[8]=h*d,t[1]=u*p+S,t[5]=s*d,t[9]=f*p-b,t[2]=b*p-f,t[6]=l*d,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tf,e,nf)}lookAt(e,t,i){let r=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Xn.crossVectors(i,ki),Xn.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Xn.crossVectors(i,ki)),Xn.normalize(),ks.crossVectors(ki,Xn),r[0]=Xn.x,r[4]=ks.x,r[8]=ki.x,r[1]=Xn.y,r[5]=ks.y,r[9]=ki.y,r[2]=Xn.z,r[6]=ks.z,r[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[4],c=i[8],h=i[12],d=i[1],p=i[5],u=i[9],f=i[13],b=i[2],S=i[6],m=i[10],E=i[14],_=i[3],v=i[7],P=i[11],U=i[15],I=r[0],H=r[4],q=r[8],W=r[12],Q=r[1],ue=r[5],V=r[9],re=r[13],fe=r[2],Le=r[6],ze=r[10],Ee=r[14],_e=r[3],Re=r[7],se=r[11],ve=r[15];return a[0]=s*I+l*Q+c*fe+h*_e,a[4]=s*H+l*ue+c*Le+h*Re,a[8]=s*q+l*V+c*ze+h*se,a[12]=s*W+l*re+c*Ee+h*ve,a[1]=d*I+p*Q+u*fe+f*_e,a[5]=d*H+p*ue+u*Le+f*Re,a[9]=d*q+p*V+u*ze+f*se,a[13]=d*W+p*re+u*Ee+f*ve,a[2]=b*I+S*Q+m*fe+E*_e,a[6]=b*H+S*ue+m*Le+E*Re,a[10]=b*q+S*V+m*ze+E*se,a[14]=b*W+S*re+m*Ee+E*ve,a[3]=_*I+v*Q+P*fe+U*_e,a[7]=_*H+v*ue+P*Le+U*Re,a[11]=_*q+v*V+P*ze+U*se,a[15]=_*W+v*re+P*Ee+U*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],l=e[5],c=e[9],h=e[13],d=e[2],p=e[6],u=e[10],f=e[14];return e[3]*(+a*c*p-r*h*p-a*l*u+i*h*u+r*l*f-i*c*f)+e[7]*(+t*c*f-t*h*u+a*s*u-r*s*f+r*h*d-a*c*d)+e[11]*(+t*h*p-t*l*f-a*s*p+i*s*f+a*l*d-i*h*d)+e[15]*(-r*l*d-t*c*p+t*l*u+r*s*p-i*s*u+i*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=e[9],u=e[10],f=e[11],b=e[12],S=e[13],m=e[14],E=e[15],_=p*m*h-S*u*h+S*c*f-l*m*f-p*c*E+l*u*E,v=b*u*h-d*m*h-b*c*f+s*m*f+d*c*E-s*u*E,P=d*S*h-b*p*h+b*l*f-s*S*f-d*l*E+s*p*E,U=b*p*c-d*S*c-b*l*u+s*S*u+d*l*m-s*p*m,I=t*_+i*v+r*P+a*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return e[0]=_*H,e[1]=(S*u*a-p*m*a-S*r*f+i*m*f+p*r*E-i*u*E)*H,e[2]=(l*m*a-S*c*a+S*r*h-i*m*h-l*r*E+i*c*E)*H,e[3]=(p*c*a-l*u*a-p*r*h+i*u*h+l*r*f-i*c*f)*H,e[4]=v*H,e[5]=(d*m*a-b*u*a+b*r*f-t*m*f-d*r*E+t*u*E)*H,e[6]=(b*c*a-s*m*a-b*r*h+t*m*h+s*r*E-t*c*E)*H,e[7]=(s*u*a-d*c*a+d*r*h-t*u*h-s*r*f+t*c*f)*H,e[8]=P*H,e[9]=(b*p*a-d*S*a-b*i*f+t*S*f+d*i*E-t*p*E)*H,e[10]=(s*S*a-b*l*a+b*i*h-t*S*h-s*i*E+t*l*E)*H,e[11]=(d*l*a-s*p*a-d*i*h+t*p*h+s*i*f-t*l*f)*H,e[12]=U*H,e[13]=(d*S*r-b*p*r+b*i*u-t*S*u-d*i*m+t*p*m)*H,e[14]=(b*l*r-s*S*r-b*i*c+t*S*c+s*i*m-t*l*m)*H,e[15]=(s*p*r-d*l*r+d*i*c-t*p*c-s*i*u+t*l*u)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,l=e.y,c=e.z,h=a*s,d=a*l;return this.set(h*s+i,h*l-r*c,h*c+r*l,0,h*l+r*c,d*l+i,d*c-r*s,0,h*c-r*l,d*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,l=t._z,c=t._w,h=a+a,d=s+s,p=l+l,u=a*h,f=a*d,b=a*p,S=s*d,m=s*p,E=l*p,_=c*h,v=c*d,P=c*p,U=i.x,I=i.y,H=i.z;return r[0]=(1-(S+E))*U,r[1]=(f+P)*U,r[2]=(b-v)*U,r[3]=0,r[4]=(f-P)*I,r[5]=(1-(u+E))*I,r[6]=(m+_)*I,r[7]=0,r[8]=(b+v)*H,r[9]=(m-_)*H,r[10]=(1-(u+S))*H,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=zr.set(r[0],r[1],r[2]).length(),s=zr.set(r[4],r[5],r[6]).length(),l=zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);let c=1/a,h=1/s,d=1/l;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,t.setFromRotationMatrix(nn),i.x=a,i.y=s,i.z=l,this}makePerspective(e,t,i,r,a,s,l=2e3){let c=this.elements,h=2*a/(t-e),d=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),f,b;if(l===ha)f=-(s+a)/(s-a),b=-2*s*a/(s-a);else{if(l!==So)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);f=-s/(s-a),b=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,l=2e3){let c=this.elements,h=1/(t-e),d=1/(i-r),p=1/(s-a),u=(t+e)*h,f=(i+r)*d,b,S;if(l===ha)b=(s+a)*p,S=-2*p;else{if(l!==So)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);b=a*p,S=-1*p}return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=S,c[14]=-b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zr=new N,nn=new Tt,tf=new N(0,0,0),nf=new N(1,1,1),Xn=new N,ks=new N,ki=new N,kd=new Tt,Gd=new Vi,pa=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],c=r[1],h=r[5],d=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(yi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-yi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(yi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-yi(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(yi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-yi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pa.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},rf=0,Vd=new N,kr=new Vi,Rn=new Tt,Gs=new N,Xa=new N,af=new N,sf=new Vi,Wd=new N(1,0,0),Xd=new N(0,1,0),jd=new N(0,0,1),of={type:"added"},lf={type:"removed"},ni=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new pa,i=new Vi,r=new N(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Pt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gs.copy(e):Gs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Xa,Gs,this.up):Rn.lookAt(Gs,Xa,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(Rn),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(of)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let l=r[a];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let p=c[h];a(e.shapes,p)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(a(e.materials,this.material[c]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(a(e.animations,c))}}if(t){let l=s(e.geometries),c=s(e.materials),h=s(e.textures),d=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),b=s(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),b.length>0&&(i.nodes=b)}return i.object=r,i;function s(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ni.DEFAULT_UP=new N(0,1,0),ni.DEFAULT_MATRIX_AUTO_UPDATE=!0,ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new N,Cn=new N,Yl=new N,Pn=new N,Gr=new N,Vr=new N,Yd=new N,ql=new N,Zl=new N,Jl=new N,Vs=!1,Zn=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),rn.subVectors(e,t),r.cross(rn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){rn.subVectors(r,t),Cn.subVectors(i,t),Yl.subVectors(e,t);let s=rn.dot(rn),l=rn.dot(Cn),c=rn.dot(Yl),h=Cn.dot(Cn),d=Cn.dot(Yl),p=s*h-l*l;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(h*c-l*d)*u,b=(s*d-l*c)*u;return a.set(1-f-b,b,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getUV(e,t,i,r,a,s,l,c){return Vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vs=!0),this.getInterpolation(e,t,i,r,a,s,l,c)}static getInterpolation(e,t,i,r,a,s,l,c){return this.getBarycoord(e,t,i,r,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Pn.x),c.addScaledVector(s,Pn.y),c.addScaledVector(l,Pn.z),c)}static isFrontFacing(e,t,i,r){return rn.subVectors(i,t),Cn.subVectors(e,t),rn.cross(Cn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),.5*rn.cross(Cn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return Vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vs=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,l;Gr.subVectors(r,i),Vr.subVectors(a,i),ql.subVectors(e,i);let c=Gr.dot(ql),h=Vr.dot(ql);if(c<=0&&h<=0)return t.copy(i);Zl.subVectors(e,r);let d=Gr.dot(Zl),p=Vr.dot(Zl);if(d>=0&&p<=d)return t.copy(r);let u=c*p-d*h;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(Gr,s);Jl.subVectors(e,a);let f=Gr.dot(Jl),b=Vr.dot(Jl);if(b>=0&&f<=b)return t.copy(a);let S=f*h-c*b;if(S<=0&&h>=0&&b<=0)return l=h/(h-b),t.copy(i).addScaledVector(Vr,l);let m=d*b-f*p;if(m<=0&&p-d>=0&&f-b>=0)return Yd.subVectors(a,r),l=(p-d)/(p-d+(f-b)),t.copy(r).addScaledVector(Yd,l);let E=1/(m+S+u);return s=S*E,l=u*E,t.copy(i).addScaledVector(Gr,s).addScaledVector(Vr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Wt.workingColorSpace){if(e=Mc(e,1),t=yi(t,0,1),i=yi(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Kl(s,a,e+1/3),this.g=Kl(s,a,e),this.b=Kl(s,a,e-1/3)}return Wt.toWorkingColorSpace(this,r),this}setStyle(e,t=qt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}copyLinearToSRGB(e){return this.r=Hl(e.r),this.g=Hl(e.g),this.b=Hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Wt.fromWorkingColorSpace(Si.copy(this),e),65536*Math.round(yi(255*Si.r,0,255))+256*Math.round(yi(255*Si.g,0,255))+Math.round(yi(255*Si.b,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Si.copy(this),t);let i=Si.r,r=Si.g,a=Si.b,s=Math.max(i,r,a),l=Math.min(i,r,a),c,h,d=(l+s)/2;if(l===s)c=0,h=0;else{let p=s-l;switch(h=d<=.5?p/(s+l):p/(2-s-l),s){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=qt){Wt.fromWorkingColorSpace(Si.copy(this),e);let t=Si.r,i=Si.g,r=Si.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Ws);let i=es(jn.h,Ws.h,t),r=es(jn.s,Ws.s,t),a=es(jn.l,Ws.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new Ye;Ye.NAMES=ep;var cf=0,xn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=1,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let c=a[l];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mc&&(i.blendSrc=this.blendSrc),this.blendDst!==gc&&(i.blendDst=this.blendDst),this.blendEquation!==pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bm=hf();function hf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):h<-14?(i[c]=1024>>-h-14,i[256|c]=1024>>-h-14|32768,r[c]=-h-1,r[256|c]=-h-1):h<=15?(i[c]=h+15<<10,i[256|c]=h+15<<10|32768,r[c]=13,r[256|c]=13):h<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,d=0;for(;(8388608&h)==0;)h<<=1,d-=8388608;h&=-8388609,d+=947912704,a[c]=h|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var oi=new N,Xs=new Ne,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix3(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array),a=Vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_c&&(e.usage=this.usage),e}};var Po=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lo=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}};var df=0,Ji=new Tt,Ql=new ni,Wr=new N,Gi=new on,ja=new on,vi=new N,vt=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?Lo:Po)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Pt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new pt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Gi.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];ja.setFromBufferAttribute(l),this.morphTargetsRelative?(vi.addVectors(Gi.min,ja.min),Gi.expandByPoint(vi),vi.addVectors(Gi.max,ja.max),Gi.expandByPoint(vi)):(Gi.expandByPoint(ja.min),Gi.expandByPoint(ja.max))}Gi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)vi.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(vi));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)vi.fromBufferAttribute(l,h),c&&(Wr.fromBufferAttribute(e,h),vi.add(Wr)),r=Math.max(r,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,l=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,h=[],d=[];for(let Q=0;Q<l;Q++)h[Q]=new N,d[Q]=new N;let p=new N,u=new N,f=new N,b=new Ne,S=new Ne,m=new Ne,E=new N,_=new N;function v(Q,ue,V){p.fromArray(r,3*Q),u.fromArray(r,3*ue),f.fromArray(r,3*V),b.fromArray(s,2*Q),S.fromArray(s,2*ue),m.fromArray(s,2*V),u.sub(p),f.sub(p),S.sub(b),m.sub(b);let re=1/(S.x*m.y-m.x*S.y);isFinite(re)&&(E.copy(u).multiplyScalar(m.y).addScaledVector(f,-S.y).multiplyScalar(re),_.copy(f).multiplyScalar(S.x).addScaledVector(u,-m.x).multiplyScalar(re),h[Q].add(E),h[ue].add(E),h[V].add(E),d[Q].add(_),d[ue].add(_),d[V].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:i.length}]);for(let Q=0,ue=P.length;Q<ue;++Q){let V=P[Q],re=V.start;for(let fe=re,Le=re+V.count;fe<Le;fe+=3)v(i[fe+0],i[fe+1],i[fe+2])}let U=new N,I=new N,H=new N,q=new N;function W(Q){H.fromArray(a,3*Q),q.copy(H);let ue=h[Q];U.copy(ue),U.sub(H.multiplyScalar(H.dot(ue))).normalize(),I.crossVectors(q,ue);let V=I.dot(d[Q])<0?-1:1;c[4*Q]=U.x,c[4*Q+1]=U.y,c[4*Q+2]=U.z,c[4*Q+3]=V}for(let Q=0,ue=P.length;Q<ue;++Q){let V=P[Q],re=V.start;for(let fe=re,Le=re+V.count;fe<Le;fe+=3)W(i[fe+0]),W(i[fe+1]),W(i[fe+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new N,a=new N,s=new N,l=new N,c=new N,h=new N,d=new N,p=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let b=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,S),s.fromBufferAttribute(t,m),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,m),l.add(d),c.add(d),h.add(d),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,p=l.normalized,u=new h.constructor(c.length*d),f=0,b=0;for(let S=0,m=c.length;S<m;S++){f=l.isInterleavedBufferAttribute?c[S]*l.data.stride+l.offset:c[S]*d;for(let E=0;E<d;E++)u[b++]=h[f++]}return new et(u,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=e(r[l],i);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let c=[],h=a[l];for(let d=0,p=h.length;d<p;d++){let u=e(h[d],i);c.push(u)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,c=s.length;l<c;l++){let h=s[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let p=0,u=h.length;p<u;p++){let f=h[p];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let d=r[h];this.setAttribute(h,d.clone(t))}let a=e.morphAttributes;for(let h in a){let d=[],p=a[h];for(let u=0,f=p.length;u<f;u++)d.push(p[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let h=0,d=s.length;h<d;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new Tt,hr=new ua,js=new ln,Zd=new N,Xr=new N,jr=new N,Yr=new N,$l=new N,Ys=new N,qs=new Ne,Zs=new Ne,Js=new Ne,Jd=new N,Kd=new N,Qd=new N,Ks=new N,Qs=new N,gt=class extends ni{constructor(e=new vt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ys.set(0,0,0);for(let c=0,h=a.length;c<h;c++){let d=l[c],p=a[c];d!==0&&($l.fromBufferAttribute(p,e),s?Ys.addScaledVector($l,d):Ys.addScaledVector($l.sub(t),d))}t.add(Ys)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(a),hr.copy(e.ray).recast(e.near),js.containsPoint(hr.origin)===!1&&(hr.intersectSphere(js,Zd)===null||hr.origin.distanceToSquared(Zd)>(e.far-e.near)**2))return;qd.copy(a).invert(),hr.copy(e.ray).applyMatrix4(qd),i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,hr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,l=a.index,c=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(s))for(let b=0,S=u.length;b<S;b++){let m=u[b],E=s[m.materialIndex];for(let _=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));_<v;_+=3)r=$s(this,E,e,i,h,d,p,l.getX(_),l.getX(_+1),l.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let b=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);b<S;b+=3)r=$s(this,s,e,i,h,d,p,l.getX(b),l.getX(b+1),l.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let b=0,S=u.length;b<S;b++){let m=u[b],E=s[m.materialIndex];for(let _=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));_<v;_+=3)r=$s(this,E,e,i,h,d,p,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let b=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);b<S;b+=3)r=$s(this,s,e,i,h,d,p,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),t.push(r))}};function $s(n,e,t,i,r,a,s,l,c,h){n.getVertexPosition(l,Xr),n.getVertexPosition(c,jr),n.getVertexPosition(h,Yr);let d=(function(p,u,f,b,S,m,E,_){let v;if(v=u.side===Ei?b.intersectTriangle(E,m,S,!0,_):b.intersectTriangle(S,m,E,u.side===Qn,_),v===null)return null;Qs.copy(_),Qs.applyMatrix4(p.matrixWorld);let P=f.ray.origin.distanceTo(Qs);return P<f.near||P>f.far?null:{distance:P,point:Qs.clone(),object:p}})(n,e,t,i,Xr,jr,Yr,Ks);if(d){r&&(qs.fromBufferAttribute(r,l),Zs.fromBufferAttribute(r,c),Js.fromBufferAttribute(r,h),d.uv=Zn.getInterpolation(Ks,Xr,jr,Yr,qs,Zs,Js,new Ne)),a&&(qs.fromBufferAttribute(a,l),Zs.fromBufferAttribute(a,c),Js.fromBufferAttribute(a,h),d.uv1=Zn.getInterpolation(Ks,Xr,jr,Yr,qs,Zs,Js,new Ne),d.uv2=d.uv1),s&&(Jd.fromBufferAttribute(s,l),Kd.fromBufferAttribute(s,c),Qd.fromBufferAttribute(s,h),d.normal=Zn.getInterpolation(Ks,Xr,jr,Yr,Jd,Kd,Qd,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:c,c:h,normal:new N,materialIndex:0};Zn.getNormal(Xr,jr,Yr,p.normal),d.face=p}return d}var Wi=class n extends vt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],p=[],u=0,f=0;function b(S,m,E,_,v,P,U,I,H,q,W){let Q=P/H,ue=U/q,V=P/2,re=U/2,fe=I/2,Le=H+1,ze=q+1,Ee=0,_e=0,Re=new N;for(let se=0;se<ze;se++){let ve=se*ue-re;for(let We=0;We<Le;We++){let F=We*Q-V;Re[S]=F*_,Re[m]=ve*v,Re[E]=fe,h.push(Re.x,Re.y,Re.z),Re[S]=0,Re[m]=0,Re[E]=I>0?1:-1,d.push(Re.x,Re.y,Re.z),p.push(We/H),p.push(1-se/q),Ee+=1}}for(let se=0;se<q;se++)for(let ve=0;ve<H;ve++){let We=u+ve+Le*se,F=u+ve+Le*(se+1),B=u+(ve+1)+Le*(se+1),Y=u+(ve+1)+Le*se;c.push(We,F,Y),c.push(F,B,Y),_e+=6}l.addGroup(f,_e,W),f+=_e,u+=Ee}b("z","y","x",-1,-1,i,t,e,s,a,0),b("z","y","x",1,-1,i,t,-e,s,a,1),b("x","z","y",1,1,e,i,t,r,s,2),b("x","z","y",1,-1,e,i,-t,r,s,3),b("x","y","z",1,-1,e,t,i,r,a,4),b("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Li(n){let e={};for(let t=0;t<n.length;t++){let i=fa(n[t]);for(let r in i)e[r]=i[r]}return e}function tp(n){return n.getRenderTarget()===null?n.outputColorSpace:Wt.workingColorSpace}var wa={clone:fa,merge:Li},Xt=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},os=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=ha}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=class extends os{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*da*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*na*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*da*Math.atan(Math.tan(.5*na*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*na*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,h=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/h,r*=s.width/c,i*=s.height/h}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Tc=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bi(qr,1,e,t);r.layers=this.layers,this.add(r);let a=new bi(qr,1,e,t);a.layers=this.layers,this.add(a);let s=new bi(qr,1,e,t);s.layers=this.layers,this.add(s);let l=new bi(qr,1,e,t);l.layers=this.layers,this.add(l);let c=new bi(qr,1,e,t);c.layers=this.layers,this.add(c);let h=new bi(qr,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,l,c]=t;for(let h of t)this.remove(h);if(e===ha)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==So)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,c,h,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(p,u,f),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},Io=class extends Oi{constructor(e,t,i,r,a,s,l,c,h,d){super(e=e!==void 0?e:[],t=t!==void 0?t:sa,i,r,a,s,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(ts("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xr?qt:gn),this.texture=new Io(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_i}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wi(5,5,5),a=new Xt({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ei,blending:0});a.uniforms.tEquirect.value=t;let s=new gt(r,a),l=t.minFilter;return t.minFilter===la&&(t.minFilter=_i),new Tc(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},ec=new N,uf=new N,pf=new Pt,In=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ec.subVectors(i,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pf.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new ln,eo=new N,ma=class{constructor(e=new In,t=new In,i=new In,r=new In,a=new In,s=new In){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],b=r[9],S=r[10],m=r[11],E=r[12],_=r[13],v=r[14],P=r[15];if(i[0].setComponents(c-a,u-h,m-f,P-E).normalize(),i[1].setComponents(c+a,u+h,m+f,P+E).normalize(),i[2].setComponents(c+s,u+d,m+b,P+_).normalize(),i[3].setComponents(c-s,u-d,m-b,P-_).normalize(),i[4].setComponents(c-l,u-p,m-S,P-v).normalize(),t===ha)i[5].setComponents(c+l,u+p,m+S,P+v).normalize();else{if(t!==So)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,p,S,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(eo.x=r.normal.x>0?e.max.x:e.min.x,eo.y=r.normal.y>0?e.max.y:e.min.y,eo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ip(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ff(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let l=i.get(r);return void((!l||l.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=n.createBuffer(),f;if(n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback(),h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=n.HALF_FLOAT}else f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else{if(!(h instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);f=n.UNSIGNED_BYTE}return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,h){let d=c.array,p=c._updateRange,u=c.updateRanges;if(n.bindBuffer(h,l),p.count===-1&&u.length===0&&n.bufferSubData(h,0,d),u.length!==0){for(let f=0,b=u.length;f<b;f++){let S=u[f];t?n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count):n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d.subarray(S.start,S.start+S.count))}c.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var wi=class n extends vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(i),c=Math.floor(r),h=l+1,d=c+1,p=e/l,u=t/c,f=[],b=[],S=[],m=[];for(let E=0;E<d;E++){let _=E*u-s;for(let v=0;v<h;v++){let P=v*p-a;b.push(P,-_,0),S.push(0,0,1),m.push(v/l),m.push(1-E/c)}}for(let E=0;E<c;E++)for(let _=0;_<l;_++){let v=_+h*E,P=_+h*(E+1),U=_+1+h*(E+1),I=_+1+h*E;f.push(v,P,I),f.push(P,U,I)}this.setIndex(f),this.setAttribute("position",new pt(b,3)),this.setAttribute("normal",new pt(S,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ze={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},fn={basic:{uniforms:Li([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Li([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Li([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Li([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Li([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Li([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Li([Ze.points,Ze.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Li([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Li([Ze.common,Ze.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Li([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Li([Ze.sprite,Ze.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Li([Ze.common,Ze.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Li([Ze.lights,Ze.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};fn.physical={uniforms:Li([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var to={r:0,b:0,g:0};function mf(n,e,t,i,r,a,s){let l=new Ye(0),c,h,d=a===!0?0:1,p=null,u=0,f=null;function b(S,m){S.getRGB(to,tp(n)),i.buffers.color.setClear(to.r,to.g,to.b,m,s)}return{getClearColor:function(){return l},setClearColor:function(S,m=1){l.set(S),d=m,b(l,d)},getClearAlpha:function(){return d},setClearAlpha:function(S){d=S,b(l,d)},render:function(S,m){let E=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?b(l,d):_&&_.isColor&&(b(_,1),E=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===qo)?(h===void 0&&(h=new gt(new Wi(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:fa(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Wt.getTransfer(_.colorSpace)!==Kt,p===_&&u===_.version&&f===n.toneMapping||(h.material.needsUpdate=!0,p=_,u=_.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new gt(new wi(2,2),new Xt({name:"BackgroundMaterial",uniforms:fa(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(_.colorSpace)!==Kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),p===_&&u===_.version&&f===n.toneMapping||(c.material.needsUpdate=!0,p=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}}}function gf(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,l={},c=f(null),h=c,d=!1;function p(U){return i.isWebGL2?n.bindVertexArray(U):a.bindVertexArrayOES(U)}function u(U){return i.isWebGL2?n.deleteVertexArray(U):a.deleteVertexArrayOES(U)}function f(U){let I=[],H=[],q=[];for(let W=0;W<r;W++)I[W]=0,H[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:q,object:U,attributes:{},index:null}}function b(){let U=h.newAttributes;for(let I=0,H=U.length;I<H;I++)U[I]=0}function S(U){m(U,0)}function m(U,I){let H=h.newAttributes,q=h.enabledAttributes,W=h.attributeDivisors;H[U]=1,q[U]===0&&(n.enableVertexAttribArray(U),q[U]=1),W[U]!==I&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,I),W[U]=I)}function E(){let U=h.newAttributes,I=h.enabledAttributes;for(let H=0,q=I.length;H<q;H++)I[H]!==U[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function _(U,I,H,q,W,Q,ue){ue===!0?n.vertexAttribIPointer(U,I,H,W,Q):n.vertexAttribPointer(U,I,H,q,W,Q)}function v(){P(),d=!0,h!==c&&(h=c,p(h.object))}function P(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(U,I,H,q,W){let Q=!1;if(s){let ue=(function(V,re,fe){let Le=fe.wireframe===!0,ze=l[V.id];ze===void 0&&(ze={},l[V.id]=ze);let Ee=ze[re.id];Ee===void 0&&(Ee={},ze[re.id]=Ee);let _e=Ee[Le];return _e===void 0&&(_e=f(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),Ee[Le]=_e),_e})(q,H,I);h!==ue&&(h=ue,p(h.object)),Q=(function(V,re,fe,Le){let ze=h.attributes,Ee=re.attributes,_e=0,Re=fe.getAttributes();for(let se in Re)if(Re[se].location>=0){let ve=ze[se],We=Ee[se];if(We===void 0&&(se==="instanceMatrix"&&V.instanceMatrix&&(We=V.instanceMatrix),se==="instanceColor"&&V.instanceColor&&(We=V.instanceColor)),ve===void 0||ve.attribute!==We||We&&ve.data!==We.data)return!0;_e++}return h.attributesNum!==_e||h.index!==Le})(U,q,H,W),Q&&(function(V,re,fe,Le){let ze={},Ee=re.attributes,_e=0,Re=fe.getAttributes();for(let se in Re)if(Re[se].location>=0){let ve=Ee[se];ve===void 0&&(se==="instanceMatrix"&&V.instanceMatrix&&(ve=V.instanceMatrix),se==="instanceColor"&&V.instanceColor&&(ve=V.instanceColor));let We={};We.attribute=ve,ve&&ve.data&&(We.data=ve.data),ze[se]=We,_e++}h.attributes=ze,h.attributesNum=_e,h.index=Le})(U,q,H,W)}else{let ue=I.wireframe===!0;h.geometry===q.id&&h.program===H.id&&h.wireframe===ue||(h.geometry=q.id,h.program=H.id,h.wireframe=ue,Q=!0)}W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,(function(ue,V,re,fe){if(i.isWebGL2===!1&&(ue.isInstancedMesh||fe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;b();let Le=fe.attributes,ze=re.getAttributes(),Ee=V.defaultAttributeValues;for(let _e in ze){let Re=ze[_e];if(Re.location>=0){let se=Le[_e];if(se===void 0&&(_e==="instanceMatrix"&&ue.instanceMatrix&&(se=ue.instanceMatrix),_e==="instanceColor"&&ue.instanceColor&&(se=ue.instanceColor)),se!==void 0){let ve=se.normalized,We=se.itemSize,F=t.get(se);if(F===void 0)continue;let B=F.buffer,Y=F.type,me=F.bytesPerElement,X=i.isWebGL2===!0&&(Y===n.INT||Y===n.UNSIGNED_INT||se.gpuType===Xu);if(se.isInterleavedBufferAttribute){let ge=se.data,Z=ge.stride,K=se.offset;if(ge.isInstancedInterleavedBuffer){for(let pe=0;pe<Re.locationSize;pe++)m(Re.location+pe,ge.meshPerAttribute);ue.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let pe=0;pe<Re.locationSize;pe++)S(Re.location+pe);n.bindBuffer(n.ARRAY_BUFFER,B);for(let pe=0;pe<Re.locationSize;pe++)_(Re.location+pe,We/Re.locationSize,Y,ve,Z*me,(K+We/Re.locationSize*pe)*me,X)}else{if(se.isInstancedBufferAttribute){for(let ge=0;ge<Re.locationSize;ge++)m(Re.location+ge,se.meshPerAttribute);ue.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ge=0;ge<Re.locationSize;ge++)S(Re.location+ge);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ge=0;ge<Re.locationSize;ge++)_(Re.location+ge,We/Re.locationSize,Y,ve,We*me,We/Re.locationSize*ge*me,X)}}else if(Ee!==void 0){let ve=Ee[_e];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(Re.location,ve);break;case 3:n.vertexAttrib3fv(Re.location,ve);break;case 4:n.vertexAttrib4fv(Re.location,ve);break;default:n.vertexAttrib1fv(Re.location,ve)}}}}E()})(U,I,H,q),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))},reset:v,resetDefaultState:P,dispose:function(){v();for(let U in l){let I=l[U];for(let H in I){let q=I[H];for(let W in q)u(q[W].object),delete q[W];delete I[H]}delete l[U]}},releaseStatesOfGeometry:function(U){if(l[U.id]===void 0)return;let I=l[U.id];for(let H in I){let q=I[H];for(let W in q)u(q[W].object),delete q[W];delete I[H]}delete l[U.id]},releaseStatesOfProgram:function(U){for(let I in l){let H=l[I];if(H[U.id]===void 0)continue;let q=H[U.id];for(let W in q)u(q[W].object),delete q[W];delete H[U.id]}},initAttributes:b,enableAttribute:S,disableUnusedAttributes:E}}function vf(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,l){n.drawArrays(a,s,l),t.update(l,a,1)},this.renderInstances=function(s,l,c){if(c===0)return;let h,d;if(r)h=n,d="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",h===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](a,s,l,c),t.update(l,a,c)},this.renderMultiDraw=function(s,l,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c;d++)this.render(s[d],l[d]);else{h.multiDrawArraysWEBGL(a,s,0,l,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p];t.update(d,a,1)}}}function yf(n,e,t){let i;function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",l=r(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),b=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,v=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:f,maxAttributes:b,maxVertexUniforms:S,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:_&&v,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function xf(n){let e=this,t=null,i=0,r=!1,a=!1,s=new In,l=new Pt,c={value:null,needsUpdate:!1};function h(d,p,u,f){let b=d!==null?d.length:0,S=null;if(b!==0){if(S=c.value,f!==!0||S===null){let m=u+4*b,E=p.matrixWorldInverse;l.getNormalMatrix(E),(S===null||S.length<m)&&(S=new Float32Array(m));for(let _=0,v=u;_!==b;++_,v+=4)s.copy(d[_]).applyMatrix4(E,l),s.normal.toArray(S,v),S[v+3]=s.constant}c.value=S,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,S}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||r;return r=p,i=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,b=d.clipIntersection,S=d.clipShadows,m=n.get(d);if(!r||f===null||f.length===0||a&&!S)a?h(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let E=a?0:i,_=4*E,v=m.clippingState||null;c.value=v,v=h(f,p,_,u);for(let P=0;P!==_;++P)v[P]=t[P];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}}}function _f(n){let e=new WeakMap;function t(r,a){return a===vc?r.mapping=sa:a===yc&&(r.mapping=oa),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===vc||a===yc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let l=new Ac(s.height/2);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ga=class extends os{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,s=a+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$d=[.125,.215,.35,.446,.526,.582],Ya=20,tc=new ga,eu=new Ye,ic=null,nc=0,rc=0,ur=(1+Math.sqrt(5))/2,Zr=1/ur,tu=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,ur,Zr),new N(0,ur,-Zr),new N(Zr,0,ur),new N(-Zr,0,ur),new N(ur,Zr,0),new N(-ur,Zr,0)],va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){ic=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,nc,rc),e.scissorTest=!1,io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sa||e.mapping===oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:sn,format:mn,colorSpace:Dn,depthBuffer:!1},r=iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let l=[],c=[],h=[],d=s,p=s-4+1+$d.length;for(let u=0;u<p;u++){let f=Math.pow(2,d);c.push(f);let b=1/f;u>s-4?b=$d[u-s+4-1]:u===0&&(b=0),h.push(b);let S=1/(f-2),m=-S,E=1+S,_=[m,m,E,m,E,E,m,m,E,E,m,E],v=6,P=6,U=3,I=2,H=1,q=new Float32Array(U*P*v),W=new Float32Array(I*P*v),Q=new Float32Array(H*P*v);for(let V=0;V<v;V++){let re=V%3*2/3-1,fe=V>2?0:-1,Le=[re,fe,0,re+2/3,fe,0,re+2/3,fe+1,0,re,fe,0,re+2/3,fe+1,0,re,fe+1,0];q.set(Le,U*P*V),W.set(_,I*P*V);let ze=[V,V,V,V,V,V];Q.set(ze,H*P*V)}let ue=new vt;ue.setAttribute("position",new et(q,U)),ue.setAttribute("uv",new et(W,I)),ue.setAttribute("faceIndex",new et(Q,H)),l.push(ue),d>4&&d--}return{lodPlanes:l,sizeLods:c,sigmas:h}})(a)),this._blurMaterial=(function(s,l,c){let h=new Float32Array(Ya),d=new N(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Ya,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:d}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,i,r){let a=new bi(90,1,t,i),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(eu),c.toneMapping=Jn,c.autoClear=!1;let p=new ri({name:"PMREM.Background",side:Ei,depthWrite:!1,depthTest:!1}),u=new gt(new Wi,p),f=!1,b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,f=!0):(p.color.copy(eu),f=!0);for(let S=0;S<6;S++){let m=S%3;m===0?(a.up.set(0,s[S],0),a.lookAt(l[S],0,0)):m===1?(a.up.set(0,0,s[S]),a.lookAt(0,l[S],0)):(a.up.set(0,s[S],0),a.lookAt(0,0,l[S]));let E=this._cubeSize;io(r,m*E,S>2?E:0,E,E),c.setRenderTarget(r),f&&c.render(u,a),c.render(e,a)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===sa||e.mapping===oa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new gt(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let l=this._cubeSize;io(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,tc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=tu[(r-1)%tu.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,l){let c=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=new gt(this._lodPlanes[r],h),p=h.uniforms,u=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,b=a/f,S=isFinite(a)?1+Math.floor(3*b):Ya;S>Ya&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to 20`);let m=[],E=0;for(let P=0;P<Ya;++P){let U=P/b,I=Math.exp(-U*U/2);m.push(I),P===0?E+=I:P<S&&(E+=2*I)}for(let P=0;P<m.length;P++)m[P]=m[P]/E;p.envMap.value=e.texture,p.samples.value=S,p.weights.value=m,p.latitudinal.value=s==="latitudinal",l&&(p.poleAxis.value=l);let{_lodMax:_}=this;p.dTheta.value=f,p.mipInt.value=_-i;let v=this._sizeLods[r];io(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(d,tc)}};function iu(n,e,t){let i=new Ui(n,e,t);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function nu(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ru(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function bf(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===vc||a===yc,l=a===sa||a===oa;if(s||l){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new va(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(s&&c&&c.height>0||l&&c&&(function(h){let d=0,p=6;for(let u=0;u<p;u++)h[u]!==void 0&&d++;return d===p})(c)){t===null&&(t=new va(n));let h=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",i),h.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Mf(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Sf(n,e,t,i){let r={},a=new WeakMap;function s(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let u=h.morphAttributes[p];for(let f=0,b=u.length;f<b;f++)e.remove(u[f])}h.removeEventListener("dispose",s),delete r[h.id];let d=a.get(h);d&&(e.remove(d),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(c){let h=[],d=c.index,p=c.attributes.position,u=0;if(d!==null){let S=d.array;u=d.version;for(let m=0,E=S.length;m<E;m+=3){let _=S[m+0],v=S[m+1],P=S[m+2];h.push(_,v,v,P,P,_)}}else{if(p===void 0)return;{let S=p.array;u=p.version;for(let m=0,E=S.length/3-1;m<E;m+=3){let _=m+0,v=m+1,P=m+2;h.push(_,v,v,P,P,_)}}}let f=new($u(h)?Lo:Po)(h,1);f.version=u;let b=a.get(c);b&&e.remove(b),a.set(c,f)}return{get:function(c,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h},update:function(c){let h=c.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let p in d){let u=d[p];for(let f=0,b=u.length;f<b;f++)e.update(u[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let h=a.get(c);if(h){let d=c.index;d!==null&&h.version<d.version&&l(c)}else l(c);return a.get(c)}}}function Ef(n,e,t,i){let r=i.isWebGL2,a,s,l;this.setMode=function(c){a=c},this.setIndex=function(c){s=c.type,l=c.bytesPerElement},this.render=function(c,h){n.drawElements(a,h,s,c*l),t.update(h,a,1)},this.renderInstances=function(c,h,d){if(d===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,h,s,c*l,d),t.update(h,a,d)},this.renderMultiDraw=function(c,h,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d;u++)this.render(c[u]/l,h[u]);else{p.multiDrawElementsWEBGL(a,h,0,s,c,0,d);let u=0;for(let f=0;f<d;f++)u+=h[f];t.update(u,a,1)}}}function wf(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Tf(n,e){return n[0]-e[0]}function Af(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Rf(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new Ft,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,h,d){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=u!==void 0?u.length:0,b=a.get(h);if(b===void 0||b.count!==f){let re=function(){ue.dispose(),a.delete(h),h.removeEventListener("dispose",re)};b!==void 0&&b.texture.dispose();let E=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],H=0;E===!0&&(H=1),_===!0&&(H=2),v===!0&&(H=3);let q=h.attributes.position.count*H,W=1;q>e.maxTextureSize&&(W=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);let Q=new Float32Array(q*W*4*f),ue=new Ro(Q,q,W,f);ue.type=qn,ue.needsUpdate=!0;let V=4*H;for(let fe=0;fe<f;fe++){let Le=P[fe],ze=U[fe],Ee=I[fe],_e=q*W*4*fe;for(let Re=0;Re<Le.count;Re++){let se=Re*V;E===!0&&(s.fromBufferAttribute(Le,Re),Q[_e+se+0]=s.x,Q[_e+se+1]=s.y,Q[_e+se+2]=s.z,Q[_e+se+3]=0),_===!0&&(s.fromBufferAttribute(ze,Re),Q[_e+se+4]=s.x,Q[_e+se+5]=s.y,Q[_e+se+6]=s.z,Q[_e+se+7]=0),v===!0&&(s.fromBufferAttribute(Ee,Re),Q[_e+se+8]=s.x,Q[_e+se+9]=s.y,Q[_e+se+10]=s.z,Q[_e+se+11]=Ee.itemSize===4?s.w:1)}}b={count:f,texture:ue,size:new Ne(q,W)},a.set(h,b),h.addEventListener("dispose",re)}let S=0;for(let E=0;E<p.length;E++)S+=p[E];let m=h.morphTargetsRelative?1:1-S;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",p),d.getUniforms().setValue(n,"morphTargetsTexture",b.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",b.size)}else{let u=p===void 0?0:p.length,f=i[h.id];if(f===void 0||f.length!==u){f=[];for(let _=0;_<u;_++)f[_]=[_,0];i[h.id]=f}for(let _=0;_<u;_++){let v=f[_];v[0]=_,v[1]=p[_]}f.sort(Af);for(let _=0;_<8;_++)_<u&&f[_][1]?(l[_][0]=f[_][0],l[_][1]=f[_][1]):(l[_][0]=Number.MAX_SAFE_INTEGER,l[_][1]=0);l.sort(Tf);let b=h.morphAttributes.position,S=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=l[_],P=v[0],U=v[1];P!==Number.MAX_SAFE_INTEGER&&U?(b&&h.getAttribute("morphTarget"+_)!==b[P]&&h.setAttribute("morphTarget"+_,b[P]),S&&h.getAttribute("morphNormal"+_)!==S[P]&&h.setAttribute("morphNormal"+_,S[P]),r[_]=U,m+=U):(b&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),S&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),r[_]=0)}let E=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",E),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function Cf(n,e,t,i){let r=new WeakMap;function a(s){let l=s.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(s){let l=i.render.frame,c=s.geometry,h=e.get(s,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==l&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,l))),s.isSkinnedMesh){let d=s.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h},dispose:function(){r=new WeakMap}}}var Uo=class extends Oi{constructor(e,t,i,r,a,s,l,c,h,d){if((d=d!==void 0?d:yr)!==yr&&d!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===yr&&(i=Yn),i===void 0&&d===ca&&(i=vr),super(null,r,a,s,l,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Ii,this.minFilter=c!==void 0?c:Ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},np=new Oi,rp=new Uo(1,1);rp.compareFunction=515;var ap=new Ro,sp=new wc,op=new Io,au=[],su=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=au[r];if(a===void 0&&(a=new Float32Array(r),au[r]=a),e!==0){i.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,n[s].toArray(a,l)}return a}function hi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function di(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jo(n,e){let t=su[e];t===void 0&&(t=new Int32Array(e),su[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Pf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;n.uniform2fv(this.addr,e),di(t,e)}}function If(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hi(t,e))return;n.uniform3fv(this.addr,e),di(t,e)}}function Uf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;n.uniform4fv(this.addr,e),di(t,e)}}function Df(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),di(t,e)}else{if(hi(t,i))return;cu.set(i),n.uniformMatrix2fv(this.addr,!1,cu),di(t,i)}}function Of(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),di(t,e)}else{if(hi(t,i))return;lu.set(i),n.uniformMatrix3fv(this.addr,!1,lu),di(t,i)}}function Nf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),di(t,e)}else{if(hi(t,i))return;ou.set(i),n.uniformMatrix4fv(this.addr,!1,ou),di(t,i)}}function Bf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ff(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;n.uniform2iv(this.addr,e),di(t,e)}}function Hf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;n.uniform3iv(this.addr,e),di(t,e)}}function zf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;n.uniform4iv(this.addr,e),di(t,e)}}function kf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;n.uniform2uiv(this.addr,e),di(t,e)}}function Vf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;n.uniform3uiv(this.addr,e),di(t,e)}}function Wf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;n.uniform4uiv(this.addr,e),di(t,e)}}function Xf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?rp:np;t.setTexture2D(e||a,r)}function jf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sp,r)}function Yf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||op,r)}function qf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ap,r)}function Zf(n,e){n.uniform1fv(this.addr,e)}function Jf(n,e){let t=Ta(e,this.size,2);n.uniform2fv(this.addr,t)}function Kf(n,e){let t=Ta(e,this.size,3);n.uniform3fv(this.addr,t)}function Qf(n,e){let t=Ta(e,this.size,4);n.uniform4fv(this.addr,t)}function $f(n,e){let t=Ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e0(n,e){let t=Ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t0(n,e){let t=Ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function i0(n,e){n.uniform1iv(this.addr,e)}function n0(n,e){n.uniform2iv(this.addr,e)}function r0(n,e){n.uniform3iv(this.addr,e)}function a0(n,e){n.uniform4iv(this.addr,e)}function s0(n,e){n.uniform1uiv(this.addr,e)}function o0(n,e){n.uniform2uiv(this.addr,e)}function l0(n,e){n.uniform3uiv(this.addr,e)}function c0(n,e){n.uniform4uiv(this.addr,e)}function h0(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);hi(i,a)||(n.uniform1iv(this.addr,a),di(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||np,a[s])}function d0(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);hi(i,a)||(n.uniform1iv(this.addr,a),di(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||sp,a[s])}function u0(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);hi(i,a)||(n.uniform1iv(this.addr,a),di(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||op,a[s])}function p0(n,e,t){let i=this.cache,r=e.length,a=Jo(t,r);hi(i,a)||(n.uniform1iv(this.addr,a),di(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||ap,a[s])}var Rc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Pf;case 35664:return Lf;case 35665:return If;case 35666:return Uf;case 35674:return Df;case 35675:return Of;case 35676:return Nf;case 5124:case 35670:return Bf;case 35667:case 35671:return Ff;case 35668:case 35672:return Hf;case 35669:case 35673:return zf;case 5125:return kf;case 36294:return Gf;case 36295:return Vf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return qf}})(t.type)}},Cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Zf;case 35664:return Jf;case 35665:return Kf;case 35666:return Qf;case 35674:return $f;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return i0;case 35667:case 35671:return n0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return s0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return p0}})(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],i)}}},ac=/(\w+)(\])?(\[|\.)?/g;function hu(n,e){n.seq.push(e),n.map[e.id]=e}function f0(n,e,t){let i=n.name,r=i.length;for(ac.lastIndex=0;;){let a=ac.exec(i),s=ac.lastIndex,l=a[1],c=a[2]==="]",h=a[3];if(c&&(l|=0),h===void 0||h==="["&&s+2===r){hu(t,h===void 0?new Rc(l,n,e):new Cc(l,n,e));break}{let d=t.map[l];d===void 0&&(d=new Pc(l),hu(t,d)),t=d}}}var aa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);f0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function du(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var m0=37297,g0=0;function uu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(l,c){let h=l.split(`
`),d=[],p=Math.max(c-6,0),u=Math.min(c+6,h.length);for(let f=p;f<u;f++){let b=f+1;d.push(`${b===c?">":" "} ${b}: ${h[f]}`)}return d.join(`
`)})(n.getShaderSource(e),s)}return r}function v0(n,e){let t=(function(i){let r=Wt.getPrimaries(Wt.workingColorSpace),a=Wt.getPrimaries(i),s;switch(r===a?s="":r===Mo&&a===bo?s="LinearDisplayP3ToLinearSRGB":r===bo&&a===Mo&&(s="LinearSRGBToLinearDisplayP3"),i){case Dn:case Zo:return[s,"LinearTransferOETF"];case qt:case bh:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function y0(n,e){let t;switch(e){case Wp:t="Linear";break;case xh:t="Reinhard";break;case Xp:t="OptimizedCineon";break;case jp:t="ACESFilmic";break;case qp:t="AgX";break;case Yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Jr(n){return n!==""}function pu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(x0,b0)}var _0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function b0(n,e){let t=wt[e];if(t===void 0){let i=_0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Lc(t)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(n){return n.replace(M0,S0)}function S0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function gu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,c=(function(V){let re="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===ku?re="SHADOWMAP_TYPE_PCF":V.shadowMapType===kp?re="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===Ln&&(re="SHADOWMAP_TYPE_VSM"),re})(t),h=(function(V){let re="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case sa:case oa:re="ENVMAP_TYPE_CUBE";break;case qo:re="ENVMAP_TYPE_CUBE_UV"}return re})(t),d=(function(V){let re="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===oa&&(re="ENVMAP_MODE_REFRACTION"),re})(t),p=(function(V){let re="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case Vu:re="ENVMAP_BLENDING_MULTIPLY";break;case Gp:re="ENVMAP_BLENDING_MIX";break;case Vp:re="ENVMAP_BLENDING_ADD"}return re})(t),u=(function(V){let re=V.envMapCubeUVHeight;if(re===null)return null;let fe=Math.log2(re)-2,Le=1/re;return{texelWidth:1/(3*Math.max(Math.pow(2,fe),112)),texelHeight:Le,maxMip:fe}})(t),f=t.isWebGL2?"":(function(V){return[V.extensionDerivatives||V.envMapCubeUVHeight||V.bumpMap||V.normalMapTangentSpace||V.clearcoatNormalMap||V.flatShading||V.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(V.extensionFragDepth||V.logarithmicDepthBuffer)&&V.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",V.extensionDrawBuffers&&V.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(V.extensionShaderTextureLOD||V.envMap||V.transmission)&&V.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Jr).join(`
`)})(t),b=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Jr).join(`
`)})(t),S=(function(V){let re=[];for(let fe in V){let Le=V[fe];Le!==!1&&re.push("#define "+fe+" "+Le)}return re.join(`
`)})(a),m=r.createProgram(),E,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Jr).join(`
`),E.length>0&&(E+=`
`),_=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Jr).join(`
`),_.length>0&&(_+=`
`)):(E=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),_=[f,gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?wt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,v0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),s=Lc(s),s=pu(s,t),s=fu(s,t),l=Lc(l),l=pu(l,t),l=fu(l,t),s=mu(s),l=mu(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,E=[b,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let P=v+E+s,U=v+_+l,I=du(r,r.VERTEX_SHADER,P),H=du(r,r.FRAGMENT_SHADER,U);function q(V){if(n.debug.checkShaderErrors){let re=r.getProgramInfoLog(m).trim(),fe=r.getShaderInfoLog(I).trim(),Le=r.getShaderInfoLog(H).trim(),ze=!0,Ee=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(ze=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,I,H);else{let _e=uu(r,I,"vertex"),Re=uu(r,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+_e+`
`+Re)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):fe!==""&&Le!==""||(Ee=!1);Ee&&(V.diagnostics={runnable:ze,programLog:re,vertexShader:{log:fe,prefix:E},fragmentShader:{log:Le,prefix:_}})}r.deleteShader(I),r.deleteShader(H),W=new aa(r,m),Q=(function(re,fe){let Le={},ze=re.getProgramParameter(fe,re.ACTIVE_ATTRIBUTES);for(let Ee=0;Ee<ze;Ee++){let _e=re.getActiveAttrib(fe,Ee),Re=_e.name,se=1;_e.type===re.FLOAT_MAT2&&(se=2),_e.type===re.FLOAT_MAT3&&(se=3),_e.type===re.FLOAT_MAT4&&(se=4),Le[Re]={type:_e.type,location:re.getAttribLocation(fe,Re),locationSize:se}}return Le})(r,m)}let W,Q;r.attachShader(m,I),r.attachShader(m,H),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return W===void 0&&q(this),W},this.getAttributes=function(){return Q===void 0&&q(this),Q};let ue=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ue===!1&&(ue=r.getProgramParameter(m,m0)),ue},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=H,this}var w0=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uc(e),t.set(e,i)),i}},Uc=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function T0(n,e,t,i,r,a,s){let l=new Co,c=new Ic,h=[],d=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,E,_,v,P){let U=v.fog,I=P.geometry,H=m.isMeshStandardMaterial?v.environment:null,q=(m.isMeshStandardMaterial?t:e).get(m.envMap||H),W=q&&q.mapping===qo?q.image.height:null,Q=b[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let ue=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=ue!==void 0?ue.length:0,re,fe,Le,ze,Ee=0;if(I.morphAttributes.position!==void 0&&(Ee=1),I.morphAttributes.normal!==void 0&&(Ee=2),I.morphAttributes.color!==void 0&&(Ee=3),Q){let fi=fn[Q];re=fi.vertexShader,fe=fi.fragmentShader}else re=m.vertexShader,fe=m.fragmentShader,c.update(m),Le=c.getVertexShaderID(m),ze=c.getFragmentShaderID(m);let _e=n.getRenderTarget(),Re=P.isInstancedMesh===!0,se=P.isBatchedMesh===!0,ve=!!m.map,We=!!m.matcap,F=!!q,B=!!m.aoMap,Y=!!m.lightMap,me=!!m.bumpMap,X=!!m.normalMap,ge=!!m.displacementMap,Z=!!m.emissiveMap,K=!!m.metalnessMap,pe=!!m.roughnessMap,we=m.anisotropy>0,Ae=m.clearcoat>0,O=m.iridescence>0,Te=m.sheen>0,oe=m.transmission>0,ce=we&&!!m.anisotropyMap,Be=Ae&&!!m.clearcoatMap,qe=Ae&&!!m.clearcoatNormalMap,Xe=Ae&&!!m.clearcoatRoughnessMap,je=O&&!!m.iridescenceMap,ct=O&&!!m.iridescenceThicknessMap,it=Te&&!!m.sheenColorMap,tt=Te&&!!m.sheenRoughnessMap,yt=!!m.specularMap,jt=!!m.specularColorMap,nt=!!m.specularIntensityMap,Mt=oe&&!!m.transmissionMap,xt=oe&&!!m.thicknessMap,Nn=!!m.gradientMap,pi=!!m.alphaMap,ir=m.alphaTest>0,Ti=!!m.alphaHash,xi=!!m.extensions,Mn=!!I.attributes.uv1,be=!!I.attributes.uv2,nr=!!I.attributes.uv3,Bn=Jn;return m.toneMapped&&(_e!==null&&_e.isXRRenderTarget!==!0||(Bn=n.toneMapping)),{isWebGL2:d,shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:re,fragmentShader:fe,defines:m.defines,customVertexShaderID:Le,customFragmentShaderID:ze,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:se,instancing:Re,instancingColor:Re&&P.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Dn,map:ve,matcap:We,envMap:F,envMapMode:F&&q.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:Y,bumpMap:me,normalMap:X,displacementMap:u&&ge,emissiveMap:Z,normalMapObjectSpace:X&&m.normalMapType===1,normalMapTangentSpace:X&&m.normalMapType===0,metalnessMap:K,roughnessMap:pe,anisotropy:we,anisotropyMap:ce,clearcoat:Ae,clearcoatMap:Be,clearcoatNormalMap:qe,clearcoatRoughnessMap:Xe,iridescence:O,iridescenceMap:je,iridescenceThicknessMap:ct,sheen:Te,sheenColorMap:it,sheenRoughnessMap:tt,specularMap:yt,specularColorMap:jt,specularIntensityMap:nt,transmission:oe,transmissionMap:Mt,thicknessMap:xt,gradientMap:Nn,opaque:m.transparent===!1&&m.blending===1,alphaMap:pi,alphaTest:ir,alphaHash:Ti,combine:m.combine,mapUv:ve&&S(m.map.channel),aoMapUv:B&&S(m.aoMap.channel),lightMapUv:Y&&S(m.lightMap.channel),bumpMapUv:me&&S(m.bumpMap.channel),normalMapUv:X&&S(m.normalMap.channel),displacementMapUv:ge&&S(m.displacementMap.channel),emissiveMapUv:Z&&S(m.emissiveMap.channel),metalnessMapUv:K&&S(m.metalnessMap.channel),roughnessMapUv:pe&&S(m.roughnessMap.channel),anisotropyMapUv:ce&&S(m.anisotropyMap.channel),clearcoatMapUv:Be&&S(m.clearcoatMap.channel),clearcoatNormalMapUv:qe&&S(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&S(m.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&S(m.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&S(m.iridescenceThicknessMap.channel),sheenColorMapUv:it&&S(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&S(m.sheenRoughnessMap.channel),specularMapUv:yt&&S(m.specularMap.channel),specularColorMapUv:jt&&S(m.specularColorMap.channel),specularIntensityMapUv:nt&&S(m.specularIntensityMap.channel),transmissionMapUv:Mt&&S(m.transmissionMap.channel),thicknessMapUv:xt&&S(m.thicknessMap.channel),alphaMapUv:pi&&S(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(X||we),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Mn,vertexUv2s:be,vertexUv3s:nr,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(ve||pi),fog:!!U,useFog:m.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:P.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Ee,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bn,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ve&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===Kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Ei,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:xi&&m.extensions.derivatives===!0,extensionFragDepth:xi&&m.extensions.fragDepth===!0,extensionDrawBuffers:xi&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:xi&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xi&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)E.push(_),E.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)})(E,m),(function(_,v){l.disableAll(),v.isWebGL2&&l.enable(0),v.supportsVertexTextures&&l.enable(1),v.instancing&&l.enable(2),v.instancingColor&&l.enable(3),v.matcap&&l.enable(4),v.envMap&&l.enable(5),v.normalMapObjectSpace&&l.enable(6),v.normalMapTangentSpace&&l.enable(7),v.clearcoat&&l.enable(8),v.iridescence&&l.enable(9),v.alphaTest&&l.enable(10),v.vertexColors&&l.enable(11),v.vertexAlphas&&l.enable(12),v.vertexUv1s&&l.enable(13),v.vertexUv2s&&l.enable(14),v.vertexUv3s&&l.enable(15),v.vertexTangents&&l.enable(16),v.anisotropy&&l.enable(17),v.alphaHash&&l.enable(18),v.batching&&l.enable(19),_.push(l.mask),l.disableAll(),v.fog&&l.enable(0),v.useFog&&l.enable(1),v.flatShading&&l.enable(2),v.logarithmicDepthBuffer&&l.enable(3),v.skinning&&l.enable(4),v.morphTargets&&l.enable(5),v.morphNormals&&l.enable(6),v.morphColors&&l.enable(7),v.premultipliedAlpha&&l.enable(8),v.shadowMapEnabled&&l.enable(9),v.useLegacyLights&&l.enable(10),v.doubleSided&&l.enable(11),v.flipSided&&l.enable(12),v.useDepthPacking&&l.enable(13),v.dithering&&l.enable(14),v.transmission&&l.enable(15),v.sheen&&l.enable(16),v.opaque&&l.enable(17),v.pointsUvs&&l.enable(18),v.decodeVideoTexture&&l.enable(19),_.push(l.mask)})(E,m),E.push(n.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()},getUniforms:function(m){let E=b[m.type],_;if(E){let v=fn[E];_=wa.clone(v.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,E){let _;for(let v=0,P=h.length;v<P;v++){let U=h[v];if(U.cacheKey===E){_=U,++_.usedTimes;break}}return _===void 0&&(_=new E0(n,E,m,a),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let E=h.indexOf(m);h[E]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function A0(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function R0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yu(){let n=[],e=0,t=[],i=[],r=[];function a(s,l,c,h,d,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:l,material:c,groupOrder:h,renderOrder:s.renderOrder,z:d,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=l,u.material=c,u.groupOrder=h,u.renderOrder=s.renderOrder,u.z=d,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,l,c,h,d,p){let u=a(s,l,c,h,d,p);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,l,c,h,d,p){let u=a(s,l,c,h,d,p);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,l=n.length;s<l;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,l){t.length>1&&t.sort(s||R0),i.length>1&&i.sort(l||vu),r.length>1&&r.sort(l||vu)}}}function C0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new yu,n.set(e,[r])):t>=i.length?(r=new yu,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function P0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ye};break;case"SpotLight":t={position:new N,direction:new N,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new N,halfWidth:new N,halfHeight:new N}}return n[e.id]=t,t}}}var L0=0;function I0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U0(n,e){let t=new P0,i=(function(){let c={};return{get:function(h){if(c[h.id]!==void 0)return c[h.id];let d;switch(h.type){case"DirectionalLight":case"SpotLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3}}return c[h.id]=d,d}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new N);let a=new N,s=new Tt,l=new Tt;return{setup:function(c,h){let d=0,p=0,u=0;for(let Q=0;Q<9;Q++)r.probe[Q].set(0,0,0);let f=0,b=0,S=0,m=0,E=0,_=0,v=0,P=0,U=0,I=0,H=0;c.sort(I0);let q=h===!0?Math.PI:1;for(let Q=0,ue=c.length;Q<ue;Q++){let V=c[Q],re=V.color,fe=V.intensity,Le=V.distance,ze=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)d+=re.r*fe*q,p+=re.g*fe*q,u+=re.b*fe*q;else if(V.isLightProbe){for(let Ee=0;Ee<9;Ee++)r.probe[Ee].addScaledVector(V.sh.coefficients[Ee],fe);H++}else if(V.isDirectionalLight){let Ee=t.get(V);if(Ee.color.copy(V.color).multiplyScalar(V.intensity*q),V.castShadow){let _e=V.shadow,Re=i.get(V);Re.shadowBias=_e.bias,Re.shadowNormalBias=_e.normalBias,Re.shadowRadius=_e.radius,Re.shadowMapSize=_e.mapSize,r.directionalShadow[f]=Re,r.directionalShadowMap[f]=ze,r.directionalShadowMatrix[f]=V.shadow.matrix,_++}r.directional[f]=Ee,f++}else if(V.isSpotLight){let Ee=t.get(V);Ee.position.setFromMatrixPosition(V.matrixWorld),Ee.color.copy(re).multiplyScalar(fe*q),Ee.distance=Le,Ee.coneCos=Math.cos(V.angle),Ee.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Ee.decay=V.decay,r.spot[S]=Ee;let _e=V.shadow;if(V.map&&(r.spotLightMap[U]=V.map,U++,_e.updateMatrices(V),V.castShadow&&I++),r.spotLightMatrix[S]=_e.matrix,V.castShadow){let Re=i.get(V);Re.shadowBias=_e.bias,Re.shadowNormalBias=_e.normalBias,Re.shadowRadius=_e.radius,Re.shadowMapSize=_e.mapSize,r.spotShadow[S]=Re,r.spotShadowMap[S]=ze,P++}S++}else if(V.isRectAreaLight){let Ee=t.get(V);Ee.color.copy(re).multiplyScalar(fe),Ee.halfWidth.set(.5*V.width,0,0),Ee.halfHeight.set(0,.5*V.height,0),r.rectArea[m]=Ee,m++}else if(V.isPointLight){let Ee=t.get(V);if(Ee.color.copy(V.color).multiplyScalar(V.intensity*q),Ee.distance=V.distance,Ee.decay=V.decay,V.castShadow){let _e=V.shadow,Re=i.get(V);Re.shadowBias=_e.bias,Re.shadowNormalBias=_e.normalBias,Re.shadowRadius=_e.radius,Re.shadowMapSize=_e.mapSize,Re.shadowCameraNear=_e.camera.near,Re.shadowCameraFar=_e.camera.far,r.pointShadow[b]=Re,r.pointShadowMap[b]=ze,r.pointShadowMatrix[b]=V.shadow.matrix,v++}r.point[b]=Ee,b++}else if(V.isHemisphereLight){let Ee=t.get(V);Ee.skyColor.copy(V.color).multiplyScalar(fe*q),Ee.groundColor.copy(V.groundColor).multiplyScalar(fe*q),r.hemi[E]=Ee,E++}}m>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ze.LTC_FLOAT_1,r.rectAreaLTC2=Ze.LTC_FLOAT_2):(r.rectAreaLTC1=Ze.LTC_HALF_1,r.rectAreaLTC2=Ze.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ze.LTC_FLOAT_1,r.rectAreaLTC2=Ze.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ze.LTC_HALF_1,r.rectAreaLTC2=Ze.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=u;let W=r.hash;W.directionalLength===f&&W.pointLength===b&&W.spotLength===S&&W.rectAreaLength===m&&W.hemiLength===E&&W.numDirectionalShadows===_&&W.numPointShadows===v&&W.numSpotShadows===P&&W.numSpotMaps===U&&W.numLightProbes===H||(r.directional.length=f,r.spot.length=S,r.rectArea.length=m,r.point.length=b,r.hemi.length=E,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=_,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=P+U-I,r.spotLightMap.length=U,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=H,W.directionalLength=f,W.pointLength=b,W.spotLength=S,W.rectAreaLength=m,W.hemiLength=E,W.numDirectionalShadows=_,W.numPointShadows=v,W.numSpotShadows=P,W.numSpotMaps=U,W.numLightProbes=H,r.version=L0++)},setupView:function(c,h){let d=0,p=0,u=0,f=0,b=0,S=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let _=c[m];if(_.isDirectionalLight){let v=r.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(S),d++}else if(_.isSpotLight){let v=r.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(S),v.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(S),u++}else if(_.isRectAreaLight){let v=r.rectArea[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(S),l.identity(),s.copy(_.matrixWorld),s.premultiply(S),l.extractRotation(s),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(l),v.halfHeight.applyMatrix4(l),f++}else if(_.isPointLight){let v=r.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(S),p++}else if(_.isHemisphereLight){let v=r.hemi[b];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(S),b++}}},state:r}}function xu(n,e){let t=new U0(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function D0(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new xu(n,e),t.set(i,[s])):r>=a.length?(s=new xu(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Dc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function O0(n,e,t){let i=new ma,r=new Ne,a=new Ne,s=new Ft,l=new Dc({depthPacking:3201}),c=new Oc,h={},d=t.maxTextureSize,p={[Qn]:Ei,[Ei]:Qn,2:2},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let b=new vt;b.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new gt(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let E=this.type;function _(I,H){let q=e.update(S);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ui(r.x,r.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(H,null,q,u,S,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(H,null,q,f,S,null)}function v(I,H,q,W){let Q=null,ue=q.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(ue!==void 0)Q=ue;else if(Q=q.isPointLight===!0?c:l,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){let V=Q.uuid,re=H.uuid,fe=h[V];fe===void 0&&(fe={},h[V]=fe);let Le=fe[re];Le===void 0&&(Le=Q.clone(),fe[re]=Le,H.addEventListener("dispose",U)),Q=Le}return Q.visible=H.visible,Q.wireframe=H.wireframe,Q.side=W===Ln?H.shadowSide!==null?H.shadowSide:H.side:H.shadowSide!==null?H.shadowSide:p[H.side],Q.alphaMap=H.alphaMap,Q.alphaTest=H.alphaTest,Q.map=H.map,Q.clipShadows=H.clipShadows,Q.clippingPlanes=H.clippingPlanes,Q.clipIntersection=H.clipIntersection,Q.displacementMap=H.displacementMap,Q.displacementScale=H.displacementScale,Q.displacementBias=H.displacementBias,Q.wireframeLinewidth=H.wireframeLinewidth,Q.linewidth=H.linewidth,q.isPointLight===!0&&Q.isMeshDistanceMaterial===!0&&(n.properties.get(Q).light=q),Q}function P(I,H,q,W,Q){if(I.visible===!1)return;if(I.layers.test(H.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Q===Ln)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld);let V=e.update(I),re=I.material;if(Array.isArray(re)){let fe=V.groups;for(let Le=0,ze=fe.length;Le<ze;Le++){let Ee=fe[Le],_e=re[Ee.materialIndex];if(_e&&_e.visible){let Re=v(I,_e,W,Q);I.onBeforeShadow(n,I,H,q,V,Re,Ee),n.renderBufferDirect(q,null,V,Re,I,Ee),I.onAfterShadow(n,I,H,q,V,Re,Ee)}}}else if(re.visible){let fe=v(I,re,W,Q);I.onBeforeShadow(n,I,H,q,V,fe,null),n.renderBufferDirect(q,null,V,fe,I,null),I.onAfterShadow(n,I,H,q,V,fe,null)}}let ue=I.children;for(let V=0,re=ue.length;V<re;V++)P(ue[V],H,q,W,Q)}function U(I){I.target.removeEventListener("dispose",U);for(let H in h){let q=h[H],W=I.target.uuid;W in q&&(q[W].dispose(),delete q[W])}}this.render=function(I,H,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let W=n.getRenderTarget(),Q=n.getActiveCubeFace(),ue=n.getActiveMipmapLevel(),V=n.state;V.setBlending(0),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let re=E!==Ln&&this.type===Ln,fe=E===Ln&&this.type!==Ln;for(let Le=0,ze=I.length;Le<ze;Le++){let Ee=I[Le],_e=Ee.shadow;if(_e===void 0){console.warn("THREE.WebGLShadowMap:",Ee,"has no shadow.");continue}if(_e.autoUpdate===!1&&_e.needsUpdate===!1)continue;r.copy(_e.mapSize);let Re=_e.getFrameExtents();if(r.multiply(Re),a.copy(_e.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/Re.x),r.x=a.x*Re.x,_e.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/Re.y),r.y=a.y*Re.y,_e.mapSize.y=a.y)),_e.map===null||re===!0||fe===!0){let ve=this.type!==Ln?{minFilter:Ii,magFilter:Ii}:{};_e.map!==null&&_e.map.dispose(),_e.map=new Ui(r.x,r.y,ve),_e.map.texture.name=Ee.name+".shadowMap",_e.camera.updateProjectionMatrix()}n.setRenderTarget(_e.map),n.clear();let se=_e.getViewportCount();for(let ve=0;ve<se;ve++){let We=_e.getViewport(ve);s.set(a.x*We.x,a.y*We.y,a.x*We.z,a.y*We.w),V.viewport(s),_e.updateMatrices(Ee,ve),i=_e.getFrustum(),P(H,q,_e.camera,Ee,this.type)}_e.isPointLightShadow!==!0&&this.type===Ln&&_(_e,q),_e.needsUpdate=!1}E=this.type,m.needsUpdate=!1,n.setRenderTarget(W,Q,ue)}}function N0(n,e,t){let i=t.isWebGL2,r=new function(){let O=!1,Te=new Ft,oe=null,ce=new Ft(0,0,0,0);return{setMask:function(Be){oe===Be||O||(n.colorMask(Be,Be,Be,Be),oe=Be)},setLocked:function(Be){O=Be},setClear:function(Be,qe,Xe,je,ct){ct===!0&&(Be*=je,qe*=je,Xe*=je),Te.set(Be,qe,Xe,je),ce.equals(Te)===!1&&(n.clearColor(Be,qe,Xe,je),ce.copy(Te))},reset:function(){O=!1,oe=null,ce.set(-1,0,0,0)}}},a=new function(){let O=!1,Te=null,oe=null,ce=null;return{setTest:function(Be){Be?me(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(Be){Te===Be||O||(n.depthMask(Be),Te=Be)},setFunc:function(Be){if(oe!==Be){switch(Be){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}oe=Be}},setLocked:function(Be){O=Be},setClear:function(Be){ce!==Be&&(n.clearDepth(Be),ce=Be)},reset:function(){O=!1,Te=null,oe=null,ce=null}}},s=new function(){let O=!1,Te=null,oe=null,ce=null,Be=null,qe=null,Xe=null,je=null,ct=null;return{setTest:function(it){O||(it?me(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(it){Te===it||O||(n.stencilMask(it),Te=it)},setFunc:function(it,tt,yt){oe===it&&ce===tt&&Be===yt||(n.stencilFunc(it,tt,yt),oe=it,ce=tt,Be=yt)},setOp:function(it,tt,yt){qe===it&&Xe===tt&&je===yt||(n.stencilOp(it,tt,yt),qe=it,Xe=tt,je=yt)},setLocked:function(it){O=it},setClear:function(it){ct!==it&&(n.clearStencil(it),ct=it)},reset:function(){O=!1,Te=null,oe=null,ce=null,Be=null,qe=null,Xe=null,je=null,ct=null}}},l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,u=[],f=null,b=!1,S=null,m=null,E=null,_=null,v=null,P=null,U=null,I=new Ye(0,0,0),H=0,q=!1,W=null,Q=null,ue=null,V=null,re=null,fe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Le=!1,ze=0,Ee=n.getParameter(n.VERSION);Ee.indexOf("WebGL")!==-1?(ze=parseFloat(/^WebGL (\d)/.exec(Ee)[1]),Le=ze>=1):Ee.indexOf("OpenGL ES")!==-1&&(ze=parseFloat(/^OpenGL ES (\d)/.exec(Ee)[1]),Le=ze>=2);let _e=null,Re={},se=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),We=new Ft().fromArray(se),F=new Ft().fromArray(ve);function B(O,Te,oe,ce){let Be=new Uint8Array(4),qe=n.createTexture();n.bindTexture(O,qe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<oe;Xe++)!i||O!==n.TEXTURE_3D&&O!==n.TEXTURE_2D_ARRAY?n.texImage2D(Te+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage3D(Te,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Be);return qe}let Y={};function me(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function X(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}Y[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Y[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),me(n.DEPTH_TEST),a.setFunc(3),pe(!1),we(1),me(n.CULL_FACE),K(0);let ge={[pr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)ge[103]=n.MIN,ge[104]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(ge[103]=O.MIN_EXT,ge[104]=O.MAX_EXT)}let Z={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[mc]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[gc]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function K(O,Te,oe,ce,Be,qe,Xe,je,ct,it){if(O!==0){if(b===!1&&(me(n.BLEND),b=!0),O===5)Be=Be||Te,qe=qe||oe,Xe=Xe||ce,Te===m&&Be===v||(n.blendEquationSeparate(ge[Te],ge[Be]),m=Te,v=Be),oe===E&&ce===_&&qe===P&&Xe===U||(n.blendFuncSeparate(Z[oe],Z[ce],Z[qe],Z[Xe]),E=oe,_=ce,P=qe,U=Xe),je.equals(I)!==!1&&ct===H||(n.blendColor(je.r,je.g,je.b,ct),I.copy(je),H=ct),S=O,q=!1;else if(O!==S||it!==q){if(m===pr&&v===pr||(n.blendEquation(n.FUNC_ADD),m=pr,v=pr),it)switch(O){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}else switch(O){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}E=null,_=null,P=null,U=null,I.set(0,0,0),H=0,S=O,q=it}}else b===!0&&(X(n.BLEND),b=!1)}function pe(O){W!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),W=O)}function we(O){O!==0?(me(n.CULL_FACE),O!==Q&&(O===1?n.cullFace(n.BACK):O===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),Q=O}function Ae(O,Te,oe){O?(me(n.POLYGON_OFFSET_FILL),V===Te&&re===oe||(n.polygonOffset(Te,oe),V=Te,re=oe)):X(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:me,disable:X,bindFramebuffer:function(O,Te){return d[O]!==Te&&(n.bindFramebuffer(O,Te),d[O]=Te,i&&(O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Te),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Te)),!0)},drawBuffers:function(O,Te){let oe=u,ce=!1;if(O)if(oe=p.get(Te),oe===void 0&&(oe=[],p.set(Te,oe)),O.isWebGLMultipleRenderTargets){let Be=O.texture;if(oe.length!==Be.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let qe=0,Xe=Be.length;qe<Xe;qe++)oe[qe]=n.COLOR_ATTACHMENT0+qe;oe.length=Be.length,ce=!0}}else oe[0]!==n.COLOR_ATTACHMENT0&&(oe[0]=n.COLOR_ATTACHMENT0,ce=!0);else oe[0]!==n.BACK&&(oe[0]=n.BACK,ce=!0);ce&&(t.isWebGL2?n.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))},useProgram:function(O){return f!==O&&(n.useProgram(O),f=O,!0)},setBlending:K,setMaterial:function(O,Te){O.side===2?X(n.CULL_FACE):me(n.CULL_FACE);let oe=O.side===Ei;Te&&(oe=!oe),pe(oe),O.blending===1&&O.transparent===!1?K(0):K(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ce=O.stencilWrite;s.setTest(ce),ce&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:we,setLineWidth:function(O){O!==ue&&(Le&&n.lineWidth(O),ue=O)},setPolygonOffset:Ae,setScissorTest:function(O){O?me(n.SCISSOR_TEST):X(n.SCISSOR_TEST)},activeTexture:function(O){O===void 0&&(O=n.TEXTURE0+fe-1),_e!==O&&(n.activeTexture(O),_e=O)},bindTexture:function(O,Te,oe){oe===void 0&&(oe=_e===null?n.TEXTURE0+fe-1:_e);let ce=Re[oe];ce===void 0&&(ce={type:void 0,texture:void 0},Re[oe]=ce),ce.type===O&&ce.texture===Te||(_e!==oe&&(n.activeTexture(oe),_e=oe),n.bindTexture(O,Te||Y[O]),ce.type=O,ce.texture=Te)},unbindTexture:function(){let O=Re[_e];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},updateUBOMapping:function(O,Te){let oe=c.get(Te);oe===void 0&&(oe=new WeakMap,c.set(Te,oe));let ce=oe.get(O);ce===void 0&&(ce=n.getUniformBlockIndex(Te,O.name),oe.set(O,ce))},uniformBlockBinding:function(O,Te){let oe=c.get(Te).get(O);l.get(Te)!==oe&&(n.uniformBlockBinding(Te,oe,O.__bindingPointIndex),l.set(Te,oe))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},scissor:function(O){We.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),We.copy(O))},viewport:function(O){F.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),F.copy(O))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},_e=null,Re={},d={},p=new WeakMap,u=[],f=null,b=!1,S=null,m=null,E=null,_=null,v=null,P=null,U=null,I=new Ye(0,0,0),H=0,q=!1,W=null,Q=null,ue=null,V=null,re=null,We.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function B0(n,e,t,i,r,a,s){let l=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(F,B){return f?new OffscreenCanvas(F,B):wo("canvas")}function S(F,B,Y,me){let X=1;if((F.width>me||F.height>me)&&(X=me/Math.max(F.width,F.height)),X<1||B===!0){if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let ge=B?Eo:Math.floor,Z=ge(X*F.width),K=ge(X*F.height);p===void 0&&(p=b(Z,K));let pe=Y?b(Z,K):p;return pe.width=Z,pe.height=K,pe.getContext("2d").drawImage(F,0,0,Z,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Z+"x"+K+")."),pe}return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F}return F}function m(F){return Sc(F.width)&&Sc(F.height)}function E(F,B){return F.generateMipmaps&&B&&F.minFilter!==Ii&&F.minFilter!==_i}function _(F){n.generateMipmap(F)}function v(F,B,Y,me,X=!1){if(l===!1)return B;if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ge=B;if(B===n.RED&&(Y===n.FLOAT&&(ge=n.R32F),Y===n.HALF_FLOAT&&(ge=n.R16F),Y===n.UNSIGNED_BYTE&&(ge=n.R8)),B===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ge=n.R8UI),Y===n.UNSIGNED_SHORT&&(ge=n.R16UI),Y===n.UNSIGNED_INT&&(ge=n.R32UI),Y===n.BYTE&&(ge=n.R8I),Y===n.SHORT&&(ge=n.R16I),Y===n.INT&&(ge=n.R32I)),B===n.RG&&(Y===n.FLOAT&&(ge=n.RG32F),Y===n.HALF_FLOAT&&(ge=n.RG16F),Y===n.UNSIGNED_BYTE&&(ge=n.RG8)),B===n.RGBA){let Z=X?_o:Wt.getTransfer(me);Y===n.FLOAT&&(ge=n.RGBA32F),Y===n.HALF_FLOAT&&(ge=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ge=Z===Kt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return ge!==n.R16F&&ge!==n.R32F&&ge!==n.RG16F&&ge!==n.RG32F&&ge!==n.RGBA16F&&ge!==n.RGBA32F||e.get("EXT_color_buffer_float"),ge}function P(F,B,Y){return E(F,Y)===!0||F.isFramebufferTexture&&F.minFilter!==Ii&&F.minFilter!==_i?Math.log2(Math.max(B.width,B.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?B.mipmaps.length:1}function U(F){return F===Ii||F===sd||F===Ll?n.NEAREST:n.LINEAR}function I(F){let B=F.target;B.removeEventListener("dispose",I),(function(Y){let me=i.get(Y);if(me.__webglInit===void 0)return;let X=Y.source,ge=u.get(X);if(ge){let Z=ge[me.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&q(Y),Object.keys(ge).length===0&&u.delete(X)}i.remove(Y)})(B),B.isVideoTexture&&d.delete(B)}function H(F){let B=F.target;B.removeEventListener("dispose",H),(function(Y){let me=Y.texture,X=i.get(Y),ge=i.get(me);if(ge.__webglTexture!==void 0&&(n.deleteTexture(ge.__webglTexture),s.memory.textures--),Y.depthTexture&&Y.depthTexture.dispose(),Y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(X.__webglFramebuffer[Z]))for(let K=0;K<X.__webglFramebuffer[Z].length;K++)n.deleteFramebuffer(X.__webglFramebuffer[Z][K]);else n.deleteFramebuffer(X.__webglFramebuffer[Z]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[Z])}else{if(Array.isArray(X.__webglFramebuffer))for(let Z=0;Z<X.__webglFramebuffer.length;Z++)n.deleteFramebuffer(X.__webglFramebuffer[Z]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let Z=0;Z<X.__webglColorRenderbuffer.length;Z++)X.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[Z]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(Y.isWebGLMultipleRenderTargets)for(let Z=0,K=me.length;Z<K;Z++){let pe=i.get(me[Z]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),s.memory.textures--),i.remove(me[Z])}i.remove(me),i.remove(Y)})(B)}function q(F){let B=i.get(F);n.deleteTexture(B.__webglTexture);let Y=F.source;delete u.get(Y)[B.__cacheKey],s.memory.textures--}let W=0;function Q(F,B){let Y=i.get(F);if(F.isVideoTexture&&(function(me){let X=s.render.frame;d.get(me)!==X&&(d.set(me,X),me.update())})(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let me=F.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(me.complete!==!1)return void ze(Y,F,B);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+B)}let ue={[ss]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},V={[Ii]:n.NEAREST,[sd]:n.NEAREST_MIPMAP_NEAREST,[Ll]:n.NEAREST_MIPMAP_LINEAR,[_i]:n.LINEAR,[Zp]:n.LINEAR_MIPMAP_NEAREST,[la]:n.LINEAR_MIPMAP_LINEAR},re={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function fe(F,B,Y){if(Y?(n.texParameteri(F,n.TEXTURE_WRAP_S,ue[B.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ue[B.wrapT]),F!==n.TEXTURE_3D&&F!==n.TEXTURE_2D_ARRAY||n.texParameteri(F,n.TEXTURE_WRAP_R,ue[B.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,V[B.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,V[B.minFilter])):(n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),F!==n.TEXTURE_3D&&F!==n.TEXTURE_2D_ARRAY||n.texParameteri(F,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),B.wrapS===Un&&B.wrapT===Un||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(F,n.TEXTURE_MAG_FILTER,U(B.magFilter)),n.texParameteri(F,n.TEXTURE_MIN_FILTER,U(B.minFilter)),B.minFilter!==Ii&&B.minFilter!==_i&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),B.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,re[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(B.magFilter===Ii||B.minFilter!==Ll&&B.minFilter!==la||B.type===qn&&e.has("OES_texture_float_linear")===!1||l===!1&&B.type===sn&&e.has("OES_texture_half_float_linear")===!1)return;(B.anisotropy>1||i.get(B).__currentAnisotropy)&&(n.texParameterf(F,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,r.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy)}}function Le(F,B){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,B.addEventListener("dispose",I));let me=B.source,X=u.get(me);X===void 0&&(X={},u.set(me,X));let ge=(function(Z){let K=[];return K.push(Z.wrapS),K.push(Z.wrapT),K.push(Z.wrapR||0),K.push(Z.magFilter),K.push(Z.minFilter),K.push(Z.anisotropy),K.push(Z.internalFormat),K.push(Z.format),K.push(Z.type),K.push(Z.generateMipmaps),K.push(Z.premultiplyAlpha),K.push(Z.flipY),K.push(Z.unpackAlignment),K.push(Z.colorSpace),K.join()})(B);if(ge!==F.__cacheKey){X[ge]===void 0&&(X[ge]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),X[ge].usedTimes++;let Z=X[F.__cacheKey];Z!==void 0&&(X[F.__cacheKey].usedTimes--,Z.usedTimes===0&&q(B)),F.__cacheKey=ge,F.__webglTexture=X[ge].texture}return Y}function ze(F,B,Y){let me=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(me=n.TEXTURE_3D);let X=Le(F,B),ge=B.source;t.bindTexture(me,F.__webglTexture,n.TEXTURE0+Y);let Z=i.get(ge);if(ge.version!==Z.__version||X===!0){t.activeTexture(n.TEXTURE0+Y);let K=Wt.getPrimaries(Wt.workingColorSpace),pe=B.colorSpace===gn?null:Wt.getPrimaries(B.colorSpace),we=B.colorSpace===gn||K===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ae=(function(tt){return!l&&(tt.wrapS!==Un||tt.wrapT!==Un||tt.minFilter!==Ii&&tt.minFilter!==_i)})(B)&&m(B.image)===!1,O=S(B.image,Ae,!1,r.maxTextureSize);O=We(B,O);let Te=m(O)||l,oe=a.convert(B.format,B.colorSpace),ce,Be=a.convert(B.type),qe=v(B.internalFormat,oe,Be,B.colorSpace,B.isVideoTexture);fe(me,B,Te);let Xe=B.mipmaps,je=l&&B.isVideoTexture!==!0&&qe!==Ku,ct=Z.__version===void 0||X===!0,it=P(B,O,Te);if(B.isDepthTexture)qe=n.DEPTH_COMPONENT,l?qe=B.type===qn?n.DEPTH_COMPONENT32F:B.type===Yn?n.DEPTH_COMPONENT24:B.type===vr?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:B.type===qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),B.format===yr&&qe===n.DEPTH_COMPONENT&&B.type!==_h&&B.type!==Yn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),B.type=Yn,Be=a.convert(B.type)),B.format===ca&&qe===n.DEPTH_COMPONENT&&(qe=n.DEPTH_STENCIL,B.type!==vr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),B.type=vr,Be=a.convert(B.type))),ct&&(je?t.texStorage2D(n.TEXTURE_2D,1,qe,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,qe,O.width,O.height,0,oe,Be,null));else if(B.isDataTexture)if(Xe.length>0&&Te){je&&ct&&t.texStorage2D(n.TEXTURE_2D,it,qe,Xe[0].width,Xe[0].height);for(let tt=0,yt=Xe.length;tt<yt;tt++)ce=Xe[tt],je?t.texSubImage2D(n.TEXTURE_2D,tt,0,0,ce.width,ce.height,oe,Be,ce.data):t.texImage2D(n.TEXTURE_2D,tt,qe,ce.width,ce.height,0,oe,Be,ce.data);B.generateMipmaps=!1}else je?(ct&&t.texStorage2D(n.TEXTURE_2D,it,qe,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,O.width,O.height,oe,Be,O.data)):t.texImage2D(n.TEXTURE_2D,0,qe,O.width,O.height,0,oe,Be,O.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){je&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,qe,Xe[0].width,Xe[0].height,O.depth);for(let tt=0,yt=Xe.length;tt<yt;tt++)ce=Xe[tt],B.format!==mn?oe!==null?je?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,ce.width,ce.height,O.depth,oe,ce.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,qe,ce.width,ce.height,O.depth,0,ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,ce.width,ce.height,O.depth,oe,Be,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,tt,qe,ce.width,ce.height,O.depth,0,oe,Be,ce.data)}else{je&&ct&&t.texStorage2D(n.TEXTURE_2D,it,qe,Xe[0].width,Xe[0].height);for(let tt=0,yt=Xe.length;tt<yt;tt++)ce=Xe[tt],B.format!==mn?oe!==null?je?t.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,ce.width,ce.height,oe,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,tt,qe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(n.TEXTURE_2D,tt,0,0,ce.width,ce.height,oe,Be,ce.data):t.texImage2D(n.TEXTURE_2D,tt,qe,ce.width,ce.height,0,oe,Be,ce.data)}else if(B.isDataArrayTexture)je?(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,qe,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,oe,Be,O.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,qe,O.width,O.height,O.depth,0,oe,Be,O.data);else if(B.isData3DTexture)je?(ct&&t.texStorage3D(n.TEXTURE_3D,it,qe,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,oe,Be,O.data)):t.texImage3D(n.TEXTURE_3D,0,qe,O.width,O.height,O.depth,0,oe,Be,O.data);else if(B.isFramebufferTexture){if(ct)if(je)t.texStorage2D(n.TEXTURE_2D,it,qe,O.width,O.height);else{let tt=O.width,yt=O.height;for(let jt=0;jt<it;jt++)t.texImage2D(n.TEXTURE_2D,jt,qe,tt,yt,0,oe,Be,null),tt>>=1,yt>>=1}}else if(Xe.length>0&&Te){je&&ct&&t.texStorage2D(n.TEXTURE_2D,it,qe,Xe[0].width,Xe[0].height);for(let tt=0,yt=Xe.length;tt<yt;tt++)ce=Xe[tt],je?t.texSubImage2D(n.TEXTURE_2D,tt,0,0,oe,Be,ce):t.texImage2D(n.TEXTURE_2D,tt,qe,oe,Be,ce);B.generateMipmaps=!1}else je?(ct&&t.texStorage2D(n.TEXTURE_2D,it,qe,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Be,O)):t.texImage2D(n.TEXTURE_2D,0,qe,oe,Be,O);E(B,Te)&&_(me),Z.__version=ge.version,B.onUpdate&&B.onUpdate(B)}F.__version=B.version}function Ee(F,B,Y,me,X,ge){let Z=a.convert(Y.format,Y.colorSpace),K=a.convert(Y.type),pe=v(Y.internalFormat,Z,K,Y.colorSpace);if(!i.get(B).__hasExternalTextures){let we=Math.max(1,B.width>>ge),Ae=Math.max(1,B.height>>ge);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,ge,pe,we,Ae,B.depth,0,Z,K,null):t.texImage2D(X,ge,pe,we,Ae,0,Z,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ve(B)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,X,i.get(Y).__webglTexture,0,se(B)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,X,i.get(Y).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(F,B,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),B.depthBuffer&&!B.stencilBuffer){let me=l===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Y||ve(B)){let X=B.depthTexture;X&&X.isDepthTexture&&(X.type===qn?me=n.DEPTH_COMPONENT32F:X.type===Yn&&(me=n.DEPTH_COMPONENT24));let ge=se(B);ve(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,me,B.width,B.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,me,B.width,B.height)}else n.renderbufferStorage(n.RENDERBUFFER,me,B.width,B.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,F)}else if(B.depthBuffer&&B.stencilBuffer){let me=se(B);Y&&ve(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,n.DEPTH24_STENCIL8,B.width,B.height):ve(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,n.DEPTH24_STENCIL8,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,F)}else{let me=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let X=0;X<me.length;X++){let ge=me[X],Z=a.convert(ge.format,ge.colorSpace),K=a.convert(ge.type),pe=v(ge.internalFormat,Z,K,ge.colorSpace),we=se(B);Y&&ve(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,pe,B.width,B.height):ve(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,pe,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,pe,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(F){let B=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!B.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");(function(me,X){if(X&&X.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,me),!X.depthTexture||!X.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(X.depthTexture).__webglTexture&&X.depthTexture.image.width===X.width&&X.depthTexture.image.height===X.height||(X.depthTexture.image.width=X.width,X.depthTexture.image.height=X.height,X.depthTexture.needsUpdate=!0),Q(X.depthTexture,0);let ge=i.get(X.depthTexture).__webglTexture,Z=se(X);if(X.depthTexture.format===yr)ve(X)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else{if(X.depthTexture.format!==ca)throw new Error("Unknown depthTexture format");ve(X)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0)}})(B.__webglFramebuffer,F)}else if(Y){B.__webglDepthbuffer=[];for(let me=0;me<6;me++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[me]),B.__webglDepthbuffer[me]=n.createRenderbuffer(),_e(B.__webglDepthbuffer[me],F,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer=n.createRenderbuffer(),_e(B.__webglDepthbuffer,F,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(F){return Math.min(r.maxSamples,F.samples)}function ve(F){let B=i.get(F);return l&&F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function We(F,B){let Y=F.colorSpace,me=F.format,X=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===bc||Y!==Dn&&Y!==gn&&(Wt.getTransfer(Y)===Kt?l===!1?e.has("EXT_sRGB")===!0&&me===mn?(F.format=bc,F.minFilter=_i,F.generateMipmaps=!1):B=To.sRGBToLinear(B):me===mn&&X===gr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),B}this.allocateTextureUnit=function(){let F=W;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),W+=1,F},this.resetTextureUnits=function(){W=0},this.setTexture2D=Q,this.setTexture2DArray=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?ze(Y,F,B):t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+B)},this.setTexture3D=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?ze(Y,F,B):t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+B)},this.setTextureCube=function(F,B){let Y=i.get(F);F.version>0&&Y.__version!==F.version?(function(me,X,ge){if(X.image.length!==6)return;let Z=Le(me,X),K=X.source;t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture,n.TEXTURE0+ge);let pe=i.get(K);if(K.version!==pe.__version||Z===!0){t.activeTexture(n.TEXTURE0+ge);let we=Wt.getPrimaries(Wt.workingColorSpace),Ae=X.colorSpace===gn?null:Wt.getPrimaries(X.colorSpace),O=X.colorSpace===gn||we===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,X.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,X.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Te=X.isCompressedTexture||X.image[0].isCompressedTexture,oe=X.image[0]&&X.image[0].isDataTexture,ce=[];for(let nt=0;nt<6;nt++)ce[nt]=Te||oe?oe?X.image[nt].image:X.image[nt]:S(X.image[nt],!1,!0,r.maxCubemapSize),ce[nt]=We(X,ce[nt]);let Be=ce[0],qe=m(Be)||l,Xe=a.convert(X.format,X.colorSpace),je=a.convert(X.type),ct=v(X.internalFormat,Xe,je,X.colorSpace),it=l&&X.isVideoTexture!==!0,tt=pe.__version===void 0||Z===!0,yt,jt=P(X,Be,qe);if(fe(n.TEXTURE_CUBE_MAP,X,qe),Te){it&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,ct,Be.width,Be.height);for(let nt=0;nt<6;nt++){yt=ce[nt].mipmaps;for(let Mt=0;Mt<yt.length;Mt++){let xt=yt[Mt];X.format!==mn?Xe!==null?it?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Xe,xt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,ct,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Xe,je,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,ct,xt.width,xt.height,0,Xe,je,xt.data)}}}else{yt=X.mipmaps,it&&tt&&(yt.length>0&&jt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,ct,ce[0].width,ce[0].height));for(let nt=0;nt<6;nt++)if(oe){it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ce[nt].width,ce[nt].height,Xe,je,ce[nt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ct,ce[nt].width,ce[nt].height,0,Xe,je,ce[nt].data);for(let Mt=0;Mt<yt.length;Mt++){let xt=yt[Mt].image[nt].image;it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,xt.width,xt.height,Xe,je,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,ct,xt.width,xt.height,0,Xe,je,xt.data)}}else{it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Xe,je,ce[nt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ct,Xe,je,ce[nt]);for(let Mt=0;Mt<yt.length;Mt++){let xt=yt[Mt];it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Xe,je,xt.image[nt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,ct,Xe,je,xt.image[nt])}}}E(X,qe)&&_(n.TEXTURE_CUBE_MAP),pe.__version=K.version,X.onUpdate&&X.onUpdate(X)}me.__version=X.version})(Y,F,B):t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+B)},this.rebindTextures=function(F,B,Y){let me=i.get(F);B!==void 0&&Ee(me.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Re(F)},this.setupRenderTarget=function(F){let B=F.texture,Y=i.get(F),me=i.get(B);F.addEventListener("dispose",H),F.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=B.version,s.memory.textures++);let X=F.isWebGLCubeRenderTarget===!0,ge=F.isWebGLMultipleRenderTargets===!0,Z=m(F)||l;if(X){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(l&&B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let pe=0;pe<B.mipmaps.length;pe++)Y.__webglFramebuffer[K][pe]=n.createFramebuffer()}else Y.__webglFramebuffer[K]=n.createFramebuffer()}else{if(l&&B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<B.mipmaps.length;K++)Y.__webglFramebuffer[K]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ge)if(r.drawBuffers){let K=F.texture;for(let pe=0,we=K.length;pe<we;pe++){let Ae=i.get(K[pe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&F.samples>0&&ve(F)===!1){let K=ge?B:[B];Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pe=0;pe<K.length;pe++){let we=K[pe];Y.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[pe]);let Ae=a.convert(we.format,we.colorSpace),O=a.convert(we.type),Te=v(we.internalFormat,Ae,O,we.colorSpace,F.isXRRenderTarget===!0),oe=se(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Te,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(Y.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),fe(n.TEXTURE_CUBE_MAP,B,Z);for(let K=0;K<6;K++)if(l&&B.mipmaps&&B.mipmaps.length>0)for(let pe=0;pe<B.mipmaps.length;pe++)Ee(Y.__webglFramebuffer[K][pe],F,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe);else Ee(Y.__webglFramebuffer[K],F,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(B,Z)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){let K=F.texture;for(let pe=0,we=K.length;pe<we;pe++){let Ae=K[pe],O=i.get(Ae);t.bindTexture(n.TEXTURE_2D,O.__webglTexture),fe(n.TEXTURE_2D,Ae,Z),Ee(Y.__webglFramebuffer,F,Ae,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),E(Ae,Z)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(l?K=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(K,me.__webglTexture),fe(K,B,Z),l&&B.mipmaps&&B.mipmaps.length>0)for(let pe=0;pe<B.mipmaps.length;pe++)Ee(Y.__webglFramebuffer[pe],F,B,n.COLOR_ATTACHMENT0,K,pe);else Ee(Y.__webglFramebuffer,F,B,n.COLOR_ATTACHMENT0,K,0);E(B,Z)&&_(K),t.unbindTexture()}F.depthBuffer&&Re(F)},this.updateRenderTargetMipmap=function(F){let B=m(F)||l,Y=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let me=0,X=Y.length;me<X;me++){let ge=Y[me];if(E(ge,B)){let Z=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,K=i.get(ge).__webglTexture;t.bindTexture(Z,K),_(Z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(F){if(l&&F.samples>0&&ve(F)===!1){let B=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],Y=F.width,me=F.height,X=n.COLOR_BUFFER_BIT,ge=[],Z=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(F),pe=F.isWebGLMultipleRenderTargets===!0;if(pe)for(let we=0;we<B.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let we=0;we<B.length;we++){ge.push(n.COLOR_ATTACHMENT0+we),F.depthBuffer&&ge.push(Z);let Ae=K.__ignoreDepthValues!==void 0&&K.__ignoreDepthValues;if(Ae===!1&&(F.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[we]),Ae===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Z]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])),pe){let O=i.get(B[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,me,0,0,Y,me,X,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let we=0;we<B.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,K.__webglColorRenderbuffer[we]);let Ae=i.get(B[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ve}function F0(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,l=Wt.getTransfer(a);if(r===gr)return n.UNSIGNED_BYTE;if(r===ju)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Yu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===_h)return n.UNSIGNED_SHORT;if(r===Xu)return n.INT;if(r===Yn)return n.UNSIGNED_INT;if(r===qn)return n.FLOAT;if(r===sn)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===mn)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===yr)return n.DEPTH_COMPONENT;if(r===ca)return n.DEPTH_STENCIL;if(r===bc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===qu)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===Zu)return n.RG_INTEGER;if(r===Ju)return n.RGBA_INTEGER;if(r===Il||r===Ul||r===Dl||r===Ol)if(l===Kt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===Il)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===Il)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ol)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===od||r===ld||r===cd||r===hd){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===od)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ld)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Ku)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dd||r===ud){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===dd)return l===Kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===ud)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===pd||r===fd||r===md||r===gd||r===vd||r===yd||r===xd||r===_d||r===bd||r===Md||r===Sd||r===Ed||r===wd||r===Td){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===pd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===md)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_d)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Md)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ed)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wd)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Td)return l===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Nl||r===Ad||r===Rd){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Nl)return l===Kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ad)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Cd||r===Pd||r===Ld){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Nl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Cd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ld)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===vr?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Nc=class extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zt=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){s=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),E=this._getHandJoint(h,S);m!==null&&(E.matrix.fromArray(m.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=m.radius),E.visible=m!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=d.position.distanceTo(p.position),f=.02,b=.005;h.inputState.pinching&&u>f+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bc=class extends $n{constructor(e,t){super();let i=this,r=null,a=1,s=null,l="local-floor",c=1,h=null,d=null,p=null,u=null,f=null,b=null,S=t.getContextAttributes(),m=null,E=null,_=[],v=[],P=new Ne,U=null,I=new bi;I.layers.enable(1),I.viewport=new Ft;let H=new bi;H.layers.enable(2),H.viewport=new Ft;let q=[I,H],W=new Nc;W.layers.enable(1),W.layers.enable(2);let Q=null,ue=null;function V(se){let ve=v.indexOf(se.inputSource);if(ve===-1)return;let We=_[ve];We!==void 0&&(We.update(se.inputSource,se.frame,h||s),We.dispatchEvent({type:se.type,data:se.inputSource}))}function re(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",re),r.removeEventListener("inputsourceschange",fe);for(let se=0;se<_.length;se++){let ve=v[se];ve!==null&&(v[se]=null,_[se].disconnect(ve))}Q=null,ue=null,e.setRenderTarget(m),f=null,u=null,p=null,r=null,E=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function fe(se){for(let ve=0;ve<se.removed.length;ve++){let We=se.removed[ve],F=v.indexOf(We);F>=0&&(v[F]=null,_[F].disconnect(We))}for(let ve=0;ve<se.added.length;ve++){let We=se.added[ve],F=v.indexOf(We);if(F===-1){for(let Y=0;Y<_.length;Y++){if(Y>=v.length){v.push(We),F=Y;break}if(v[Y]===null){v[Y]=We,F=Y;break}}if(F===-1)break}let B=_[F];B&&B.connect(We)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ve=_[se];return ve===void 0&&(ve=new is,_[se]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(se){let ve=_[se];return ve===void 0&&(ve=new is,_[se]=ve),ve.getGripSpace()},this.getHand=function(se){let ve=_[se];return ve===void 0&&(ve=new is,_[se]=ve),ve.getHandSpace()},this.setFramebufferScaleFactor=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",re),r.addEventListener("inputsourceschange",fe),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ve={antialias:r.renderState.layers!==void 0||S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ui(f.framebufferWidth,f.framebufferHeight,{format:mn,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ve=null,We=null,F=null;S.depth&&(F=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?ca:yr,We=S.stencil?vr:Yn);let B={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(B),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Ui(u.textureWidth,u.textureHeight,{format:mn,type:gr,depthTexture:new Uo(u.textureWidth,u.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0}),e.properties.get(E).__ignoreDepthValues=u.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,s=await r.requestReferenceSpace(l),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let Le=new N,ze=new N;function Ee(se,ve){ve===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ve.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;W.near=H.near=I.near=se.near,W.far=H.far=I.far=se.far,Q===W.near&&ue===W.far||(r.updateRenderState({depthNear:W.near,depthFar:W.far}),Q=W.near,ue=W.far);let ve=se.parent,We=W.cameras;Ee(W,ve);for(let F=0;F<We.length;F++)Ee(We[F],ve);We.length===2?(function(F,B,Y){Le.setFromMatrixPosition(B.matrixWorld),ze.setFromMatrixPosition(Y.matrixWorld);let me=Le.distanceTo(ze),X=B.projectionMatrix.elements,ge=Y.projectionMatrix.elements,Z=X[14]/(X[10]-1),K=X[14]/(X[10]+1),pe=(X[9]+1)/X[5],we=(X[9]-1)/X[5],Ae=(X[8]-1)/X[0],O=(ge[8]+1)/ge[0],Te=Z*Ae,oe=Z*O,ce=me/(-Ae+O),Be=ce*-Ae;B.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Be),F.translateZ(ce),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let qe=Z+ce,Xe=K+ce,je=Te-Be,ct=oe+(me-Be),it=pe*K/Xe*qe,tt=we*K/Xe*qe;F.projectionMatrix.makePerspective(je,ct,it,tt,qe,Xe),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()})(W,I,H):W.projectionMatrix.copy(I.projectionMatrix),(function(F,B,Y){Y===null?F.matrix.copy(B.matrixWorld):(F.matrix.copy(Y.matrixWorld),F.matrix.invert(),F.matrix.multiply(B.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(B.projectionMatrix),F.projectionMatrixInverse.copy(B.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=2*da*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)})(se,W,ve)},this.getCamera=function(){return W},this.getFoveation=function(){if(u!==null||f!==null)return c},this.setFoveation=function(se){c=se,u!==null&&(u.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)};let _e=null,Re=new ip;Re.setAnimationLoop((function(se,ve){if(d=ve.getViewerPose(h||s),b=ve,d!==null){let We=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let F=!1;We.length!==W.cameras.length&&(W.cameras.length=0,F=!0);for(let B=0;B<We.length;B++){let Y=We[B],me=null;if(f!==null)me=f.getViewport(Y);else{let ge=p.getViewSubImage(u,Y);me=ge.viewport,B===0&&(e.setRenderTargetTextures(E,ge.colorTexture,u.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(E))}let X=q[B];X===void 0&&(X=new bi,X.layers.enable(B),X.viewport=new Ft,q[B]=X),X.matrix.fromArray(Y.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Y.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(me.x,me.y,me.width,me.height),B===0&&(W.matrix.copy(X.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),F===!0&&W.cameras.push(X)}}for(let We=0;We<_.length;We++){let F=v[We],B=_[We];F!==null&&B!==void 0&&B.update(F,ve,h||s)}_e&&_e(se,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),b=null})),this.setAnimationLoop=function(se){_e=se},this.dispose=function(){}}};function z0(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ei&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ei&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let l=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*l,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,tp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,h.roughnessMapTransform)),e.get(d).envMap&&(h.envMapIntensity.value=d.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(h,d,p){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ei&&h.clearcoatNormalScale.value.negate())),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,h.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(h,d){d.matcap&&(h.matcap.value=d.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(h,d){let p=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale})(r,a)):a.isPointsMaterial?(function(h,d,p,u){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*p,h.scale.value=.5*u,d.map&&(h.map.value=d.map,t(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function k0(n,e,t,i){let r={},a={},s=[],l=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(p,u,f,b){let S=p.value,m=u+"_"+f;if(b[m]===void 0)return b[m]=typeof S=="number"||typeof S=="boolean"?S:S.clone(),!0;{let E=b[m];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[m]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function h(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function d(p){let u=p.target;u.removeEventListener("dispose",d);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let f=u.program;i.uniformBlockBinding(p,f)},update:function(p,u){let f=r[p.id];f===void 0&&((function(m){let E=m.uniforms,_=0,v=16;for(let U=0,I=E.length;U<I;U++){let H=Array.isArray(E[U])?E[U]:[E[U]];for(let q=0,W=H.length;q<W;q++){let Q=H[q],ue=Array.isArray(Q.value)?Q.value:[Q.value];for(let V=0,re=ue.length;V<re;V++){let fe=h(ue[V]),Le=_%v;Le!==0&&v-Le<fe.boundary&&(_+=v-Le),Q.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=_,_+=fe.storage}}}let P=_%v;P>0&&(_+=v-P),m.__size=_,m.__cache={}})(p),f=(function(m){let E=(function(){for(let U=0;U<l;U++)if(s.indexOf(U)===-1)return s.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=E;let _=n.createBuffer(),v=m.__size,P=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,v,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,_),_})(p),r[p.id]=f,p.addEventListener("dispose",d));let b=u.program;i.updateUBOMapping(p,b);let S=e.render.frame;a[p.id]!==S&&((function(m){let E=r[m.id],_=m.uniforms,v=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let P=0,U=_.length;P<U;P++){let I=Array.isArray(_[P])?_[P]:[_[P]];for(let H=0,q=I.length;H<q;H++){let W=I[H];if(c(W,P,H,v)===!0){let Q=W.__offset,ue=Array.isArray(W.value)?W.value:[W.value],V=0;for(let re=0;re<ue.length;re++){let fe=ue[re],Le=h(fe);typeof fe=="number"||typeof fe=="boolean"?(W.__data[0]=fe,n.bufferSubData(n.UNIFORM_BUFFER,Q+V,W.__data)):fe.isMatrix3?(W.__data[0]=fe.elements[0],W.__data[1]=fe.elements[1],W.__data[2]=fe.elements[2],W.__data[3]=0,W.__data[4]=fe.elements[3],W.__data[5]=fe.elements[4],W.__data[6]=fe.elements[5],W.__data[7]=0,W.__data[8]=fe.elements[6],W.__data[9]=fe.elements[7],W.__data[10]=fe.elements[8],W.__data[11]=0):(fe.toArray(W.__data,V),V+=Le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,W.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=S)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var ls=class{constructor(e={}){let{canvas:t=Jp(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let f=new Uint32Array(4),b=new Int32Array(4),S=null,m=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this._useLegacyLights=!1,this.toneMapping=Jn,this.toneMappingExposure=1;let v=this,P=!1,U=0,I=0,H=null,q=-1,W=null,Q=new Ft,ue=new Ft,V=null,re=new Ye(0),fe=0,Le=t.width,ze=t.height,Ee=1,_e=null,Re=null,se=new Ft(0,0,Le,ze),ve=new Ft(0,0,Le,ze),We=!1,F=new ma,B=!1,Y=!1,me=null,X=new Tt,ge=new Ne,Z=new N,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return H===null?Ee:1}let we,Ae,O,Te,oe,ce,Be,qe,Xe,je,ct,it,tt,yt,jt,nt,Mt,xt,Nn,pi,ir,Ti,xi,Mn,be=i;function nr(G,xe){for(let Ce=0;Ce<G.length;Ce++){let Fe=G[Ce],Ue=t.getContext(Fe,xe);if(Ue!==null)return Ue}return null}try{let G={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Er,!1),t.addEventListener("webglcontextrestored",rr,!1),t.addEventListener("webglcontextcreationerror",Ms,!1),be===null){let xe=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&xe.shift(),be=nr(xe,G),be===null)throw nr(xe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&be instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),be.getShaderPrecisionFormat===void 0&&(be.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(G){throw console.error("THREE.WebGLRenderer: "+G.message),G}function Bn(){we=new Mf(be),Ae=new yf(be,we,e),we.init(Ae),Ti=new F0(be,we,Ae),O=new N0(be,we,Ae),Te=new wf(be),oe=new A0,ce=new B0(be,we,O,oe,Ae,Ti,Te),Be=new _f(v),qe=new bf(v),Xe=new ff(be,Ae),xi=new gf(be,we,Xe,Ae),je=new Sf(be,Xe,Te,xi),ct=new Cf(be,je,Xe,Te),Nn=new Rf(be,Ae,ce),nt=new xf(oe),it=new T0(v,Be,qe,we,Ae,xi,nt),tt=new z0(v,oe),yt=new C0,jt=new D0(we,Ae),xt=new mf(v,Be,qe,O,ct,u,c),Mt=new O0(v,ct,Ae),Mn=new k0(be,Te,Ae,O),pi=new vf(be,we,Te,Ae),ir=new Ef(be,we,Te,Ae),Te.programs=it.programs,v.capabilities=Ae,v.extensions=we,v.properties=oe,v.renderLists=yt,v.shadowMap=Mt,v.state=O,v.info=Te}Bn();let fi=new Bc(v,be);function Er(G){G.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function rr(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let G=Te.autoReset,xe=Mt.enabled,Ce=Mt.autoUpdate,Fe=Mt.needsUpdate,Ue=Mt.type;Bn(),Te.autoReset=G,Mt.enabled=xe,Mt.autoUpdate=Ce,Mt.needsUpdate=Fe,Mt.type=Ue}function Ms(G){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function La(G){let xe=G.target;xe.removeEventListener("dispose",La),(function(Ce){(function(Fe){let Ue=oe.get(Fe).programs;Ue!==void 0&&(Ue.forEach((function(Ke){it.releaseProgram(Ke)})),Fe.isShaderMaterial&&it.releaseShaderCache(Fe))})(Ce),oe.remove(Ce)})(xe)}function $e(G,xe,Ce){G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=Ei,G.needsUpdate=!0,ci(G,xe,Ce),G.side=Qn,G.needsUpdate=!0,ci(G,xe,Ce),G.side=2):ci(G,xe,Ce)}this.xr=fi,this.getContext=function(){return be},this.getContextAttributes=function(){return be.getContextAttributes()},this.forceContextLoss=function(){let G=we.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=we.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(G){G!==void 0&&(Ee=G,this.setSize(Le,ze,!1))},this.getSize=function(G){return G.set(Le,ze)},this.setSize=function(G,xe,Ce=!0){fi.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Le=G,ze=xe,t.width=Math.floor(G*Ee),t.height=Math.floor(xe*Ee),Ce===!0&&(t.style.width=G+"px",t.style.height=xe+"px"),this.setViewport(0,0,G,xe))},this.getDrawingBufferSize=function(G){return G.set(Le*Ee,ze*Ee).floor()},this.setDrawingBufferSize=function(G,xe,Ce){Le=G,ze=xe,Ee=Ce,t.width=Math.floor(G*Ce),t.height=Math.floor(xe*Ce),this.setViewport(0,0,G,xe)},this.getCurrentViewport=function(G){return G.copy(Q)},this.getViewport=function(G){return G.copy(se)},this.setViewport=function(G,xe,Ce,Fe){G.isVector4?se.set(G.x,G.y,G.z,G.w):se.set(G,xe,Ce,Fe),O.viewport(Q.copy(se).multiplyScalar(Ee).floor())},this.getScissor=function(G){return G.copy(ve)},this.setScissor=function(G,xe,Ce,Fe){G.isVector4?ve.set(G.x,G.y,G.z,G.w):ve.set(G,xe,Ce,Fe),O.scissor(ue.copy(ve).multiplyScalar(Ee).floor())},this.getScissorTest=function(){return We},this.setScissorTest=function(G){O.setScissorTest(We=G)},this.setOpaqueSort=function(G){_e=G},this.setTransparentSort=function(G){Re=G},this.getClearColor=function(G){return G.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(G=!0,xe=!0,Ce=!0){let Fe=0;if(G){let Ue=!1;if(H!==null){let Ke=H.texture.format;Ue=Ke===Ju||Ke===Zu||Ke===qu}if(Ue){let Ke=H.texture.type,ft=Ke===gr||Ke===Yn||Ke===_h||Ke===vr||Ke===ju||Ke===Yu,mt=xt.getClearColor(),bt=xt.getClearAlpha(),dt=mt.r,Rt=mt.g,Lt=mt.b;ft?(f[0]=dt,f[1]=Rt,f[2]=Lt,f[3]=bt,be.clearBufferuiv(be.COLOR,0,f)):(b[0]=dt,b[1]=Rt,b[2]=Lt,b[3]=bt,be.clearBufferiv(be.COLOR,0,b))}else Fe|=be.COLOR_BUFFER_BIT}xe&&(Fe|=be.DEPTH_BUFFER_BIT),Ce&&(Fe|=be.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),be.clear(Fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Er,!1),t.removeEventListener("webglcontextrestored",rr,!1),t.removeEventListener("webglcontextcreationerror",Ms,!1),yt.dispose(),jt.dispose(),oe.dispose(),Be.dispose(),qe.dispose(),ct.dispose(),xi.dispose(),Mn.dispose(),it.dispose(),fi.dispose(),fi.removeEventListener("sessionstart",wr),fi.removeEventListener("sessionend",Ss),me&&(me.dispose(),me=null),hn.stop()},this.renderBufferDirect=function(G,xe,Ce,Fe,Ue,Ke){xe===null&&(xe=K);let ft=Ue.isMesh&&Ue.matrixWorld.determinant()<0,mt=(function(ai,Fi,Ai,It,Ct){Fi.isScene!==!0&&(Fi=K),ce.resetTextureUnits();let ar=Fi.fog,Ua=It.isMeshStandardMaterial?Fi.environment:null,ol=H===null?v.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Dn,Rr=(It.isMeshStandardMaterial?qe:Be).get(It.envMap||Ua),ll=It.vertexColors===!0&&!!Ai.attributes.color&&Ai.attributes.color.itemSize===4,Ch=!!Ai.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),cl=!!Ai.morphAttributes.position,hl=!!Ai.morphAttributes.normal,dl=!!Ai.morphAttributes.color,ul=Jn;It.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(ul=v.toneMapping));let Cr=Ai.morphAttributes.position||Ai.morphAttributes.normal||Ai.morphAttributes.color,pl=Cr!==void 0?Cr.length:0,Dt=oe.get(It),fl=m.state.lights;if(B===!0&&(Y===!0||ai!==W)){let Ci=ai===W&&It.id===q;nt.setState(It,ai,Ci)}let Hi=!1;It.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==fl.state.version||Dt.outputColorSpace!==ol||Ct.isBatchedMesh&&Dt.batching===!1?Hi=!0:Ct.isBatchedMesh||Dt.batching!==!0?Ct.isInstancedMesh&&Dt.instancing===!1?Hi=!0:Ct.isInstancedMesh||Dt.instancing!==!0?Ct.isSkinnedMesh&&Dt.skinning===!1?Hi=!0:Ct.isSkinnedMesh||Dt.skinning!==!0?Ct.isInstancedMesh&&Dt.instancingColor===!0&&Ct.instanceColor===null||Ct.isInstancedMesh&&Dt.instancingColor===!1&&Ct.instanceColor!==null||Dt.envMap!==Rr||It.fog===!0&&Dt.fog!==ar?Hi=!0:Dt.numClippingPlanes===void 0||Dt.numClippingPlanes===nt.numPlanes&&Dt.numIntersection===nt.numIntersection?(Dt.vertexAlphas!==ll||Dt.vertexTangents!==Ch||Dt.morphTargets!==cl||Dt.morphNormals!==hl||Dt.morphColors!==dl||Dt.toneMapping!==ul||Ae.isWebGL2===!0&&Dt.morphTargetsCount!==pl)&&(Hi=!0):Hi=!0:Hi=!0:Hi=!0:Hi=!0:(Hi=!0,Dt.__version=It.version);let Fn=Dt.currentProgram;Hi===!0&&(Fn=ci(It,Fi,Ct));let Ts=!1,Sn=!1,Da=!1,mi=Fn.getUniforms(),En=Dt.uniforms;if(O.useProgram(Fn.program)&&(Ts=!0,Sn=!0,Da=!0),It.id!==q&&(q=It.id,Sn=!0),Ts||W!==ai){mi.setValue(be,"projectionMatrix",ai.projectionMatrix),mi.setValue(be,"viewMatrix",ai.matrixWorldInverse);let Ci=mi.map.cameraPosition;Ci!==void 0&&Ci.setValue(be,Z.setFromMatrixPosition(ai.matrixWorld)),Ae.logarithmicDepthBuffer&&mi.setValue(be,"logDepthBufFC",2/(Math.log(ai.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&mi.setValue(be,"isOrthographic",ai.isOrthographicCamera===!0),W!==ai&&(W=ai,Sn=!0,Da=!0)}if(Ct.isSkinnedMesh){mi.setOptional(be,Ct,"bindMatrix"),mi.setOptional(be,Ct,"bindMatrixInverse");let Ci=Ct.skeleton;Ci&&(Ae.floatVertexTextures?(Ci.boneTexture===null&&Ci.computeBoneTexture(),mi.setValue(be,"boneTexture",Ci.boneTexture,ce)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ct.isBatchedMesh&&(mi.setOptional(be,Ct,"batchingTexture"),mi.setValue(be,"batchingTexture",Ct._matricesTexture,ce));let Oa=Ai.morphAttributes;(Oa.position!==void 0||Oa.normal!==void 0||Oa.color!==void 0&&Ae.isWebGL2===!0)&&Nn.update(Ct,Ai,Fn),(Sn||Dt.receiveShadow!==Ct.receiveShadow)&&(Dt.receiveShadow=Ct.receiveShadow,mi.setValue(be,"receiveShadow",Ct.receiveShadow)),It.isMeshGouraudMaterial&&It.envMap!==null&&(En.envMap.value=Rr,En.flipEnvMap.value=Rr.isCubeTexture&&Rr.isRenderTargetTexture===!1?-1:1),Sn&&(mi.setValue(be,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&(Ri=Da,(Xi=En).ambientLightColor.needsUpdate=Ri,Xi.lightProbe.needsUpdate=Ri,Xi.directionalLights.needsUpdate=Ri,Xi.directionalLightShadows.needsUpdate=Ri,Xi.pointLights.needsUpdate=Ri,Xi.pointLightShadows.needsUpdate=Ri,Xi.spotLights.needsUpdate=Ri,Xi.spotLightShadows.needsUpdate=Ri,Xi.rectAreaLights.needsUpdate=Ri,Xi.hemisphereLights.needsUpdate=Ri),ar&&It.fog===!0&&tt.refreshFogUniforms(En,ar),tt.refreshMaterialUniforms(En,It,Ee,ze,me),aa.upload(be,Ar(Dt),En,ce));var Xi,Ri;if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(aa.upload(be,Ar(Dt),En,ce),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&mi.setValue(be,"center",Ct.center),mi.setValue(be,"modelViewMatrix",Ct.modelViewMatrix),mi.setValue(be,"normalMatrix",Ct.normalMatrix),mi.setValue(be,"modelMatrix",Ct.matrixWorld),It.isShaderMaterial||It.isRawShaderMaterial){let Ci=It.uniformsGroups;for(let Pr=0,Ph=Ci.length;Pr<Ph;Pr++)if(Ae.isWebGL2){let ml=Ci[Pr];Mn.update(ml,Fn),Mn.bind(ml,Fn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fn})(G,xe,Ce,Fe,Ue);O.setMaterial(Fe,ft);let bt=Ce.index,dt=1;if(Fe.wireframe===!0){if(bt=je.getWireframeAttribute(Ce),bt===void 0)return;dt=2}let Rt=Ce.drawRange,Lt=Ce.attributes.position,Zt=Rt.start*dt,Bi=(Rt.start+Rt.count)*dt;Ke!==null&&(Zt=Math.max(Zt,Ke.start*dt),Bi=Math.min(Bi,(Ke.start+Ke.count)*dt)),bt!==null?(Zt=Math.max(Zt,0),Bi=Math.min(Bi,bt.count)):Lt!=null&&(Zt=Math.max(Zt,0),Bi=Math.min(Bi,Lt.count));let $i=Bi-Zt;if($i<0||$i===1/0)return;let kt;xi.setup(Ue,Fe,mt,Ce,bt);let Nt=pi;if(bt!==null&&(kt=Xe.get(bt),Nt=ir,Nt.setIndex(kt)),Ue.isMesh)Fe.wireframe===!0?(O.setLineWidth(Fe.wireframeLinewidth*pe()),Nt.setMode(be.LINES)):Nt.setMode(be.TRIANGLES);else if(Ue.isLine){let ai=Fe.linewidth;ai===void 0&&(ai=1),O.setLineWidth(ai*pe()),Ue.isLineSegments?Nt.setMode(be.LINES):Ue.isLineLoop?Nt.setMode(be.LINE_LOOP):Nt.setMode(be.LINE_STRIP)}else Ue.isPoints?Nt.setMode(be.POINTS):Ue.isSprite&&Nt.setMode(be.TRIANGLES);if(Ue.isBatchedMesh)Nt.renderMultiDraw(Ue._multiDrawStarts,Ue._multiDrawCounts,Ue._multiDrawCount);else if(Ue.isInstancedMesh)Nt.renderInstances(Zt,$i,Ue.count);else if(Ce.isInstancedBufferGeometry){let ai=Ce._maxInstanceCount!==void 0?Ce._maxInstanceCount:1/0,Fi=Math.min(Ce.instanceCount,ai);Nt.renderInstances(Zt,$i,Fi)}else Nt.render(Zt,$i)},this.compile=function(G,xe,Ce=null){Ce===null&&(Ce=G),m=jt.get(Ce),m.init(),_.push(m),Ce.traverseVisible((function(Ue){Ue.isLight&&Ue.layers.test(xe.layers)&&(m.pushLight(Ue),Ue.castShadow&&m.pushShadow(Ue))})),G!==Ce&&G.traverseVisible((function(Ue){Ue.isLight&&Ue.layers.test(xe.layers)&&(m.pushLight(Ue),Ue.castShadow&&m.pushShadow(Ue))})),m.setupLights(v._useLegacyLights);let Fe=new Set;return G.traverse((function(Ue){let Ke=Ue.material;if(Ke)if(Array.isArray(Ke))for(let ft=0;ft<Ke.length;ft++){let mt=Ke[ft];$e(mt,Ce,Ue),Fe.add(mt)}else $e(Ke,Ce,Ue),Fe.add(Ke)})),_.pop(),m=null,Fe},this.compileAsync=function(G,xe,Ce=null){let Fe=this.compile(G,xe,Ce);return new Promise((Ue=>{function Ke(){Fe.forEach((function(ft){oe.get(ft).currentProgram.isReady()&&Fe.delete(ft)})),Fe.size!==0?setTimeout(Ke,10):Ue(G)}we.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)}))};let Qi=null;function wr(){hn.stop()}function Ss(){hn.start()}let hn=new ip;function dn(G,xe,Ce,Fe){if(G.visible===!1)return;if(G.layers.test(xe.layers)){if(G.isGroup)Ce=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(xe);else if(G.isLight)m.pushLight(G),G.castShadow&&m.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||F.intersectsSprite(G)){Fe&&Z.setFromMatrixPosition(G.matrixWorld).applyMatrix4(X);let Ke=ct.update(G),ft=G.material;ft.visible&&S.push(G,Ke,ft,Ce,Z.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||F.intersectsObject(G))){let Ke=ct.update(G),ft=G.material;if(Fe&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),Z.copy(G.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),Z.copy(Ke.boundingSphere.center)),Z.applyMatrix4(G.matrixWorld).applyMatrix4(X)),Array.isArray(ft)){let mt=Ke.groups;for(let bt=0,dt=mt.length;bt<dt;bt++){let Rt=mt[bt],Lt=ft[Rt.materialIndex];Lt&&Lt.visible&&S.push(G,Ke,Lt,Ce,Z.z,Rt)}}else ft.visible&&S.push(G,Ke,ft,Ce,Z.z,null)}}let Ue=G.children;for(let Ke=0,ft=Ue.length;Ke<ft;Ke++)dn(Ue[Ke],xe,Ce,Fe)}function Es(G,xe,Ce,Fe){let Ue=G.opaque,Ke=G.transmissive,ft=G.transparent;m.setupLightsView(Ce),B===!0&&nt.setGlobalState(v.clippingPlanes,Ce),Ke.length>0&&(function(mt,bt,dt,Rt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;let Zt=Ae.isWebGL2;me===null&&(me=new Ui(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?sn:gr,minFilter:la,samples:Zt?4:0})),v.getDrawingBufferSize(ge),Zt?me.setSize(ge.x,ge.y):me.setSize(Eo(ge.x),Eo(ge.y));let Bi=v.getRenderTarget();v.setRenderTarget(me),v.getClearColor(re),fe=v.getClearAlpha(),fe<1&&v.setClearColor(16777215,.5),v.clear();let $i=v.toneMapping;v.toneMapping=Jn,Tr(mt,dt,Rt),ce.updateMultisampleRenderTarget(me),ce.updateRenderTargetMipmap(me);let kt=!1;for(let Nt=0,ai=bt.length;Nt<ai;Nt++){let Fi=bt[Nt],Ai=Fi.object,It=Fi.geometry,Ct=Fi.material,ar=Fi.group;if(Ct.side===2&&Ai.layers.test(Rt.layers)){let Ua=Ct.side;Ct.side=Ei,Ct.needsUpdate=!0,Ia(Ai,dt,Rt,It,Ct,ar),Ct.side=Ua,Ct.needsUpdate=!0,kt=!0}}kt===!0&&(ce.updateMultisampleRenderTarget(me),ce.updateRenderTargetMipmap(me)),v.setRenderTarget(Bi),v.setClearColor(re,fe),v.toneMapping=$i})(Ue,Ke,xe,Ce),Fe&&O.viewport(Q.copy(Fe)),Ue.length>0&&Tr(Ue,xe,Ce),Ke.length>0&&Tr(Ke,xe,Ce),ft.length>0&&Tr(ft,xe,Ce),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Tr(G,xe,Ce){let Fe=xe.isScene===!0?xe.overrideMaterial:null;for(let Ue=0,Ke=G.length;Ue<Ke;Ue++){let ft=G[Ue],mt=ft.object,bt=ft.geometry,dt=Fe===null?ft.material:Fe,Rt=ft.group;mt.layers.test(Ce.layers)&&Ia(mt,xe,Ce,bt,dt,Rt)}}function Ia(G,xe,Ce,Fe,Ue,Ke){G.onBeforeRender(v,xe,Ce,Fe,Ue,Ke),G.modelViewMatrix.multiplyMatrices(Ce.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),Ue.onBeforeRender(v,xe,Ce,Fe,G,Ke),Ue.transparent===!0&&Ue.side===2&&Ue.forceSinglePass===!1?(Ue.side=Ei,Ue.needsUpdate=!0,v.renderBufferDirect(Ce,xe,Fe,Ue,G,Ke),Ue.side=Qn,Ue.needsUpdate=!0,v.renderBufferDirect(Ce,xe,Fe,Ue,G,Ke),Ue.side=2):v.renderBufferDirect(Ce,xe,Fe,Ue,G,Ke),G.onAfterRender(v,xe,Ce,Fe,Ue,Ke)}function ci(G,xe,Ce){xe.isScene!==!0&&(xe=K);let Fe=oe.get(G),Ue=m.state.lights,Ke=m.state.shadowsArray,ft=Ue.state.version,mt=it.getParameters(G,Ue.state,Ke,xe,Ce),bt=it.getProgramCacheKey(mt),dt=Fe.programs;Fe.environment=G.isMeshStandardMaterial?xe.environment:null,Fe.fog=xe.fog,Fe.envMap=(G.isMeshStandardMaterial?qe:Be).get(G.envMap||Fe.environment),dt===void 0&&(G.addEventListener("dispose",La),dt=new Map,Fe.programs=dt);let Rt=dt.get(bt);if(Rt!==void 0){if(Fe.currentProgram===Rt&&Fe.lightsStateVersion===ft)return ws(G,mt),Rt}else mt.uniforms=it.getUniforms(G),G.onBuild(Ce,mt,v),G.onBeforeCompile(mt,v),Rt=it.acquireProgram(mt,bt),dt.set(bt,Rt),Fe.uniforms=mt.uniforms;let Lt=Fe.uniforms;return(G.isShaderMaterial||G.isRawShaderMaterial)&&G.clipping!==!0||(Lt.clippingPlanes=nt.uniform),ws(G,mt),Fe.needsLights=(function(Zt){return Zt.isMeshLambertMaterial||Zt.isMeshToonMaterial||Zt.isMeshPhongMaterial||Zt.isMeshStandardMaterial||Zt.isShadowMaterial||Zt.isShaderMaterial&&Zt.lights===!0})(G),Fe.lightsStateVersion=ft,Fe.needsLights&&(Lt.ambientLightColor.value=Ue.state.ambient,Lt.lightProbe.value=Ue.state.probe,Lt.directionalLights.value=Ue.state.directional,Lt.directionalLightShadows.value=Ue.state.directionalShadow,Lt.spotLights.value=Ue.state.spot,Lt.spotLightShadows.value=Ue.state.spotShadow,Lt.rectAreaLights.value=Ue.state.rectArea,Lt.ltc_1.value=Ue.state.rectAreaLTC1,Lt.ltc_2.value=Ue.state.rectAreaLTC2,Lt.pointLights.value=Ue.state.point,Lt.pointLightShadows.value=Ue.state.pointShadow,Lt.hemisphereLights.value=Ue.state.hemi,Lt.directionalShadowMap.value=Ue.state.directionalShadowMap,Lt.directionalShadowMatrix.value=Ue.state.directionalShadowMatrix,Lt.spotShadowMap.value=Ue.state.spotShadowMap,Lt.spotLightMatrix.value=Ue.state.spotLightMatrix,Lt.spotLightMap.value=Ue.state.spotLightMap,Lt.pointShadowMap.value=Ue.state.pointShadowMap,Lt.pointShadowMatrix.value=Ue.state.pointShadowMatrix),Fe.currentProgram=Rt,Fe.uniformsList=null,Rt}function Ar(G){if(G.uniformsList===null){let xe=G.currentProgram.getUniforms();G.uniformsList=aa.seqWithValue(xe.seq,G.uniforms)}return G.uniformsList}function ws(G,xe){let Ce=oe.get(G);Ce.outputColorSpace=xe.outputColorSpace,Ce.batching=xe.batching,Ce.instancing=xe.instancing,Ce.instancingColor=xe.instancingColor,Ce.skinning=xe.skinning,Ce.morphTargets=xe.morphTargets,Ce.morphNormals=xe.morphNormals,Ce.morphColors=xe.morphColors,Ce.morphTargetsCount=xe.morphTargetsCount,Ce.numClippingPlanes=xe.numClippingPlanes,Ce.numIntersection=xe.numClipIntersection,Ce.vertexAlphas=xe.vertexAlphas,Ce.vertexTangents=xe.vertexTangents,Ce.toneMapping=xe.toneMapping}hn.setAnimationLoop((function(G){Qi&&Qi(G)})),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(G){Qi=G,fi.setAnimationLoop(G),G===null?hn.stop():hn.start()},fi.addEventListener("sessionstart",wr),fi.addEventListener("sessionend",Ss),this.render=function(G,xe){if(xe!==void 0&&xe.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(P===!0)return;G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.parent===null&&xe.matrixWorldAutoUpdate===!0&&xe.updateMatrixWorld(),fi.enabled===!0&&fi.isPresenting===!0&&(fi.cameraAutoUpdate===!0&&fi.updateCamera(xe),xe=fi.getCamera()),G.isScene===!0&&G.onBeforeRender(v,G,xe,H),m=jt.get(G,_.length),m.init(),_.push(m),X.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),F.setFromProjectionMatrix(X),Y=this.localClippingEnabled,B=nt.init(this.clippingPlanes,Y),S=yt.get(G,E.length),S.init(),E.push(S),dn(G,xe,0,v.sortObjects),S.finish(),v.sortObjects===!0&&S.sort(_e,Re),this.info.render.frame++,B===!0&&nt.beginShadows();let Ce=m.state.shadowsArray;if(Mt.render(Ce,G,xe),B===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),xt.render(S,G),m.setupLights(v._useLegacyLights),xe.isArrayCamera){let Fe=xe.cameras;for(let Ue=0,Ke=Fe.length;Ue<Ke;Ue++){let ft=Fe[Ue];Es(S,G,ft,ft.viewport)}}else Es(S,G,xe);H!==null&&(ce.updateMultisampleRenderTarget(H),ce.updateRenderTargetMipmap(H)),G.isScene===!0&&G.onAfterRender(v,G,xe),xi.resetDefaultState(),q=-1,W=null,_.pop(),m=_.length>0?_[_.length-1]:null,E.pop(),S=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(G,xe,Ce){oe.get(G.texture).__webglTexture=xe,oe.get(G.depthTexture).__webglTexture=Ce;let Fe=oe.get(G);Fe.__hasExternalTextures=!0,Fe.__hasExternalTextures&&(Fe.__autoAllocateDepthBuffer=Ce===void 0,Fe.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Fe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(G,xe){let Ce=oe.get(G);Ce.__webglFramebuffer=xe,Ce.__useDefaultFramebuffer=xe===void 0},this.setRenderTarget=function(G,xe=0,Ce=0){H=G,U=xe,I=Ce;let Fe=!0,Ue=null,Ke=!1,ft=!1;if(G){let mt=oe.get(G);mt.__useDefaultFramebuffer!==void 0?(O.bindFramebuffer(be.FRAMEBUFFER,null),Fe=!1):mt.__webglFramebuffer===void 0?ce.setupRenderTarget(G):mt.__hasExternalTextures&&ce.rebindTextures(G,oe.get(G.texture).__webglTexture,oe.get(G.depthTexture).__webglTexture);let bt=G.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let dt=oe.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Ue=Array.isArray(dt[xe])?dt[xe][Ce]:dt[xe],Ke=!0):Ue=Ae.isWebGL2&&G.samples>0&&ce.useMultisampledRTT(G)===!1?oe.get(G).__webglMultisampledFramebuffer:Array.isArray(dt)?dt[Ce]:dt,Q.copy(G.viewport),ue.copy(G.scissor),V=G.scissorTest}else Q.copy(se).multiplyScalar(Ee).floor(),ue.copy(ve).multiplyScalar(Ee).floor(),V=We;if(O.bindFramebuffer(be.FRAMEBUFFER,Ue)&&Ae.drawBuffers&&Fe&&O.drawBuffers(G,Ue),O.viewport(Q),O.scissor(ue),O.setScissorTest(V),Ke){let mt=oe.get(G.texture);be.framebufferTexture2D(be.FRAMEBUFFER,be.COLOR_ATTACHMENT0,be.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt.__webglTexture,Ce)}else if(ft){let mt=oe.get(G.texture),bt=xe||0;be.framebufferTextureLayer(be.FRAMEBUFFER,be.COLOR_ATTACHMENT0,mt.__webglTexture,Ce||0,bt)}q=-1},this.readRenderTargetPixels=function(G,xe,Ce,Fe,Ue,Ke,ft){if(!G||!G.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=oe.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){O.bindFramebuffer(be.FRAMEBUFFER,mt);try{let bt=G.texture,dt=bt.format,Rt=bt.type;if(dt!==mn&&Ti.convert(dt)!==be.getParameter(be.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Lt=Rt===sn&&(we.has("EXT_color_buffer_half_float")||Ae.isWebGL2&&we.has("EXT_color_buffer_float"));if(!(Rt===gr||Ti.convert(Rt)===be.getParameter(be.IMPLEMENTATION_COLOR_READ_TYPE)||Rt===qn&&(Ae.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float"))||Lt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");xe>=0&&xe<=G.width-Fe&&Ce>=0&&Ce<=G.height-Ue&&be.readPixels(xe,Ce,Fe,Ue,Ti.convert(dt),Ti.convert(Rt),Ke)}finally{let bt=H!==null?oe.get(H).__webglFramebuffer:null;O.bindFramebuffer(be.FRAMEBUFFER,bt)}}},this.copyFramebufferToTexture=function(G,xe,Ce=0){let Fe=Math.pow(2,-Ce),Ue=Math.floor(xe.image.width*Fe),Ke=Math.floor(xe.image.height*Fe);ce.setTexture2D(xe,0),be.copyTexSubImage2D(be.TEXTURE_2D,Ce,0,0,G.x,G.y,Ue,Ke),O.unbindTexture()},this.copyTextureToTexture=function(G,xe,Ce,Fe=0){let Ue=xe.image.width,Ke=xe.image.height,ft=Ti.convert(Ce.format),mt=Ti.convert(Ce.type);ce.setTexture2D(Ce,0),be.pixelStorei(be.UNPACK_FLIP_Y_WEBGL,Ce.flipY),be.pixelStorei(be.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ce.premultiplyAlpha),be.pixelStorei(be.UNPACK_ALIGNMENT,Ce.unpackAlignment),xe.isDataTexture?be.texSubImage2D(be.TEXTURE_2D,Fe,G.x,G.y,Ue,Ke,ft,mt,xe.image.data):xe.isCompressedTexture?be.compressedTexSubImage2D(be.TEXTURE_2D,Fe,G.x,G.y,xe.mipmaps[0].width,xe.mipmaps[0].height,ft,xe.mipmaps[0].data):be.texSubImage2D(be.TEXTURE_2D,Fe,G.x,G.y,ft,mt,xe.image),Fe===0&&Ce.generateMipmaps&&be.generateMipmap(be.TEXTURE_2D),O.unbindTexture()},this.copyTextureToTexture3D=function(G,xe,Ce,Fe,Ue=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ke=G.max.x-G.min.x+1,ft=G.max.y-G.min.y+1,mt=G.max.z-G.min.z+1,bt=Ti.convert(Fe.format),dt=Ti.convert(Fe.type),Rt;if(Fe.isData3DTexture)ce.setTexture3D(Fe,0),Rt=be.TEXTURE_3D;else{if(!Fe.isDataArrayTexture&&!Fe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ce.setTexture2DArray(Fe,0),Rt=be.TEXTURE_2D_ARRAY}be.pixelStorei(be.UNPACK_FLIP_Y_WEBGL,Fe.flipY),be.pixelStorei(be.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Fe.premultiplyAlpha),be.pixelStorei(be.UNPACK_ALIGNMENT,Fe.unpackAlignment);let Lt=be.getParameter(be.UNPACK_ROW_LENGTH),Zt=be.getParameter(be.UNPACK_IMAGE_HEIGHT),Bi=be.getParameter(be.UNPACK_SKIP_PIXELS),$i=be.getParameter(be.UNPACK_SKIP_ROWS),kt=be.getParameter(be.UNPACK_SKIP_IMAGES),Nt=Ce.isCompressedTexture?Ce.mipmaps[Ue]:Ce.image;be.pixelStorei(be.UNPACK_ROW_LENGTH,Nt.width),be.pixelStorei(be.UNPACK_IMAGE_HEIGHT,Nt.height),be.pixelStorei(be.UNPACK_SKIP_PIXELS,G.min.x),be.pixelStorei(be.UNPACK_SKIP_ROWS,G.min.y),be.pixelStorei(be.UNPACK_SKIP_IMAGES,G.min.z),Ce.isDataTexture||Ce.isData3DTexture?be.texSubImage3D(Rt,Ue,xe.x,xe.y,xe.z,Ke,ft,mt,bt,dt,Nt.data):Ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),be.compressedTexSubImage3D(Rt,Ue,xe.x,xe.y,xe.z,Ke,ft,mt,bt,Nt.data)):be.texSubImage3D(Rt,Ue,xe.x,xe.y,xe.z,Ke,ft,mt,bt,dt,Nt),be.pixelStorei(be.UNPACK_ROW_LENGTH,Lt),be.pixelStorei(be.UNPACK_IMAGE_HEIGHT,Zt),be.pixelStorei(be.UNPACK_SKIP_PIXELS,Bi),be.pixelStorei(be.UNPACK_SKIP_ROWS,$i),be.pixelStorei(be.UNPACK_SKIP_IMAGES,kt),Ue===0&&Fe.generateMipmaps&&be.generateMipmap(Rt),O.unbindTexture()},this.initTexture=function(G){G.isCubeTexture?ce.setTextureCube(G,0):G.isData3DTexture?ce.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?ce.setTexture2DArray(G,0):ce.setTexture2D(G,0),O.unbindTexture()},this.resetState=function(){U=0,I=0,H=null,O.reset(),xi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===bh?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===Zo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qt?xr:Qu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xr?qt:Dn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Fc=class extends ls{};Fc.prototype.isWebGL1Renderer=!0;var Do=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ya=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pi=new N,Oo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix4(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyNormalMatrix(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.transformDirection(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),r=Vt(r,this.array),a=Vt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qt=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,qa=new N,Qr=new N,$r=new N,ea=new Ne,Za=new Ne,lp=new Tt,no=new N,Ja=new N,ro=new N,_u=new Ne,sc=new Ne,bu=new Ne,ei=class extends ni{constructor(e=new Qt){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hc(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new Oo(i,3,0,!1)),Kr.setAttribute("uv",new Oo(i,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-$r.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;ao(no.set(-.5,-.5,0),$r,s,Qr,r,a),ao(Ja.set(.5,-.5,0),$r,s,Qr,r,a),ao(ro.set(.5,.5,0),$r,s,Qr,r,a),_u.set(0,0),sc.set(1,0),bu.set(1,1);let l=e.ray.intersectTriangle(no,Ja,ro,!1,qa);if(l===null&&(ao(Ja.set(-.5,.5,0),$r,s,Qr,r,a),sc.set(0,1),l=e.ray.intersectTriangle(no,ro,Ja,!1,qa),l===null))return;let c=e.ray.origin.distanceTo(qa);c<e.near||c>e.far||t.push({distance:c,point:qa.clone(),uv:Zn.getInterpolation(qa,no,Ja,ro,_u,sc,bu,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ao(n,e,t,i,r,a){ea.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Za.x=a*ea.x-r*ea.y,Za.y=r*ea.x+a*ea.y):Za.copy(ea),n.copy(e),n.x+=Za.x,n.y+=Za.y,n.applyMatrix4(lp)}var Fm=new N,Hm=new N;var zm=new N,km=new Ft,Gm=new Ft,Vm=new N,Wm=new Tt,Xm=new N,jm=new ln,Ym=new Tt,qm=new ua;var Zm=new Tt,Jm=new Tt;var No=class extends et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new Tt,Mu=new Tt,so=[],Su=new on,G0=new Tt,Ka=new gt,Qa=new ln,cs=class extends gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,G0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Su.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Qa.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),e.ray.intersectsSphere(Qa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ta),Mu.multiplyMatrices(i,ta),Ka.matrixWorld=Mu,Ka.raycast(e,so);for(let s=0,l=so.length;s<l;s++){let c=so[s];c.instanceId=a,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var zc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var Km=new Tt,Qm=new Tt,$m=new Tt,eg=new Tt,tg=new ma,ig=new on,ng=new ln,rg=new N,ag=new zc,sg=new gt;var _n=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eu=new N,wu=new N,Tu=new Tt,oc=new ua,oo=new ln,hs=class extends ni{constructor(e=new vt,t=new _n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Eu.fromBufferAttribute(t,r-1),wu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Eu.distanceTo(wu);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),oo.radius+=a,e.ray.intersectsSphere(oo)===!1)return;Tu.copy(r).invert(),oc.copy(e.ray).applyMatrix4(Tu);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=new N,d=new N,p=new N,u=new N,f=this.isLineSegments?2:1,b=i.index,S=i.attributes.position;if(b!==null)for(let m=Math.max(0,s.start),E=Math.min(b.count,s.start+s.count)-1;m<E;m+=f){let _=b.getX(m),v=b.getX(m+1);if(h.fromBufferAttribute(S,_),d.fromBufferAttribute(S,v),oc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let P=e.ray.origin.distanceTo(u);P<e.near||P>e.far||t.push({distance:P,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,s.start),E=Math.min(S.count,s.start+s.count)-1;m<E;m+=f){if(h.fromBufferAttribute(S,m),d.fromBufferAttribute(S,m+1),oc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let _=e.ray.origin.distanceTo(u);_<e.near||_>e.far||t.push({distance:_,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},Au=new N,Ru=new N,er=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Au.fromBufferAttribute(t,r),Ru.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Au.distanceTo(Ru);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ui=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new Tt,kc=new ua,lo=new ln,co=new N,li=class extends ni{constructor(e=new vt,t=new ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),lo.radius+=a,e.ray.intersectsSphere(lo)===!1)return;Cu.copy(r).invert(),kc.copy(e.ray).applyMatrix4(Cu);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=i.index,d=i.attributes.position;if(h!==null)for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++){let f=h.getX(p);co.fromBufferAttribute(d,f),Pu(co,f,c,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(d.count,s.start+s.count);p<u;p++)co.fromBufferAttribute(d,p),Pu(co,p,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Pu(n,e,t,i,r,a,s){let l=kc.distanceSqToPoint(n);if(l<t){let c=new N;kc.closestPointToPoint(n,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;a.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:s})}}var bn=class extends Oi{constructor(e,t,i,r,a,s,l,c,h){super(e,t,i,r,a,s,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let l,c=0,h=a-1;for(;c<=h;)if(r=Math.floor(c+(h-c)/2),l=i[r]-s,l<0)c=r+1;else{if(!(l>0)){h=r;break}h=r-1}if(r=h,i[r]===s)return r/(a-1);let d=i[r];return(r+(s-d)/(i[r+1]-d))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),c=t||(s.isVector2?new Ne:new N);return c.copy(l).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,r=[],a=[],s=[],l=new N,c=new Tt;for(let f=0;f<=e;f++){let b=f/e;r[f]=this.getTangentAt(b,new N)}a[0]=new N,s[0]=new N;let h=Number.MAX_VALUE,d=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=h&&(h=d,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),u<=h&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();let b=Math.acos(yi(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(l,b))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(yi(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let b=1;b<=e;b++)a[b].applyMatrix4(c.makeRotationAxis(r[b],f*b)),s[b].crossVectors(r[b],a[b])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ds=class extends Ki{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let i=t||new Ne,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*d-f*p+this.aX,h=u*p+f*d+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends ds{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,e=0,t=0,i=0;function r(a,s,l,c){n=a,e=l,t=-3*a+3*s-2*l-c,i=2*a-2*s+l+c}return{initCatmullRom:function(a,s,l,c,h){r(s,l,h*(l-a),h*(c-s))},initNonuniformCatmullRom:function(a,s,l,c,h,d,p){let u=(s-a)/h-(l-a)/(h+d)+(l-s)/d,f=(l-s)/d-(c-s)/(d+p)+(c-l)/p;u*=d,f*=d,r(s,l,u,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var ho=new N,lc=new Sh,cc=new Sh,hc=new Sh,_r=class extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,c,h=Math.floor(s),d=s-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:d===0&&h===a-1&&(h=a-2,d=1),this.closed||h>0?l=r[(h-1)%a]:(ho.subVectors(r[0],r[1]).add(r[0]),l=ho);let p=r[h%a],u=r[(h+1)%a];if(this.closed||h+2<a?c=r[(h+2)%a]:(ho.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=ho),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,b=Math.pow(l.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);S<1e-4&&(S=1),b<1e-4&&(b=S),m<1e-4&&(m=S),lc.initNonuniformCatmullRom(l.x,p.x,u.x,c.x,b,S,m),cc.initNonuniformCatmullRom(l.y,p.y,u.y,c.y,b,S,m),hc.initNonuniformCatmullRom(l.z,p.z,u.z,c.z,b,S,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(l.x,p.x,u.x,c.x,this.tension),cc.initCatmullRom(l.y,p.y,u.y,c.y,this.tension),hc.initCatmullRom(l.z,p.z,u.z,c.z,this.tension));return i.set(lc.calc(d),cc.calc(d),hc.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lu(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),l=n*n;return(2*t-2*i+a+s)*(n*l)+(-3*t+3*i-2*a-s)*l+a*n+t}function ns(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function rs(n,e,t,i,r){return(function(a,s){let l=1-a;return l*l*l*s})(n,e)+(function(a,s){let l=1-a;return 3*l*l*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Bo=class extends Ki{constructor(e=new Ne,t=new Ne,i=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ne){let i=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return i.set(rs(e,r.x,a.x,s.x,l.x),rs(e,r.y,a.y,s.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends Ki{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return i.set(rs(e,r.x,a.x,s.x,l.x),rs(e,r.y,a.y,s.y,l.y),rs(e,r.z,a.z,s.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Ki{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends Ki{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Ki{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ns(e,r.x,a.x,s.x),ns(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Ki{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ns(e,r.x,a.x,s.x),ns(e,r.y,a.y,s.y),ns(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,c=r[s===0?s:s-1],h=r[s],d=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(Lu(l,c.x,h.x,d.x,p.x),Lu(l,c.y,h.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:_r,CubicBezierCurve:Bo,CubicBezierCurve3:Vc,EllipseCurve:ds,LineCurve:Fo,LineCurve3:Wc,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:zo,SplineCurve:ko}),Xc=class extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,l=this.curves[a],c=l.getLength(),h=c===0?0:1-s/c;return l.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(l);for(let h=0;h<c.length;h++){let d=c[h];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Go[r.type]().fromJSON(r))}return this}},us=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fo(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ho(this.currentPoint.clone(),new Ne(e,t),new Ne(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let l=new Bo(this.currentPoint.clone(),new Ne(e,t),new Ne(i,r),new Ne(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ko(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,l,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,i,r,a,s,l,c),this}absellipse(e,t,i,r,a,s,l,c){let h=new ds(e,t,i,r,a,s,l,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vo=class n extends vt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=yi(r,0,2*Math.PI);let a=[],s=[],l=[],c=[],h=[],d=1/t,p=new N,u=new Ne,f=new N,b=new N,S=new N,m=0,E=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,E=e[_+1].y-e[_].y,f.x=1*E,f.y=-m,f.z=0*E,S.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(S.x,S.y,S.z);break;default:m=e[_+1].x-e[_].x,E=e[_+1].y-e[_].y,f.x=1*E,f.y=-m,f.z=0*E,b.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),c.push(f.x,f.y,f.z),S.copy(b)}for(let _=0;_<=t;_++){let v=i+_*d*r,P=Math.sin(v),U=Math.cos(v);for(let I=0;I<=e.length-1;I++){p.x=e[I].x*P,p.y=e[I].y,p.z=e[I].x*U,s.push(p.x,p.y,p.z),u.x=_/t,u.y=I/(e.length-1),l.push(u.x,u.y);let H=c[3*I+0]*P,q=c[3*I+1],W=c[3*I+0]*U;h.push(H,q,W)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let P=v+_*e.length,U=P,I=P+e.length,H=P+e.length+1,q=P+1;a.push(U,I,q),a.push(H,q,I)}this.setIndex(a),this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(l,2)),this.setAttribute("normal",new pt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},jc=class n extends Vo{constructor(e=1,t=1,i=4,r=8){let a=new us;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Yc=class n extends vt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],c=[],h=new N,d=new Ne;s.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=i+p/t*r;h.x=e*Math.cos(f),h.y=e*Math.sin(f),s.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(s[u]/e+1)/2,d.y=(s[u+1]/e+1)/2,c.push(d.x,d.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wo=class n extends vt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),a=Math.floor(a);let d=[],p=[],u=[],f=[],b=0,S=[],m=i/2,E=0;function _(v){let P=b,U=new Ne,I=new N,H=0,q=v===!0?e:t,W=v===!0?1:-1;for(let ue=1;ue<=r;ue++)p.push(0,m*W,0),u.push(0,W,0),f.push(.5,.5),b++;let Q=b;for(let ue=0;ue<=r;ue++){let V=ue/r*c+l,re=Math.cos(V),fe=Math.sin(V);I.x=q*fe,I.y=m*W,I.z=q*re,p.push(I.x,I.y,I.z),u.push(0,W,0),U.x=.5*re+.5,U.y=.5*fe*W+.5,f.push(U.x,U.y),b++}for(let ue=0;ue<r;ue++){let V=P+ue,re=Q+ue;v===!0?d.push(re,re+1,V):d.push(re+1,re,V),H+=3}h.addGroup(E,H,v===!0?1:2),E+=H}(function(){let v=new N,P=new N,U=0,I=(t-e)/i;for(let H=0;H<=a;H++){let q=[],W=H/a,Q=W*(t-e)+e;for(let ue=0;ue<=r;ue++){let V=ue/r,re=V*c+l,fe=Math.sin(re),Le=Math.cos(re);P.x=Q*fe,P.y=-W*i+m,P.z=Q*Le,p.push(P.x,P.y,P.z),v.set(fe,I,Le).normalize(),u.push(v.x,v.y,v.z),f.push(V,1-W),q.push(b++)}S.push(q)}for(let H=0;H<r;H++)for(let q=0;q<a;q++){let W=S[q][H],Q=S[q+1][H],ue=S[q+1][H+1],V=S[q][H+1];d.push(W,Q,V),d.push(Q,ue,V),U+=6}h.addGroup(E,U,0),E+=U})(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qc=class n extends Wo{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,i,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class n extends vt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function l(u,f,b,S){let m=S+1,E=[];for(let _=0;_<=m;_++){E[_]=[];let v=u.clone().lerp(b,_/m),P=f.clone().lerp(b,_/m),U=m-_;for(let I=0;I<=U;I++)E[_][I]=I===0&&_===m?v:v.clone().lerp(P,I/U)}for(let _=0;_<m;_++)for(let v=0;v<2*(m-_)-1;v++){let P=Math.floor(v/2);v%2==0?(c(E[_][P+1]),c(E[_+1][P]),c(E[_][P])):(c(E[_][P+1]),c(E[_+1][P+1]),c(E[_+1][P]))}}function c(u){a.push(u.x,u.y,u.z)}function h(u,f){let b=3*u;f.x=e[b+0],f.y=e[b+1],f.z=e[b+2]}function d(u,f,b,S){S<0&&u.x===1&&(s[f]=u.x-1),b.x===0&&b.z===0&&(s[f]=S/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new N,b=new N,S=new N;for(let m=0;m<t.length;m+=3)h(t[m+0],f),h(t[m+1],b),h(t[m+2],S),l(f,b,S,u)})(r),(function(u){let f=new N;for(let b=0;b<a.length;b+=3)f.x=a[b+0],f.y=a[b+1],f.z=a[b+2],f.normalize().multiplyScalar(u),a[b+0]=f.x,a[b+1]=f.y,a[b+2]=f.z})(i),(function(){let u=new N;for(let b=0;b<a.length;b+=3){u.x=a[b+0],u.y=a[b+1],u.z=a[b+2];let S=p(u)/2/Math.PI+.5,m=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(S,1-m)}var f;(function(){let b=new N,S=new N,m=new N,E=new N,_=new Ne,v=new Ne,P=new Ne;for(let U=0,I=0;U<a.length;U+=9,I+=6){b.set(a[U+0],a[U+1],a[U+2]),S.set(a[U+3],a[U+4],a[U+5]),m.set(a[U+6],a[U+7],a[U+8]),_.set(s[I+0],s[I+1]),v.set(s[I+2],s[I+3]),P.set(s[I+4],s[I+5]),E.copy(b).add(S).add(m).divideScalar(3);let H=p(E);d(_,I+0,b,H),d(v,I+2,S,H),d(P,I+4,m,H)}})(),(function(){for(let b=0;b<s.length;b+=6){let S=s[b+0],m=s[b+2],E=s[b+4],_=Math.max(S,m,E),v=Math.min(S,m,E);_>.9&&v<.1&&(S<.2&&(s[b+0]+=1),m<.2&&(s[b+2]+=1),E<.2&&(s[b+4]+=1))}})()})(),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(a.slice(),3)),this.setAttribute("uv",new pt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Zc=class n extends br{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},uo=new N,po=new N,dc=new N,fo=new Zn,Jc=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(na*t),s=e.getIndex(),l=e.getAttribute("position"),c=s?s.count:l.count,h=[0,0,0],d=["a","b","c"],p=new Array(3),u={},f=[];for(let b=0;b<c;b+=3){s?(h[0]=s.getX(b),h[1]=s.getX(b+1),h[2]=s.getX(b+2)):(h[0]=b,h[1]=b+1,h[2]=b+2);let{a:S,b:m,c:E}=fo;if(S.fromBufferAttribute(l,h[0]),m.fromBufferAttribute(l,h[1]),E.fromBufferAttribute(l,h[2]),fo.getNormal(dc),p[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(E.x*r)},${Math.round(E.y*r)},${Math.round(E.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let _=0;_<3;_++){let v=(_+1)%3,P=p[_],U=p[v],I=fo[d[_]],H=fo[d[v]],q=`${P}_${U}`,W=`${U}_${P}`;W in u&&u[W]?(dc.dot(u[W].normal)<=a&&(f.push(I.x,I.y,I.z),f.push(H.x,H.y,H.z)),u[W]=null):q in u||(u[q]={index0:h[_],index1:h[v],normal:dc.clone()})}}for(let b in u)if(u[b]){let{index0:S,index1:m}=u[b];uo.fromBufferAttribute(l,S),po.fromBufferAttribute(l,m),f.push(uo.x,uo.y,uo.z),f.push(po.x,po.y,po.z)}this.setAttribute("position",new pt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Xo=class extends us{constructor(e){super(e),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new us().fromJSON(r))}return this}},V0=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Iu(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,c,h,d,p,u,f;if(i&&(a=(function(b,S,m,E){let _=[],v,P,U,I,H;for(v=0,P=S.length;v<P;v++)U=S[v]*E,I=v<P-1?S[v+1]*E:b.length,H=Iu(b,U,I,E,!1),H===H.next&&(H.steiner=!0),_.push(K0(H));for(_.sort(q0),v=0;v<_.length;v++)m=Z0(_[v],m);return m})(n,e,a,t)),n.length>80*t){l=h=n[0],c=d=n[1];for(let b=t;b<r;b+=t)p=n[b],u=n[b+1],p<l&&(l=p),u<c&&(c=u),p>h&&(h=p),u>d&&(d=u);f=Math.max(h-l,d-c),f=f!==0?32767/f:0}return ps(a,s,t,l,c,f,0),s};function Iu(n,e,t,i,r){let a,s;if(r===(function(l,c,h,d){let p=0;for(let u=c,f=h-d;u<h;u+=d)p+=(l[f]-l[u])*(l[u+1]+l[f+1]),f=u;return p})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Uu(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Uu(a,n[a],n[a+1],s);return s&&Ko(s,s.next)&&(ms(s),s=s.next),s}function Mr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Ko(i,i.next)&&ti(i.prev,i,i.next)!==0)i=i.next;else{if(ms(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ps(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(d,p,u,f){let b=d;do b.z===0&&(b.z=Kc(b.x,b.y,p,u,f)),b.prevZ=b.prev,b.nextZ=b.next,b=b.next;while(b!==d);b.prevZ.nextZ=null,b.prevZ=null,(function(S){let m,E,_,v,P,U,I,H,q=1;do{for(E=S,S=null,P=null,U=0;E;){for(U++,_=E,I=0,m=0;m<q&&(I++,_=_.nextZ,_);m++);for(H=q;I>0||H>0&&_;)I!==0&&(H===0||!_||E.z<=_.z)?(v=E,E=E.nextZ,I--):(v=_,_=_.nextZ,H--),P?P.nextZ=v:S=v,v.prevZ=P,P=v;E=_}P.nextZ=null,q*=2}while(U>1)})(b)})(n,i,r,a);let l,c,h=n;for(;n.prev!==n.next;)if(l=n.prev,c=n.next,a?X0(n,i,r,a):W0(n))e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ms(n),n=c.next,h=c.next;else if((n=c)===h){s?s===1?ps(n=j0(Mr(n),e,t),e,t,i,r,a,2):s===2&&Y0(n,e,t,i,r,a):ps(Mr(n),e,t,i,r,a,1);break}}function W0(n){let e=n.prev,t=n,i=n.next;if(ti(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,l=e.y,c=t.y,h=i.y,d=r<a?r<s?r:s:a<s?a:s,p=l<c?l<h?l:h:c<h?c:h,u=r>a?r>s?r:s:a>s?a:s,f=l>c?l>h?l:h:c>h?c:h,b=i.next;for(;b!==e;){if(b.x>=d&&b.x<=u&&b.y>=p&&b.y<=f&&ia(r,l,a,c,s,h,b.x,b.y)&&ti(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function X0(n,e,t,i){let r=n.prev,a=n,s=n.next;if(ti(r,a,s)>=0)return!1;let l=r.x,c=a.x,h=s.x,d=r.y,p=a.y,u=s.y,f=l<c?l<h?l:h:c<h?c:h,b=d<p?d<u?d:u:p<u?p:u,S=l>c?l>h?l:h:c>h?c:h,m=d>p?d>u?d:u:p>u?p:u,E=Kc(f,b,e,t,i),_=Kc(S,m,e,t,i),v=n.prevZ,P=n.nextZ;for(;v&&v.z>=E&&P&&P.z<=_;){if(v.x>=f&&v.x<=S&&v.y>=b&&v.y<=m&&v!==r&&v!==s&&ia(l,d,c,p,h,u,v.x,v.y)&&ti(v.prev,v,v.next)>=0||(v=v.prevZ,P.x>=f&&P.x<=S&&P.y>=b&&P.y<=m&&P!==r&&P!==s&&ia(l,d,c,p,h,u,P.x,P.y)&&ti(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;v&&v.z>=E;){if(v.x>=f&&v.x<=S&&v.y>=b&&v.y<=m&&v!==r&&v!==s&&ia(l,d,c,p,h,u,v.x,v.y)&&ti(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;P&&P.z<=_;){if(P.x>=f&&P.x<=S&&P.y>=b&&P.y<=m&&P!==r&&P!==s&&ia(l,d,c,p,h,u,P.x,P.y)&&ti(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function j0(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Ko(r,a)&&cp(r,i,i.next,a)&&fs(r,a)&&fs(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ms(i),ms(i.next),i=n=a),i=i.next}while(i!==n);return Mr(i)}function Y0(n,e,t,i,r,a){let s=n;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&Q0(s,l)){let c=hp(s,l);return s=Mr(s,s.next),c=Mr(c,c.next),ps(s,e,t,i,r,a,0),void ps(c,e,t,i,r,a,0)}l=l.next}s=s.next}while(s!==n)}function q0(n,e){return n.x-e.x}function Z0(n,e){let t=(function(r,a){let s,l=a,c=-1/0,h=r.x,d=r.y;do{if(d<=l.y&&d>=l.next.y&&l.next.y!==l.y){let m=l.x+(d-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(m<=h&&m>c&&(c=m,s=l.x<l.next.x?l:l.next,m===h))return s}l=l.next}while(l!==a);if(!s)return null;let p=s,u=s.x,f=s.y,b,S=1/0;l=s;do h>=l.x&&l.x>=u&&h!==l.x&&ia(d<f?h:c,d,u,f,d<f?c:h,d,l.x,l.y)&&(b=Math.abs(d-l.y)/(h-l.x),fs(l,r)&&(b<S||b===S&&(l.x>s.x||l.x===s.x&&J0(s,l)))&&(s=l,S=b)),l=l.next;while(l!==p);return s})(n,e);if(!t)return e;let i=hp(t,n);return Mr(i,i.next),Mr(t,t.next)}function J0(n,e){return ti(n.prev,n,e.prev)<0&&ti(e.next,n,n.next)<0}function Kc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function K0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ia(n,e,t,i,r,a,s,l){return(r-s)*(e-l)>=(n-s)*(a-l)&&(n-s)*(i-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(i-l)}function Q0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&cp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(fs(n,e)&&fs(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,l=(t.y+i.y)/2;do r.y>l!=r.next.y>l&&r.next.y!==r.y&&s<(r.next.x-r.x)*(l-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(ti(n.prev,n,e.prev)||ti(n,e.prev,e))||Ko(n,e)&&ti(n.prev,n,n.next)>0&&ti(e.prev,e,e.next)>0)}function ti(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ko(n,e){return n.x===e.x&&n.y===e.y}function cp(n,e,t,i){let r=go(ti(n,e,t)),a=go(ti(n,e,i)),s=go(ti(t,i,n)),l=go(ti(t,i,e));return r!==a&&s!==l||!(r!==0||!mo(n,t,e))||!(a!==0||!mo(n,i,e))||!(s!==0||!mo(t,n,i))||!(l!==0||!mo(t,e,i))}function mo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function go(n){return n>0?1:n<0?-1:0}function fs(n,e){return ti(n.prev,n,n.next)<0?ti(n,e,n.next)>=0&&ti(n,n.prev,e)>=0:ti(n,e,n.prev)<0||ti(n,n.next,e)<0}function hp(n,e){let t=new Qc(n.i,n.x,n.y),i=new Qc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Uu(n,e,t,i){let r=new Qc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ms(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Kn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Du(e),Ou(i,e);let s=e.length;t.forEach(Du);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Ou(i,t[c]);let l=V0(i,r);for(let c=0;c<l.length;c+=3)a.push(l.slice(c,c+3));return a}};function Du(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ou(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $c=class n extends vt{constructor(e=new Xo([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let l=0,c=e.length;l<c;l++)s(e[l]);function s(l){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,E=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$0,v,P,U,I,H,q=!1;E&&(v=E.getSpacedPoints(d),q=!0,u=!1,P=E.computeFrenetFrames(d,!1),U=new N,I=new N,H=new N),u||(m=0,f=0,b=0,S=0);let W=l.extractPoints(h),Q=W.shape,ue=W.holes;if(!Kn.isClockWise(Q)){Q=Q.reverse();for(let Z=0,K=ue.length;Z<K;Z++){let pe=ue[Z];Kn.isClockWise(pe)&&(ue[Z]=pe.reverse())}}let V=Kn.triangulateShape(Q,ue),re=Q;for(let Z=0,K=ue.length;Z<K;Z++){let pe=ue[Z];Q=Q.concat(pe)}function fe(Z,K,pe){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(K,pe)}let Le=Q.length,ze=V.length;function Ee(Z,K,pe){let we,Ae,O,Te=Z.x-K.x,oe=Z.y-K.y,ce=pe.x-Z.x,Be=pe.y-Z.y,qe=Te*Te+oe*oe,Xe=Te*Be-oe*ce;if(Math.abs(Xe)>Number.EPSILON){let je=Math.sqrt(qe),ct=Math.sqrt(ce*ce+Be*Be),it=K.x-oe/je,tt=K.y+Te/je,yt=((pe.x-Be/ct-it)*Be-(pe.y+ce/ct-tt)*ce)/(Te*Be-oe*ce);we=it+Te*yt-Z.x,Ae=tt+oe*yt-Z.y;let jt=we*we+Ae*Ae;if(jt<=2)return new Ne(we,Ae);O=Math.sqrt(jt/2)}else{let je=!1;Te>Number.EPSILON?ce>Number.EPSILON&&(je=!0):Te<-Number.EPSILON?ce<-Number.EPSILON&&(je=!0):Math.sign(oe)===Math.sign(Be)&&(je=!0),je?(we=-oe,Ae=Te,O=Math.sqrt(qe)):(we=Te,Ae=oe,O=Math.sqrt(qe/2))}return new Ne(we/O,Ae/O)}let _e=[];for(let Z=0,K=re.length,pe=K-1,we=Z+1;Z<K;Z++,pe++,we++)pe===K&&(pe=0),we===K&&(we=0),_e[Z]=Ee(re[Z],re[pe],re[we]);let Re=[],se,ve=_e.concat();for(let Z=0,K=ue.length;Z<K;Z++){let pe=ue[Z];se=[];for(let we=0,Ae=pe.length,O=Ae-1,Te=we+1;we<Ae;we++,O++,Te++)O===Ae&&(O=0),Te===Ae&&(Te=0),se[we]=Ee(pe[we],pe[O],pe[Te]);Re.push(se),ve=ve.concat(se)}for(let Z=0;Z<m;Z++){let K=Z/m,pe=f*Math.cos(K*Math.PI/2),we=b*Math.sin(K*Math.PI/2)+S;for(let Ae=0,O=re.length;Ae<O;Ae++){let Te=fe(re[Ae],_e[Ae],we);B(Te.x,Te.y,-pe)}for(let Ae=0,O=ue.length;Ae<O;Ae++){let Te=ue[Ae];se=Re[Ae];for(let oe=0,ce=Te.length;oe<ce;oe++){let Be=fe(Te[oe],se[oe],we);B(Be.x,Be.y,-pe)}}}let We=b+S;for(let Z=0;Z<Le;Z++){let K=u?fe(Q[Z],ve[Z],We):Q[Z];q?(I.copy(P.normals[0]).multiplyScalar(K.x),U.copy(P.binormals[0]).multiplyScalar(K.y),H.copy(v[0]).add(I).add(U),B(H.x,H.y,H.z)):B(K.x,K.y,0)}for(let Z=1;Z<=d;Z++)for(let K=0;K<Le;K++){let pe=u?fe(Q[K],ve[K],We):Q[K];q?(I.copy(P.normals[Z]).multiplyScalar(pe.x),U.copy(P.binormals[Z]).multiplyScalar(pe.y),H.copy(v[Z]).add(I).add(U),B(H.x,H.y,H.z)):B(pe.x,pe.y,p/d*Z)}for(let Z=m-1;Z>=0;Z--){let K=Z/m,pe=f*Math.cos(K*Math.PI/2),we=b*Math.sin(K*Math.PI/2)+S;for(let Ae=0,O=re.length;Ae<O;Ae++){let Te=fe(re[Ae],_e[Ae],we);B(Te.x,Te.y,p+pe)}for(let Ae=0,O=ue.length;Ae<O;Ae++){let Te=ue[Ae];se=Re[Ae];for(let oe=0,ce=Te.length;oe<ce;oe++){let Be=fe(Te[oe],se[oe],we);q?B(Be.x,Be.y+v[d-1].y,v[d-1].x+pe):B(Be.x,Be.y,p+pe)}}}function F(Z,K){let pe=Z.length;for(;--pe>=0;){let we=pe,Ae=pe-1;Ae<0&&(Ae=Z.length-1);for(let O=0,Te=d+2*m;O<Te;O++){let oe=Le*O,ce=Le*(O+1);me(K+we+oe,K+Ae+oe,K+Ae+ce,K+we+ce)}}}function B(Z,K,pe){c.push(Z),c.push(K),c.push(pe)}function Y(Z,K,pe){X(Z),X(K),X(pe);let we=r.length/3,Ae=_.generateTopUV(i,r,we-3,we-2,we-1);ge(Ae[0]),ge(Ae[1]),ge(Ae[2])}function me(Z,K,pe,we){X(Z),X(K),X(we),X(K),X(pe),X(we);let Ae=r.length/3,O=_.generateSideWallUV(i,r,Ae-6,Ae-3,Ae-2,Ae-1);ge(O[0]),ge(O[1]),ge(O[3]),ge(O[1]),ge(O[2]),ge(O[3])}function X(Z){r.push(c[3*Z+0]),r.push(c[3*Z+1]),r.push(c[3*Z+2])}function ge(Z){a.push(Z.x),a.push(Z.y)}(function(){let Z=r.length/3;if(u){let K=0,pe=Le*K;for(let we=0;we<ze;we++){let Ae=V[we];Y(Ae[2]+pe,Ae[1]+pe,Ae[0]+pe)}K=d+2*m,pe=Le*K;for(let we=0;we<ze;we++){let Ae=V[we];Y(Ae[0]+pe,Ae[1]+pe,Ae[2]+pe)}}else{for(let K=0;K<ze;K++){let pe=V[K];Y(pe[2],pe[1],pe[0])}for(let K=0;K<ze;K++){let pe=V[K];Y(pe[0]+Le*d,pe[1]+Le*d,pe[2]+Le*d)}}i.addGroup(Z,r.length/3-Z,0)})(),(function(){let Z=r.length/3,K=0;F(re,K),K+=re.length;for(let pe=0,we=ue.length;pe<we;pe++){let Ae=ue[pe];F(Ae,K),K+=Ae.length}i.addGroup(Z,r.length/3-Z,1)})()}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let l=t[a];r.shapes.push(l.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];i.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Go[r.type]().fromJSON(r)),new n(i,e.options)}},$0={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],l=e[3*i],c=e[3*i+1],h=e[3*r],d=e[3*r+1];return[new Ne(a,s),new Ne(l,c),new Ne(h,d)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],l=e[3*t+1],c=e[3*t+2],h=e[3*i],d=e[3*i+1],p=e[3*i+2],u=e[3*r],f=e[3*r+1],b=e[3*r+2],S=e[3*a],m=e[3*a+1],E=e[3*a+2];return Math.abs(l-d)<Math.abs(s-h)?[new Ne(s,1-c),new Ne(h,1-p),new Ne(u,1-b),new Ne(S,1-E)]:[new Ne(l,1-c),new Ne(d,1-p),new Ne(f,1-b),new Ne(m,1-E)]}},gs=class n extends br{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},eh=class n extends br{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xa=class n extends vt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let l=[],c=[],h=[],d=[],p=e,u=(t-e)/(r=Math.max(1,r)),f=new N,b=new Ne;for(let S=0;S<=r;S++){for(let m=0;m<=i;m++){let E=a+m/i*s;f.x=p*Math.cos(E),f.y=p*Math.sin(E),c.push(f.x,f.y,f.z),h.push(0,0,1),b.x=(f.x/t+1)/2,b.y=(f.y/t+1)/2,d.push(b.x,b.y)}p+=u}for(let S=0;S<r;S++){let m=S*(i+1);for(let E=0;E<i;E++){let _=E+m,v=_,P=_+i+1,U=_+i+2,I=_+1;l.push(v,P,I),l.push(P,U,I)}}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},th=class n extends vt{constructor(e=new Xo([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],l=0,c=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(l,c,d),l+=c,c=0;function h(d){let p=r.length/3,u=d.extractPoints(t),f=u.shape,b=u.holes;Kn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,E=b.length;m<E;m++){let _=b[m];Kn.isClockWise(_)===!0&&(b[m]=_.reverse())}let S=Kn.triangulateShape(f,b);for(let m=0,E=b.length;m<E;m++){let _=b[m];f=f.concat(_)}for(let m=0,E=f.length;m<E;m++){let _=f[m];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let m=0,E=S.length;m<E;m++){let _=S[m],v=_[0]+p,P=_[1]+p,U=_[2]+p;i.push(v,P,U),c+=3}}this.setIndex(i),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},ih=class n extends vt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+l,Math.PI),h=0,d=[],p=new N,u=new N,f=[],b=[],S=[],m=[];for(let E=0;E<=i;E++){let _=[],v=E/i,P=0;E===0&&s===0?P=.5/t:E===i&&c===Math.PI&&(P=-.5/t);for(let U=0;U<=t;U++){let I=U/t;p.x=-e*Math.cos(r+I*a)*Math.sin(s+v*l),p.y=e*Math.cos(s+v*l),p.z=e*Math.sin(r+I*a)*Math.sin(s+v*l),b.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),m.push(I+P,1-v),_.push(h++)}d.push(_)}for(let E=0;E<i;E++)for(let _=0;_<t;_++){let v=d[E][_+1],P=d[E][_],U=d[E+1][_],I=d[E+1][_+1];(E!==0||s>0)&&f.push(v,P,I),(E!==i-1||c<Math.PI)&&f.push(P,U,I)}this.setIndex(f),this.setAttribute("position",new pt(b,3)),this.setAttribute("normal",new pt(S,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},nh=class n extends br{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rh=class n extends vt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],l=[],c=[],h=[],d=new N,p=new N,u=new N;for(let f=0;f<=i;f++)for(let b=0;b<=r;b++){let S=b/r*a,m=f/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(b/r),h.push(f/i)}for(let f=1;f<=i;f++)for(let b=1;b<=r;b++){let S=(r+1)*f+b-1,m=(r+1)*(f-1)+b-1,E=(r+1)*(f-1)+b,_=(r+1)*f+b;s.push(S,m,_),s.push(m,E,_)}this.setIndex(s),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ah=class n extends vt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],p=new N,u=new N,f=new N,b=new N,S=new N,m=new N,E=new N;for(let v=0;v<=i;++v){let P=v/i*a*Math.PI*2;_(P,a,s,e,f),_(P+.01,a,s,e,b),m.subVectors(b,f),E.addVectors(b,f),S.crossVectors(m,E),E.crossVectors(S,m),S.normalize(),E.normalize();for(let U=0;U<=r;++U){let I=U/r*Math.PI*2,H=-t*Math.cos(I),q=t*Math.sin(I);p.x=f.x+(H*E.x+q*S.x),p.y=f.y+(H*E.y+q*S.y),p.z=f.z+(H*E.z+q*S.z),c.push(p.x,p.y,p.z),u.subVectors(p,f).normalize(),h.push(u.x,u.y,u.z),d.push(v/i),d.push(U/r)}}for(let v=1;v<=i;v++)for(let P=1;P<=r;P++){let U=(r+1)*(v-1)+(P-1),I=(r+1)*v+(P-1),H=(r+1)*v+P,q=(r+1)*(v-1)+P;l.push(U,I,q),l.push(I,H,q)}function _(v,P,U,I,H){let q=Math.cos(v),W=Math.sin(v),Q=U/P*v,ue=Math.cos(Q);H.x=I*(2+ue)*.5*q,H.y=I*(2+ue)*W*.5,H.z=I*Math.sin(Q)*.5}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},_a=class n extends vt{constructor(e=new zo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new N,c=new N,h=new Ne,d=new N,p=[],u=[],f=[],b=[];function S(m){d=e.getPointAt(m/t,d);let E=s.normals[m],_=s.binormals[m];for(let v=0;v<=r;v++){let P=v/r*Math.PI*2,U=Math.sin(P),I=-Math.cos(P);c.x=I*E.x+U*_.x,c.y=I*E.y+U*_.y,c.z=I*E.z+U*_.z,c.normalize(),u.push(c.x,c.y,c.z),l.x=d.x+i*c.x,l.y=d.y+i*c.y,l.z=d.z+i*c.z,p.push(l.x,l.y,l.z)}}(function(){for(let m=0;m<t;m++)S(m);S(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let E=0;E<=r;E++)h.x=m/t,h.y=E/r,f.push(h.x,h.y)})(),(function(){for(let m=1;m<=t;m++)for(let E=1;E<=r;E++){let _=(r+1)*(m-1)+(E-1),v=(r+1)*m+(E-1),P=(r+1)*m+E,U=(r+1)*(m-1)+E;b.push(_,v,U),b.push(v,P,U)}})()})(),this.setIndex(b),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sh=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new N,a=new N;if(e.index!==null){let s=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let h=0,d=c.length;h<d;++h){let p=c[h],u=p.start;for(let f=u,b=u+p.count;f<b;f+=3)for(let S=0;S<3;S++){let m=l.getX(f+S),E=l.getX(f+(S+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,E),Nu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,c=s.count/3;l<c;l++)for(let h=0;h<3;h++){let d=3*l+h,p=3*l+(h+1)%3;r.fromBufferAttribute(s,d),a.fromBufferAttribute(s,p),Nu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Nu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var og=Object.freeze({__proto__:null,BoxGeometry:Wi,CapsuleGeometry:jc,CircleGeometry:Yc,ConeGeometry:qc,CylinderGeometry:Wo,DodecahedronGeometry:Zc,EdgesGeometry:Jc,ExtrudeGeometry:$c,IcosahedronGeometry:gs,LatheGeometry:Vo,OctahedronGeometry:eh,PlaneGeometry:wi,PolyhedronGeometry:br,RingGeometry:xa,ShapeGeometry:th,SphereGeometry:ih,TetrahedronGeometry:nh,TorusGeometry:rh,TorusKnotGeometry:ah,TubeGeometry:_a,WireframeGeometry:sh});var On=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function vo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function em(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ba=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;i:{n:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break i}if(e>=a)break t;{let l=t[1];e<l&&(i=2,a=l);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let l=i+s>>>1;e<t[l]?s=l:i=l+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends ba{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],c=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case Ud:a=e,l=2*t-i;break;case Dd:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ud:s=e,c=2*i-t;break;case Dd:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let h=.5*(i-t),d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,b=(i-t)/(r-t),S=b*b,m=S*b,E=-u*m+2*u*S-u*b,_=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*b+1,v=(-1-f)*m+(1.5+f)*S+.5*b,P=f*m-f*S;for(let U=0;U!==l;++U)a[U]=E*s[d+U]+_*s[h+U]+v*s[c+U]+P*s[p+U];return a}},lh=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(i-t)/(r-t),p=1-d;for(let u=0;u!==l;++u)a[u]=s[h+u]*p+s[c+u]*d;return a}},ch=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,s),e=!1;break}s=c}if(r!==void 0&&em(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Bl,a=e.length-1,s=1;for(let l=1;l<a;++l){let c=!1,h=e[l];if(h!==e[l+1]&&(l!==1||h!==e[0]))if(r)c=!0;else{let d=l*i,p=d-i,u=d+i;for(let f=0;f!==i;++f){let b=t[d+f];if(b!==t[p+f]||b!==t[u+f]){c=!0;break}}}if(c){if(l!==s){e[s]=e[l];let d=l*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[d+u]}++s}}if(a>0){e[s]=e[a];for(let l=a*i,c=s*i,h=0;h!==i;++h)t[c+h]=t[l+h];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};an.prototype.TimeBufferType=Float32Array,an.prototype.ValueBufferType=Float32Array,an.prototype.DefaultInterpolation=xo;var fr=class extends an{};fr.prototype.ValueTypeName="bool",fr.prototype.ValueBufferType=Array,fr.prototype.DefaultInterpolation=yo,fr.prototype.InterpolantFactoryMethodLinear=void 0,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends an{};hh.prototype.ValueTypeName="color";var dh=class extends an{};dh.prototype.ValueTypeName="number";var uh=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t),h=e*l;for(let d=h+l;h!==d;h+=4)Vi.slerpFlat(a,0,s,h-l,s,h,c);return a}},as=class extends an{InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion",as.prototype.DefaultInterpolation=xo,as.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends an{};mr.prototype.ValueTypeName="string",mr.prototype.ValueBufferType=Array,mr.prototype.DefaultInterpolation=yo,mr.prototype.InterpolantFactoryMethodLinear=void 0,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends an{};ph.prototype.ValueTypeName="vector";var fh=class{constructor(e,t,i){let r=this,a,s=!1,l=0,c=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){c++,s===!1&&r.onStart!==void 0&&r.onStart(d,l,c),s=!0},this.itemEnd=function(d){l++,r.onProgress!==void 0&&r.onProgress(d,l,c),l===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=h.length;p<u;p+=2){let f=h[p],b=h[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return b}return null}}},tm=new fh,mh=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends ni{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var uc=new Tt,Bu=new N,Fu=new N,vs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=class extends vs{constructor(){super(new bi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*da*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ys=class extends Ma{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hu=new Tt,$a=new N,pc=new N,vh=class extends vs{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),$a.setFromMatrixPosition(e.matrixWorld),i.position.copy($a),pc.copy(i.position),pc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(pc),i.updateMatrixWorld(),r.makeTranslation(-$a.x,-$a.y,-$a.z),Hu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu)}},tr=class extends Ma{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yh=class extends vs{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yo=class extends Ma{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var lg=new Tt,cg=new Tt,hg=new Tt;var Sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=zu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function zu(){return(typeof performance>"u"?Date:performance).now()}var dg=new N,ug=new Vi,pg=new N,fg=new N;var mg=new N,gg=new Vi,vg=new N,yg=new N;var Eh="\\[\\]\\.:\\/",im=new RegExp("["+Eh+"]","g"),fc="[^"+Eh+"]",nm="[^"+Eh.replace("\\.","")+"]",rm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",fc)+/(WCOD+)?/.source.replace("WCOD",nm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc)+"$"),am=["material","materials","bones","map"],$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(im,"")}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);am.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let s=e[r];if(s===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=class{constructor(n,e,t){let i=t||$t.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray],$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);var _g=new Ne;var bg=new N,Mg=new N;var Sg=new N;var Eg=new N,wg=new Tt,Tg=new Tt;var Ag=new N,Rg=new Ye,Cg=new Ye;var Pg=new N,Lg=new N,Ig=new N;var Ug=new N,Dg=new os;var Og=new on;var Ng=new N;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var J=null,Qo=["// noel.js - a wish for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const halo = light.burst();","await halo.rings();","","const dust = halo.scatter();","await tree.fill(dust);"],st={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.48,bloomStart:4.34,bloomEnd:5.42,roseOut:5.26,cloudFull:6.36,skelStart:6.1,skelEnd:6.8,fillStart:6.4,fillEnd:9.25,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},At=Math.PI*2,up=4.25,ii=(n,e,t)=>n<e?e:n>t?t:n,Bt=(n,e,t)=>{let i=ii((t-n)/(e-n),0,1);return i*i*(3-2*i)},Th=n=>1-Math.pow(1-n,3),om=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ot=(n,e)=>n+Math.random()*(e-n),_s=(n,e,t)=>n+(e-n)*t,Aa=n=>"rgb("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+")";function $o(n,e,t,i,r,a){a=Math.min(a,i/2,r/2),n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function lm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function cm(){if(!J||!J.ctx)return;let n=J.ctx,e=[J.lightSprite,J.cloudTex,J.redBauble,J.goldBauble,J.snowSprite];n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",n.globalAlpha=1;for(let t=0;t<e.length;t++){let i=e[t];i&&n.drawImage(i,0,0,i.width||64,i.height||64)}n.globalCompositeOperation="lighter",n.globalAlpha=.6,J.lightSprite&&n.drawImage(J.lightSprite,4,4,16,16),J.cloudTex&&n.drawImage(J.cloudTex,2,2,96,96),J.redBauble&&n.drawImage(J.redBauble,8,8,24,24),J.goldBauble&&n.drawImage(J.goldBauble,34,8,24,24),J.snowSprite&&n.drawImage(J.snowSprite,60,8,20,20),J.giftSprites&&(n.drawImage(J.giftSprites.front,86,8,32,24),n.drawImage(J.giftSprites.lid,122,8,32,24),n.drawImage(J.giftSprites.light,158,8,32,32)),n.globalAlpha=1,n.lineCap="round",n.lineJoin="round";for(let t of[17.5,9.5,7.3,4.55,.95])n.lineWidth=t,n.strokeStyle="rgba(255,214,234,0.9)",n.beginPath(),n.moveTo(4,4),n.quadraticCurveTo(16,10,34,6),n.stroke();n.fillStyle="rgba(255,230,244,0.9)",n.fillRect(10,10,7,7),n.beginPath(),n.arc(22,14,3,0,At),n.fill(),n.restore(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,J.canvas.width,J.canvas.height)}function dp(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,n),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,At),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,At),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),i}function hm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,At),e.fill();for(let i=0;i<6;i++)e.save(),e.rotate(i*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,At),e.fill(),n}function dm(n){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let l=n?28:44;for(let p=0;p<l;p++){let u=Math.random()*At,f=Math.sqrt(Math.random())*501.76*.68,b=Math.cos(u)*f,S=Math.sin(u)*f*.74,m=501.76*Ot(.15,.31),E=s.createRadialGradient(b,S,0,b,S,m),_=Math.random(),v=_<.4?"255,174,214":_<.7?"255,208,232":_<.88?"240,164,226":"255,232,226";E.addColorStop(0,"rgba("+v+","+Ot(.12,.25).toFixed(3)+")"),E.addColorStop(.42,"rgba("+v+","+Ot(.06,.13).toFixed(3)+")"),E.addColorStop(1,"rgba("+v+",0)"),s.fillStyle=E,s.beginPath(),s.arc(b,S,m,0,At),s.fill()}s.filter="blur(10px)";for(let p=0;p<(n?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),f=501.76*Ot(.18,.6),b=Math.cos(u)*f,S=Math.sin(u)*f*.68,m=501.76*Ot(.055,.13),E=s.createRadialGradient(b,S,0,b,S,m);E.addColorStop(0,"rgba(255,235,246,"+Ot(.18,.32).toFixed(3)+")"),E.addColorStop(.52,"rgba(255,198,228,0.09)"),E.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=E,s.beginPath(),s.arc(b,S,m,0,At),s.fill()}s.filter="none";let c=n?11e3:24e3;for(let p=0;p<c;p++){let u=Math.pow(Math.random(),.62),f=Math.random()*At,b=501.76*u,S=Math.cos(f)*b,m=Math.sin(f)*b,E=.55+.45*Math.pow(.5+.5*Math.sin(f*3+u*10),2),_=ii(1.05-u*.88,.12,1)*E,v=Math.random(),P=v<.56?"255,186,218":v<.8?"255,228,240":v<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+P+","+(Ot(.06,.28)*_).toFixed(3)+")";let U=Ot(.55,1.55);s.beginPath(),s.arc(S,m,U,0,At),s.fill()}for(let p=0;p<(n?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,f=Math.random()*At,b=Math.cos(f)*501.76*u,S=Math.sin(f)*501.76*u,m=Ot(.8,2),E=s.createRadialGradient(b,S,0,b,S,m*3.2);E.addColorStop(0,"rgba(255,244,250,"+Ot(.55,.9).toFixed(2)+")"),E.addColorStop(.35,"rgba(255,206,234,"+Ot(.18,.32).toFixed(2)+")"),E.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=E,s.beginPath(),s.arc(b,S,m*3.2,0,At),s.fill()}let h=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);h.addColorStop(0,"rgba(255,196,226,0.08)"),h.addColorStop(.54,"rgba(255,182,220,0.12)"),h.addColorStop(.82,"rgba(250,162,214,0.06)"),h.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,At),s.fill(),s.globalCompositeOperation="destination-in";let d=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.64,"rgba(0,0,0,0.96)"),d.addColorStop(.84,"rgba(0,0,0,0.48)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.beginPath(),s.arc(0,0,501.76,0,At),s.fill(),a}function wh(n,e,t){let i=document.createElement("canvas");i.width=Math.max(1,Math.ceil(n.w*e)),i.height=Math.max(1,Math.ceil(n.h*e));let r=i.getContext("2d");return r.setTransform(e,0,0,e,-n.x*e,-n.y*e),r.lineCap="butt",r.lineJoin="miter",t(r),i}function um(n,e,t){let i=e*.78,r=e*.2,a=e*.085,s=-e*.49,l=t*.48,c=t*.5,h=c-l,d=s+i,p=n.createLinearGradient(s,h,s+i,c);p.addColorStop(0,"#fbd2df"),p.addColorStop(.35,"#f6b7cc"),p.addColorStop(.72,"#ea9cb7"),p.addColorStop(1,"#d57f9d"),n.fillStyle=p,$o(n,s,h,i,l,e*.018),n.fill(),n.save(),$o(n,s,h,i,l,e*.018),n.clip();let u=n.createLinearGradient(s,c,s+i*.86,h);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.4,"rgba(255,248,252,0.03)"),u.addColorStop(.56,"rgba(255,252,254,0.30)"),u.addColorStop(.66,"rgba(255,240,247,0.07)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(s,h,i,l);let f=n.createLinearGradient(0,h+l*.62,0,c);f.addColorStop(0,"rgba(120,36,68,0)"),f.addColorStop(1,"rgba(110,32,62,0.26)"),n.fillStyle=f,n.fillRect(s,h,i,l),n.restore(),n.strokeStyle="rgba(255,240,246,0.55)",n.lineWidth=Math.max(1,e*.006),n.beginPath(),n.moveTo(s+e*.015,h+e*.008),n.lineTo(d-e*.015,h+e*.008),n.stroke(),n.strokeStyle="rgba(140,56,86,0.35)",n.beginPath(),n.moveTo(s+e*.015,c-e*.008),n.lineTo(d-e*.015,c-e*.008),n.stroke();let b=n.createLinearGradient(d,h-a,d+r,c);b.addColorStop(0,"#e999b5"),b.addColorStop(.5,"#cf7695"),b.addColorStop(1,"#b25f7d"),n.fillStyle=b,n.beginPath(),n.moveTo(d,h),n.lineTo(d+r,h-a),n.lineTo(d+r,c-a),n.lineTo(d,c),n.closePath(),n.fill();let S=i*.14,m=s+i*.45,E=n.createLinearGradient(m,0,m+S,0);E.addColorStop(0,"#f6c9da"),E.addColorStop(.32,"#fff6fa"),E.addColorStop(.62,"#ffe4ee"),E.addColorStop(1,"#edb0c6"),n.fillStyle=E,n.fillRect(m,h,S,l),n.strokeStyle="rgba(222,148,176,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(m,h,S,l);let _=d+r*.08,v=i*.115,P=n.createLinearGradient(_,0,_+v,0);P.addColorStop(0,"#edb3c8"),P.addColorStop(.5,"#ffe4ee"),P.addColorStop(1,"#d891ac"),n.fillStyle=P,n.beginPath(),n.moveTo(_,h-a*.08),n.lineTo(_+v,h-a*.1),n.lineTo(_+v,c-a*.9),n.lineTo(_,c-a*.88),n.closePath(),n.fill();let U=h+l*.4,I=l*.13,H=n.createLinearGradient(0,U,0,U+I);H.addColorStop(0,"#ffe7f0"),H.addColorStop(.5,"#fff6fa"),H.addColorStop(1,"#f2bcd1"),n.fillStyle=H,n.fillRect(s,U,i,I),n.beginPath(),n.moveTo(d,U),n.lineTo(d+r,U-a),n.lineTo(d+r,U+I-a),n.lineTo(d,U+I),n.closePath(),n.fillStyle="rgba(236,168,194,0.9)",n.fill(),n.strokeStyle="rgba(214,140,168,0.5)",n.lineWidth=Math.max(.8,e*.004),n.beginPath(),n.moveTo(s,U),n.lineTo(s+i,U),n.moveTo(s,U+I),n.lineTo(s+i,U+I),n.stroke()}function pm(n,e,t){let i=e*.83,r=e*.2,a=e*.088,s=t*.16,l=-i*.5,c=l+i,h=l+i*.48+r*.3,d=i*.135,p=h-d*.5,u=n.createLinearGradient(p,0,p+d,0);u.addColorStop(0,"#f6c9da"),u.addColorStop(.32,"#fff6fa"),u.addColorStop(.62,"#ffe4ee"),u.addColorStop(1,"#edb0c6");let f=n.createLinearGradient(l,-s-a,c+r,-s);f.addColorStop(0,"#ffe1ec"),f.addColorStop(.55,"#fbc4d8"),f.addColorStop(1,"#f0a4c0"),n.fillStyle=f,n.beginPath(),n.moveTo(l,-s),n.lineTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(l+r,-s-a),n.closePath(),n.fill(),n.fillStyle=u,n.beginPath(),n.moveTo(p,-s),n.lineTo(p+d,-s),n.lineTo(p+d+r,-s-a),n.lineTo(p+r,-s-a),n.closePath(),n.fill();let b=n.createLinearGradient(c,-s,c+r,0);b.addColorStop(0,"#e294b0"),b.addColorStop(1,"#b96481"),n.fillStyle=b,n.beginPath(),n.moveTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(c+r,-a),n.lineTo(c,0),n.closePath(),n.fill();let S=n.createLinearGradient(l,-s,c,0);S.addColorStop(0,"#ffe3ee"),S.addColorStop(.38,"#fac0d5"),S.addColorStop(1,"#e999b6"),n.fillStyle=S,$o(n,l,-s,i,s,e*.016),n.fill(),n.fillStyle=u,n.fillRect(p,-s,d,s),n.strokeStyle="rgba(228,156,184,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(p,-s,d,s),n.strokeStyle="rgba(255,244,249,0.6)",n.beginPath(),n.moveTo(l+e*.02,-s+e*.007),n.lineTo(c-e*.02,-s+e*.007),n.stroke(),n.save(),n.translate(h,-s-a*.62);let m=e*.2,E=t*.115;for(let v of[-1,1]){let P=n.createLinearGradient(0,0,v*m*.6,E*1.9);P.addColorStop(0,"#ffeaf2"),P.addColorStop(.6,"#f9c2d6"),P.addColorStop(1,"#eb9fbb"),n.fillStyle=P,n.beginPath(),n.moveTo(v*m*.12,E*.1),n.bezierCurveTo(v*m*.42,E*.55,v*m*.58,E*1.15,v*m*.72,E*1.72),n.lineTo(v*m*.5,E*1.52),n.lineTo(v*m*.38,E*1.86),n.bezierCurveTo(v*m*.3,E*1.22,v*m*.12,E*.62,-v*m*.04,E*.16),n.closePath(),n.fill(),n.strokeStyle="rgba(224,150,178,0.55)",n.lineWidth=Math.max(.8,e*.004),n.stroke()}for(let v of[-1,1]){n.save(),n.translate(v*m*.46,-E*.62),n.rotate(v*.3);let P=n.createRadialGradient(-v*m*.24,-E*.18,0,0,0,m*.72);P.addColorStop(0,"#fff8fb"),P.addColorStop(.45,"#ffe1ec"),P.addColorStop(.85,"#f7bdd3"),P.addColorStop(1,"#e89bb8"),n.fillStyle=P,n.beginPath(),n.ellipse(0,0,m*.6,E*.78,0,0,At),n.fill(),n.strokeStyle="rgba(222,148,176,0.60)",n.lineWidth=Math.max(1,e*.005),n.stroke(),n.beginPath(),n.ellipse(v*m*.03,E*.03,m*.3,E*.43,v*-.12,0,At);let U=n.createLinearGradient(0,-E*.45,0,E*.45);U.addColorStop(0,"rgba(98,16,44,0.42)"),U.addColorStop(.55,"rgba(132,34,66,0.25)"),U.addColorStop(1,"rgba(255,226,238,0.22)"),n.fillStyle=U,n.fill(),n.beginPath(),n.ellipse(v*m*.06,E*.06,m*.27,E*.34,0,.2,At*.86),n.strokeStyle="rgba(210,130,160,0.45)",n.lineWidth=Math.max(.8,e*.004),n.stroke(),n.beginPath(),n.ellipse(-v*m*.12,-E*.2,m*.22,E*.25,0,Math.PI*1.02,Math.PI*1.88),n.strokeStyle="rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,e*.005),n.stroke(),n.restore()}let _=n.createRadialGradient(-m*.06,-E*.1,0,0,0,m*.24);_.addColorStop(0,"#ffffff"),_.addColorStop(.55,"#ffe8f1"),_.addColorStop(1,"#eaa5bf"),n.fillStyle=_,n.beginPath(),n.ellipse(0,0,m*.22,E*.42,0,0,At),n.fill(),n.strokeStyle="rgba(214,138,166,0.66)",n.lineWidth=Math.max(.9,e*.0045),n.stroke(),n.restore()}function fm(n,e){let t=e*1.05,i=n.createRadialGradient(0,0,0,0,0,t);i.addColorStop(0,"rgba(255,247,251,0.76)"),i.addColorStop(.3,"rgba(255,212,232,0.48)"),i.addColorStop(.66,"rgba(255,150,200,0.18)"),i.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,t,0,At),n.fill()}function mm(){if(!J||!J.gift)return;let n=J.gift,e=n.w,t=n.h,i=Math.max(1.5,Math.min(3,J.dpr*1.5)),r={x:-.53*e,y:-.03*t,w:1.06*e,h:.59*t},a={x:-.47*e,y:-.42*t,w:1.14*e,h:.49*t},s=e*2.1,l=Math.max(1,Math.min(1.5,640/s));J.giftSprites={frontBox:r,lidBox:a,front:wh(r,i,c=>um(c,e,t)),lid:wh(a,i,c=>pm(c,e,t)),light:wh({x:-e*1.05,y:-e*1.05,w:s,h:s},l,c=>fm(c,e))}}function gm(n,e,t,i){let r=Bt(st.lidStart,st.lidEnd,e),a=.9+.1*Bt(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,l=t.h,c=t.x,h=t.y,d=J.minD,p=.35+.65*Bt(.2,.7,e),u=n.createRadialGradient(c,h-l*.1,0,c,h-l*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),n.fillStyle=u,n.beginPath(),n.arc(c,h-l*.1,s*1.95,0,At),n.fill();let f=(.1+.84*Bt(st.lidStart-.12,st.lidStart+.22,e))*(1-Bt(st.flashEnd,st.flashEnd+.5,e));if(f>.01){let Q=h-l*.52-r*l*.22,ue=n.createLinearGradient(c-s*2.6,0,c+s*2.6,0);ue.addColorStop(0,"rgba(255,150,200,0)"),ue.addColorStop(.5,"rgba(255,222,238,"+.62*f+")"),ue.addColorStop(1,"rgba(255,150,200,0)"),n.fillStyle=ue,n.fillRect(c-s*2.6,Q-Math.max(.8,l*.012),s*5.2,Math.max(1.6,l*.024))}n.save(),n.translate(c,h),n.scale(a,a);let b=s*.78,S=s*.2,m=s*.085,E=-s*.49,_=l*.48,v=l*.5,P=v-_,U=E+b,I=J.giftSprites;n.beginPath(),n.moveTo(E,P),n.lineTo(U,P),n.lineTo(U+S,P-m),n.lineTo(E+S,P-m),n.closePath();let H=n.createLinearGradient(0,P-m,0,P);if(H.addColorStop(0,"#5a2338"),H.addColorStop(1,"#8e3f5c"),n.fillStyle=H,n.fill(),r>.01&&I){let Q=E+b*.46,ue=P-m*.5;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=r;let V=s*1.05;n.drawImage(I.light,Q-V,ue-V*.66,V*2,V*2*.66),n.restore()}I&&n.drawImage(I.front,I.frontBox.x,I.frontBox.y,I.frontBox.w,I.frontBox.h);let q=r*l*.33,W=l*.16;if(n.save(),n.translate(0,P-m*.35-q),n.rotate(-r*.17),n.translate(0,(1-r)*W),I&&n.drawImage(I.lid,I.lidBox.x,I.lidBox.y,I.lidBox.w,I.lidBox.h),n.restore(),e>st.lidStart-.18&&e<st.flashEnd+.55){let Q=Bt(st.lidStart-.18,st.lidStart+.2,e)*(1-Bt(st.flashEnd,st.flashEnd+.55,e));for(let ue=0;ue<16;ue++){let V=ue*2.399,re=s*(.42+.55*(ue*37%10)/10),fe=Math.cos(V)*re,Le=-l*.45+Math.sin(V)*re*.62,ze=.4+.6*Math.sin(e*9+ue*1.7),Ee=Math.max(1,s*.012*(.6+.5*ze));n.globalAlpha=Q*(.35+.45*ze),n.fillStyle=ue%3===0?"#ffe0ee":"#fff4fa",n.fillRect(fe-Ee/2,Le-Ee/2,Ee,Ee)}n.globalAlpha=1}n.restore()}function vm(n,e,t,i,r){let a=r?11:12.5,s=r?15:18,l=13,c=11,h=20,d=1-Bt(5.35,5.95,e);if(d<=.01)return;let p=Math.min(318,t*.42),u=h+Qo.length*s+c*2;n.save(),n.globalAlpha=d*.92,n.fillStyle="rgba(6,10,18,0.70)",$o(n,22,22,p,u,9),n.fill(),n.strokeStyle="rgba(150,190,235,0.16)",n.lineWidth=1,n.stroke(),n.textAlign="left",n.textBaseline="top",n.font="700 "+(a+1)+"px Consolas,Menlo,monospace",n.fillStyle="#e7c98e",n.fillText("noel.js",22+l,22+c),n.font=a+"px Consolas,Menlo,monospace";let f=Qo.reduce((E,_)=>E+_.length,0),S=Math.floor(Bt(.25,st.codeEnd,e)*f),m=null;for(let E=0;E<Qo.length;E++){let _=Qo[E],v=_.slice(0,Math.max(0,Math.min(_.length,S)));S-=_.length,v&&(n.fillStyle=_.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",n.fillText(v,22+l,22+c+h+E*s)),S<0&&!m&&(m={x:22+l+(v?n.measureText(v).width:0),y:22+c+h+E*s}),S===0&&!m&&(m={x:22+l+(v?n.measureText(v).width:0),y:22+c+h+E*s})}m&&Math.floor(e*2.2)%2===0&&(n.fillStyle="#e8f4ff",n.fillText("|",m.x,m.y)),n.restore()}function ym(n,e){let t=n*.5,i=e*.095,r=e*.83,a=n*.215,s=[];for(let l=0;l<9;l++){let c=l/8,h=r-(r-e*.29)*Math.pow(c,1.05),d=e*(.105*(1-c*.55));s.push({cy:h,top:h-d,hw:a*(1-c*.86)*(l===8?.5:1),t:c})}return{cx:t,topY:i,bottomY:r,tiers:s,w:n,h:e}}function pp(n){return[n.x+n.w*(-.49+.78*.46),n.y+n.h*.02-n.w*.085*.5]}function xm(n,e,t,i,r){let a=e.bottomY+i*.028,s=e.topY+i*.03,l=Math.max(e.baseHW*1.045,r*.16),c=a-(a-s)*Math.pow(ii(n,0,1),.9),h=l*Math.pow(1-ii(n,0,1),.86)+r*.005,d=-Math.PI/2+n*At*up;return[e.cx+Math.cos(d)*h,c+Math.sin(d)*h*.215,h]}function Ah(n,e,t){let i=J.skel,r=J.minD,[a,s]=xm(n,i,e,t,r),l=J.gift,[c,h]=pp(l),d=Bt(0,.105,n);return[c+(a-c)*d,h+(s-h)*d]}function fp(n,e){let t=n.tiers.slice().sort((i,r)=>r.cy-i.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let i=0;i<t.length-1;i++){let r=t[i],a=t[i+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),l=s*s*(3-2*s);return Math.max(2,_s(r.hw,a.hw,l))}}return Math.max(2,t[t.length-1].hw)}function _m(n){let e=[],t=J.isMobile?300:460,i=n.bottomY+(n.topY-n.bottomY)*.015,r=n.topY+(n.bottomY-n.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let l=s/t,c=_s(i,r,Math.pow(l,.94)),h=fp(n,c)*.925,d=-Math.PI*.62+l*At*a;e.push([n.cx+Math.cos(d)*h,c+Math.sin(d)*h*.165])}return e}function mp(){let n=Math.random();return n<.42?[255,154,200]:n<.68?[255,196,222]:n<.84?[240,110,162]:n<.94?[255,232,242]:[255,214,170]}function bm(n){let e=Math.random();return n===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:n===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:n===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:n===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:n===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:n===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function Mm(n,e,t,i){let r=ii(i||0,0,Math.max(0,t-.002)),a=Math.max(18,Math.floor(460*Math.max(.04,t-r))),s=[];for(let l=0;l<=a;l++)s.push(Ah(r+(t-r)*l/a,n,e));return s}function Sm(n,e,t,i,r,a,s){if(t<=5e-4||s<=.01)return;let l=ii(i||0,0,Math.max(0,t-.002)),c=Mm(r,a,t,l),h=J.sc;n.save(),n.lineCap="round",n.lineJoin="round";let d=(u,f)=>{n.lineWidth=u*h,n.strokeStyle=f,n.beginPath(),n.moveTo(c[0][0],c[0][1]);for(let b=1;b<c.length-1;b++){let S=(c[b][0]+c[b+1][0])*.5,m=(c[b][1]+c[b+1][1])*.5;n.quadraticCurveTo(c[b][0],c[b][1],S,m)}n.lineTo(c[c.length-1][0],c[c.length-1][1]),n.stroke()};d(17.5,"rgba(255,126,186,"+.06*s+")"),d(9.5,"rgba(255,180,216,"+.105*s+")"),d(7.3,"rgba(186,30,46,"+.96*s+")"),d(4.55,"rgba(249,235,210,"+.99*s+")"),d(.95,"rgba(255,253,242,"+.72*s+")");let p=Math.floor((J.isMobile?54:104)*Math.min(1,t*1.25));n.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let f=(u+.5)/p,b=Math.min(.34,t-l),S=Math.max(l,t-.34)+f*b,m=Math.min(c.length-1,Math.floor(ii((S-l)/Math.max(t-l,1e-4),0,1)*(c.length-1))),E=c[m],_=u*2.17,v=.35+.65*Math.sin(e*4.1+_);if(v<=.02)continue;let P=Math.sin(_*2.9)*10*h,U=(.8+1.9*(.5+.5*Math.sin(_*1.3)))*h;n.globalAlpha=ii(s*v,0,1)*.85,n.fillStyle=u%4===0?"#ffc3df":u%4===1?"#fff1f8":u%4===2?"#ff8fc4":"#ffe6c8",n.fillRect(E[0]+P,E[1]+Math.cos(_*1.7)*7,U,U)}n.restore()}function Em(n,e,t,i,r,a){if(r<=.01)return;let s=25*a,l=n.createRadialGradient(e,t,0,e,t,s);l.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),l.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),l.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),l.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=l,n.beginPath(),n.arc(e,t,s,0,At),n.fill();let c=r*(.62+.18*Math.sin(i*9)),h=n.createLinearGradient(e-s*3.4,0,e+s*3.4,0);h.addColorStop(0,"rgba(255,160,210,0)"),h.addColorStop(.5,"rgba(255,232,244,"+c+")"),h.addColorStop(1,"rgba(255,160,210,0)"),n.fillStyle=h,n.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),n.globalAlpha=c,n.fillStyle="#fff0f6",n.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),n.globalAlpha=1}function Sr(n,e){let t=Math.sin(n*127.1+e*311.7+.137)*43758.5453123;return t-Math.floor(t)}function wm(n){let e=n?[82,62,44]:[176,132,104],t=[];for(let i=0;i<3;i++){let r=e[i];for(let a=0;a<r;a++){let s=i*1e3+a,l=Sr(s,5),c=l<.46?[255,243,250]:l<.74?[255,210,234]:l<.92?[255,164,214]:[255,228,190];t.push({a:a/r*At+(Sr(s,1)-.5)*.055+i*.41,layer:i,rj:.955+.09*Sr(s,2),size:.85+2.05*Math.pow(Sr(s,3),1.7),ph:Sr(s,4)*At,sp:2.1+3.6*Sr(s,6),lift:.55+.85*Sr(s,7),col:c})}}return t}function Tm(n,e,t){let i=st.climbEnd-.14,r=st.roseOut+.38;if(e<i||e>r)return;let a=ii((e-i)/(r-i),0,1),s=J.roseHoldX,l=J.roseHoldY,c=J.minD,h=Bt(0,.14,a),d=1-Bt(.64,1,a);if(h*d<=.01)return;let p=Th(ii((e-i)/.38,0,1)),u=h*d*p;n.save(),n.globalCompositeOperation="lighter",n.translate(s,l),n.scale(1,.19);let f=n.createRadialGradient(0,0,c*.08,0,0,c*.48);f.addColorStop(0,"rgba(255,214,238,0)"),f.addColorStop(.68,"rgba(255,164,214,"+.04*u+")"),f.addColorStop(.86,"rgba(255,222,242,"+.095*u+")"),f.addColorStop(1,"rgba(255,150,205,0)"),n.fillStyle=f,n.beginPath(),n.arc(0,0,c*.48,0,At),n.fill(),n.restore();let b=[1,.7,1.22],S=[0,.075,.035],m=[1,.68,.38],E=[.55,1.05,.32];n.save(),n.globalCompositeOperation="lighter";let _=J.bloomRings||[];for(let v=0;v<_.length;v++){let P=_[v],U=P.layer,I=ii((a-S[U])/(1-S[U]),0,1),H=Th(ii((e-i-S[U]*.55)/.36,0,1)),q=Bt(.27,.96,I),W=Bt(0,.17,I),Q=1-Bt(.61,1,I),ue=W*Q*m[U];if(ue<=.012)continue;let V=.58+.42*Math.sin(e*P.sp+P.ph),re=ii(ue*(.46+.54*V),0,1);if(re<=.015)continue;let fe=c*(.06+.34*H+.075*q)*b[U],Le=c*(.022+.058*H+.028*q)*b[U],ze=P.a+(U===2?e*.2:0),Ee=.5-.5*Math.sin(ze),_e=l+[.004,-.016,.012][U]*c-q*E[U]*c*.03,Re=s+Math.cos(ze)*fe*P.rj+Math.cos(ze)*q*c*.016*P.lift,se=_e+Math.sin(ze)*Le*P.rj-q*c*(.008+.04*Ee)*P.lift*(U===1?1.15:1),ve=P.size*t*(.78+.38*V);if(n.globalAlpha=re,P.size>2.15){let We=ve*5.4;n.globalAlpha=re*.48,n.drawImage(J.lightSprite,Re-We/2,se-We/2,We,We),n.globalAlpha=re}n.fillStyle=Aa(P.col),n.beginPath(),n.arc(Re,se,ve*.62,0,At),n.fill(),P.size>2.05&&U===0&&(n.globalAlpha=re*.55,n.fillRect(Re-ve*1.25,se-ve*.14,ve*2.5,ve*.28),n.fillRect(Re-ve*.14,se-ve*1.25,ve*.28,ve*2.5))}n.restore()}function Am(n,e,t){let i=Bt(st.roseOut-.34,st.roseOut+.46,e)*t;if(i<=.01)return;let r=J.cloud,a=J.w,s=J.h,l=.042*e;n.save(),n.translate(r.x,r.y),n.scale(1,r.sq);let c=n.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);c.addColorStop(0,"rgba(255,192,224,"+.17*i+")"),c.addColorStop(.5,"rgba(255,164,212,"+.1*i+")"),c.addColorStop(.82,"rgba(240,136,200,"+.035*i+")"),c.addColorStop(1,"rgba(240,136,200,0)"),n.fillStyle=c,n.beginPath(),n.arc(0,0,r.R*1.16,0,At),n.fill(),n.rotate(l),n.globalCompositeOperation="lighter",n.globalAlpha=i*.8;let h=r.R*2;n.drawImage(J.cloudTex,-r.R,-r.R,h,h),n.rotate(.8-l*1.5),n.globalAlpha=i*.3,n.drawImage(J.cloudTex,-r.R*.88,-r.R*.88,h*.88,h*.88),n.rotate(-2.1+l*.8),n.globalAlpha=i*.13;let d=h*1.08;n.drawImage(J.cloudTex,-d/2,-d/2,d,d),n.restore()}function xs(n,e){return 1}function Rm(n,e,t,i,r){if(i<=.001)return;let a=30*r*(.55+.45*i),s=.94+.06*Math.sin(performance.now()*.0022),l=n.createRadialGradient(e,t,0,e,t,a*3.3);l.addColorStop(0,"rgba(255,247,214,"+.68*i+")"),l.addColorStop(.26,"rgba(255,218,146,"+.34*i+")"),l.addColorStop(.62,"rgba(255,192,108,"+.11*i+")"),l.addColorStop(1,"rgba(255,178,90,0)"),n.fillStyle=l,n.beginPath(),n.arc(e,t,a*3.3,0,At),n.fill();let c=(u,f,b,S)=>{n.beginPath();for(let m=0;m<u*2;m++){let E=-Math.PI/2+S+m*Math.PI/u,_=m%2===0?f:b,v=e+Math.cos(E)*_,P=t+Math.sin(E)*_;m===0?n.moveTo(v,P):n.lineTo(v,P)}n.closePath()};n.save(),n.globalCompositeOperation="lighter",(u=>{let f=n.createLinearGradient(e-u,0,e+u,0);f.addColorStop(0,"rgba(255,214,140,0)"),f.addColorStop(.5,"rgba(255,246,214,"+.66*i+")"),f.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=f,n.fillRect(e-u,t-.9*r,u*2,1.8*r),n.save(),n.translate(e,t),n.rotate(Math.PI/2),n.fillStyle=f,n.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),n.restore()})(a*2.6),n.restore(),n.save(),n.shadowColor="rgba(255,188,84,0.88)",n.shadowBlur=a*.62;let d=n.createLinearGradient(e,t-a,e,t+a);d.addColorStop(0,"rgba(255,242,178,"+.96*i+")"),d.addColorStop(.48,"rgba(255,205,98,"+.96*i+")"),d.addColorStop(1,"rgba(224,146,48,"+.92*i+")"),n.fillStyle=d,c(5,a*s,a*.43*s,0),n.fill(),n.restore();let p=n.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+i+")"),p.addColorStop(.42,"rgba(255,246,204,"+i+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*i+")"),n.fillStyle=p,c(5,a*.72*s,a*.3*s,0),n.fill(),n.fillStyle="rgba(255,255,248,"+.96*i+")",n.beginPath(),n.arc(e,t,a*.13,0,At),n.fill()}function Cm(){let e=J.isMobile?3600:9e3,t=[];for(let i=0;i<e;i++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Ot(3.2,5.4):a===5?Ot(3,5.1):a===6?Ot(2.3,4.3):a===1?Ot(1.35,2.45):a===4?Ot(1.05,2.5):a===0?Ot(2,4.8):Ot(1.05,2.1);t.push({idx:i,kind:a,size:s,color:bm(a),pink:mp(),delay:Math.random(),cloudAngle:Math.random()*At,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Ot(-.8,.8),burstAngle:Math.random()*At,burstDist:.14+.86*Math.random(),burstSpin:Ot(-1.4,1.4),swirl:Ot(-1,1),lift:Ot(.5,1),tw:Math.random()*At,twSpeed:Ot(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function Pm(){let n=J.skel,e=J.treeRibbonPts,t=J.minD,i=n.bottomY+(n.topY-n.bottomY)*.012,r=n.topY+(n.bottomY-n.topY)*.072;for(let a of J.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*At,u=J.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=n.cx+Math.cos(p)*u,a.ty=n.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),l=_s(i,r,s),c=fp(n,l)*(.91+.075*Math.random()),h=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(h=(h<0?-1:1)*(.52+.45*Math.random()));let d=n.cx+h*c;if(a.tx=d,a.ty=l,a.tnx=h,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=ii(.43*s+.33*(1-Math.abs(h))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Ot(-2.2,2.2),a.ty=u[1]+Ot(-2.2,2.2),a.tnx=(u[0]-n.cx)/Math.max(1,n.baseHW||t*.2),a.tny=.6,a.order=ii(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function Lm(n,e){if(e<st.bloomStart)return;let t=J.skel,i=J.w,r=J.h,a=J.minD,s=J.cloud,l=J.sc,c=s.x,h=s.y,d=s.R,p=s.R*s.sq,u=J.roseHoldX,f=J.roseHoldY,b=J.isMobile?420:880,S=st.bloomStart+.42,m=Bt(st.bloomStart+.34,st.bloomStart+.62,e),E=Bt(st.roseOut-.06,st.roseOut+.42,e);n.save(),n.globalCompositeOperation="lighter";for(let _=0;_<J.parts.length;_++){if(_>=b&&e<st.roseOut)continue;let v=J.parts[_],P=v.cloudAngle+v.cloudSpin*e,U=v.cloudR,I=c+Math.cos(P)*d*U,H=h+Math.sin(P)*p*U,q=Th(ii((e-S-v.delay*.16)/.72,0,1)),W=v.burstAngle,Q=v.burstDist>.42?.8+.2*v.burstDist:.24+.55*v.burstDist,ue=.5-.5*Math.sin(W),V=u+Math.cos(W)*a*(.035+.56*q*Q),re=f+Math.sin(W)*a*(.018+.038*q*Q)-q*a*(.01+.032*ue)*v.lift;V+=Math.cos(W)*E*a*.03*Q,re-=E*a*(.012+.026*ue)*Q*v.lift;let fe=_<b?m*(.2+.66*q)*(.48+.52*Math.sin(e*v.twSpeed+v.tw))*(1-.5*E):0;fe<0&&(fe=0);let Le=v.pink[0],ze=v.pink[1],Ee=v.pink[2],_e=Le,Re=ze,se=Ee,ve=Bt(st.roseOut+v.delay*.24,st.cloudFull+v.delay*.16,e);if(ve>0){let Y=Math.sin(ve*Math.PI)*a*.022*v.swirl;V+=(I-V)*ve+Y,re+=(H-re)*ve+Math.sin(ve*Math.PI)*a*.025;let me=ve*(.38+.44*Math.sin(e*v.twSpeed+v.tw));fe=_<b?Math.max(fe*(1-ve),me):me*Bt(st.roseOut,st.roseOut+.26,e)}let We=0;if(e>=st.fillStart){let Y=st.fillStart+v.order*1.38,me=Bt(Y,Y+.95,e);if(We=me,me>0){let X=1-me,ge=(v.tx-t.cx)/Math.max(1,t.baseHW),Z=a*.042*v.lift,K=c+ii(ge,-1.5,1.5)*d*(.22+.3*v.cloudR)+v.swirl*a*.012,pe=h+(v.cloudR-.46)*p*.85,we=v.tx,Ae=v.ty,O=_s(K,we,.32)+v.swirl*a*.05,Te=_s(pe,Ae,.3)-Z,oe=we+(ge>=0?1:-1)*a*.03*(.3+.7*(1-v.tny)),ce=Ae+a*.02,Be=X*X*X*K+3*X*X*me*O+3*X*me*me*oe+me*me*me*we,qe=X*X*X*pe+3*X*X*me*Te+3*X*me*me*ce+me*me*me*Ae;V=Be,re=qe;let Xe=Bt(.16,.82,me);_e=Le+(v.color[0]-Le)*Xe,Re=ze+(v.color[1]-ze)*Xe,se=Ee+(v.color[2]-Ee)*Xe,me>=1?(V=v.tx+Math.sin(e*.8+v.tw)*1.1,re=v.ty+Math.sin(e*1.15+v.tw)*.9,fe=.78+.22*Math.sin(e*v.twSpeed+v.tw)):fe=(.6+.4*Math.sin(e*v.twSpeed+v.tw))*Bt(0,.14,me)}}if(fe<=.015)continue;let F=xs(V,re);if(F<=.015)continue;fe*=F,fe>1&&(fe=1);let B=We>=.9;if(n.globalCompositeOperation=B&&(v.kind===0||v.kind===2||v.kind===3||v.kind===5||v.kind===6)?"source-over":"lighter",n.globalAlpha=fe*(B?1:.82),B&&v.kind===1){let Y=v.size*3.7*l;n.globalAlpha=fe*.86,n.drawImage(J.lightSprite,V-Y/2,re-Y/2,Y,Y),n.globalAlpha=fe,n.fillStyle=Aa([Math.min(255,_e+18),Math.min(255,Re+18),Math.min(255,se+18)]);let me=v.size*1.05*l;n.fillRect(V-me/2,re-me/2,me,me)}else if(B&&(v.kind===2||v.kind===5)){let Y=v.size*1.14*l*v.sprite;n.drawImage(v.kind===2?J.redBauble:J.goldBauble,V-Y,re-Y,Y*2,Y*2)}else if(B&&v.kind===6){let Y=v.size*1.35*l*v.sprite;n.globalAlpha=fe*.92,n.drawImage(J.snowSprite,V-Y,re-Y,Y*2,Y*2)}else if(B&&v.kind===4){let Y=v.size*1.05*l;n.fillStyle=Aa([_e,Re,se]),n.fillRect(V-Y*.16,re-Y*1.35,Y*.32,Y*2.7),n.fillRect(V-Y*1.35,re-Y*.16,Y*2.7,Y*.32)}else if(B&&v.kind===0){let Y=v.size*l;n.fillStyle=Aa([_e,Re,se]),n.fillRect(V-Y*.62,re-Y*.32,Y*1.24,Y*.64),n.fillStyle="rgba(106,154,116,"+.55*fe+")",n.fillRect(V-Y*.2,re-Y*.58,Y*.4,Y*1.16)}else{let Y=v.size*l*(B?1:.66);n.fillStyle=Aa([_e,Re,se]),n.fillRect(V-Y/2,re-Y/2,Y,Y)}}n.restore()}function Im(n,e,t,i){let r=J.fallers,a=J.isMobile?300:640;if(e>=st.climbStart&&e<=st.climbEnd+.05&&n>0){J.emitAcc+=n*(J.isMobile?170:330);let l=J.sNow;for(;J.emitAcc>=1;){if(J.emitAcc-=1,l<=.01)continue;let c=Math.max(0,l-Math.pow(Math.random(),1.6)*.07),h=Ah(c,t,i),d=Math.sin(c*At*up-Math.PI/2),p={x:h[0]+Ot(-13,13),y:h[1]+Ot(-11,11),vx:Ot(-24,28)-d*10,vy:Ot(10,38),g:Ot(10,24),life:0,max:Ot(2.8,5),size:Ot(1.75,3.45),ph:Ot(0,At),col:mp(),swirl:Ot(-1,1)};r.length>=a?r[J.emitIdx++%a]=p:r.push(p)}}Um(n,e)}function Um(n,e){let t=J.fallers;if(t.length){J.ctx.save(),J.ctx.globalCompositeOperation="lighter";for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.life+=n,r.life>=r.max||r.y>J.h+20){t.splice(i,1);continue}r.vy+=r.g*n,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*n,r.y+=r.vy*n;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let l=xs(r.x,r.y);if(l<=.01)continue;s*=l*Bt(0,.12,a);let c=r.size*J.sc;if(J.ctx.globalAlpha=s,r.size>2.35){let h=c*5.6;J.ctx.globalAlpha=s*.55,J.ctx.drawImage(J.lightSprite,r.x-h/2,r.y-h/2,h,h),J.ctx.globalAlpha=s}J.ctx.fillStyle=Aa(r.col),J.ctx.beginPath(),J.ctx.arc(r.x,r.y,c*.62,0,At),J.ctx.fill(),r.size>2&&(J.ctx.globalAlpha=s*.5,J.ctx.fillRect(r.x-c*1.5,r.y-c*.16,c*3,c*.32),J.ctx.fillRect(r.x-c*.16,r.y-c*1.5,c*.32,c*3))}J.ctx.restore()}}function gp(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(n,e),i=null;try{i=J.getSkeleton&&J.getSkeleton()}catch{}(!i||!i.tiers||!i.tiers.length)&&(i=ym(n,e)),i.baseHW=i.tiers[0].hw,J.w=n,J.h=e,J.minD=t,J.skel=i,J.sc=ii(t/900,.72,1.22);let r=ii(t*.225,142,238)*(J.isMobile?.88:1),a=r*.88;J.gift={w:r,h:a,x:i.cx,y:Math.min(e-a*.95,i.bottomY-a*.44)},mm(),J.roseR=ii(t*.166,88,176),J.roseHoldX=i.cx,J.roseHoldY=i.topY+e*.03,J.cloud={x:n*.5,y:Math.min(e*.93,i.bottomY+e*.095),R:n*.575,sq:J.isMobile?.265:.205},J.revealCx=i.cx,J.revealCy=i.topY+(i.bottomY-i.topY)*.52,J.feather=Math.max(150,t*.34),J.maxR=Math.hypot(Math.max(J.revealCx,n-J.revealCx),Math.max(J.revealCy,e-J.revealCy))+J.feather*.72,J.treeRibbonPts=_m(i),Pm()}function vp(n){if(J||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let e=!!(n&&n.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"#03040b",contain:"strict",isolation:"isolate"});let i=document.createElement("div");Object.assign(i.style,{position:"absolute",inset:"0",willChange:"auto"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),i.appendChild(r),i.appendChild(a),t.appendChild(i),document.body.appendChild(t);let s=a.getContext("2d"),l=Math.min(window.devicePixelRatio||1,2),c=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*l)),a.height=Math.max(1,Math.floor(window.innerHeight*l)),J&&gp()};J={active:!0,start:performance.now(),stage:t,veil:i,dark:r,canvas:a,ctx:s,dpr:l,isMobile:e,getSkeleton:n&&n.getSkeleton||null,onFinish:n&&n.onFinish||null,onReveal:n&&n.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:c},J.cloudTex=dm(e),J.lightSprite=lm(),J.redBauble=dp("#ff6b5d","#a41622","#ffd4b2"),J.goldBauble=dp("#ffe28a","#b7781e","#fff9dd"),J.snowSprite=hm(),J.bloomRings=wm(e),J.parts=Cm(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:J.skel,roseHoldY:J.roseHoldY,roseHoldX:J.roseHoldX,roseR:J.roseR,cloud:J.cloud,gift:J.gift,parts:J.parts.length})),J.bgStars=[];for(let h=0;h<90;h++)J.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*At});return c(),cm(),window.addEventListener("resize",c),t.addEventListener("pointerdown",()=>yp(),{once:!0}),el(),!0}function el(){if(!J||!J.active)return;let n=Math.max(0,(performance.now()-J.start)/1e3),e=J.lastT==null?0:ii(n-J.lastT,0,.05);J.lastT=n;let{ctx:t,dpr:i,isMobile:r}=J,a=window.innerWidth,s=window.innerHeight;(a!==J.w||s!==J.h)&&gp();let l=J.minD,c=J.sc,h=J.skel;t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a,s);let d=window.__NOEL_PERF__?window.__noelPerfLog||(window.__noelPerfLog=[]):null,p=d?performance.now():0,u=d?v=>{let P=performance.now();d.push({T:+n.toFixed(3),name:v,ms:+(P-p).toFixed(2)}),p=P}:null;if(n>=st.revealStart){if(!J.revealed){J.revealed=!0,J.stage.style.background="transparent",J.veil.style.willChange="mask-image, -webkit-mask-image";try{J.onReveal&&J.onReveal()}catch{}}J.revealK=Bt(st.revealStart,st.revealEnd,n),J.holeR=(J.maxR+J.feather*.45)*Math.pow(J.revealK,1.12);let v=Math.max(0,J.holeR-J.feather*.32),P=J.holeR+J.feather,U="radial-gradient(circle at "+J.revealCx.toFixed(1)+"px "+J.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+v.toFixed(1)+"px, rgba(0,0,0,1) "+P.toFixed(1)+"px)";J.veil.style.webkitMaskImage=U,J.veil.style.maskImage=U}if(J.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let v=0;v<J.bgStars.length;v++){let P=J.bgStars[v],U=P.x*a,I=P.y*s,H=xs(U,I);H<=.01||(t.globalAlpha=P.a*H*(.65+.35*Math.sin(n*1.7+P.ph)),t.fillStyle="#a9c0dd",t.fillRect(U,I,P.r,P.r))}t.restore()}let f=xs(Math.max(0,h.cx-a*.5),s*.5)*1;vm(t,n,a,s,r),u&&u("code");let b=ii((n-st.climbStart)/(st.climbEnd-st.climbStart),0,1),S=n<st.climbStart?0:n>=st.climbEnd?1:om(b);J.sNow=S;let m=Ah(S,a,s),E=1,_=1-Bt(1.6,2.42,n);if(_>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=_,t.globalCompositeOperation="source-over",gm(t,n,J.gift,c),t.restore()),u&&u("gift"),n>st.roseOut-.34&&Am(t,n,1),u&&u("cloud"),n>=st.climbStart){let P=(1-Bt(st.fillStart+.35,st.fillStart+1.65,n))*xs(h.cx,s*.5),U=Bt(1.95,2.65,n)*.076;S>U+.01&&Sm(t,n,S,U,a,s,P);let H=(1-Bt(st.roseOut-.02,st.roseOut+.4,n))*Bt(st.flash-.08,st.flash+.12,n);if(H>.01){t.save(),t.globalCompositeOperation="lighter";let q=Bt(st.climbEnd-.18,st.climbEnd+.12,n)*(1-Bt(st.roseOut,st.roseOut+.34,n));Em(t,m[0],m[1],n,H,c*(1+.24*q)),t.restore()}if(n>=st.flash-.08&&n<=st.flashEnd){let q=Math.sin(ii((n-st.flash)/.36,0,1)*Math.PI),[W,Q]=pp(J.gift);t.save(),t.globalCompositeOperation="lighter";let ue=t.createRadialGradient(W,Q,0,W,Q,J.gift.w*1.45);ue.addColorStop(0,"rgba(255,255,255,"+.94*q+")"),ue.addColorStop(.34,"rgba(255,206,232,"+.56*q+")"),ue.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=ue,t.beginPath(),t.arc(W,Q,J.gift.w*1.45,0,At),t.fill(),t.restore()}}u&&u("climb"),Im(e,n,a,s),u&&u("fallers"),Lm(t,n),u&&u("stardust"),Tm(t,n,c),u&&u("rings"),Rm(t,h.cx,h.topY,Bt(st.fillEnd-.1,st.fillEnd+.54,n)*E,c),u&&u("apex"),n>=st.total&&yp()}function yp(){if(!J||!J.active)return;J.active=!1;try{J.resize&&window.removeEventListener("resize",J.resize)}catch{}let n=J.stage;if(n){n.style.pointerEvents="none";try{n.remove()}catch{}}let e=J.onFinish;if(J.onFinish=null,J.onReveal=null,e)try{e()}catch{}}var tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Dm=new ga(-1,1,1,-1,0,1),Rh=class extends vt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},Om=new Rh,Ra=class{constructor(e){this._mesh=new gt(Om,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var il=class extends cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wa.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ra(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bs=class extends cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,l;this.inverse?(s=0,l=1):(s=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},nl=class extends cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ne);this._width=i.width,this._height=i.height,t=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new il(tl),this.copyPass.material.blending=Gu,this.clock=new Sa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}bs!==void 0&&(s instanceof bs?i=!0:s instanceof nl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var al=class extends cn{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ye}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var xp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ca=class n extends cn{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(a,s,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Ui(a,s,{type:sn});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ui(a,s,{type:sn});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let l=xp;this.highPassUniforms=wa.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ne(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=tl;this.copyUniforms=wa.clone(d.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ye,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new Ra(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ne(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ca.BlurDirectionX=new Ne(1,0);Ca.BlurDirectionY=new Ne(0,1);var sl=class extends ya{constructor(e=null){super();let t=new Wi;t.deleteAttribute("uv");let i=new On({side:Ei}),r=new On,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new tr(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let l=new gt(t,i);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);let c=new gt(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new gt(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let d=new gt(t,r);d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),this.add(d);let p=new gt(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new gt(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new gt(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let b=new gt(t,Pa(50));b.position.set(-16.116,14.37,8.208),b.scale.set(.1,2.428,2.739),this.add(b);let S=new gt(t,Pa(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);let m=new gt(t,Pa(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let E=new gt(t,Pa(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);let _=new gt(t,Pa(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let v=new gt(t,Pa(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pa(n){let e=new ri;return e.color.setScalar(n),e}if(!window.__TREE_APP_BOOTED__){let h=function(){return i?Promise.resolve(null):new Promise(o=>{let y=indexedDB.open(t,1);y.onupgradeneeded=x=>{let M=x.target.result;M.objectStoreNames.contains("photos")||M.createObjectStore("photos",{keyPath:"id"}),M.objectStoreNames.contains("music")||M.createObjectStore("music",{keyPath:"id"})},y.onsuccess=x=>{c=x.target.result,o(c)},y.onerror=()=>o(null)})},d=function(o){if(!c)return null;let y=c.transaction("photos","readwrite"),x=Date.now()+Math.random().toString();return y.objectStore("photos").add({id:x,data:o}),x},p=function(){return i?Promise.resolve(i.photos||[]):c?new Promise(o=>{c.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=y=>o(y.target.result)}):Promise.resolve([])},u=function(o){c&&c.transaction("photos","readwrite").objectStore("photos").delete(o)},f=function(){c&&c.transaction("photos","readwrite").objectStore("photos").clear()},b=function(o){if(!c)return;c.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:o})},S=function(){return i&&i.music?Promise.resolve(m(i.music)):c?new Promise(o=>{c.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=y=>o(y.target.result?y.target.result.data:null)}):Promise.resolve(null)},m=function(o){for(var y=o.split(","),x=y[0].match(/:(.*?);/)[1],M=atob(y[1]),w=M.length,g=new Uint8Array(w);w--;)g[w]=M.charCodeAt(w);return new Blob([g],{type:x})},Ss=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=Qe?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let o=document.getElementById("input-line2");if(o.tagName==="INPUT"){let g=document.createElement("textarea");g.id="input-line2",g.className="input-glass",g.placeholder="第二行文字，可输入多行",g.setAttribute("oninput","updateTextConfig()"),o.replaceWith(g)}let y=document.getElementById("font-select");if(!y.querySelector('option[value="cyber"]')){let g=document.createElement("option");g.value="cyber",g.textContent="赛博浪漫",y.appendChild(g)}if(!document.getElementById("cyber-code")){let g=document.createElement("div");g.id="cyber-code",g.setAttribute("aria-hidden","true"),g.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(g)}let x=Ia();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=x.line1,document.getElementById("display-line2").innerText=x.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let M=document.querySelector('button[onclick="triggerPhotoGrab()"]');M&&(M.textContent="放大照片 (X)");let w=document.querySelector("#mb-grab span");w&&(w.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",g=>{hn(g.target.files),g.target.value=""}),Qe||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},hn=function(o){Array.from(o||[]).forEach(y=>{if(!y.type.startsWith("image/"))return;let x=new FileReader;x.onload=M=>{let w=d(M.target.result);As(M.target.result,w)},x.readAsDataURL(y)})},dn=function(){let o=document.getElementById("photo-panel-list");if(!o)return;let y=I.filter(x=>x.type==="PHOTO");document.getElementById("photo-panel-count").textContent=y.length+" 张",o.innerHTML="",y.forEach((x,M)=>{let w=document.createElement("button");w.className="photo-list-button"+(a.focusTarget===x.mesh?" active":"");let g=document.createElement("img");g.alt="",g.src=x.source||x.roundTexture?.image?.toDataURL()||"";let A=document.createElement("span");A.textContent="回忆 "+String(M+1).padStart(2,"0"),w.append(g,A),w.addEventListener("click",()=>focusPhotoById(x.photoId)),o.appendChild(w)})},Tr=function(){let o=document.getElementById("title-container"),y=!1,x=0,M=0,w=A=>{let R=o.getBoundingClientRect();y=!0,x=A.clientX-R.left,M=A.clientY-R.top,o.style.transform="none",o.style.right="auto",o.style.left=R.left+"px",o.style.top=R.top+"px"},g=A=>{if(!y)return;let R=window.innerWidth,T=window.innerHeight;o.style.left=Math.max(-30,Math.min(R-60,Math.round(A.clientX-x)))+"px",o.style.top=Math.max(0,Math.min(T-70,Math.round(A.clientY-M)))+"px"};o.addEventListener("pointerdown",A=>{try{o.setPointerCapture(A.pointerId)}catch{}w(A)}),o.addEventListener("pointermove",g),["pointerup","pointercancel","pointerleave"].forEach(A=>o.addEventListener(A,()=>{y=!1}))},Ia=function(){return{line1:"Merry Christmas",line2:Qe?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},ci=function(o,y,x){let M=Et.clamp((x-o)/(y-o),0,1);return M*M*(3-2*M)},Ar=function(o){pe.forEach(y=>{let x=y.userData.introKind==="core"?y.geometry.index?.count||y.geometry.attributes.position.count:y.userData.count;if(!x)return;let M=Math.floor(x*o);y.geometry.setDrawRange(0,y.userData.introKind==="core"?Math.floor(M/3)*3:M)})},ws=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||($e.active=!0,$e.start=performance.now(),$e.tree=0,$e.ribbon=0,$e.heart=0,$e.ground=0,$e.dust=0,$e.photos=0,$e.codeTyped=-1,$e.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(o=>({element:o,html:o.innerHTML,text:o.textContent})),$e.codeTotal=$e.codeLines.reduce((o,y)=>o+y.text.length,0),$e.line1=document.getElementById("display-line1").innerText,$e.line2=document.getElementById("display-line2").innerText,$e.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Ar(0))},G=function(){$e.active&&($e.active=!1,$e.tree=1,$e.ribbon=1,$e.heart=1,$e.ground=1,$e.dust=1,$e.photos=1,$e.codeLines.forEach(o=>{o.element.innerHTML=o.html}),document.getElementById("display-line1").innerText=$e.line1,document.getElementById("display-line2").innerText=$e.line2,document.getElementById("display-line2").style.opacity=$e.line2Opacity,oe?.userData.lidGroup&&(oe.userData.lidGroup.position.y=0),oe?.userData.light&&(oe.userData.light.intensity=.6),Ar(1))},xe=function(){Qi=!1,G(),!Qe&&!wr&&(wr=!0,setTimeout(()=>{ji==="idle"&&Is()},450))},Ce=function(){if(!$e.active)return;let o=(performance.now()-$e.start)/1e3;if(o>=10){G();return}$e.tree=ci(2.2,7,o),$e.ribbon=ci(.6,3.8,o),$e.heart=ci(6.7,7.7,o),$e.ground=ci(2.6,4.4,o),$e.dust=ci(3.8,7.8,o),$e.photos=ci(4.8,6.5,o);let y=Math.floor(ci(0,6.4,o)*$e.codeTotal);if(y!==$e.codeTyped){$e.codeTyped=y;let x=y,M=-1;$e.codeLines.forEach((g,A)=>{let R=Math.max(0,Math.min(g.text.length,x));g.element.textContent=g.text.slice(0,R),x-=R,R<g.text.length&&M<0&&(M=A)}),M<0&&(M=$e.codeLines.length-1);let w=$e.codeLines[M];if(w){let g=document.createElement("span");g.className="code-cursor",g.textContent=w.element.textContent,w.element.replaceChildren(g)}}document.getElementById("display-line1").textContent=$e.line1.slice(0,Math.floor(ci(7,8.7,o)*$e.line1.length)),document.getElementById("display-line2").textContent=$e.line2.slice(0,Math.floor(ci(8.1,9.8,o)*$e.line2.length)),oe?.userData.lidGroup&&(oe.userData.lidGroup.position.y=.65*ci(.2,1.1,o)*(1-ci(3.8,5.4,o))),oe?.userData.light&&(oe.userData.light.intensity=.6+4*ci(.4,1.4,o)*(1-ci(4.5,7,o))),Ar($e.ribbon)},Fe=function(){let o=window.innerWidth,y=window.innerHeight;if(!U||!_||!r||!r.particles)return null;U.updateMatrixWorld(!0),_.updateMatrixWorld(!0);let x=r.particles.treeHeight,M=r.particles.treeRadius,w=(T,D,L=0)=>{let C=new N(T,D,L).applyMatrix4(U.matrixWorld).project(_);return[(C.x*.5+.5)*o,(1-(C.y*.5+.5))*y]},g=[];for(let T=0;T<=8;T++){let D=T/8,L=-x/2+3.8+D*(x-4.5),C=4-D*1.1,j=M*Math.pow(1-D,.86)+.18,k=L-C*.52,z=w(0,k),ee=w(j*1.02,k),he=w(0,L);g.push({cy:z[1],top:he[1],hw:Math.abs(ee[0]-z[0]),t:D})}g.sort((T,D)=>D.cy-T.cy);let A=w(0,x/2+1.45,0),R=w(0,-x/2+3.8-4*.52,0);return{cx:w(0,0,0)[0],topY:A[1],bottomY:R[1],tiers:g,w:o,h:y}},Ue=function(){let o=JSON.parse(localStorage.getItem("v16_text_config")),y=Ia(),x=o&&o.line1==="把回忆，"&&o.line2==="藏进一树星光。"&&(o.fontKey||"style1")==="style1"||o&&o.line1==="Merry Christmas"&&typeof o.line2=="string"&&(o.line2.includes("折成一棵粉色的树")||o.line2.includes("极光与星海")||o.line2.includes("发光的树"));o&&!x?(document.getElementById("input-line1").value=o.line1||"",document.getElementById("input-line2").value=o.line2||"",document.getElementById("font-select").value=o.fontKey||"cyber",document.getElementById("slider-fontsize").value=o.size||100,document.getElementById("color-picker").value=o.color||"#ffd5ea",Ke(o.fontKey,o.line1,o.line2,o.size,o.color)):(x&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=y.line1,document.getElementById("input-line2").value=y.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",Ke("cyber",y.line1,y.line2,100,"#e8f3ff"))},Ke=function(o,y,x,M,w){let g=l[o]||l.style1,A=document.getElementById("display-line1"),R=document.getElementById("display-line2"),T=document.getElementById("title-container"),D=Number(M)||100;if(T.classList.toggle("cyber-copy",o==="cyber"),A.innerText=y,R.innerText=x,A.style.color=w,R.style.color=w,A.style.textTransform=g.transform,R.style.textTransform=g.transform,o==="cyber"){T.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",A.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",R.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",A.style.fontSize=(Qe?.37:.52)*D+"px",R.style.fontSize=(Qe?.17:.185)*D+"px",A.style.letterSpacing="1px",R.style.letterSpacing=Qe?"2px":"3px",A.style.lineHeight="1.15",R.style.lineHeight=Qe?"1.55":"1.75",A.style.whiteSpace="nowrap",R.style.whiteSpace="pre-line",R.style.marginTop=Qe?"8px":"20px",R.style.opacity=".88",A.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",R.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}T.style.fontFamily=g.font,A.style.fontFamily="inherit",R.style.fontFamily="inherit",A.style.letterSpacing=g.spacing,R.style.letterSpacing=g.spacing,A.style.textShadow=g.shadow,R.style.textShadow=g.shadow,A.style.lineHeight="1.45",R.style.lineHeight="1.45",A.style.whiteSpace="nowrap",R.style.whiteSpace="pre-line",R.style.marginTop="2px",R.style.opacity="1";let L=Qe?.34:.48;A.style.fontSize=L*D+"px",R.style.fontSize=L*D+"px"},ft=function(){if(!(xt||!ge.src))try{Mt||(Mt=new(window.AudioContext||window.webkitAudioContext));let o=Mt.createMediaElementSource(ge);xt=Mt.createAnalyser(),xt.fftSize=256,xt.smoothingTimeConstant=.78,o.connect(xt),xt.connect(Mt.destination),Nn=new Uint8Array(xt.frequencyBinCount)}catch(o){console.warn("audio analyser unavailable",o),xt=null}},mt=function(){ft(),Mt&&Mt.state==="suspended"&&Mt.resume()},bt=function(o){document.getElementById("play-btn").innerText=o?"⏸":"⏯"},dt=function(){let o=document.getElementById("gesture-hint");if(!o)return;let x={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,M=typeof Qe<"u"&&Qe,w=window.__treeDebug&&window.__treeDebug.gestureState,g={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},A={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},R;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)R=" · "+a.gestureNotice;else if(a.gestureLock){let L=w&&w.holdCandidate&&w.holdCandidate!==w.lockedMode&&w.holdMs>60?w.holdCandidate:null;if(L){let C=Math.min(99,Math.round(w.holdMs/Ut.switchHoldMs*100)),j=Math.max(0,(Ut.switchHoldMs-w.holdMs)/1e3);R=M?" · 🔒 保持"+g[L]+" "+C+"% → "+A[L]:" · 🔒 保持「"+g[L]+"」"+C+"%（再保持 "+j.toFixed(1)+" 秒 → "+A[L]+"）"}else{let C=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";R=M?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+x+C+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?R=M?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?R=M?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?R=M?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?R=M?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":R=M?" · 可做手势选择":" · 未锁定，可做手势选择";let T=typeof Oh=="function"?Oh():"",D="状态: "+x+R+T;o.innerText!==D&&(o.innerText=D)},Rt=function(){let o=document.getElementById("canvas-container");E=new ya;let y=document.createElement("canvas");y.width=768,y.height=768;let x=y.getContext("2d"),M=x.createRadialGradient(414,300,22,384,384,590);M.addColorStop(0,"#3d695e"),M.addColorStop(.28,"#335f55"),M.addColorStop(.55,"#2b5149"),M.addColorStop(.8,"#22413b"),M.addColorStop(1,"#17322e"),x.fillStyle=M,x.fillRect(0,0,768,768);let w=kt(17170);for(let A=0;A<8200;A++){let R=w()*768,T=w()*768,D=.012+w()*.024;x.fillStyle=w()<.54?`rgba(214,238,226,${D})`:`rgba(8,30,27,${D})`,x.fillRect(R,T,1+w()*1.6,1+w()*1.6)}let g=new bn(y);g.colorSpace=qt,E.background=g,E.fog=new Do(1982779,.00125),_=new bi(42,window.innerWidth/window.innerHeight,.1,1e3),_.position.set(0,Qe?1:2,Qe?68:48),v=new ls({antialias:!Qe,alpha:!1,powerPreference:"high-performance"}),v.setSize(window.innerWidth,window.innerHeight),v.setPixelRatio(Math.min(window.devicePixelRatio,Qe?1.25:1.5)),v.toneMapping=xh,v.toneMappingExposure=1.06,o.appendChild(v.domElement),U=new zt,U.position.set(0,Qe?-2.2:2.35,0),E.add(U)},Lt=function(){let o=new va(v);E.environment=o.fromScene(new sl,.04).texture},Zt=function(){E.add(new Yo(16773338,.88));let o=new tr(16763257,2.2,26);o.position.set(0,4,7),U.add(o);let y=new ys(16770227,720);y.position.set(26,36,42),y.angle=.52,y.penumbra=.55,E.add(y);let x=new ys(10999237,380);x.position.set(-28,16,22),E.add(x);let M=new jo(16773595,.82);M.position.set(0,0,50),E.add(M)},Bi=function(){let o=new al(E,_),y=new Ca(new Ne(window.innerWidth,window.innerHeight),1.5,.4,.85);y.threshold=.66,y.strength=Qe?.46:.6,y.radius=.58,P=new rl(v),P.addPass(o),P.addPass(y)},$i=function(){let o=(ut,Jt=!1)=>{let Ht=new bn(ut);return Ht.colorSpace=qt,Ht.needsUpdate=!0,Jt&&(Ht.wrapS=Ht.wrapT=ss),Ht},y=document.createElement("canvas");y.width=128,y.height=128;let x=y.getContext("2d");x.fillStyle="#ffffff",x.fillRect(0,0,128,128),x.fillStyle="#880000",x.beginPath();for(let ut=-128;ut<256;ut+=32)x.moveTo(ut,0),x.lineTo(ut+32,128),x.lineTo(ut+16,128),x.lineTo(ut-16,0);x.fill(),fe=o(y,!0),fe.repeat.set(3,3);let M=document.createElement("canvas");M.width=256,M.height=256;let w=M.getContext("2d"),g=w.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.15,"rgba(255,246,220,.68)"),g.addColorStop(.42,"rgba(255,205,125,.18)"),g.addColorStop(1,"rgba(255,177,82,0)"),w.fillStyle=g,w.fillRect(0,0,256,256),Le=o(M);let A=document.createElement("canvas");A.width=128,A.height=128;let R=A.getContext("2d"),T=R.createRadialGradient(64,64,0,64,64,64);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(.12,"rgba(255,247,226,.95)"),T.addColorStop(.34,"rgba(255,216,140,.30)"),T.addColorStop(1,"rgba(255,188,94,0)"),R.fillStyle=T,R.fillRect(0,0,128,128),ze=o(A);let D=(ut,Jt,Ht,si,Di,Zi,gi)=>{ut.beginPath();for(let kn=0;kn<10;kn++){let Ur=-Math.PI/2+kn*Math.PI/5,Dr=kn%2===0?si:Di,ka=Jt+Math.cos(Ur)*Dr,Ga=Ht+Math.sin(Ur)*Dr;kn===0?ut.moveTo(ka,Ga):ut.lineTo(ka,Ga)}ut.closePath(),ut.fillStyle=Zi,gi&&(ut.strokeStyle=gi,ut.lineWidth=Math.max(2,si*.045),ut.stroke()),ut.fill()},L=document.createElement("canvas");L.width=256,L.height=256;let C=L.getContext("2d");C.drawImage(M,32,32,192,192),C.save(),C.shadowColor="#ffd47c",C.shadowBlur=26,D(C,128,128,78,32,"#fff1bd","#ffd37a"),C.restore(),D(C,128,128,43,18,"#ffffff",null),Ee=o(L);let j=document.createElement("canvas");j.width=512,j.height=512;let k=j.getContext("2d"),z=k.createRadialGradient(256,256,0,256,256,256);z.addColorStop(0,"rgba(255,249,224,.96)"),z.addColorStop(.17,"rgba(255,214,120,.52)"),z.addColorStop(.48,"rgba(255,170,60,.13)"),z.addColorStop(1,"rgba(255,150,40,0)"),k.fillStyle=z,k.fillRect(0,0,512,512),k.save(),k.shadowColor="#ffce5a",k.shadowBlur=42;let ee=k.createRadialGradient(256,248,6,256,256,175);ee.addColorStop(0,"#fffbe8"),ee.addColorStop(.42,"#ffedaa"),ee.addColorStop(.74,"#f4c348"),ee.addColorStop(1,"#d3931d"),D(k,256,256,176,61,ee,"#ffe9a0"),k.restore(),k.save(),k.shadowColor="#fff6d0",k.shadowBlur=16,D(k,256,256,92,34,"rgba(255,250,226,.92)",null),k.restore(),Re=o(j);let he=document.createElement("canvas");he.width=512,he.height=128;let le=he.getContext("2d"),Se=le.createLinearGradient(0,0,512,0);Se.addColorStop(0,"rgba(255,196,96,0)"),Se.addColorStop(.28,"rgba(255,211,126,.14)"),Se.addColorStop(.465,"rgba(255,239,197,.86)"),Se.addColorStop(.5,"rgba(255,255,255,1)"),Se.addColorStop(.535,"rgba(255,239,197,.86)"),Se.addColorStop(.72,"rgba(255,211,126,.14)"),Se.addColorStop(1,"rgba(255,196,96,0)"),le.fillStyle=Se,le.fillRect(0,58,512,12);let De=le.createLinearGradient(0,0,0,128);De.addColorStop(0,"rgba(0,0,0,0)"),De.addColorStop(.43,"rgba(0,0,0,.16)"),De.addColorStop(.5,"rgba(0,0,0,1)"),De.addColorStop(.57,"rgba(0,0,0,.16)"),De.addColorStop(1,"rgba(0,0,0,0)"),le.globalCompositeOperation="destination-in",le.fillStyle=De,le.fillRect(0,0,512,128),se=o(he);let Ge=document.createElement("canvas");Ge.width=256,Ge.height=256;let $=Ge.getContext("2d"),ie=(ut,Jt,Ht)=>{$.save(),$.translate(128,128),$.strokeStyle=ut,$.lineWidth=Jt,$.lineCap="round",$.shadowColor="#cfe9df",$.shadowBlur=Ht;for(let si=0;si<6;si++)$.save(),$.rotate(si*Math.PI/3),$.beginPath(),$.moveTo(0,-106),$.lineTo(0,106),$.moveTo(0,-68),$.lineTo(-22,-88),$.moveTo(0,-68),$.lineTo(22,-88),$.moveTo(0,-40),$.lineTo(-17,-56),$.moveTo(0,-40),$.lineTo(17,-56),$.stroke(),$.restore();$.restore()};ie("#b9dfd1",12,16),ie("#ffffff",6,8),$.fillStyle="#ffffff",$.beginPath(),$.arc(128,128,11,0,Math.PI*2),$.fill(),ve=o(Ge);let de=document.createElement("canvas");de.width=256,de.height=256;let ae=de.getContext("2d");ae.save(),ae.shadowColor="#ffd77d",ae.shadowBlur=20;let ye=ae.createLinearGradient(66,75,190,210);ye.addColorStop(0,"#fff3bd"),ye.addColorStop(.38,"#e9b954"),ye.addColorStop(.72,"#c7892d"),ye.addColorStop(1,"#ffe29a"),ae.strokeStyle="#ffe4a0",ae.lineWidth=13,ae.beginPath(),ae.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),ae.stroke(),ae.fillStyle=ye,ae.beginPath(),ae.moveTo(102,92),ae.bezierCurveTo(89,110,90,143,74,173),ae.quadraticCurveTo(60,185,52,185),ae.quadraticCurveTo(128,203,204,185),ae.quadraticCurveTo(196,185,182,173),ae.bezierCurveTo(166,143,167,110,154,92),ae.quadraticCurveTo(128,75,102,92),ae.closePath(),ae.fill(),ae.strokeStyle="rgba(255,244,197,.72)",ae.lineWidth=5,ae.beginPath(),ae.moveTo(88,170),ae.quadraticCurveTo(128,184,168,170),ae.stroke(),ae.restore(),ae.fillStyle="#f3bf5b",ae.beginPath(),ae.arc(128,199,13,0,Math.PI*2),ae.fill(),We=o(de);let He=document.createElement("canvas");He.width=256,He.height=256;let Oe=He.getContext("2d");Oe.save(),Oe.shadowColor="rgba(255,228,176,.82)",Oe.shadowBlur=20;let Je=Oe.createLinearGradient(70,45,190,225);Je.addColorStop(0,"#fffdf5"),Je.addColorStop(.38,"#fff2d6"),Je.addColorStop(.72,"#e2c285"),Je.addColorStop(1,"#a9864e"),Oe.fillStyle=Je,Oe.beginPath(),Oe.moveTo(128,26),Oe.bezierCurveTo(154,70,198,112,193,164),Oe.bezierCurveTo(188,214,159,232,128,232),Oe.bezierCurveTo(97,232,68,214,63,164),Oe.bezierCurveTo(58,112,102,70,128,26),Oe.closePath(),Oe.fill(),Oe.restore(),Oe.fillStyle="rgba(255,255,255,.48)",Oe.beginPath(),Oe.moveTo(128,43),Oe.lineTo(151,112),Oe.lineTo(128,194),Oe.lineTo(108,112),Oe.closePath(),Oe.fill(),Oe.fillStyle="rgba(255,255,255,.22)",Oe.beginPath(),Oe.moveTo(75,151),Oe.lineTo(108,112),Oe.lineTo(128,194),Oe.lineTo(83,197),Oe.closePath(),Oe.fill(),Oe.fillStyle="rgba(86,61,28,.16)",Oe.beginPath(),Oe.moveTo(181,151),Oe.lineTo(151,112),Oe.lineTo(128,194),Oe.lineTo(173,197),Oe.closePath(),Oe.fill(),Oe.strokeStyle="rgba(255,255,255,.78)",Oe.lineWidth=5,Oe.beginPath(),Oe.moveTo(128,31),Oe.bezierCurveTo(154,72,194,114,190,164),Oe.stroke(),F=o(He);let _t=document.createElement("canvas");_t.width=256,_t.height=256;let Ve=_t.getContext("2d");Ve.save(),Ve.shadowColor="rgba(255,255,255,.65)",Ve.shadowBlur=14;let at=Ve.createRadialGradient(102,92,10,128,132,102);at.addColorStop(0,"#ffffff"),at.addColorStop(.28,"#f2f2f2"),at.addColorStop(.62,"#b9b9b9"),at.addColorStop(1,"#6e6e6e"),Ve.fillStyle=at,Ve.beginPath(),Ve.arc(128,136,94,0,Math.PI*2),Ve.fill(),Ve.restore(),Ve.fillStyle="rgba(255,255,255,.85)",Ve.beginPath(),Ve.ellipse(98,98,26,16,-.6,0,Math.PI*2),Ve.fill(),Ve.fillStyle="rgba(255,255,255,.3)",Ve.beginPath(),Ve.ellipse(158,178,20,11,-.5,0,Math.PI*2),Ve.fill(),Ve.fillStyle="#d8d8d8",Ve.fillRect(116,30,24,16),Ve.strokeStyle="#a8a8a8",Ve.lineWidth=3,Ve.strokeRect(116,30,24,16),Ve.strokeStyle="#e8e8e8",Ve.lineWidth=5,Ve.beginPath(),Ve.arc(128,26,10,Math.PI,Math.PI*2),Ve.stroke(),B=o(_t);let St=document.createElement("canvas");St.width=256,St.height=256;let Me=St.getContext("2d");Me.save(),Me.translate(148,128),Me.shadowColor="rgba(255,220,220,.55)",Me.shadowBlur=10,Me.strokeStyle="#fdfdfd",Me.lineWidth=32,Me.lineCap="round",Me.beginPath(),Me.moveTo(0,96),Me.lineTo(0,-52),Me.arc(-44,-52,44,0,Math.PI,!0),Me.stroke(),Me.strokeStyle="#d92b1f",Me.lineWidth=32,Me.setLineDash([24,20]),Me.beginPath(),Me.moveTo(0,96),Me.lineTo(0,-52),Me.arc(-44,-52,44,0,Math.PI,!0),Me.stroke(),Me.restore(),Y=o(St);let ne=document.createElement("canvas");ne.width=128,ne.height=128;let te=ne.getContext("2d");te.fillStyle="#ffffff",te.strokeStyle="#b8b8b8",te.lineWidth=3,te.beginPath(),te.moveTo(64,58),te.bezierCurveTo(30,26,10,40,18,64),te.bezierCurveTo(22,82,44,84,64,62),te.closePath(),te.fill(),te.stroke(),te.beginPath(),te.moveTo(64,58),te.bezierCurveTo(98,26,118,40,110,64),te.bezierCurveTo(106,82,84,84,64,62),te.closePath(),te.fill(),te.stroke(),te.beginPath(),te.moveTo(58,66),te.lineTo(44,104),te.lineTo(56,100),te.lineTo(62,74),te.closePath(),te.fill(),te.stroke(),te.beginPath(),te.moveTo(70,66),te.lineTo(84,104),te.lineTo(72,100),te.lineTo(66,74),te.closePath(),te.fill(),te.stroke(),te.beginPath(),te.arc(64,60,10,0,Math.PI*2),te.fillStyle="#f4f4f4",te.fill(),te.stroke(),_e=o(ne);let Pe=document.createElement("canvas");Pe.width=512,Pe.height=256;let Ie=Pe.getContext("2d");Ie.clearRect(0,0,512,256);let ke=kt(17171);Ie.lineCap="round",Ie.lineJoin="round",Ie.strokeStyle="#263b2b",Ie.lineWidth=7,Ie.beginPath(),Ie.moveTo(7,130),Ie.bezierCurveTo(150,116,340,142,503,127),Ie.stroke(),Ie.strokeStyle="#61734a",Ie.lineWidth=2,Ie.beginPath(),Ie.moveTo(10,126),Ie.bezierCurveTo(154,112,340,137,500,123),Ie.stroke();let ot=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let ut=.03;ut<1;ut+=.032){let Jt=20+ut*455,Ht=130+Math.sin(ut*4.1)*12,si=(22+Math.pow(Math.sin(Math.PI*Math.min(1,ut*1.02)),.68)*88)*(.76+ke()*.28);for(let Di of[-1,1]){if(ke()<.14)continue;let Zi=si*(.62+ke()*.38),gi=Jt+Zi*(.36+ke()*.24),kn=Ht+Di*Zi*(.68+ke()*.2);Ie.strokeStyle=ke()<.5?"#314a31":"#4a5d39",Ie.lineWidth=2.1+ke()*1.3,Ie.beginPath(),Ie.moveTo(Jt,Ht),Ie.quadraticCurveTo(Jt+Zi*.24,Ht+Di*Zi*.35,gi,kn),Ie.stroke();for(let Ur=0;Ur<11;Ur++){let Dr=Ur/10,ka=Jt+(gi-Jt)*Dr,Ga=Ht+(kn-Ht)*Dr+Di*Math.sin(Dr*Math.PI)*5;for(let Pl=0;Pl<2;Pl++){let rd=(Pl?.5:-.5)+(ke()-.5)*.36,ad=7+ke()*15;Ie.strokeStyle=ot[Math.min(ot.length-1,Math.floor(ke()*ot.length))],Ie.globalAlpha=.72+ke()*.25,Ie.lineWidth=1.1+ke()*1.85,Ie.beginPath(),Ie.moveTo(ka,Ga),Ie.lineTo(ka+Math.cos(rd)*ad+(ke()-.5)*3,Ga+Math.sin(rd)*ad+Di*2.5),Ie.stroke()}}Ie.globalAlpha=1}}for(let ut=0;ut<720;ut++){let Jt=10+ke()*496,Ht=Math.sin(Math.PI*Math.min(1,Jt/512))*.68+.28,si=130+(ke()-.5)*170*Ht,Di=-Math.PI*.5+(ke()-.5)*2.75,Zi=10+ke()*20;Ie.strokeStyle=ot[Math.floor(ke()*ot.length)],Ie.globalAlpha=.42+ke()*.42,Ie.lineWidth=1.2+ke()*2.1,Ie.beginPath(),Ie.moveTo(Jt,si),Ie.lineTo(Jt+Math.cos(Di)*Zi,si+Math.sin(Di)*Zi),Ie.stroke()}Ie.globalAlpha=1,me=o(Pe);let rt=document.createElement("canvas");rt.width=512,rt.height=96;let lt=rt.getContext("2d"),Gt=lt.createLinearGradient(0,0,0,96);Gt.addColorStop(0,"#d9ccb0"),Gt.addColorStop(.14,"#f7efdc"),Gt.addColorStop(.5,"#f3ead5"),Gt.addColorStop(.86,"#f7efdc"),Gt.addColorStop(1,"#d2c3a6"),lt.fillStyle=Gt,lt.fillRect(0,0,512,96);for(let ut=16;ut<82;ut+=5)lt.fillStyle=ut%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",lt.fillRect(0,ut,512,1);lt.fillStyle="#b82e28",lt.fillRect(0,0,512,13),lt.fillRect(0,83,512,13),lt.fillStyle="#8d1f1d",lt.fillRect(0,0,512,3),lt.fillRect(0,93,512,3),lt.fillStyle="#d7aa58",lt.fillRect(0,15,512,3),lt.fillRect(0,78,512,3),lt.fillStyle="rgba(255,255,255,.28)",lt.fillRect(0,22,512,2);for(let ut=32;ut<512;ut+=64)lt.fillStyle="rgba(115,89,56,.15)",lt.fillRect(ut,20,1,56),lt.fillStyle="rgba(255,255,255,.2)",lt.fillRect(ut+2,20,1,56);X=o(rt,!0)},kt=function(o){let y=o>>>0;return()=>(y=Math.imul(y,1664525)+1013904223>>>0,y/4294967296)},Nt=function(o,y,x="star"){let M=()=>Math.sqrt(-2*Math.log(Math.max(1e-6,y())))*Math.cos(Math.PI*2*y()),w=Math.PI*2;if(x==="foreground")return o.set((y()*2-1)*43,(y()*2-1)*23,12+y()*13),o;if(x==="deep")return o.set((y()*2-1)*67,(y()*2-1)*33,-36+y()*21),o;if(x==="halo")return o.set(M()*19,M()*10.5,M()*7.8-11),o;let g=y(),A,R;if(g<.2)A=Math.pow(y(),.72)*6.1+Math.abs(M())*1.75,R=y()*w+A*.25;else if(g<.9){let C=y()<.5?0:Math.PI;A=2.1+Math.pow(y(),.7)*31.2,R=C+A*.19+Math.sin(A*.33+C)*.31+M()*.105}else A=8+Math.pow(y(),.66)*27.5,R=y()*w;let T=Math.cos(R)*A*1.08+Math.sin(A*.17)*1.15-.65,D=Math.sin(R)*A*.66+M()*(.38+.038*A)+.35,L=-11+(y()*2-1)*(4.7+5.2*Math.exp(-A*.045))+M()*(x==="bokeh"?2.1:1.35);return o.set(Et.clamp(T,-39,39),Et.clamp(D,-22,22),Et.clamp(L,-28,5)),o},ai=function(){return new Xt({transparent:!0,depthWrite:!1,blending:ht,side:Ni,toneMapped:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Fi=function({z:o,baseY:y,width:x,maxPeak:M,seed:w,bottomColor:g,midColor:A,topColor:R,opacity:T}){let D=kt(w),L=Qe?88:148,C=x/(L-1),j=-x/2,k=[];for(let te of[-1,1])for(let Pe=0;Pe<6;Pe++){let Ie=te*x*(.075+D()*.39),ke=Pe===0?1:Pe===1?.82:.36+D()*.34;k.push({x:Ie,h:M*ke*(.76+D()*.25),w:M*(Pe<2?1.55+D()*.55:.88+D()*.5)})}k.push({x:-x*.035,h:M*.23,w:M*1.25},{x:x*.07,h:M*.19,w:M*1.05});let z=[];for(let te=0;te<L;te++){let Pe=j+te*C,Ie=Math.abs(Pe)/(x*.5),ke=M*(.065+.045*Math.min(1,Ie));for(let ot of k){let rt=ot.h*Math.max(0,1-Math.abs(Pe-ot.x)/ot.w);rt>ke&&(ke=rt)}ke*=.93+.055*Math.sin(Pe*1.17+w*.13)+.035*Math.sin(Pe*2.83+w*.07),ke+=Math.abs(Math.sin(Pe*1.62+w))*M*.032*(.22+Ie),te%3===0&&(ke*=1.04+D()*.055),z.push(Math.max(M*.025,ke))}let ee=[0,.3,.62,.86,1],he=[],le=[],Se=[],De=new Ye,Ge=new Ye(g),$=new Ye(A),ie=new Ye(R);for(let te=0;te<L;te++){let Pe=j+te*C,Ie=z[te],ke=Et.clamp((Ie/M-.18)/.58,0,1);for(let ot=0;ot<ee.length;ot++){let rt=ee[ot],lt=ot===3?Math.sin(Pe*2.1+w)*.22:Math.sin(Pe*1.13+w*.7+ot)*.1;he.push(Pe+Math.sin(Pe*1.7+ot)*.18,y+Ie*rt+lt,o),ot===0?De.copy(Ge):ot===1?De.copy(Ge).lerp($,.5):ot===2?De.copy($).lerp(ie,.18):De.copy($).lerp(ie,.5+ke*.38),De.offsetHSL(0,0,(D()-.5)*.035),le.push(De.r,De.g,De.b)}}for(let te=0;te<L-1;te++)for(let Pe=0;Pe<ee.length-1;Pe++){let Ie=te*5+Pe,ke=(te+1)*5+Pe,ot=te*5+Pe+1,rt=(te+1)*5+Pe+1;(te+Pe)%2===0?Se.push(Ie,ke,ot,ke,rt,ot):Se.push(Ie,ke,rt,Ie,rt,ot)}let de=new vt;de.setAttribute("position",new pt(he,3)),de.setAttribute("color",new pt(le,3)),de.setIndex(Se);let ae=de.toNonIndexed();de.dispose();let ye=ae.attributes.color;for(let te=0;te<ye.count;te+=3){let Pe=.85+D()*.22;for(let Ie=0;Ie<3;Ie++){let ke=(te+Ie)*3;ye.array[ke]*=Pe,ye.array[ke+1]*=Pe,ye.array[ke+2]*=Math.min(1.25,Pe*1.04)}}ye.needsUpdate=!0;let He=new ri({vertexColors:!0,transparent:!0,opacity:T,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Ni});He.userData.baseOpacity=T;let Oe=new gt(ae,He);Oe.renderOrder=-12;let Je=new zt;Je.add(Oe);let _t=Qe?90:210,Ve=new Float32Array(_t*3),at=new Float32Array(_t*3),St=new Ye;for(let te=0;te<_t;te++){let Pe=Math.floor(D()*(L-1)),Ie=.28+D()*.72,ke=z[Pe]*Ie,ot=j+Pe*C+(D()-.5)*C;Ve[te*3]=ot,Ve[te*3+1]=y+ke+.25,Ve[te*3+2]=o+.55+D()*.3,St.set(D()<.34?15398143:10274047).multiplyScalar(.58+D()*.34),at[te*3]=St.r,at[te*3+1]=St.g,at[te*3+2]=St.b}let Me=new vt;Me.setAttribute("position",new et(Ve,3)),Me.setAttribute("color",new et(at,3));let ne=new li(Me,new ui({map:ze,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ht,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return ne.userData.baseOpacity=.34,ne.renderOrder=-11,Je.add(ne),Je},Ai=function(){return new Xt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,side:Ni,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new Ft(0,0,9,0)},uRippleB:{value:new Ft(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},It=function(){return new Xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,side:Ni,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Ct=function({z:o,baseY:y,width:x,maxPeak:M,seed:w,bottomColor:g,midColor:A,topColor:R,opacity:T}){let D=M+8,L=new Xt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Ni,uniforms:{uSeed:{value:w*.0137},uHeight:{value:D},uPeak:{value:M},uFade:{value:1},uLow:{value:new Ye(g)},uMid:{value:new Ye(A)},uHigh:{value:new Ye(R)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`});L.userData.baseOpacity=T;let C=new gt(new wi(x,D,1,1),L);C.position.set(0,y+D*.5,o),C.frustumCulled=!1;let j=new zt;return j.add(C),j},ar=function(){return new Xt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,fog:!1,side:Ni,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new Ft(0,0,9,0)},uRippleB:{value:new Ft(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},Ua=function(){let o=new zt;o.name="ReferenceWinterScene",E.add(o);let y=Qe?-16:-13.65,x=new Xt({transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uBlend:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uBlend;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    void main(){
                        vec2 p=vUv-.5;float r=length(p*vec2(1.0,1.22));
                        vec3 teal=mix(vec3(.22,.395,.355),vec3(.075,.175,.155),smoothstep(.02,.72,r));
                        vec3 night=mix(vec3(.008,.017,.046),vec3(.002,.006,.020),smoothstep(.10,.72,r));
                        night+=vec3(.010,.019,.042)*exp(-pow((vUv.y-.25)*4.8,2.0));
                        float dust=hash21(floor(vUv*vec2(620.0,360.0)))*.0025;
                        gl_FragColor=vec4(mix(teal,night,uBlend)-dust*uBlend,1.0);
                    }`}),M=new gt(new wi(210,125),x);M.position.set(0,0,-120),M.frustumCulled=!1,M.renderOrder=-100,M.visible=!1,E.add(M);let w=It(),g=new gt(new wi(Qe?270:235,96),w);g.position.set(0,Qe?26:25,-121),g.renderOrder=-17,o.add(g);let A=Qe?720:1750,R=new Float32Array(A*3),T=new Float32Array(A*3),D=new Ye,L=kt(771877);for(let ae=0;ae<A;ae++){R[ae*3]=(L()-.5)*240,R[ae*3+1]=y+12+Math.pow(L(),.72)*78,R[ae*3+2]=-112+L()*4;let ye=L();D.set(ye<.5?14477823:ye<.78?16777215:ye<.92?10469618:16770736),D.multiplyScalar(.42+L()*.55),T[ae*3]=D.r,T[ae*3+1]=D.g,T[ae*3+2]=D.b}let C=new vt;C.setAttribute("position",new et(R,3)),C.setAttribute("color",new et(T,3));let j=new li(C,new ui({map:ze,size:Qe?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ht,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-22,o.add(j);let k=Ct({z:-126,baseY:y,width:340,maxPeak:23,seed:337,bottomColor:463654,midColor:1057087,topColor:3100543,opacity:.4});k.renderOrder=-15,o.add(k);let z=Ct({z:-109,baseY:y,width:305,maxPeak:25,seed:4207,bottomColor:397343,midColor:859449,topColor:3692676,opacity:.96});z.renderOrder=-14,o.add(z);let ee=Ct({z:-89,baseY:y,width:255,maxPeak:18.5,seed:9913,bottomColor:331035,midColor:727344,topColor:2836077,opacity:1});ee.renderOrder=-13,o.add(ee),k.traverse(ae=>{ae.renderOrder=-15}),z.traverse(ae=>{ae.renderOrder=-14}),ee.traverse(ae=>{ae.renderOrder=-13});let he=new ei(new Qt({map:Le,color:3102096,transparent:!0,opacity:.22,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));he.scale.set(300,7,1),he.position.set(0,y+3.2,-104),he.renderOrder=-11,o.add(he);let le=ar(),Se=new gt(new wi(320,210),le);Se.rotation.x=-Math.PI/2,Se.position.set(0,y,-35),Se.renderOrder=-12,o.add(Se);let De=new ei(new Qt({map:Le,color:4157365,transparent:!0,opacity:.34,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));De.scale.set(190,8,1),De.position.set(0,y+2.2,-112),De.renderOrder=-10,o.add(De);let Ge=new zt;Ge.visible=!1,o.add(Ge);let $=new ei(new Qt({map:Le,color:7913471,transparent:!0,opacity:.42,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));$.scale.set(6,6,1),Ge.add($);let ie=new ei(new Qt({map:ze,color:15003647,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ie.scale.set(1.8,1.8,1),ie.renderOrder=4,Ge.add(ie);let de=[];for(let ae=0;ae<8;ae++){let ye=new ei(new Qt({map:ae<2?Ee:Le,color:ae<2?16770222:8043007,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ye.renderOrder=3,Ge.add(ye),de.push(ye)}return{group:o,skyPlane:M,baseY:y,auroraMaterial:w,lakeMaterial:le,skyStars:j,hazeMountains:k,farMountains:z,nearMountains:ee,footHaze:he,horizonGlow:De,fallingStar:Ge,fallStarCore:ie,fallStarGlow:$,fallTrail:de,rippleA:le.uniforms.uRippleA.value,rippleB:le.uniforms.uRippleB.value,lastImpactCycle:-1}},ol=function(o,y,x=je){let M=qe;if(!M||je<=.002)return;M.auroraMaterial.uniforms.uTime.value=o,M.lakeMaterial.uniforms.uTime.value=o,M.auroraMaterial.uniforms.uFade.value=x,M.auroraMaterial.uniforms.uStrength.value=.72,M.lakeMaterial.uniforms.uFade.value=x,M.rippleA.z<6.5&&(M.rippleA.z+=y),M.rippleB.z<6.5&&(M.rippleB.z+=y);let w=14,g=(o-.8)/w,A=Math.floor(g),R=g-A,T=.15,D=3.65,L=A>=0&&R>=T&&R<=D+.08;if(M.fallingStar.visible=L&&x>.55,L){let C=Et.clamp((R-T)/(D-T),0,1),j=Math.pow(C,1.55),k=A%2===0?-1:1,z=k*2.8,ee=M.baseY+43,he=-76,le=k*(Qe?10.5:14),Se=M.baseY+.25,De=-22,Ge=(de,ae)=>{let ye=Math.pow(ae,1.55);de.position.set(Et.lerp(z,le,ye),Et.lerp(ee,Se,ye*ye),Et.lerp(he,De,ye))},$=j;M.fallStarCore.position.set(Et.lerp(z,le,$),Et.lerp(ee,Se,$*$),Et.lerp(he,De,$)),M.fallStarGlow.position.copy(M.fallStarCore.position);let ie=Et.smoothstep(C,.76,1);M.fallStarCore.scale.setScalar(1.8*(1-.34*C)),M.fallStarCore.material.opacity=(1-ie*.65)*x,M.fallStarGlow.scale.setScalar(6-1.5*C),M.fallStarGlow.material.opacity=.42*(1-ie*.5)*x,M.fallTrail.forEach((de,ae)=>{let ye=Math.max(0,j-ae*.028);Ge(de,ye),de.visible=ye>.015,de.scale.setScalar(Math.max(.55,(ae<2?1.25:2.15)-ae*.19)),de.material.opacity=Math.max(0,.4-ae*.045)*(1-ie*.55)*x})}if(A>=0&&R>=D&&M.lastImpactCycle!==A){M.lastImpactCycle=A;let C=A%2===0?-1:1,j=C*(Qe?10.5:14),k=-22;A%2===0?M.rippleA.set(j,k,0,1):M.rippleB.set(j,k,0,1)}},Rr=function(){let o=new zt;o.name="WinterMemoriesBackground",E.add(o);let y=kt(20261222),x=[],M=[],w=[],g=(z,ee,he,le,Se,De,Ge)=>{let $=new ei(new Qt({map:Le,color:z,transparent:!0,opacity:le,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));$.scale.set(ee,he,1),$.position.set(Se,De,Ge),$.renderOrder=-7,$.userData.baseOpacity=le,o.add($),w.push($)};g(16762485,34,9,.24,0,-10.8,-22),g(15266527,20,8,.12,0,2,-58),g(16767128,14,5,.16,-14,-7,-28),g(16767128,12,4.5,.14,15,-6.5,-27);let A=Qe?34:82;for(let z=0;z<A;z++){let ee=y(),he=ee<.62,le=ee>=.62&&ee<.83,Se=ee>=.83&&ee<.94,De=he?y()<.48?16758878:16765057:le?16772294:Se?13625565:16777215,Ge=new ei(new Qt({map:Le,color:De,transparent:!0,opacity:.05+y()*.12,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),$=(y()-.5)*82,ie=-16+y()*46,de=-68+y()*46,ae=1.1+Math.pow(y(),2.25)*6.4;Ge.position.set($,ie,de),Ge.scale.set(ae,ae,1),Ge.renderOrder=-6,o.add(Ge),x.push({sprite:Ge,baseX:$,baseY:ie,baseOpacity:Ge.material.opacity,phase:y()*Math.PI*2,speed:.11+y()*.22,drift:.3+y()*.9,rise:.05+y()*.12})}let R=Qe?70:220,T=new Float32Array(R*3),D=new Float32Array(R*3),L=new Ye;for(let z=0;z<R;z++){T[z*3]=(y()-.5)*118,T[z*3+1]=-16+y()*48,T[z*3+2]=-76+y()*55;let ee=y();L.set(ee<.38?16777215:ee<.68?16772552:ee<.86?13757151:16761975).multiplyScalar(.58+y()*.38),D[z*3]=L.r,D[z*3+1]=L.g,D[z*3+2]=L.b}let C=new vt;C.setAttribute("position",new et(T,3)),C.setAttribute("color",new et(D,3));let j=new li(C,new ui({map:ze,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-6,j.userData.baseOpacity=.6,o.add(j);let k=Qe?20:58;for(let z=0;z<k;z++){let ee=y()<.18,he=ee?.72+y()*.52:.26+y()*.56,le=new ei(new Qt({map:ve,color:y()<.24?14216932:16777215,transparent:!0,opacity:ee?.25+y()*.24:.18+y()*.3,blending:Ea,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Se=(y()-.5)*92,De=-16+y()*44,Ge=-56+y()*45;le.position.set(Se,De,Ge),le.scale.set(he,he,1),le.material.rotation=(y()-.5)*.9,le.renderOrder=-5,o.add(le),M.push({sprite:le,baseX:Se,phase:y()*Math.PI*2,vy:.45+y()*1.05,sway:.22+y()*.65,rot:(y()-.5)*.25,baseOpacity:le.material.opacity})}Be={group:o,bokeh:x,snowflakes:M,dots:j,hazes:w}},ll=function(o,y){let x=Be;!x||!x.bokeh||(x.group.visible=ct>.01,x.group.visible&&(x.bokeh.forEach((M,w)=>{M.sprite.position.x=M.baseX+Math.sin(o*M.speed+M.phase)*M.drift,M.sprite.position.y=M.baseY+Math.sin(o*M.speed*.63+M.phase*1.7)*.42+M.rise*((o*.12+w*.37)%1-.5),M.sprite.material.opacity=M.baseOpacity*(.72+.28*Math.sin(o*(.7+M.speed)+M.phase*2.1))*ct}),x.snowflakes.forEach(M=>{M.sprite.position.y-=M.vy*y,M.sprite.position.x=M.baseX+Math.sin(o*.48+M.phase)*M.sway,M.sprite.material.rotation+=M.rot*y,M.sprite.material.opacity=M.baseOpacity*(.82+.18*Math.sin(o*.8+M.phase))*ct,M.sprite.position.y<-18&&(M.sprite.position.y=29+M.phase*.08)}),x.dots.material.opacity=x.dots.userData.baseOpacity*ct,x.hazes.forEach(M=>{M.material.opacity=M.userData.baseOpacity*ct})))},Ch=function(){let o=new zt;o.name="CinematicMilkyWay",o.position.set(0,1.6,-22),o.visible=!1,U.add(o);let y=new Xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`}),x=new gt(new wi(112,50),y);x.frustumCulled=!1,x.renderOrder=-20,o.add(x);let M=kt(172501),w=[],g=document.createElement("canvas");g.width=128,g.height=128;let A=g.getContext("2d"),R=A.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.1,"rgba(244,249,255,.98)"),R.addColorStop(.25,"rgba(192,216,255,.58)"),R.addColorStop(.52,"rgba(112,148,232,.11)"),R.addColorStop(1,"rgba(80,120,220,0)"),A.fillStyle=R,A.fillRect(0,0,128,128);let T=new bn(g);T.colorSpace=qt,T.needsUpdate=!0;let D=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,M())))*Math.cos(Math.PI*2*M()),L=(C,j,k,z)=>{let ee=new Float32Array(j*3),he=new Float32Array(j*3),le=new Ye;for(let $=0;$<j;$++){let ie,de,ae=0;if(C==="field")ie=(M()*2-1)*55,de=(M()*2-1)*24;else{ie=(M()*2-1)*55;let _t=Math.exp(-Math.pow((ie+13)/13,2)),Ve=(C==="bright"?1.9:2.35)+_t*(C==="bright"?2.7:3.65),at=D()*Ve*(C==="bright"?.66:1);M()<.17&&(at*=1.65),de=.0982*ie+at,ae=(M()-.5)*2.5}ee[$*3]=ie,ee[$*3+1]=Math.max(-24.2,Math.min(24.2,de)),ee[$*3+2]=ae;let ye=M(),He=Math.exp(-Math.pow((ie+13)/13,2)),Oe;ye<.48?Oe=M()<.42?16777215:14477567:ye<.67?Oe=10402047:ye<.81?Oe=11970018:ye<.89?Oe=15185351:Oe=He>.28||M()<.38?16768945:13950716;let Je=C==="bright"?.98+M()*.52:.52+M()*.55+He*.1;le.setHex(Oe).multiplyScalar(Je),he[$*3]=le.r,he[$*3+1]=le.g,he[$*3+2]=le.b}let Se=new vt;Se.setAttribute("position",new et(ee,3)),Se.setAttribute("color",new et(he,3));let De=new ui({map:T,size:k,vertexColors:!0,transparent:!0,opacity:z,blending:ht,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Ge=new li(Se,De);Ge.frustumCulled=!1,Ge.renderOrder=-19+w.length*.01,o.add(Ge),w.push({points:Ge,baseOpacity:z,phase:M()*Math.PI*2})};Qe?(L("tiny",4300,.145,.72),L("medium",430,.245,.88),L("bright",38,.44,1),L("field",150,.17,.7)):(L("tiny",9800,.1,.72),L("medium",1150,.17,.88),L("bright",98,.31,1),L("field",390,.12,.7)),Xe={group:o,material:y,starLayers:w}},cl=function(){let o=new zt;o.name="CinematicMilkyWayParticles",o.position.set(0,7,-24),o.visible=!1;let y=new pa(-.035,.025,.085);o.rotation.copy(y),U.add(o);let x=kt(172526),M=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,x())))*Math.cos(Math.PI*2*x()),w=Math.PI*2,g=-5.8,A=Et.clamp,R=Me=>{let ne=document.createElement("canvas");ne.width=ne.height=128;let te=ne.getContext("2d");Me(te);let Pe=new bn(ne);return Pe.colorSpace=qt,Pe.minFilter=_i,Pe.magFilter=_i,Pe.needsUpdate=!0,Pe},T=R(Me=>{let ne=Me.createRadialGradient(64,64,0,64,64,64);ne.addColorStop(0,"rgba(255,255,255,1)"),ne.addColorStop(.07,"rgba(255,255,255,.99)"),ne.addColorStop(.17,"rgba(255,255,255,.68)"),ne.addColorStop(.34,"rgba(255,255,255,.25)"),ne.addColorStop(.66,"rgba(255,255,255,.045)"),ne.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=ne,Me.fillRect(0,0,128,128),Me.globalCompositeOperation="lighter";let te=Me.createLinearGradient(8,0,120,0);te.addColorStop(0,"rgba(255,255,255,0)"),te.addColorStop(.5,"rgba(255,255,255,.32)"),te.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=te,Me.fillRect(8,61,112,6);let Pe=Me.createLinearGradient(0,8,0,120);Pe.addColorStop(0,"rgba(255,255,255,0)"),Pe.addColorStop(.5,"rgba(255,255,255,.26)"),Pe.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=Pe,Me.fillRect(61,8,6,112)}),D=R(Me=>{let ne=Me.createRadialGradient(64,64,0,64,64,64);ne.addColorStop(0,"rgba(255,255,255,1)"),ne.addColorStop(.08,"rgba(255,255,255,.94)"),ne.addColorStop(.2,"rgba(255,255,255,.34)"),ne.addColorStop(.56,"rgba(255,255,255,.045)"),ne.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=ne,Me.fillRect(0,0,128,128),Me.globalCompositeOperation="lighter";let te=Me.createLinearGradient(0,0,128,0);te.addColorStop(0,"rgba(255,255,255,0)"),te.addColorStop(.38,"rgba(255,255,255,.06)"),te.addColorStop(.5,"rgba(255,255,255,.78)"),te.addColorStop(.62,"rgba(255,255,255,.06)"),te.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=te,Me.fillRect(0,61,128,6);let Pe=Me.createLinearGradient(0,0,0,128);Pe.addColorStop(0,"rgba(255,255,255,0)"),Pe.addColorStop(.38,"rgba(255,255,255,.05)"),Pe.addColorStop(.5,"rgba(255,255,255,.55)"),Pe.addColorStop(.62,"rgba(255,255,255,.05)"),Pe.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=Pe,Me.fillRect(61,0,6,128)}),L=R(Me=>{let ne=Me.createRadialGradient(64,64,0,64,64,64);ne.addColorStop(0,"rgba(255,255,255,.94)"),ne.addColorStop(.14,"rgba(255,255,255,.68)"),ne.addColorStop(.34,"rgba(255,255,255,.32)"),ne.addColorStop(.64,"rgba(255,255,255,.09)"),ne.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=ne,Me.fillRect(0,0,128,128)}),C=`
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
                }`,k=(Me,ne,te,Pe,Ie=16777215,ke=g)=>new Xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uPixelScale:{value:1},uOpacity:{value:0},uSpin:{value:te},uPointMax:{value:Pe*v.getPixelRatio()},uOrbitCenter:{value:new Ne(ke,0)},uMap:{value:Me},uTint:{value:new Ye(Ie)}},vertexShader:C,fragmentShader:j}),z=[],ee=new Ye,he=(Me,ne,te,Pe,Ie,ke,ot=o)=>{let rt=new Float32Array(ne*3),lt=new Float32Array(ne*3),Gt=new Float32Array(ne),ut=new Float32Array(ne),Jt=new Float32Array(ne),Ht={x:0,y:0,z:0,size:0,hex:16777215,gain:1,twinkle:.5};for(let gi=0;gi<ne;gi++)te(gi,Ht),rt[gi*3]=Ht.x,rt[gi*3+1]=Ht.y,rt[gi*3+2]=Ht.z,ee.setHex(Ht.hex).multiplyScalar(Ht.gain),lt[gi*3]=ee.r,lt[gi*3+1]=ee.g,lt[gi*3+2]=ee.b,Gt[gi]=Ht.size,ut[gi]=x(),Jt[gi]=A(Ht.twinkle,0,1);let si=new vt;si.setAttribute("position",new et(rt,3)),si.setAttribute("aColor",new et(lt,3)),si.setAttribute("aSize",new et(Gt,1)),si.setAttribute("aPhase",new et(ut,1)),si.setAttribute("aTwinkle",new et(Jt,1));let Di=new li(si,Pe);Di.frustumCulled=!1,Di.renderOrder=ke,ot.add(Di);let Zi={name:Me,count:ne,points:Di,material:Pe,baseOpacity:Pe.userData.baseOpacity,pointMaxCss:Ie};return z.push(Zi),Zi},le=(Me,ne,te,Pe,Ie=16777215,ke=g)=>{let ot=k(Me,ne,te,Pe,Ie,ke);return ot.userData.baseOpacity=ne,ot},Se=Me=>Math.exp(-Math.pow((Me-g)/9.2,2)),De=Me=>Math.sin((Me+5)*.085+.4)*1.22+Math.sin(Me*.205-.55)*.42,Ge=[16251135,13360383,9349631,7440362,10783705,8085702,13864887,12939157,16765067,6930389],$=Array.from({length:34},()=>{let Me=Math.floor(x()*3),ne=11+Math.pow(x(),.74)*42,te=Me*w/3+ne*.105+M()*.06,Pe=A(Math.cos(te)*ne,-50,50),Ie=A(Math.sin(te)*ne*.29+De(Pe),-9,9),ke=M()*3.8;return{x:Pe,y:Ie,z:ke,spread:1.15+x()*2.2,hex:Ge[Math.floor(x()*Ge.length)]}}),ie=(Me,ne)=>{let te=$[Math.floor(x()*$.length)];if(ne==="bright"&&x()<.6||ne==="medium"&&x()<.18||ne==="flare"&&x()<.7){Me.x=A(te.x+M()*te.spread,-59,59),Me.y=A(te.y+M()*te.spread*.66,-13,13),Me.z=A(te.z+M()*1.55,-11,8);return}if(ne==="halo"){Me.x=(x()*2-1)*57,Me.y=M()*8.8,Me.z=M()*6.2-1;return}let Pe=x()*2-1,Ie=Math.sign(Pe)*Math.pow(Math.abs(Pe),1.08)*58,ke=Se(Ie),ot=De(Ie),rt=1.62+ke*4.5+.66*(1-Math.abs(Ie)/58),lt=ot+M()*rt*(ne==="bright"?.7:.68),Gt=M()*(.72+ke*2.3+.55*(1-Math.abs(Ie)/58))+Math.sin(Ie*.075+.5)*1.1,ut=ot+Math.sin((Ie+2)*.165)*.6;Math.abs(lt-ut)<.55&&x()<.63&&(lt=ut+(lt>=ut?1:-1)*(.72+x()*1.5)),Me.x=A(Ie,-59,59),Me.y=A(lt,-13.5,13.5),Me.z=A(Gt,-11,8)},de=(Me,ne,te)=>{let Pe=Se(ne),Ie=x(),ke;Pe>.46&&Ie<.63?ke=Ie<.21?16773842:Ie<.43?16766358:16758633:Ie<.31?ke=x()<.42?16251135:13623039:Ie<.53?ke=x()<.5?9349375:7440618:Ie<.69?ke=x()<.48?11046620:8085446:Ie<.83?ke=x()<.45?13996474:13004696:Ie<.92?ke=16765067:ke=7390423,Me.hex=ke,Me.gain=te==="bright"?.98+x()*.42:te==="flare"?1+x()*.32:te==="medium"?.72+x()*.62+Pe*.13:.56+x()*.58+Pe*.11},ae=(Me,ne)=>{let te=Se(ne),Pe=x(),Ie;te>.4&&Pe<.57?Ie=Pe<.25?16773062:Pe<.56?16763776:16755041:Pe<.36?Ie=x()<.48?6256858:3624878:Pe<.58?Ie=x()<.5?8280773:5127836:Pe<.79?Ie=x()<.5?13200541:10178440:Pe<.92?Ie=5021624:Ie=16761466,Me.hex=Ie,Me.gain=.34+x()*.44+te*.1},ye=Qe?{nebula:320,tiny:11e3,medium:2600,bright:110,flare:26,field:650,foreground:30,starOutline:760,starFill:180,starGlow:52}:{nebula:760,tiny:3e4,medium:7600,bright:360,flare:76,field:3200,foreground:110,starOutline:1800,starFill:520,starGlow:130};he("nebula",ye.nebula,(Me,ne)=>{ie(ne,"halo"),x()<.78&&ie(ne,"medium"),ne.size=2.7+Math.pow(x(),1.62)*9.2,ne.twinkle=.15+x()*.25,ae(ne,ne.x)},le(L,.128,.0045,150),150,-20),he("tinyStars",ye.tiny,(Me,ne)=>{ie(ne,x()<.1?"halo":"tiny"),ne.size=.032+Math.pow(x(),2.55)*.125,ne.twinkle=.35+x()*.65,de(ne,ne.x,"tiny")},le(T,.8,.012,18),18,-19.8),he("mediumStars",ye.medium,(Me,ne)=>{ie(ne,"medium"),ne.size=.105+Math.pow(x(),1.86)*.38,ne.twinkle=.42+x()*.58,de(ne,ne.x,"medium")},le(T,.74,.01,26),26,-19.6),he("brightStars",ye.bright,(Me,ne)=>{ie(ne,"bright"),ne.size=.44+Math.pow(x(),1.86)*1.72,ne.twinkle=.44+x()*.56,de(ne,ne.x,"bright")},le(T,.86,.008,58),58,-19.4),he("flareStars",ye.flare,(Me,ne)=>{ie(ne,"flare"),ne.size=.82+Math.pow(x(),1.55)*1.95,ne.twinkle=.36+x()*.64,de(ne,ne.x,"flare"),x()<.22&&(ne.hex=x()<.62?16769709:16774108,ne.gain=1.08+x()*.28)},le(D,.58,.007,76),76,-19.3),he("deepField",ye.field,(Me,ne)=>{ne.x=(x()*2-1)*68,ne.y=(x()*2-1)*18,ne.z=-17+x()*29,ne.size=.035+Math.pow(x(),2.75)*.19,ne.twinkle=.28+x()*.72;let te=x();ne.hex=te<.48?16054271:te<.7?12440319:te<.85?10850011:te<.94?16765850:7390423,ne.gain=.54+x()*.58},le(T,.54,.003,22),22,-19.2),he("foregroundBokeh",ye.foreground,(Me,ne)=>{ne.x=(x()*2-1)*34,ne.y=(x()*2-1)*13,ne.z=11+x()*13,ne.size=.22+Math.pow(x(),1.7)*.9,ne.twinkle=.12+x()*.22;let te=x();ne.hex=te<.55?12571647:te<.82?16765850:12886498,ne.gain=.25+x()*.32},le(T,.23,.002,42),42,-19.1);let He=new zt;He.name="ParticleConstellation",He.position.set(Qe?6:10.2,Qe?3.6:5.7,6.2),He.scale.setScalar(Qe?.58:1.42),o.add(He);let Oe=Array.from({length:10},(Me,ne)=>{let te=-Math.PI/2+ne*Math.PI/5,Pe=ne%2===0?4.6:2.05;return[Math.cos(te)*Pe,Math.sin(te)*Pe]}),Je=[];for(let Me=0;Me<10;Me++){let ne=Oe[Me],te=Oe[(Me+1)%10];Je.push({a:ne,b:te,len:Math.hypot(te[0]-ne[0],te[1]-ne[1])})}let _t=(Me,ne)=>{let te=!1;for(let Pe=0,Ie=9;Pe<10;Ie=Pe++){let ke=Oe[Pe][0],ot=Oe[Pe][1],rt=Oe[Ie][0],lt=Oe[Ie][1];ot>ne!=lt>ne&&Me<(rt-ke)*(ne-ot)/(lt-ot)+ke&&(te=!te)}return te},Ve=(Me,ne)=>{let te=x()*Je.reduce((Jt,Ht)=>Jt+Ht.len,0),Pe=Je[0];for(let Jt of Je)if(te-=Jt.len,te<=0){Pe=Jt;break}let Ie=x(),ke=Pe.b[0]-Pe.a[0],ot=Pe.b[1]-Pe.a[1],rt=Math.max(.001,Pe.len),lt=-ot/rt,Gt=ke/rt,ut=(x()*2-1)*ne+(x()<.16?M()*ne*.75:0);Me.x=Pe.a[0]+ke*Ie+lt*ut+M()*ne*.22,Me.y=Pe.a[1]+ot*Ie+Gt*ut+M()*ne*.22};he("starGlow",ye.starGlow,(Me,ne)=>{Ve(ne,.34),ne.z=M()*.7,ne.size=.42+Math.pow(x(),1.5)*1.08,ne.twinkle=.18+x()*.35,ne.hex=x()<.7?16766086:16772029,ne.gain=.58+x()*.35},le(L,.26,.0012,64,16777215,0),64,-19,He),he("starInnerDust",ye.starFill,(Me,ne)=>{let te=0,Pe=0,Ie=0;do te=(x()*2-1)*4.65,Pe=(x()*2-1)*4.65,Ie++;while(!_t(te,Pe)&&Ie<30);ne.x=te,ne.y=Pe,ne.z=M()*.55,ne.size=.032+Math.pow(x(),2.4)*.12,ne.twinkle=.42+x()*.58,ne.hex=x()<.62?16766340:x()<.84?16773058:16777215,ne.gain=.52+x()*.68},le(T,.68,0,20,16777215,0),20,-18.9,He),he("starOutline",ye.starOutline,(Me,ne)=>{Ve(ne,.075),ne.z=M()*.48,ne.size=.042+Math.pow(x(),2.15)*.28,ne.twinkle=.4+x()*.6;let te=x();ne.hex=te<.54?16764530:te<.82?16772013:te<.94?16777215:16756564,ne.gain=.74+x()*.68},le(T,.96,0,34,16777215,0),34,-18.8,He);let at=z.filter(Me=>Me.points.parent===o).reduce((Me,ne)=>Me+ne.count,0),St=z.filter(Me=>Me.points.parent===He).reduce((Me,ne)=>Me+ne.count,0);Xe={group:o,layers:z,baseRotation:y,constellation:He,constellationBasePos:He.position.clone(),constellationBaseScale:He.scale.x,particleCount:at+St,galaxyParticleCount:at,constellationParticleCount:St,depthRange:{min:-17,max:24}}},hl=function(){let o=new zt;o.name="CinematicScatterParticles",o.visible=!1,U.add(o);let y=kt(172627),x=()=>Math.sqrt(-2*Math.log(Math.max(1e-6,y())))*Math.cos(Math.PI*2*y()),M=Math.PI*2,w=$=>{let ie=document.createElement("canvas");ie.width=ie.height=128;let de=ie.getContext("2d");$(de);let ae=new bn(ie);return ae.colorSpace=qt,ae.minFilter=_i,ae.magFilter=_i,ae.needsUpdate=!0,ae},g=w($=>{let ie=$.createRadialGradient(64,64,0,64,64,64);ie.addColorStop(0,"rgba(255,255,255,1)"),ie.addColorStop(.07,"rgba(255,255,255,.99)"),ie.addColorStop(.17,"rgba(255,255,255,.66)"),ie.addColorStop(.34,"rgba(255,255,255,.24)"),ie.addColorStop(.66,"rgba(255,255,255,.045)"),ie.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ie,$.fillRect(0,0,128,128)}),A=w($=>{let ie=$.createRadialGradient(64,64,0,64,64,64);ie.addColorStop(0,"rgba(255,255,255,1)"),ie.addColorStop(.08,"rgba(255,255,255,.94)"),ie.addColorStop(.21,"rgba(255,255,255,.34)"),ie.addColorStop(.58,"rgba(255,255,255,.04)"),ie.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ie,$.fillRect(0,0,128,128),$.globalCompositeOperation="lighter";let de=$.createLinearGradient(0,0,128,0);de.addColorStop(0,"rgba(255,255,255,0)"),de.addColorStop(.38,"rgba(255,255,255,.05)"),de.addColorStop(.5,"rgba(255,255,255,.78)"),de.addColorStop(.62,"rgba(255,255,255,.05)"),de.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=de,$.fillRect(0,61,128,6);let ae=$.createLinearGradient(0,0,0,128);ae.addColorStop(0,"rgba(255,255,255,0)"),ae.addColorStop(.38,"rgba(255,255,255,.045)"),ae.addColorStop(.5,"rgba(255,255,255,.58)"),ae.addColorStop(.62,"rgba(255,255,255,.045)"),ae.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ae,$.fillRect(61,0,6,128)}),R=w($=>{let ie=$.createRadialGradient(64,64,0,64,64,64);ie.addColorStop(0,"rgba(255,255,255,.92)"),ie.addColorStop(.16,"rgba(255,255,255,.64)"),ie.addColorStop(.38,"rgba(255,255,255,.28)"),ie.addColorStop(.68,"rgba(255,255,255,.075)"),ie.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ie,$.fillRect(0,0,128,128)}),T=w($=>{let ie=$.createRadialGradient(64,64,0,64,64,64);ie.addColorStop(0,"rgba(255,255,255,.88)"),ie.addColorStop(.28,"rgba(255,255,255,.48)"),ie.addColorStop(.58,"rgba(255,255,255,.14)"),ie.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ie,$.fillRect(0,0,128,128)}),D=new Xt({transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uBlend:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uBlend;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash21(i),b=hash21(i+vec2(1.0,0.0)),c=hash21(i+vec2(0.0,1.0)),d=hash21(i+vec2(1.0,1.0));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                    float fbm(vec2 p){float v=0.0,a=.52;for(int i=0;i<4;i++){v+=a*vnoise(p);p=p*2.03+vec2(9.1,4.7);a*=.5;}return v;}
                    void main(){
                        vec2 p=vUv-.5;float r=length(p*vec2(1.0,1.18));
                        vec3 teal=mix(vec3(.22,.395,.355),vec3(.075,.175,.155),smoothstep(.02,.72,r));
                        vec3 plum=mix(vec3(.062,.021,.108),vec3(.008,.005,.028),smoothstep(.06,.78,r));
                        float cloud=fbm(vec2(vUv.x*2.8+1.7,vUv.y*2.45-0.4));
                        plum+=vec3(.060,.015,.080)*cloud*smoothstep(.06,.72,1.0-r);
                        plum+=vec3(.135,.036,.105)*exp(-pow((vUv.x-.34+.05*sin(vUv.y*7.0))/.27,2.0))*exp(-pow((vUv.y-.48)/.31,2.0))*.58;
                        plum+=vec3(.034,.028,.105)*exp(-pow((vUv.x-.67)/.33,2.0))*exp(-pow((vUv.y-.64)/.32,2.0))*.45;
                        float grain=hash21(floor(vUv*vec2(620.0,360.0)))*.002;
                        gl_FragColor=vec4(mix(teal,plum,smoothstep(.08,.78,uBlend))-grain,1.0);
                    }`}),L=new gt(new wi(210,125),D);L.position.set(0,0,-120),L.frustumCulled=!1,L.renderOrder=-101,L.visible=!1,E.add(L),jt=L;let C=`
                attribute float aSize;attribute float aPhase;attribute float aTwinkle;attribute vec3 aColor;
                uniform float uTime,uPixelScale,uSpin,uPointMax,uSwirl;uniform vec2 uOrbitCenter;
                varying vec3 vColor;varying float vPulse;
                void main(){
                    vec3 p=position;vec2 rel=p.xy-uOrbitCenter;float radius=length(rel);
                    if(uSwirl>.001){
                        float angle=uTime*uSpin*uSwirl*(1.12/(.72+radius*.026));
                        float ca=cos(angle),sa=sin(angle);p.xy=uOrbitCenter+mat2(ca,-sa,sa,ca)*rel;
                        p.z+=sin(uTime*(.27+aPhase*.31)+aPhase*6.2831853)*.58*uSwirl;
                    }else{
                        p.y+=sin(uTime*(.16+aPhase*.22)+aPhase*6.2831853)*.68;
                        p.x+=cos(uTime*(.12+aPhase*.19)+aPhase*3.1415926)*.42;
                    }
                    vec4 mv=modelViewMatrix*vec4(p,1.0);
                    float pulse=.72+aTwinkle*.28*sin(uTime*(.55+aPhase*.92)+aPhase*6.2831853);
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
                }`,k=($,ie,de,ae,ye,He=16777215)=>new Xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uPixelScale:{value:1},uOpacity:{value:0},uSpin:{value:de},uPointMax:{value:ae*v.getPixelRatio()},uSwirl:{value:ye},uOrbitCenter:{value:new Ne(-.65,.35)},uMap:{value:$},uTint:{value:new Ye(He)}},vertexShader:C,fragmentShader:j}),z=[],ee=new Ye,he=($,ie,de,ae,ye,He)=>{let Oe=new Float32Array(ie*3),Je=new Float32Array(ie*3),_t=new Float32Array(ie),Ve=new Float32Array(ie),at=new Float32Array(ie),St={x:0,y:0,z:0,size:0,hex:16777215,gain:1,twinkle:.5,point:new N};for(let te=0;te<ie;te++)de(te,St),Oe[te*3]=St.point.x,Oe[te*3+1]=St.point.y,Oe[te*3+2]=St.point.z,ee.setHex(St.hex).multiplyScalar(St.gain),Je[te*3]=ee.r,Je[te*3+1]=ee.g,Je[te*3+2]=ee.b,_t[te]=St.size,Ve[te]=y(),at[te]=Et.clamp(St.twinkle,0,1);let Me=new vt;Me.setAttribute("position",new et(Oe,3)),Me.setAttribute("aColor",new et(Je,3)),Me.setAttribute("aSize",new et(_t,1)),Me.setAttribute("aPhase",new et(Ve,1)),Me.setAttribute("aTwinkle",new et(at,1));let ne=new li(Me,ae);return ne.frustumCulled=!1,ne.renderOrder=He,o.add(ne),z.push({name:$,count:ie,points:ne,material:ae,baseOpacity:ae.userData.baseOpacity,pointMaxCss:ye}),ne},le=($,ie)=>{let de=y();ie==="nebula"?($.hex=de<.24?11877257:de<.44?9064400:de<.62?6110637:de<.78?14512301:de<.9?7755477:15770062,$.gain=.23+y()*.36):ie==="foreground"?($.hex=de<.48?16774399:de<.7?15782911:de<.86?16761058:13098239,$.gain=.4+y()*.42):ie==="deep"?($.hex=de<.56?15985407:de<.76?14009855:de<.9?16764906:11063295,$.gain=.52+y()*.55):($.hex=de<.35?16775679:de<.53?15783423:de<.7?14846923:de<.84?11040255:de<.93?8347104:16759519,$.gain=ie==="bright"?.96+y()*.5:ie==="bokeh"?.64+y()*.48:ie==="medium"?.7+y()*.55:.54+y()*.6)},Se=($,ie,de,ae,ye,He=16777215)=>{let Oe=k($,ie,de,ae,ye,He);return Oe.userData.baseOpacity=ie,Oe},De=Qe?{nebula:340,tiny:9800,medium:2600,bright:160,bokeh:140,foreground:150,deep:1e3}:{nebula:820,tiny:26e3,medium:7200,bright:520,bokeh:420,foreground:460,deep:3200};he("nebula",De.nebula,($,ie)=>{Nt(ie.point,y,y()<.74?"star":"halo"),ie.size=2.5+Math.pow(y(),1.62)*8.8,ie.twinkle=.08+y()*.22,le(ie,"nebula")},Se(R,.05,.0065,150,1),150,-20),he("deepField",De.deep,($,ie)=>{Nt(ie.point,y,"deep"),ie.size=.026+Math.pow(y(),2.55)*.15,ie.twinkle=.26+y()*.7,le(ie,"deep")},Se(g,.62,.002,18,0),18,-19.8),he("tinyStars",De.tiny,($,ie)=>{Nt(ie.point,y,"star"),ie.size=.024+Math.pow(y(),2.42)*.115,ie.twinkle=.34+y()*.66,le(ie,"tiny")},Se(g,.92,.055,16,1),16,-19.6),he("mediumStars",De.medium,($,ie)=>{Nt(ie.point,y,"star"),ie.size=.072+Math.pow(y(),1.9)*.31,ie.twinkle=.36+y()*.64,le(ie,"medium")},Se(g,.86,.052,26,1),26,-19.4),he("brightStars",De.bright,($,ie)=>{Nt(ie.point,y,"star"),ie.size=.32+Math.pow(y(),1.8)*1.05,ie.twinkle=.38+y()*.62,le(ie,"bright")},Se(g,.9,.048,46,1),46,-19.2),he("bokehStars",De.bokeh,($,ie)=>{Nt(ie.point,y,"bokeh"),ie.size=.62+Math.pow(y(),1.55)*2.15,ie.twinkle=.24+y()*.55,le(ie,"bokeh")},Se(A,.48,.042,68,.95),68,-19),he("foregroundSnow",De.foreground,($,ie)=>{Nt(ie.point,y,"foreground"),ie.size=.25+Math.pow(y(),1.6)*1.06,ie.twinkle=.18+y()*.42,le(ie,"foreground")},Se(T,.3,0,64,0),64,12);let Ge=z.reduce(($,ie)=>$+ie.count,0);yt={group:o,layers:z,particleCount:Ge,fieldParticleCount:Ge,depthRange:{min:-36,max:24}}},dl=function(o,y){je+=((a.mode==="GALAXY"?1:0)-je)*(1-Math.exp(-3.35*y)),je<8e-4&&(je=0);let x=a.mode==="SCATTER"||a.mode==="FOCUS"?1:0;nt+=(x-nt)*(1-Math.exp(-3.35*y)),nt<8e-4&&(nt=0);let M=Et.smoothstep(je,.1,.92),w=Et.smoothstep(je,.08,.8),g=Et.smoothstep(je,.04,.9),A=Et.smoothstep(nt,.04,.9),R=Et.smoothstep(je,.16,.92),T=Et.smoothstep(nt,.12,.82);ct=Et.clamp(1-Math.max(R,T),0,1);let D=x===1||je<.002&&nt>=je,L=qe;if(L){let k=je>.002&&w>.001;L.group.visible=k,L.skyPlane.visible=je>.002,L.skyPlane.renderOrder=-100,je>.002&&(L.skyPlane.position.copy(_.position),L.skyPlane.quaternion.copy(_.quaternion),L.skyPlane.translateZ(-120),L.skyPlane.material.uniforms.uBlend.value=M,L.skyStars.visible=!1,L.skyStars.material.opacity=0),k&&(L.footHaze.material.opacity=.22*w,L.horizonGlow.material.opacity=.34*w,[L.hazeMountains,L.farMountains,L.nearMountains].forEach(z=>z.children.forEach(ee=>{let he=ee.isMesh?ee.material.userData.baseOpacity:ee.userData.baseOpacity;if(he==null)return;let le=he*w;ee.material.opacity=le,ee.material.uniforms&&ee.material.uniforms.uFade&&(ee.material.uniforms.uFade.value=le)})),ol(o,y,w))}if(jt){let k=nt>.002;jt.visible=k,jt.renderOrder=D?-99:-101,k&&(jt.position.copy(_.position),jt.quaternion.copy(_.quaternion),jt.translateZ(-120),jt.material.uniforms.uBlend.value=Et.smoothstep(nt,.08,.78))}let C=Xe;if(C){let k=je>.002;if(C.group.visible=k,k){let z=Number.isFinite(a.camX)?a.camX:0,ee=Number.isFinite(a.camY)?a.camY:0,he=v.getPixelRatio(),le=he*window.innerHeight/(2*Math.tan(21*Math.PI/180));C.group.position.set(0,7,-24),C.group.rotation.set(C.baseRotation.x-ee*.0038,C.baseRotation.y+z*.0042,C.baseRotation.z+Math.sin(o*.045)*.0024+z*.0018),C.layers.forEach((Se,De)=>{let Ge=Se.material.uniforms;Ge.uTime.value=o,Ge.uPixelScale.value=le,Ge.uPointMax.value=Se.pointMaxCss*he,Ge.uOpacity.value=Se.baseOpacity*g*(.965+.035*Math.sin(o*(.46+De*.07)+De*1.37))}),C.constellation&&(C.constellation.position.copy(C.constellationBasePos),C.constellation.position.y+=Math.sin(o*.42)*.12,C.constellation.scale.setScalar(C.constellationBaseScale*(1+.018*Math.sin(o*.82)+pi*.035)),C.constellation.rotation.z=Math.sin(o*.21)*.018-z*.003)}}let j=yt;if(j){let k=nt>.002;if(j.group.visible=k,k){let z=v.getPixelRatio(),ee=z*window.innerHeight/(2*Math.tan(21*Math.PI/180));j.group.position.set(0,Math.sin(o*.17)*.28,0),j.group.rotation.set(-.035+Math.sin(o*.03)*.016,.035+Math.sin(o*.038)*.022,Math.sin(o*.045)*.035),j.layers.forEach((he,le)=>{let Se=he.material.uniforms;Se.uTime.value=o,Se.uPixelScale.value=ee,Se.uPointMax.value=he.pointMaxCss*z,Se.uOpacity.value=he.baseOpacity*A*(.965+.035*Math.sin(o*(.48+le*.09)+le*1.21))})}}},ul=function(){let o=Qe,y=o?{slots:2,rays:96,samples:6,size:.46}:{slots:4,rays:156,samples:8,size:.34},x=[14937599,9352703,11000008,16767395,15118533,12957164],M=new zt;M.name="TreeFireworks",M.visible=!1,M.renderOrder=-1,E.add(M);let w=[];for(let g=0;g<y.slots;g++){let A=new zt;A.visible=!1,M.add(A);let R=y.rays*(y.samples-1),T=new vt;T.setAttribute("position",new et(new Float32Array(R*6),3).setUsage(Yt)),T.setAttribute("color",new et(new Float32Array(R*6),3).setUsage(Yt));let D=new _n({vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),L=new er(T,D);L.frustumCulled=!1,L.renderOrder=-1,A.add(L);let C=new vt;C.setAttribute("position",new et(new Float32Array(y.rays*3),3).setUsage(Yt)),C.setAttribute("color",new et(new Float32Array(y.rays*3),3).setUsage(Yt));let j=new ui({map:ze,size:y.size,vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}),k=new li(C,j);k.frustumCulled=!1,k.renderOrder=-1,A.add(k);let z=9,ee=new vt;ee.setAttribute("position",new et(new Float32Array(z*6),3).setUsage(Yt)),ee.setAttribute("color",new et(new Float32Array(z*6),3).setUsage(Yt));let he=new er(ee,new _n({vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));he.frustumCulled=!1,he.renderOrder=-1,A.add(he);let le=new vt;le.setAttribute("position",new et(new Float32Array(3),3).setUsage(Yt)),le.setAttribute("color",new et(new Float32Array(3),3).setUsage(Yt));let Se=new li(le,new ui({map:ze,size:y.size*1.05,vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));Se.frustumCulled=!1,Se.renderOrder=-1,A.add(Se);let De=new ei(new Qt({map:Le,color:16777215,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));De.renderOrder=-1,A.add(De);let Ge=Array.from({length:y.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:3.4,trail:.06,brightness:1,lifeScale:1,phase:0,crackle:!1,color:new Ye}));w.push({active:!1,phase:"",age:0,life:2.5,riseDur:.6,center:new N,start:new N,color:new Ye,innerColor:new Ye,white:new Ye(16777215),rays:Ge,group:A,burstLines:L,burstTips:k,riseLine:he,riseTips:Se,flash:De,px:new Float32Array(y.samples),py:new Float32Array(y.samples),pz:new Float32Array(y.samples)})}tt={root:M,slots:w,cfg:y,palette:x,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:kt(172525)}},Cr=function(o,y,x){let M=Et.clamp((x-o)/(y-o),0,1);return M*M*(3-2*M)},pl=function(o,y,x,M){let w=M.rnd,g=Qe;o.active=!0,o.phase="rise",o.age=0,o.life=2.45+w()*.72,o.center.copy(y),o.start.set(y.x*.56+(w()-.5)*4.2,-16.4,y.z-3.4),o.riseDur=.42+w()*.34,o.color.setHex(x),o.innerColor.copy(o.color).lerp(o.white,.58);let A=g?9.2+w()*3.1:11.4+w()*4;for(let R=0;R<o.rays.length;R++){let T=o.rays[R],D=1-2*(R+.5)/o.rays.length,L=Math.sqrt(Math.max(0,1-D*D)),C=R*2.39996323;T.dx=Math.cos(C)*L,T.dy=D,T.dz=Math.sin(C)*L*.88;let j=w(),k=.76+w()*.34;j<.68?(T.speed=A*k,T.trail=.064+w()*.025,T.tipMix=w()<.14?.55:0):j<.9?(T.speed=A*(.41+w()*.2),T.trail=.05+w()*.022,T.tipMix=.34+w()*.2):(T.speed=A*(.16+w()*.19),T.trail=.036+w()*.018,T.tipMix=.64),T.drag=1.02+w()*.3,T.gravity=3+w()*.85,T.brightness=.82+w()*.42,T.lifeScale=.8+w()*.24,T.phase=w()*Math.PI*2,T.crackle=j>.9&&w()<.42||R%23===0,T.color.copy(o.color).lerp(o.innerColor,T.tipMix).multiplyScalar(T.brightness)}o.burstLines.visible=!1,o.burstTips.visible=!1,o.riseLine.visible=!0,o.riseTips.visible=!0,o.flash.visible=!1,o.group.visible=!0},Dt=function(o,y){let x=o.rnd,M=-o.lastSide;M||(M=x()<.5?-1:1),o.lastSide=M;let w,g,A;x()<.16?(w=(x()-.5)*10,g=15+x()*3.2,A=-24-x()*7):Qe?(w=M*(6.2+x()*2.9),g=4.6+x()*6.3,A=-15-x()*10):(w=M*(15.5+x()*7),g=3.8+x()*8.4,A=-15-x()*12);let T=(o.lastPalette+1+Math.floor(x()*(o.palette.length-1)))%o.palette.length;o.lastPalette=T,pl(y,new N(w,g,A),o.palette[T],o)},fl=function(o){o.phase="burst",o.age=0,o.riseLine.visible=!1,o.riseTips.visible=!1,o.burstLines.visible=!0,o.burstTips.visible=!0,o.flash.visible=!0,o.flash.position.copy(o.center),o.flash.material.color.copy(o.color).lerp(o.white,.35),o.flash.scale.setScalar(9),o.flash.material.opacity=.82},Hi=function(o,y,x){if(o.age+=y,o.phase==="rise"){let k=o.riseDur,z=Et.clamp(o.age/k,0,1),ee=$=>{let ie=1-Math.pow(1-Et.clamp($,0,1),1.85);return[Et.lerp(o.start.x,o.center.x,ie)+Math.sin(ie*Math.PI)*.32,Et.lerp(o.start.y,o.center.y,ie),Et.lerp(o.start.z,o.center.z,ie)]},he=o.riseLine.geometry.attributes.position.array,le=o.riseLine.geometry.attributes.color.array;for(let $=0;$<9;$++){let ie=ee(z-$*.036/k),de=ee(z-($+1)*.036/k),ae=$*6,ye=Math.pow(1-$/10,1.55)*1.05,He=Math.pow(1-($+1)/10,1.55)*1.05;he[ae]=ie[0],he[ae+1]=ie[1],he[ae+2]=ie[2],he[ae+3]=de[0],he[ae+4]=de[1],he[ae+5]=de[2],le[ae]=o.color.r*.6*ye+.35*ye,le[ae+1]=o.color.g*.6*ye+.32*ye,le[ae+2]=o.color.b*.6*ye+.27*ye,le[ae+3]=o.color.r*.6*He+.35*He,le[ae+4]=o.color.g*.6*He+.32*He,le[ae+5]=o.color.b*.6*He+.27*He}o.riseLine.geometry.attributes.position.needsUpdate=!0,o.riseLine.geometry.attributes.color.needsUpdate=!0,o.riseLine.geometry.setDrawRange(0,18);let Se=ee(z),De=o.riseTips.geometry.attributes.position.array,Ge=o.riseTips.geometry.attributes.color.array;De[0]=Se[0],De[1]=Se[1],De[2]=Se[2],Ge[0]=(o.color.r*.65+.35)*1.35,Ge[1]=(o.color.g*.65+.33)*1.35,Ge[2]=(o.color.b*.65+.3)*1.35,o.riseTips.geometry.attributes.position.needsUpdate=!0,o.riseTips.geometry.attributes.color.needsUpdate=!0,z>=1&&fl(o);return}let M=o.age;if(M>=o.life){o.active=!1,o.group.visible=!1;return}let w=1-Sn(o.life*.5,o.life,M),g=Sn(0,.045,M),A=1+.36*Math.exp(-M*4.2),R=o.burstLines.geometry.attributes.position.array,T=o.burstLines.geometry.attributes.color.array,D=o.burstTips.geometry.attributes.position.array,L=o.burstTips.geometry.attributes.color.array,C=x.cfg.samples,j=0;for(let k=0;k<o.rays.length;k++){let z=o.rays[k],ee=o.life*z.lifeScale,he=1-Sn(ee*.6,ee,M),le=z.crackle&&M>.42?.4+.6*(.5+.5*Math.sin(M*31+z.phase)):1,Se=.94+.06*Math.sin(M*10+z.phase),De=w*he*g*A*le*Se,Ge=Math.exp(-z.drag*M),$=(1-Ge)/z.drag,ie=o.center.x+z.dx*z.speed*$,de=o.center.y+z.dy*z.speed*$-z.gravity*(M-$)/z.drag,ae=o.center.z+z.dz*z.speed*$;D[k*3]=ie,D[k*3+1]=de,D[k*3+2]=ae,L[k*3]=z.color.r*De*1.48,L[k*3+1]=z.color.g*De*1.48,L[k*3+2]=z.color.b*De*1.48;for(let ye=0;ye<C;ye++){let He=Math.max(0,M-ye*z.trail),Oe=Math.exp(-z.drag*He),Je=(1-Oe)/z.drag;o.px[ye]=o.center.x+z.dx*z.speed*Je,o.py[ye]=o.center.y+z.dy*z.speed*Je-z.gravity*(He-Je)/z.drag,o.pz[ye]=o.center.z+z.dz*z.speed*Je}for(let ye=0;ye<C-1;ye++){let He=ye/(C-1),Oe=(ye+1)/(C-1),Je=Math.pow(1-He,1.55),_t=Math.pow(1-Oe,1.55),Ve=De*1.26,at=j*6;R[at]=o.px[ye],R[at+1]=o.py[ye],R[at+2]=o.pz[ye],R[at+3]=o.px[ye+1],R[at+4]=o.py[ye+1],R[at+5]=o.pz[ye+1],T[at]=z.color.r*Ve*Je,T[at+1]=z.color.g*Ve*Je,T[at+2]=z.color.b*Ve*Je,T[at+3]=z.color.r*Ve*_t,T[at+4]=z.color.g*Ve*_t,T[at+5]=z.color.b*Ve*_t,j++}}if(o.burstLines.geometry.attributes.position.needsUpdate=!0,o.burstLines.geometry.attributes.color.needsUpdate=!0,o.burstLines.geometry.setDrawRange(0,j*2),o.burstTips.geometry.attributes.position.needsUpdate=!0,o.burstTips.geometry.attributes.color.needsUpdate=!0,o.burstTips.geometry.setDrawRange(0,o.rays.length),M<.24){let k=1-M/.24;o.flash.material.opacity=.82*k*k,o.flash.scale.setScalar(9+23*(M/.24))}else if(M<o.life*.56){let k=1-(M-.24)/(o.life*.56-.24);o.flash.material.opacity=.045*k,o.flash.scale.setScalar(18+M*2.8)}else o.flash.material.opacity=0},Fn=function(o,y){let x=tt;if(!x)return;if(!(a.mode==="TREE"&&ce>.72&&!$e.active&&!Qi)){x.wasVisible&&(x.slots.forEach(w=>{w.active=!1,w.group.visible=!1}),x.root.visible=!1),x.wasVisible=!1,x.nextSpawn=0,x.lastSide=0;return}if(x.wasVisible||(x.wasVisible=!0,x.root.visible=!0,x.nextSpawn=o+.18,x.lastSide=0),o>=x.nextSpawn){let w=x.slots.find(g=>!g.active);w?(Dt(x,w),x.nextSpawn=o+(Qe?1.3:.78)+x.rnd()*(Qe?.58:.62),x.rnd()<.26&&(x.nextSpawn=o+.14)):x.nextSpawn=o+.24}x.slots.forEach(w=>{w.active&&Hi(w,y,x)})},Ts=function(){let o=Qe,y=o?{slots:3,rays:88,samples:8,size:.21,rise:7}:{slots:5,rays:124,samples:10,size:.15,rise:8},x=[16120063,10274047,16768688,12824319,15773385,11458559],M=new zt;M.name="TreeFireworks",M.visible=!1,E.add(M);let w=[],g={vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1};for(let A=0;A<y.slots;A++){let R=new zt;R.visible=!1,M.add(R);let T=y.rays*(y.samples-1),D=new vt;D.setAttribute("position",new et(new Float32Array(T*6),3).setUsage(Yt)),D.setAttribute("color",new et(new Float32Array(T*6),3).setUsage(Yt));let L=new er(D,new _n(g));L.frustumCulled=!1,R.add(L);let C=new vt;C.setAttribute("position",new et(new Float32Array(y.rays*3),3).setUsage(Yt)),C.setAttribute("color",new et(new Float32Array(y.rays*3),3).setUsage(Yt));let j=new li(C,new ui({map:ze,size:y.size,vertexColors:!0,transparent:!0,opacity:.96,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.frustumCulled=!1,R.add(j);let k=new vt;k.setAttribute("position",new et(new Float32Array(y.rise*6),3).setUsage(Yt)),k.setAttribute("color",new et(new Float32Array(y.rise*6),3).setUsage(Yt));let z=new er(k,new _n(g));z.frustumCulled=!1,R.add(z);let ee=new vt;ee.setAttribute("position",new et(new Float32Array(3),3).setUsage(Yt)),ee.setAttribute("color",new et(new Float32Array(3),3).setUsage(Yt));let he=new li(ee,new ui({map:ze,size:y.size*1.15,vertexColors:!0,transparent:!0,opacity:.9,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));he.frustumCulled=!1,R.add(he);let le=new ei(new Qt({map:Le,color:16777215,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));R.add(le);let Se=Array.from({length:y.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:2,trail:.15,brightness:1,lifeScale:1,phase:0,crackle:!1,tipMix:0,color:new Ye}));w.push({active:!1,phase:"",age:0,life:3,riseDur:.4,center:new N,start:new N,curve:0,color:new Ye,innerColor:new Ye,white:new Ye(16777215),rays:Se,group:R,burstLines:L,burstTips:j,riseLine:z,riseTips:he,flash:le,px:new Float32Array(y.samples),py:new Float32Array(y.samples),pz:new Float32Array(y.samples)})}tt={root:M,slots:w,cfg:y,palette:x,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:kt(172525)}},Sn=function(o,y,x){let M=Et.clamp((x-o)/(y-o),0,1);return M*M*(3-2*M)},Da=function(o,y,x,M){let w=M.rnd,g=Qe;o.active=!0,o.phase="rise",o.age=0,o.life=2.75+w()*.85,o.center.copy(y),o.start.set(y.x+(w()-.5)*2.2,Math.max(-12.2,y.y-(g?6.5:7.5+w()*2.2)),y.z-1.8),o.curve=(w()-.5)*1.4,o.riseDur=(g?.34:.3)+w()*.18,o.color.setHex(x),o.innerColor.copy(o.color).lerp(o.white,.62);let A=g?9.4+w()*3.2:12.4+w()*4.2;for(let R=0;R<o.rays.length;R++){let T=o.rays[R],D=1-2*(R+.5)/o.rays.length,L=Math.sqrt(Math.max(0,1-D*D)),C=R*2.39996323;T.dx=Math.cos(C)*L,T.dy=D*.96,T.dz=Math.sin(C)*L*.68;let j=w(),k=.78+w()*.3;j<.62?(T.speed=A*k,T.trail=.15+w()*.065,T.tipMix=w()<.1?.44:0):j<.89?(T.speed=A*(.45+w()*.22),T.trail=.13+w()*.055,T.tipMix=.28+w()*.26):(T.speed=A*(.16+w()*.2),T.trail=.1+w()*.045,T.tipMix=.58+w()*.18),T.drag=.72+w()*.3,T.gravity=1.45+w()*.72,T.brightness=.68+w()*.38,T.lifeScale=.8+w()*.22,T.phase=w()*Math.PI*2,T.crackle=j>.91&&w()<.34||R%31===0,T.color.copy(o.color).lerp(o.innerColor,T.tipMix).multiplyScalar(T.brightness)}o.burstLines.visible=!1,o.burstTips.visible=!1,o.riseLine.visible=!0,o.riseTips.visible=!0,o.flash.visible=!1,o.group.visible=!0},mi=function(o,y){let x=o.rnd,M=-o.lastSide;M||(M=x()<.5?-1:1),o.lastSide=M;let w,g,A;x()<.13?(w=(x()-.5)*11,g=17.2+x()*2.6,A=-25-x()*6):Qe?(w=M*(7+x()*3.1),g=5.4+x()*5.8,A=-18-x()*8):(w=M*(23+x()*8.5),g=5+x()*8.4,A=-17-x()*10);let T=(o.lastPalette+1+Math.floor(x()*(o.palette.length-1)))%o.palette.length;o.lastPalette=T,Da(y,new N(w,g,A),o.palette[T],o)},En=function(o){o.phase="burst",o.age=0,o.riseLine.visible=!1,o.riseTips.visible=!1,o.burstLines.visible=!0,o.burstTips.visible=!0,o.flash.visible=!0,o.flash.position.copy(o.center),o.flash.material.color.copy(o.color).lerp(o.white,.55),o.flash.scale.setScalar(2.2),o.flash.material.opacity=.52},Oa=function(o,y,x){if(o.age+=y,o.phase==="rise"){let k=o.riseDur,z=Et.clamp(o.age/k,0,1),ee=x.cfg.rise,he=de=>{let ae=1-Math.pow(1-Et.clamp(de,0,1),1.55);return[Et.lerp(o.start.x,o.center.x,ae)+Math.sin(ae*Math.PI)*o.curve,Et.lerp(o.start.y,o.center.y,ae)+Math.sin(ae*Math.PI)*.25,Et.lerp(o.start.z,o.center.z,ae)]},le=o.riseLine.geometry.attributes.position.array,Se=o.riseLine.geometry.attributes.color.array,De=.105/k;for(let de=0;de<ee;de++){let ae=he(z-de*De/ee),ye=he(z-(de+1)*De/ee),He=de*6,Oe=Math.pow(1-de/(ee+.8),1.55)*.62,Je=Math.pow(1-(de+1)/(ee+.8),1.55)*.62;le[He]=ae[0],le[He+1]=ae[1],le[He+2]=ae[2],le[He+3]=ye[0],le[He+4]=ye[1],le[He+5]=ye[2],Se[He]=(o.color.r*.55+.4)*Oe,Se[He+1]=(o.color.g*.55+.37)*Oe,Se[He+2]=(o.color.b*.55+.31)*Oe,Se[He+3]=(o.color.r*.55+.4)*Je,Se[He+4]=(o.color.g*.55+.37)*Je,Se[He+5]=(o.color.b*.55+.31)*Je}o.riseLine.geometry.attributes.position.needsUpdate=!0,o.riseLine.geometry.attributes.color.needsUpdate=!0,o.riseLine.geometry.setDrawRange(0,ee*2);let Ge=he(z),$=o.riseTips.geometry.attributes.position.array,ie=o.riseTips.geometry.attributes.color.array;$[0]=Ge[0],$[1]=Ge[1],$[2]=Ge[2],ie[0]=(o.color.r*.58+.38)*1.02,ie[1]=(o.color.g*.58+.36)*1.02,ie[2]=(o.color.b*.58+.32)*1.02,o.riseTips.geometry.attributes.position.needsUpdate=!0,o.riseTips.geometry.attributes.color.needsUpdate=!0,z>=1&&En(o);return}let M=o.age;if(M>=o.life){o.active=!1,o.group.visible=!1;return}let w=1-Cr(o.life*.52,o.life,M),g=Cr(0,.035,M),A=1+.25*Math.exp(-M*5),R=o.burstLines.geometry.attributes.position.array,T=o.burstLines.geometry.attributes.color.array,D=o.burstTips.geometry.attributes.position.array,L=o.burstTips.geometry.attributes.color.array,C=x.cfg.samples,j=0;for(let k=0;k<o.rays.length;k++){let z=o.rays[k],ee=o.life*z.lifeScale,he=1-Cr(ee*.62,ee,M),le=z.crackle&&M>.38?.38+.62*(.5+.5*Math.sin(M*29+z.phase)):1,Se=.95+.05*Math.sin(M*9+z.phase),De=w*he*g*A*le*Se,Ge=Math.exp(-z.drag*M),$=(1-Ge)/z.drag,ie=o.center.x+z.dx*z.speed*$,de=o.center.y+z.dy*z.speed*$-z.gravity*(M-$)/z.drag,ae=o.center.z+z.dz*z.speed*$;D[k*3]=ie,D[k*3+1]=de,D[k*3+2]=ae,L[k*3]=z.color.r*De*1.02,L[k*3+1]=z.color.g*De*1.02,L[k*3+2]=z.color.b*De*1.02;for(let ye=0;ye<C;ye++){let He=Math.max(0,M-ye*z.trail/Math.max(1,C-1)),Oe=Math.exp(-z.drag*He),Je=(1-Oe)/z.drag;o.px[ye]=o.center.x+z.dx*z.speed*Je,o.py[ye]=o.center.y+z.dy*z.speed*Je-z.gravity*(He-Je)/z.drag,o.pz[ye]=o.center.z+z.dz*z.speed*Je}for(let ye=0;ye<C-1;ye++){let He=ye/(C-1),Oe=(ye+1)/(C-1),Je=Math.pow(1-He,1.42),_t=Math.pow(1-Oe,1.42),Ve=De*.58,at=j*6;R[at]=o.px[ye],R[at+1]=o.py[ye],R[at+2]=o.pz[ye],R[at+3]=o.px[ye+1],R[at+4]=o.py[ye+1],R[at+5]=o.pz[ye+1],T[at]=z.color.r*Ve*Je,T[at+1]=z.color.g*Ve*Je,T[at+2]=z.color.b*Ve*Je,T[at+3]=z.color.r*Ve*_t,T[at+4]=z.color.g*Ve*_t,T[at+5]=z.color.b*Ve*_t,j++}}if(o.burstLines.geometry.attributes.position.needsUpdate=!0,o.burstLines.geometry.attributes.color.needsUpdate=!0,o.burstLines.geometry.setDrawRange(0,j*2),o.burstTips.geometry.attributes.position.needsUpdate=!0,o.burstTips.geometry.attributes.color.needsUpdate=!0,o.burstTips.geometry.setDrawRange(0,o.rays.length),M<.1){let k=1-M/.1;o.flash.material.opacity=.52*k*k,o.flash.scale.setScalar(2.2+4.8*(M/.1))}else if(M<o.life*.32){let k=1-(M-.1)/(o.life*.32-.1);o.flash.material.opacity=.025*k,o.flash.scale.setScalar(5.2+M*1.8)}else o.flash.material.opacity=0},Xi=function(o,y){let x=tt;if(!x)return;if(!(a.mode==="TREE"&&ce>.72&&!$e.active&&!Qi)){x.wasVisible&&(x.slots.forEach(w=>{w.active=!1,w.group.visible=!1}),x.root.visible=!1),x.wasVisible=!1,x.nextSpawn=0,x.lastSide=0;return}if(x.wasVisible||(x.wasVisible=!0,x.root.visible=!0,x.nextSpawn=o+.22,x.lastSide=0),o>=x.nextSpawn){let w=x.slots.find(g=>!g.active);w?(mi(x,w),x.nextSpawn=o+(Qe?1.25:.72)+x.rnd()*(Qe?.55:.58),x.rnd()<.24&&(x.nextSpawn=o+.17)):x.nextSpawn=o+.22}x.slots.forEach(w=>{w.active&&Oa(w,y,x)})},Ri=function(){if(q&&(E.remove(q),q.geometry.dispose(),q.material.dispose(),q=null,Q=[]),r.snow.count<=0)return;let o=new gs(r.snow.sizeBase,0),y=new ri({color:14216703,transparent:!0,opacity:.72,blending:ht,depthWrite:!1,toneMapped:!1});q=new cs(o,y,r.snow.count),q.instanceMatrix.setUsage(Yt);for(let x=0;x<r.snow.count;x++){W.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),W.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let M=.5+Math.random()*r.snow.sizeVar;W.scale.set(M,M,M),W.updateMatrix(),q.setMatrixAt(x,W.matrix),Q.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}E.add(q)},Pr=function(o,y){let x=new wi(1,1),M=new ri({map:ze,transparent:!0,opacity:y?.58:.76,depthWrite:!1,blending:ht,side:Ni,toneMapped:!1}),w=new cs(x,M,o);w.instanceMatrix.setUsage(Yt),w.frustumCulled=!1;let g={mesh:w,particles:[],isDust:y,baseOpacity:M.opacity};K.push(g),U.add(w);let A=new Ye;for(let R=0;R<o;R++){let T=new ni,D=new Ci(T,y?"DUST":"SPARK",y);D.batch=g,D.instanceIndex=R;let L=y?.024+Math.random()*.065:D.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;T.scale.setScalar(L),D.baseScale=L,T.position.copy(y?D.posScatter:D.posTree),T.quaternion.copy(_.quaternion),T.updateMatrix(),w.setMatrixAt(R,T.matrix);let C=Math.random();y?A.set(C<.36?16770489:C<.61?14151395:C<.85?16777215:16762746):D.isRim?A.set(C<.3?16765820:C<.52?16770989:C<.72?16759904:C<.89?16774358:16751697):A.set(C<.17?1523503:C<.35?2119228:C<.53?2844743:C<.69?3700561:C<.82?4950364:C<.9?6919787:C<.96?14728310:16767377),A.multiplyScalar(y?.78:D.isRim?1.08:1),w.setColorAt(R,A),g.particles.push(D),I.push(D)}if(w.instanceColor){g.winterColors=new Float32Array(w.instanceColor.array);let R=new Float32Array(g.winterColors.length),T=new Ye;for(let C=0;C<g.particles.length;C++){let j=g.particles[C],k=j.seed,z=Math.exp(-Math.pow((j.posGalaxy.x+13)/13,2)),ee;k<.48?ee=k*31%1<.4?16777215:14477567:k<.67?ee=10402047:k<.81?ee=11970018:k<.89?ee=15185351:ee=z>.3||k*17%1<.4?16768945:13950716;let he=(y?.55:.68)+k*7.37%1*(y?.26:.46)+z*.08;T.setHex(ee).multiplyScalar(he),R[C*3]=T.r,R[C*3+1]=T.g,R[C*3+2]=T.b}g.galaxyColors=R;let D=new Float32Array(g.winterColors.length),L=new Ye;for(let C=0;C<g.particles.length;C++){let j=g.particles[C],k=j.seed,z;k<.26?z=k*31%1<.45?16775423:16769522:k<.46?z=14468351:k<.64?z=15764680:k<.8?z=11041023:k<.91?z=8423679:z=14965416;let ee=(y?.5:.64)+k*7.37%1*(y?.28:.5);L.setHex(z).multiplyScalar(ee),D[C*3]=L.r,D[C*3+1]=L.g,D[C*3+2]=L.b}g.scatterColors=D}w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0)},Ph=function(){let o=r.particles.treeHeight,y=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((C,j)=>{let k=[];for(let ye=0;ye<=280;ye++){let He=ye/280,Oe=He*Math.PI*2*C.turns+C.phase,Je=Math.max(.1,y*Math.pow(1-He,.87)*C.scale);k.push(new N(Math.cos(Oe)*Je,-o/2+.62+He*(o-1.08)+Math.sin(Oe*1.9+C.phase)*C.wave,Math.sin(Oe)*Je))}let z=new _r(k),ee=new ri({color:C.core,transparent:!0,opacity:C.coreOpacity,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}),he=new gt(new _a(z,380,C.width,6,!1),ee);he.userData.baseOpacity=C.coreOpacity,he.userData.introKind="core",U.add(he),pe.push(he);let le=Qe?Math.floor(C.dust*.42):C.dust,Se=new Float32Array(le*3),De=new Float32Array(le*3),Ge=new Ye,$=new N;for(let ye=0;ye<le;ye++){let He=ye/(le-1);z.getPoint(Et.clamp(He+(Math.random()-.5)*.002,0,1),$);let Oe=j===0?.13:.1;$.x+=(Math.random()-.5)*Oe,$.y+=(Math.random()-.5)*Oe*.8,$.z+=(Math.random()-.5)*Oe,Se.set([$.x,$.y,$.z],ye*3);let Je=Math.random();Ge.set(C.colors[Je<.52?0:Je<.84?1:2]).multiplyScalar(Je<.84?1.08:1.2),De.set([Ge.r,Ge.g,Ge.b],ye*3)}let ie=new vt;ie.setAttribute("position",new et(Se,3)),ie.setAttribute("color",new et(De,3));let de=new ui({map:ze,size:C.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),ae=new li(ie,de);ae.userData.baseOpacity=.7,ae.userData.introKind="dust",ae.userData.count=le,U.add(ae),pe.push(ae)}),Te=new zt,Te.position.set(0,o/2+1.45,0);let M=(C,j,k,z,ee,he=0,le=0)=>{let Se=new ei(new Qt({map:C,color:j,transparent:!0,opacity:ee,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:he}));return Se.scale.set(k,z,1),Se.position.z=le,Se.renderOrder=9,Te.add(Se),Se},w=M(Le,10471679,11.5,11.5,.66,0,-.15),g=M(Re,16777215,5.3,5.3,1,0,.12),A=M(se,15004415,34,6.8,.98,0,.18);M(se,13033727,21,4.6,.88,Math.PI/2,.16),M(se,11128063,13,3.4,.46,.72,.1),M(se,11128063,12,3.2,.4,-.72,.1),Te.userData={halo:w,star:g,flareH:A};let R=new tr(13624319,3.1,12);Te.add(R),U.add(Te);let T=kt(17120),D=[8378111,16747716,10466559,16765578];for(let C=1;C<=8;C++){let j=C/8,k=-o/2+3.8+j*(o-4.5),z=4-j*1.1,ee=y*Math.pow(1-j,.86)+.18,he=C>=7?6:C>=4?8:9,le=C*.73;for(let Se=0;Se<he;Se++){let De=Se/he*Math.PI*2+le+(T()-.5)*.32,Ge=.88+.11*Math.sin(De*6+C*1.7)+.065*Math.sin(De*11-j),$=ee*Ge*.95+.2,ie=k-z*(.55+.11*Math.sin(De*3+C)),de=T(),ae,ye=16777215,He,Oe=.97,Je=!1;de<.3?(ae=We,He=1.42):de<.56?(ae=ve,ye=15923455,He=1.78,Oe=.96):de<.78?(ae=Ee,ye=16769696,He=1.26,Oe=.98,Je=!0):de<.94?(ae=F,ye=D[Math.floor(T()*D.length)],He=1.2,Oe=.96):(ae=Ee,ye=16777215,He=.72,Oe=.9,Je=!0),He*=.9+T()*.24;let _t=new Qt({map:ae,color:ye,transparent:!0,opacity:Oe,blending:Je?ht:Ea,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(T()-.5)*.22}),Ve=new ei(_t);Ve.position.set(Math.cos(De)*$,ie,Math.sin(De)*$),Ve.scale.set(He,He,1),Ve.renderOrder=3,Ve.userData={baseOpacity:Oe,baseY:ie,phase:T()*Math.PI*2,baseRotation:_t.rotation,spin:(T()-.5)*.08},U.add(Ve),Ae.push(Ve)}}let L=Qe?7:11;for(let C=0;C<L;C++){let j=[16777215,12574975,16770216][C%3],k=new ei(new Qt({map:Ee,color:j,transparent:!0,opacity:.9,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1})),z=(C+.5)/L;k.userData={radius:(y*Math.pow(1-z,.86)+.18)*(1.14+Math.random()*.3),height:-o/2+3.4+z*(o-4.2),speed:(.3+Math.random()*.32)*(C%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},k.renderOrder=4,U.add(k),O.push(k)}createGiftAndGround(o)},ml=function(o){let y=-o/2-1.3;for(let[D,L,C,j]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let k=new ri({color:j,transparent:!0,opacity:C,blending:ht,depthWrite:!1,side:Ni,toneMapped:!1,fog:!1}),z=new gt(new xa(D,D+L,128),k);z.rotation.x=-Math.PI/2,z.position.y=y,z.userData.baseOpacity=C,U.add(z),we.push(z)}let x=(D,L,C,j,k,z,ee)=>{let he=new ei(new Qt({map:Le,color:D,transparent:!0,opacity:j,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}));he.scale.set(L,C,1),he.position.set(k,z,ee),he.userData.baseOpacity=j,U.add(he),we.push(he)};x(9419007,21,3.2,.32,0,y+.12,-.5),x(16769704,9,1.35,.26,.4,y+.18,.4);let M=Qe?560:1650,w=new Float32Array(M*3),g=new Float32Array(M*3),A=new Ye;for(let D=0;D<M;D++){let L=D%5,C=1.6+Math.pow(Math.random(),.72)*14.5,j=L/5*Math.PI*2+C*.57+(Math.random()-.5)*.62;w[D*3]=Math.cos(j)*C,w[D*3+1]=y+(Math.random()-.5)*.34+Math.sin(C*1.4)*.12,w[D*3+2]=Math.sin(j)*C;let k=Math.random();A.set(k<.48?11128063:k<.74?16777215:k<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),g[D*3]=A.r,g[D*3+1]=A.g,g[D*3+2]=A.b}let R=new vt;R.setAttribute("position",new et(w,3)),R.setAttribute("color",new et(g,3));let T=new li(R,new ui({map:ze,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));T.userData.baseOpacity=.8,T.userData.spin=.15,U.add(T),we.push(T),oe=null},_p=function(){let o=r.particles.treeHeight,y=r.particles.treeRadius,x=new ri({map:me,color:9739917,transparent:!0,alphaTest:.12,side:Ni,depthWrite:!0,toneMapped:!1,fog:!1}),M=kt(17177);for(let de=0;de<=8;de++){let ae=de/8,ye=-o/2+3.8+ae*(o-4.5),He=4-ae*1.1,Oe=y*Math.pow(1-ae,.86)+.18,Je=de===8?10:de<2?18:16;for(let _t=0;_t<Je;_t++){let Ve=_t/Je*Math.PI*2+de*.57+(M()-.5)*.22,at=.86+.12*Math.sin(Ve*6+de*1.7)+.06*Math.sin(Ve*11-ae),St=Oe*at*(.92+M()*.12)+.34,Me=Math.max(2.15,St*(.48+M()*.07)),ne=new wi(St,Me);ne.translate(St/2,0,0);let te=new gt(ne,x);te.rotation.order="YXZ",te.rotation.y=-Ve;let Pe=-.075-M()*.075-(1-ae)*.03;te.rotation.z=Pe,te.position.set(0,ye-He*(.3+M()*.07),0),te.renderOrder=-2,te.userData={bough:!0,baseOpacity:.95,baseTilt:Pe,phase:M()*Math.PI*2},U.add(te),pe.push(te)}}let w=[],g=4.6,A=.66;for(let de=0;de<=420;de++){let ae=de/420,ye=ae*Math.PI*2*g+A,He=Math.max(.42,y*Math.pow(1-ae,.87)*.82+.34);w.push(new N(Math.cos(ye)*He,-o/2+1.25+ae*(o-3.42)+Math.sin(ye*1.85+A)*.16,Math.sin(ye)*He))}let R=new _r(w),T=460,D=new Float32Array((T+1)*6),L=new Float32Array((T+1)*4),C=[],j=.64;for(let de=0;de<=T;de++){let ae=de/T,ye=R.getPoint(ae),He=R.getTangent(ae).normalize(),Oe=new N(ye.x,0,ye.z).normalize(),Je=new N().crossVectors(He,Oe);Je.lengthSq()<1e-5?Je.set(0,1,0):Je.normalize(),Je.y<0&&Je.negate();let _t=ye.clone().addScaledVector(Oe,.27),Ve=_t.clone().addScaledVector(Je,j*.5),at=_t.clone().addScaledVector(Je,-j*.5);if(D.set([Ve.x,Ve.y,Ve.z,at.x,at.y,at.z],de*6),L.set([ae*6.2,0,ae*6.2,1],de*4),de<T){let St=de*2;C.push(St,St+1,St+2,St+1,St+3,St+2)}}let k=new vt;k.setAttribute("position",new et(D,3)),k.setAttribute("uv",new et(L,2)),k.setIndex(C),k.computeVertexNormals();let z=new gt(k,new ri({map:X,color:12103320,transparent:!0,opacity:.99,side:Ni,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:Ea}));z.renderOrder=1,z.userData={baseOpacity:.99,introKind:"core"},U.add(z),pe.push(z),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((de,ae)=>{let ye=[];for(let Ie=0;Ie<=280;Ie++){let ke=Ie/280,ot=ke*Math.PI*2*de.turns+de.phase,rt=Math.max(.12,y*Math.pow(1-ke,.87)*de.scale+.25);ye.push(new N(Math.cos(ot)*rt,-o/2+.62+ke*(o-1.08)+Math.sin(ot*1.9+de.phase)*de.wave,Math.sin(ot)*rt))}let He=new _r(ye),Oe=new ri({color:de.core,transparent:!0,opacity:de.coreOpacity,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}),Je=new gt(new _a(He,380,de.width,6,!1),Oe);Je.userData.baseOpacity=de.coreOpacity,Je.userData.introKind="core",U.add(Je),pe.push(Je);let _t=Qe?Math.floor(de.dust*.42):de.dust,Ve=new Float32Array(_t*3),at=new Float32Array(_t*3),St=new Ye,Me=new N;for(let Ie=0;Ie<_t;Ie++){let ke=Ie/(_t-1);He.getPoint(Et.clamp(ke+(Math.random()-.5)*.002,0,1),Me);let ot=ae===0?.095:.08;Me.x+=(Math.random()-.5)*ot,Me.y+=(Math.random()-.5)*ot*.8,Me.z+=(Math.random()-.5)*ot,Ve.set([Me.x,Me.y,Me.z],Ie*3);let rt=Math.random();St.set(de.colors[Math.floor(rt*de.colors.length)]).multiplyScalar(.92+Math.random()*.24),at.set([St.r,St.g,St.b],Ie*3)}let ne=new vt;ne.setAttribute("position",new et(Ve,3)),ne.setAttribute("color",new et(at,3));let te=new ui({map:ze,size:de.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Pe=new li(ne,te);Pe.userData.baseOpacity=.64,Pe.userData.introKind="dust",Pe.userData.count=_t,U.add(Pe),pe.push(Pe)}),Te=new zt,Te.position.set(0,o/2+1.45,0);let he=(de,ae,ye,He,Oe,Je=0,_t=0)=>{let Ve=new ei(new Qt({map:de,color:ae,transparent:!0,opacity:Oe,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Je}));return Ve.scale.set(ye,He,1),Ve.position.z=_t,Ve.renderOrder=9,Te.add(Ve),Ve},le=he(Le,16762484,7.2,7.2,.25,0,-.15),Se=he(Re,13021563,4.5,4.5,1,0,.12),De=he(se,16767377,11.2,2.5,.28,0,.18);he(se,16762997,7.6,2,.2,Math.PI/2,.16),he(se,16766086,5.4,1.55,.12,.72,.1),he(se,16766086,5,1.45,.1,-.72,.1),Te.userData={halo:le,star:Se,flareH:De};let Ge=new tr(16761966,2.2,13);Te.add(Ge),U.add(Te);let $=kt(17120);for(let de=1;de<=8;de++){let ae=de/8,ye=-o/2+3.8+ae*(o-4.5),He=4-ae*1.1,Oe=y*Math.pow(1-ae,.86)+.18,Je=de>=7?8:de>=4?9:10,_t=de*.73;for(let Ve=0;Ve<Je;Ve++){let at=Ve/Je*Math.PI*2+_t+($()-.5)*.32,St=.88+.11*Math.sin(at*6+de*1.7)+.065*Math.sin(at*11-ae),Me=Oe*St+.4,ne=ye-He*(.49+.11*Math.sin(at*3+de)),te=$(),Pe,Ie=16777215,ke,ot=.97,rt=!1;te<.25?(Pe=B,Ie=13185577,ke=1.34):te<.47?(Pe=B,Ie=15053895,ke=1.26):te<.55?(Pe=B,Ie=15783316,ke=1.22):te<.6?(Pe=B,Ie=2058312,ke=1.2):te<.74?(Pe=Y,ke=1.48):te<.83?(Pe=We,ke=1.58):te<.92?(Pe=Ee,Ie=16765562,ke=1.42,ot=.98,rt=!0):te<.98?(Pe=F,Ie=16770738,ke=1.54,ot=.97):(Pe=ve,Ie=16774365,ke=1.75,ot=.92),ke*=1.02+$()*.24;let lt=new Qt({map:Pe,color:Ie,transparent:!0,opacity:ot,blending:rt?ht:Ea,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:($()-.5)*.22}),Gt=new ei(lt);Gt.position.set(Math.cos(at)*Me,ne,Math.sin(at)*Me),Gt.scale.set(ke,ke,1),Gt.renderOrder=3,Gt.userData={baseOpacity:ot,baseY:ne,phase:$()*Math.PI*2,baseRotation:lt.rotation,spin:($()-.5)*.08},U.add(Gt),Ae.push(Gt)}}let ie=Qe?8:13;for(let de=0;de<ie;de++){let ae=[16768928,16773063,16777215][de%3],ye=new ei(new Qt({map:Ee,color:ae,transparent:!0,opacity:.9,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1})),He=(de+.5)/ie;ye.userData={radius:(y*Math.pow(1-He,.86)+.18)*(1.04+Math.random()*.24),height:-o/2+3.4+He*(o-4.2),speed:(.26+Math.random()*.28)*(de%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},ye.renderOrder=4,U.add(ye),O.push(ye)}bp(o)},bp=function(o){let y=-o/2-.55;for(let[L,C,j,k]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let z=new ri({color:k,transparent:!0,opacity:j,blending:ht,depthWrite:!1,side:Ni,toneMapped:!1,fog:!1}),ee=new gt(new xa(L,L+C,128),z);ee.rotation.x=-Math.PI/2,ee.position.y=y,ee.userData.baseOpacity=j,U.add(ee),we.push(ee)}let x=(L,C,j,k,z,ee,he)=>{let le=new ei(new Qt({map:Le,color:L,transparent:!0,opacity:k,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}));le.scale.set(C,j,1),le.position.set(z,ee,he),le.userData.baseOpacity=k,U.add(le),we.push(le)};x(16762228,25,4.6,.32,0,y+.15,-.8),x(16772559,11,2,.2,.2,y+.2,.3);let M=Qe?480:1350,w=new Float32Array(M*3),g=new Float32Array(M*3),A=new Ye;for(let L=0;L<M;L++){let C=L%5,j=1.6+Math.pow(Math.random(),.72)*13.5,k=C/5*Math.PI*2+j*.57+(Math.random()-.5)*.62;w[L*3]=Math.cos(k)*j,w[L*3+1]=y+(Math.random()-.5)*.34+Math.sin(j*1.4)*.12,w[L*3+2]=Math.sin(k)*j;let z=Math.random();A.set(z<.52?16769704:z<.76?16774364:z<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),g[L*3]=A.r,g[L*3+1]=A.g,g[L*3+2]=A.b}let R=new vt;R.setAttribute("position",new et(w,3)),R.setAttribute("color",new et(g,3));let T=new li(R,new ui({map:ze,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));T.userData.baseOpacity=.58,T.userData.spin=.11,U.add(T),we.push(T),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(L=>{let C=new zt,j=y+L.s/2-.05,k=new On({color:L.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),z=new gt(new Wi(L.s,L.s,L.s),k);C.add(z);let ee=new On({color:new Ye(L.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),he=L.s*.155;C.add(new gt(new Wi(he,L.s+.025,L.s+.025),ee)),C.add(new gt(new Wi(L.s+.025,L.s+.025,he),ee));let le=new gt(new Wi(L.s+.03,L.s*.12,L.s+.03),new On({color:new Ye(L.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));le.position.y=L.s*.44,C.add(le);let Se=new ei(new Qt({map:_e,color:new Ye(L.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Se.scale.set(L.s*.72,L.s*.72,1),Se.position.y=L.s/2+L.s*.18,C.add(Se),C.position.set(L.x,j,L.z),C.rotation.y=L.r,C.userData.baseOpacity=1,U.add(C),we.push(C)}),oe=null},Lh=function(){Pr(r.particles.count,!1),_p(),H.parent!==U&&U.add(H)},Ih=function(){Pr(r.particles.dustCount,!0)},Mp=function(){let o=(g,A,R,T,D,L)=>{let C=kt(L);for(let j=0;j<T;j++){let k=C()*A,z=C()*R,ee=3+Math.pow(C(),1.8)*Math.min(A,R)*.085,he=g.createRadialGradient(k,z,0,k,z,ee);he.addColorStop(0,D[Math.floor(C()*D.length)]),he.addColorStop(.34,D[Math.floor(C()*D.length)]),he.addColorStop(1,"rgba(255,255,255,0)"),g.globalAlpha=.17+C()*.48,g.fillStyle=he,g.beginPath(),g.arc(k,z,ee,0,Math.PI*2),g.fill()}g.globalAlpha=1},y=(g,A,R,T,D)=>{let L=kt(D);for(let C=0;C<T;C++){let j=L()*A,k=L()*R,z=.8+L()*3.4;g.fillStyle=`rgba(255,255,255,${.28+L()*.6})`,g.beginPath(),g.arc(j,k,z,0,Math.PI*2),g.fill()}},x=(g,A,R,T,D)=>{g.fillStyle=D;for(let L=0;L<4;L++){let C=R-T*(L/4),j=T*(.46-L*.065);g.beginPath(),g.moveTo(A,C-T*.32),g.lineTo(A-j*.46,C+j*.23),g.lineTo(A+j*.46,C+j*.23),g.closePath(),g.fill()}g.fillStyle="#3a3028",g.fillRect(A-3,R-2,6,T*.15)},M=(g,A,R,T,D,L)=>{let C=116*T,j=62*T;g.fillStyle=D,g.fillRect(A-C/2,R-j,C,j),g.fillStyle="#4d2d24",g.beginPath(),g.moveTo(A-C*.58,R-j),g.lineTo(A,R-j-48*T),g.lineTo(A+C*.58,R-j),g.closePath(),g.fill(),g.fillStyle="rgba(250,252,251,.94)",g.beginPath(),g.moveTo(A-C*.59,R-j+3),g.lineTo(A,R-j-50*T),g.lineTo(A+C*.59,R-j+3),g.lineTo(A+C*.44,R-j-4),g.lineTo(A,R-j-34*T),g.lineTo(A-C*.44,R-j-4),g.closePath(),g.fill(),g.fillStyle=L,g.fillRect(A-9*T,R-j+8*T,18*T,j-8*T),g.fillRect(A-C*.42,R-j*.56,C*.84,8*T)},w=(g,A)=>{let R=document.createElement("canvas");R.width=512,R.height=384;let T=R.getContext("2d");A(T,512,384);let D=T.createRadialGradient(256,180,70,256,192,350);D.addColorStop(.5,"rgba(0,0,0,0)"),D.addColorStop(1,"rgba(8,18,16,.42)"),T.fillStyle=D,T.fillRect(0,0,512,384);let L=kt(Number(g.slice(-2))||1);for(let C=0;C<1300;C++)T.fillStyle=L()<.5?`rgba(255,255,255,${.018+L()*.035})`:`rgba(0,0,0,${.018+L()*.03})`,T.fillRect(L()*512,L()*384,1+L()*1.3,1+L()*1.3);As(R.toDataURL("image/jpeg",.92),g)};w("memory-01",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#29395f"),T.addColorStop(.46,"#805c65"),T.addColorStop(.65,"#e3aa7d"),T.addColorStop(1,"#e9e7df"),g.fillStyle=T,g.fillRect(0,0,A,R),g.fillStyle="#3a4055",g.beginPath(),g.moveTo(0,250),g.lineTo(85,168),g.lineTo(150,222),g.lineTo(242,146),g.lineTo(326,232),g.lineTo(414,174),g.lineTo(512,250),g.lineTo(512,310),g.lineTo(0,310),g.fill(),g.fillStyle="rgba(255,245,228,.76)",g.beginPath(),g.moveTo(242,146),g.lineTo(270,186),g.lineTo(244,199),g.lineTo(218,182),g.closePath(),g.fill(),g.beginPath(),g.moveTo(85,168),g.lineTo(112,199),g.lineTo(85,211),g.lineTo(60,194),g.closePath(),g.fill(),T=g.createLinearGradient(0,255,0,384),T.addColorStop(0,"#dce5e4"),T.addColorStop(1,"#f8f7f2"),g.fillStyle=T,g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(130,268,250,286),g.quadraticCurveTo(388,250,512,288),g.lineTo(512,384),g.lineTo(0,384),g.fill(),M(g,305,295,.68,"#6c3d2d","#d5a54d"),g.fillStyle="#ffd77f",g.fillRect(274,256,14,18),g.fillRect(324,256,14,18),x(g,64,308,126,"#263d34"),x(g,116,304,92,"#30483d"),x(g,446,305,116,"#273d35"),o(g,A,R,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),y(g,A,R,44,12)}),w("memory-02",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#6f6045"),T.addColorStop(.5,"#c99a5e"),T.addColorStop(.72,"#e8c995"),T.addColorStop(1,"#f3e8d4"),g.fillStyle=T,g.fillRect(0,0,A,R),o(g,A,R,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let D=kt(22);for(let L=0;L<11;L++){let C=20+L*46+D()*18,j=6+D()*8;g.fillStyle="rgba(241,226,198,.88)",g.fillRect(C,86+D()*25,j,238);for(let k=0;k<5;k++)g.fillStyle="rgba(58,48,40,.46)",g.fillRect(C-2,110+D()*190,j+4,5+D()*6)}T=g.createLinearGradient(0,285,0,384),T.addColorStop(0,"rgba(246,235,213,.85)"),T.addColorStop(1,"#fbf7ed"),g.fillStyle=T,g.fillRect(0,300,A,84),y(g,A,R,36,23)}),w("memory-03",(g,A,R)=>{let T=g.createRadialGradient(252,170,16,252,180,285);T.addColorStop(0,"#315d4a"),T.addColorStop(.52,"#17382f"),T.addColorStop(1,"#081b19"),g.fillStyle=T,g.fillRect(0,0,A,R),g.strokeStyle="#1f4d36",g.lineCap="round";for(let D=0;D<20;D++)g.lineWidth=3+D*7%8,g.beginPath(),g.moveTo(D<10?-10:522,D<10?30+D*28:360-D*24),g.quadraticCurveTo(D%2?420:90,90+D%5*32,140+D*29%260,160+D*17%150),g.stroke();o(g,A,R,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),T=g.createRadialGradient(226,152,10,262,184,110),T.addColorStop(0,"#ffab91"),T.addColorStop(.26,"#e24332"),T.addColorStop(.72,"#a91f20"),T.addColorStop(1,"#5e1118"),g.fillStyle=T,g.beginPath(),g.arc(256,188,92,0,Math.PI*2),g.fill(),g.fillStyle="rgba(255,255,255,.38)",g.beginPath(),g.ellipse(222,149,29,15,-.55,0,Math.PI*2),g.fill(),g.fillStyle="#d8a64d",g.fillRect(237,82,38,24),g.fillStyle="#f4d58c",g.fillRect(244,76,24,8),y(g,A,R,28,32)}),w("memory-04",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#ab3d31"),T.addColorStop(.5,"#7e2023"),T.addColorStop(1,"#2c0b10"),g.fillStyle=T,g.fillRect(0,0,A,R),o(g,A,R,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),g.save(),g.translate(256,214),g.rotate(-.07),g.fillStyle="#c9342b",g.fillRect(-124,-86,248,172),g.fillStyle="#e54a35",g.fillRect(-124,-86,248,18),g.fillStyle="#f3e4c5",g.fillRect(-18,-88,36,176),g.fillRect(-126,-10,252,34),g.fillStyle="#d9ad58",g.fillRect(-8,-88,5,176),g.fillRect(-126,-3,252,5),g.strokeStyle="#f3e4c5",g.lineWidth=18,g.lineCap="round",g.beginPath(),g.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),g.stroke(),g.beginPath(),g.ellipse(38,-103,31,22,.38,0,Math.PI*2),g.stroke(),g.restore(),y(g,A,R,18,42)}),w("memory-05",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#6d8390"),T.addColorStop(.56,"#b8c8ca"),T.addColorStop(1,"#f2f3ef"),g.fillStyle=T,g.fillRect(0,0,A,R),g.fillStyle="#eef2ef",g.beginPath(),g.moveTo(0,256),g.quadraticCurveTo(130,232,260,254),g.quadraticCurveTo(384,224,512,252),g.lineTo(512,384),g.lineTo(0,384),g.fill(),x(g,58,278,138,"#2a443b"),x(g,112,280,102,"#355045"),x(g,462,278,134,"#2c443d"),x(g,410,282,92,"#3c554b"),M(g,260,278,1,"#744938","#a8362d"),g.fillStyle="#ffd982",g.fillRect(220,234,24,25),g.fillRect(284,234,24,25),g.fillStyle="#f5efe0",g.fillRect(246,252,28,26),y(g,A,R,92,51)}),w("memory-06",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#334962"),T.addColorStop(.45,"#b98167"),T.addColorStop(.68,"#edc391"),T.addColorStop(1,"#f0e9da"),g.fillStyle=T,g.fillRect(0,0,A,R),g.fillStyle="#364255",g.beginPath(),g.moveTo(0,238),g.lineTo(112,170),g.lineTo(208,226),g.lineTo(318,154),g.lineTo(400,222),g.lineTo(512,180),g.lineTo(512,296),g.lineTo(0,296),g.fill(),g.fillStyle="rgba(248,245,236,.84)",g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(120,260,260,286),g.quadraticCurveTo(400,260,512,290),g.lineTo(512,384),g.lineTo(0,384),g.fill(),M(g,142,306,1.08,"#a53c2d","#f1dec0"),g.fillStyle="#ffd884",g.fillRect(98,266,25,23),g.fillRect(164,266,25,23);for(let D=292;D<500;D+=38)g.fillStyle="#6f5543",g.fillRect(D,280,5,60),g.fillRect(D,290,38,5);x(g,458,312,120,"#293e37"),o(g,A,R,12,["rgba(255,221,153,.7)"],61),y(g,A,R,30,62)}),w("memory-07",(g,A,R)=>{let T=g.createRadialGradient(256,180,20,256,190,290);T.addColorStop(0,"#2d5b45"),T.addColorStop(.65,"#14372e"),T.addColorStop(1,"#061715"),g.fillStyle=T,g.fillRect(0,0,A,R),o(g,A,R,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let D=kt(72);for(let L=0;L<22;L++)g.save(),g.translate(40+D()*432,50+D()*280),g.rotate(D()*Math.PI*2),g.fillStyle=L%3?"#235b3d":"#37744d",g.beginPath(),g.ellipse(0,0,34+D()*16,11+D()*7,0,0,Math.PI*2),g.fill(),g.strokeStyle="rgba(170,203,156,.34)",g.lineWidth=2,g.beginPath(),g.moveTo(-24,0),g.lineTo(24,0),g.stroke(),g.restore();for(let L=0;L<36;L++){let C=48+D()*416,j=55+D()*270,k=7+D()*9,z=g.createRadialGradient(C-3,j-4,1,C,j,k);z.addColorStop(0,"#ff9c82"),z.addColorStop(.35,"#d93932"),z.addColorStop(1,"#76171d"),g.fillStyle=z,g.beginPath(),g.arc(C,j,k,0,Math.PI*2),g.fill()}y(g,A,R,42,73)}),w("memory-08",(g,A,R)=>{let T=g.createLinearGradient(0,0,0,R);T.addColorStop(0,"#1f4840"),T.addColorStop(.55,"#163a35"),T.addColorStop(1,"#0c2524"),g.fillStyle=T,g.fillRect(0,0,A,R),o(g,A,R,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),g.fillStyle="rgba(13,41,34,.8)";for(let L=0;L<6;L++){let C=250+L*21;g.beginPath(),g.moveTo(256,C-225),g.lineTo(256-(38+L*27),C),g.lineTo(256+(38+L*27),C),g.closePath(),g.fill()}let D=kt(82);for(let L=0;L<48;L++){let C=256+(D()-.5)*(90+D()*90),j=100+D()*210,k=2+D()*7,z=g.createRadialGradient(C,j,0,C,j,k);z.addColorStop(0,"rgba(255,250,220,.95)"),z.addColorStop(.35,"rgba(255,211,115,.62)"),z.addColorStop(1,"rgba(255,180,80,0)"),g.fillStyle=z,g.beginPath(),g.arc(C,j,k,0,Math.PI*2),g.fill()}y(g,A,R,34,83)})},As=function(o,y){let x=new Image;x.decoding="async",x.onload=()=>{try{let w=x.naturalWidth||x.width||1,g=x.naturalHeight||x.height||1,A=Math.min(1,1024/Math.max(w,g)),R=Math.max(2,Math.round(w*A)),T=Math.max(2,Math.round(g*A)),D=document.createElement("canvas");D.width=R,D.height=T;let L=D.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});L.imageSmoothingEnabled=!0,L.imageSmoothingQuality="high",L.fillStyle="#000",L.fillRect(0,0,R,T),L.drawImage(x,0,0,R,T);let C=new bn(D);C.colorSpace=qt,C.magFilter=_i,C.minFilter=la,C.generateMipmaps=!0,C.anisotropy=Math.min(8,v&&v.capabilities?v.capabilities.getMaxAnisotropy():1),C.needsUpdate=!0,Uh(C,y,{width:R,height:T},o)}catch(M){console.warn("photo bake failed, fallback to raw texture",M);let w=new Oi(x);w.colorSpace=qt,w.needsUpdate=!0,Uh(w,y,x,o)}},x.onerror=()=>console.warn("photo decode failed",y),x.src=o},Nm=function(o){let y=document.createElement("canvas");y.width=384,y.height=384;let x=y.getContext("2d"),M=o.naturalWidth||o.width,w=o.naturalHeight||o.height,g=Math.min(M,w),A=(M-g)/2,R=(w-g)/2;x.beginPath(),x.arc(192,192,190,0,Math.PI*2),x.clip(),x.drawImage(o,A,R,g,g,0,0,384,384);let T=new bn(y);return T.colorSpace=qt,T.anisotropy=Math.min(8,v.capabilities.getMaxAnisotropy()),T},Uh=function(o,y,x,M){let w=x.width/x.height,g=4.9,A=4.9;w>1?A=g/w:g=A*w;let R=new zt,T=new zt,D=new zt,L=(j,k,z,ee,he,le)=>{let Se=new zt,De=j+z*2,Ge=k+z+ee,$=new gt(new wi(De,Ge),new ri({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));$.renderOrder=6,$.position.set(.055,-.06,-.03),Se.add($);let ie=new gt(new wi(De,Ge),new ri({color:12827819,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Ni}));ie.renderOrder=8,Se.add(ie);let de=new gt(new wi(j,k),new ri({map:o,color:14209733,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Ni}));de.renderOrder=9,de.position.set(0,(ee-z)/2,.02),Se.add(de);let ae=new ei(new Qt({map:Le,color:he,transparent:!0,opacity:le,blending:ht,depthWrite:!1}));return ae.scale.set(De*2.3,Ge*2.3,1),ae.position.z=-.12,ae.renderOrder=5,Se.add(ae),Se};T.add(L(g*.78,A*.78,g*.045,A*.2,16770749,.05)),D.add(L(g,A,g*.075,A*.22,16769966,.07)),D.visible=!1,R.add(T,D),R.userData={circle:T,focus:D,tilt:(Math.random()-.5)*.17},R.scale.setScalar(.9),H.add(R);let C=new Ci(R,"PHOTO",!1);C.photoId=y,C.texture=o,C.source=M,R.position.copy(C.posTree),I.push(C),dn()},Sp=function(){it="tree",K.forEach(o=>{U.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose()}),K=[],pe.forEach(o=>{U.remove(o),o.geometry.dispose(),o.material.dispose()}),pe=[],we.forEach(o=>{U.remove(o),o.traverse?o.traverse(y=>{y.geometry?.dispose(),y.material?.dispose()}):(o.geometry?.dispose(),o.material?.dispose())}),we=[],Ae.forEach(o=>{U.remove(o),o.material?.dispose()}),Ae=[],O.forEach(o=>{U.remove(o),o.material?.dispose()}),O=[],Te&&(U.remove(Te),Te.traverse(o=>{o.material&&o.material.dispose()}),Te=null),oe&&(U.remove(oe),oe.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),oe=null),I=I.filter(o=>o.type==="PHOTO")},Oh=function(){if(ji==="live"){if(zi==="loading")return" · "+(Ba||"手势模型加载中…");if(zi==="error")return" · 手势模型加载失败：点『重试』"}switch(ji){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},un=function(o,y){ji=o,window.CAM_STATE=o;let x=document.getElementById("cam-status");if(x){x.classList.toggle("active",o==="live");let A=o==="live"?"#00ff00":o==="requesting"?"#ffcc00":"#ff3333";x.style.background=A,x.style.boxShadow="0 0 6px "+A}let M={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},w=document.getElementById("cam-msg");if(w){let A=y?(M[o]||o)+" · "+y:M[o]||o;zi==="loading"?A+=" · "+(Ba||"模型加载中"):zi==="error"?A+=" · 手势模型失败":zi==="ready"&&o==="live"&&(A+=" · 手势就绪"),w.innerText=A}let g=document.getElementById("cam-retry");g&&g.classList.toggle("show",o!=="live"&&o!=="requesting"||zi==="error"),dt(),vl()},vl=function(){let o=document.getElementById("gesture-start");if(!o)return;let y=ji!=="live"||zi==="error"||zi==="idle";o.classList.toggle("show",y),ji!=="live"?o.innerText="✋ 开启手势识别":zi==="error"&&(o.innerText="⟳ 重试手势模型")},yl=function(){try{return JSON.parse(localStorage.getItem(Nh)||"null")||{}}catch{return{}}},xl=function(o){try{localStorage.setItem(Nh,JSON.stringify(Object.assign(yl(),o)))}catch{}},Ps=function(o,y,x){let M=x&&x[y],w=M?o.findIndex(g=>g.key===M):-1;return w<=0?o.slice():[o[w],...o.slice(0,w),...o.slice(w+1)]},_l=function(o,y,x){let M=null,w=new Promise((g,A)=>{M=setTimeout(()=>A(new Error((x||"操作")+"超时")),y)});return Promise.race([o,w]).finally(()=>{M&&clearTimeout(M)})},Hn=function(o){Ba=o||"",zi==="loading"&&(un(ji,""),dt())},Ls=function(o,y){zi=o,Dh=y||"",window.MODEL_STATE=o,un(ji,"")},Cp=function(){let o=document.getElementById("webcam-canvas"),y=o.getContext("2d",{willReadFrequently:!0});function x(){re.readyState>=2&&y.drawImage(re,0,0,o.width,o.height),requestAnimationFrame(x)}x()},kh=function(o,y,x){let M=o.x-y.x,w=o.y-y.y,g=(o.z||0)-(y.z||0),A=x.x-y.x,R=x.y-y.y,T=(x.z||0)-(y.z||0),D=Math.hypot(M,w,g)||1e-6,L=Math.hypot(A,R,T)||1e-6,C=(M*A+w*R+g*T)/(D*L);return Math.acos(Math.max(-1,Math.min(1,C)))*180/Math.PI},Lp=function(o){if(typeof o=="string")return o;let y=Array.isArray(o)?o[0]:o;return String(y&&(y.name||y.categoryName||y.label||y.displayName)||"")},wl=function(o,y,x){if(!o||o.length<21)return y!=null&&(Sl[y]=null),null;let M=(rt,lt)=>Math.hypot(rt.x-lt.x,rt.y-lt.y,(rt.z||0)-(lt.z||0)),w=M(o[0],o[9]),g=M(o[5],o[17]),A=Math.max(w,g*.9,1e-4),R=Pp.map(rt=>{let lt=kh(o[rt.tip],o[rt.pip],o[rt.mcp]),Gt=M(o[rt.tip],o[rt.mcp])/A,ut=M(o[rt.tip],o[0])/Math.max(M(o[rt.pip],o[0]),1e-4),Jt=El((lt-60)/105),Ht=El((Gt-.4)/.85),si=El((ut-.95)/.55);return .5*Jt+.3*Ht+.2*si}),T=R;if(y!=null){let rt=Sl[y];rt&&(T=R.map((lt,Gt)=>rt[Gt]*.4+lt*.6)),Sl[y]=T}let D=T.reduce((rt,lt)=>rt+lt,0)/T.length,L=T.filter(rt=>rt<Ut.foldedFinger).length,C=T.filter(rt=>rt>Ut.openFinger).length,j=M(o[4],o[8])/A,k=kh(o[4],o[3],o[2]),z=M(o[4],o[5])/A,ee=Math.min(M(o[4],o[7]),M(o[8],o[3]),M(o[4],o[8]))/A,he=[4,8,12,16,20],le=0,Se=0,De=0;for(let rt of he)le+=o[rt].x,Se+=o[rt].y,De+=o[rt].z||0;le/=5,Se/=5,De/=5;let Ge=0,$=0,ie=0;for(let rt=0;rt<5;rt++){let lt=o[he[rt]];Ge+=Math.hypot(lt.x-le,lt.y-Se,(lt.z||0)-De),$+=M(lt,o[0]);for(let Gt=rt+1;Gt<5;Gt++)ie=Math.max(ie,M(lt,o[he[Gt]]))}let de=Ge/5/A,ae=$/5/A,ye=ie/A,He=de<=Ut.fivePinchMaxSpread&&ye<=Ut.fivePinchMaxPair&&ae>=Ut.fivePinchMinReach,Oe=o[5].x-o[0].x,Je=o[5].y-o[0].y,_t=o[17].x-o[0].x,Ve=o[17].y-o[0].y,at=(Oe*Ve-Je*_t)/Math.max(1e-6,Math.hypot(Oe,Je)*Math.hypot(_t,Ve)),St=Lp(x),Me=St==="Right"&&at>Ut.palmFacingMin||St==="Left"&&at<-Ut.palmFacingMin,ne=!He&&T[0]>.5&&T[1]<.68&&T[2]<.25&&T[3]<.3&&ee<.72&&j<.95,te=T.filter(rt=>rt>.78).length,Pe=k>Ut.thumbUpMinAngle&&z>Ut.thumbUpMinReach,Ie=L>=3&&te===0&&T[0]<Ut.fistIndexMax&&!ne&&!He&&!Pe&&ae<Ut.fistMaxReach,ke=Ie&&L>=4&&D<.3,ot=C>=3&&D>Ut.openAverage;return{fist:Ie,fistStrong:ke,fivePinch:He,thumbUp:Pe,open:ot,palmFacing:Me,palmSin:at,handedness:St,tipSpread:de,tipReach:ae,tipMaxPair:ye,pinch:j<Ut.pinchStartRatio,fingerHeart:ne,pinchRatio:j,tipNear:ee,thumbAngle:k,thumbReach:z,extension:T,extensions:T,curls:T,average:D}},Gh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Ha=function(o){o.fistFrames=0,o.openFrames=0,o.pinchFrames=0,o.pinchReleaseFrames=0,o.pinchLatched=!1,o.heartFrames=0,o.galaxyFrames=0,o.lostFrames=0,o.holdCandidate=null,o.holdMs=0,o.lastT=0},Vh=function(o){if(!o||!o.extension)return!1;let y=o.extension;return y[0]>Ut.fistIndexMax&&y[1]<en.otherFolded&&y[2]<en.otherFolded&&y[3]<en.otherFolded&&o.pinchRatio>en.notPinching},Wh=function(o,y){return a.mode!=="GALAXY"||a.dragging?!1:[o,y].filter(M=>M&&!M.fivePinch&&typeof M.pinchRatio=="number"&&M.pinchRatio<Ut.pinchEndRatio).length===1},Tl=function(){let o=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[o(),o()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Ip=function(o){let y=Tl();o.slots=y.slots,o.lastTrigger=-1e9,o.lastDirection=null,o.movingSlot=-1,o.poseActive=!1},Up=function(o){return(o[0].x+o[5].x+o[9].x+o[13].x+o[17].x)/5},Dp=function(o){return(o[0].y+o[5].y+o[9].y+o[13].y+o[17].y)/5},Al=function(o,y){return!!o&&!!y&&y.length>=21&&!!o.open&&!!o.palmFacing&&!o.fivePinch&&!(typeof o.pinchRatio=="number"&&o.pinchRatio<Ut.pinchEndRatio)},Xh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},jh=function(o){o.active=!1,o.lastX=[null,null],o.lastY=[null,null],o.driver=-1,o.cands=[],o.moved=!1,o.lastMoveAt=-1e9},Yh=function(o,y,x,M,w,g){let A=!!y!=!!x,R=[];if(a.mode==="GALAXY"&&!a.dragging&&A&&(Al(y,M)&&R.push(0),Al(x,w)&&R.push(1)),!R.length)return jh(o),!1;let T=[null,null],D=[null,null];for(let Se of R){let De=Se===0?M:w;T[Se]=Up(De),D[Se]=Dp(De)}if(!(o.active&&o.cands.length===R.length&&o.cands.every((Se,De)=>Se===R[De])))return o.active=!0,o.cands=R.slice(),o.lastX=T.slice(),o.lastY=D.slice(),o.driver=R.length===1?R[0]:-1,o.moved=!1,!1;let C=R[0],j=T[C]-o.lastX[C],k=D[C]-o.lastY[C];if(o.moved=!1,Math.hypot(j,k)<pn.startDelta)return!1;if(Math.abs(j)>pn.maxStep||Math.abs(k)>pn.maxStep)return o.lastX=T.slice(),o.lastY=D.slice(),o.driver=-1,!1;o.lastX=T.slice(),o.lastY=D.slice(),o.driver=C;let z=Number.isFinite(a.camX)?a.camX:0,ee=Number.isFinite(a.camY)?a.camY:0,he=Math.max(-pn.maxOffset,Math.min(pn.maxOffset,z+j*pn.gain)),le=Math.max(-pn.maxOffset,Math.min(pn.maxOffset,ee+k*pn.gain));return a.camX=he,a.camY=le,o.moved=he!==z||le!==ee,o.moved&&(o.lastMoveAt=typeof g=="number"?g:performance.now()),o.moved},qh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},Rl=function(o){o.active=!1,o.spread=null,o.zone="",o.moved=!1,o.lastMoveAt=-1e9},Zh=function(o,y,x,M,w,g,A){let R=!!y!=!!x,T=R?y||x:null,D=R?y?M:w:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&R&&!!T&&!!D&&D.length>=21))return Rl(o),!1;if(T.fist||T.fingerHeart)return o.active=!1,o.spread=null,o.zone="",o.moved=!1,!1;let C=typeof T.tipSpread=="number"&&Number.isFinite(T.tipSpread)?T.tipSpread:null;if(C==null)return Rl(o),!1;let j=zn.smooth;o.spread=o.spread==null?C:o.spread*(1-j)+C*j;let k=zn.openSpread-zn.pinchSpread,z=(o.spread-zn.pinchSpread)/k;z=Math.max(0,Math.min(1,z)),z=z*z*(3-2*z);let ee=zn.maxZ+(zn.minZ-zn.maxZ)*z,he=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(g)?g:48;return o.zone=z<.35?"out":z>.65?"in":"mid",o.moved=Math.abs(ee-he)>.3,o.active=o.zone!=="in"||o.moved||Number.isFinite(g)&&Math.abs(ee-g)>.8,a.camZ=ee,o.moved&&(o.lastMoveAt=typeof A=="number"?A:performance.now()),o.moved},Jh=function(o,y,x,M,w,g){let A=typeof g=="number"?g:performance.now(),R=a.mode==="FOCUS"||a.mode==="GALAXY",T=!!y!=!!x,D=!(typeof I<"u"&&Array.isArray(I))||I.some(j=>j.type==="PHOTO"),L=R&&T&&!a.dragging&&D,C=null;o.movingSlot=-1,o.poseActive=!1;for(let j=0;j<2;j++){let k=o.slots[j],z=j===0?y:x,ee=j===0?M:w;if(!(L&&!!z&&!!ee&&ee.length>=21&&Vh(z))){k.missed++,k.moved=!1,k.missed>=2&&(k.active=!1,k.triggered=!1,k.anchorT=0,k.lastSeen=0,k.lastDx=0);continue}k.missed=0,o.poseActive=!0;let le=1-ee[8].x,Se=ee[8].y;if(k.triggered){k.lastSeen=A;continue}if(!k.active){k.active=!0,k.anchorX=le,k.anchorY=Se,k.anchorT=A,k.lastSeen=A,k.moved=!1,k.lastDx=0;continue}if(A-k.lastSeen>en.gapResetMs){k.anchorX=le,k.anchorY=Se,k.anchorT=A,k.lastSeen=A,k.moved=!1,k.lastDx=0;continue}k.lastSeen=A;let De=le-k.anchorX,Ge=Se-k.anchorY,$=A-k.anchorT;if($>en.maxDurationMs||Math.abs(k.lastDx)>.03&&k.lastDx*De<0){k.anchorX=le,k.anchorY=Se,k.anchorT=A,k.moved=!1,k.lastDx=0;continue}if(k.lastDx=De,Math.abs(De)>=en.startDistance&&Math.abs(De)>=Math.abs(Ge)*1.25&&(k.moved=!0),!!k.moved&&(o.movingSlot=j,Math.abs(De)>=en.triggerDistance&&Math.abs(De)>=Math.abs(Ge)*en.horizontalRatio)){k.triggered=!0,k.moved=!1,k.lastDx=0;let ie=De<0?"NEXT":"PREV";A-o.lastTrigger>=en.cooldownMs&&(o.lastTrigger=A,o.lastDirection=ie,C={direction:ie,slot:j,dx:De,dy:Ge,dt:$});break}}return C},Cl=function(o,y,x,M){let w=typeof M=="number"?M:performance.now(),g=o.lastT?Math.min(90,Math.max(0,w-o.lastT)):33;if(o.lastT=w,!y&&!x)return o.lostFrames++,o.lostFrames<Ut.lostFrames?(o.lockedMode&&o.holdMs>0&&(o.holdMs=Math.max(0,o.holdMs-g*.3),o.holdMs===0&&(o.holdCandidate=null)),null):(Ha(o),o.lockedMode=a.gestureLock||o.lockedMode,"HANDS_LOST");o.lostFrames=0;let A=!!(y&&y.fivePinch||x&&x.fivePinch),R=!!(y&&y.fist&&!y.fivePinch&&y.average<.4||x&&x.fist&&!x.fivePinch&&x.average<.4),T=!R&&!!(y&&y.fingerHeart||x&&x.fingerHeart),D=!!(y&&x&&y.open&&x.open),L=!!(y&&y.open||x&&x.open),C=!!y!=!!x&&!!(y&&y.open&&y.palmFacing||x&&x.open&&x.palmFacing),j=[y&&y.pinchRatio,x&&x.pinchRatio].filter(le=>typeof le=="number"),k=j.some(le=>le<Ut.pinchStartRatio),z=j.some(le=>le<Ut.pinchEndRatio),ee=(o.pinchLatched?z:k)&&!R&&!T&&!A;if(o.pinchLatched){if(ee)o.pinchReleaseFrames=0;else if(o.pinchReleaseFrames++,o.pinchReleaseFrames>=Ut.pinchReleaseFrames)return o.pinchLatched=!1,o.pinchFrames=0,o.pinchReleaseFrames=0,o.holdCandidate=null,o.holdMs=0,"PINCH_END"}if(ee&&!o.pinchLatched){if(o.pinchFrames++,o.pinchFrames>=Ut.pinchFrames)return o.pinchLatched=!0,o.pinchFrames=0,o.pinchReleaseFrames=0,o.holdCandidate=null,o.holdMs=0,"PINCH_START"}else ee||(o.pinchFrames=0);if(o.lockedMode){let le=null;if(R?le="TREE":D?le="GALAXY":T?le="HEART":L&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&C)&&(le="SCATTER"),ee||o.pinchLatched||!R&&A||!le||le===o.lockedMode)return o.holdMs=Math.max(0,o.holdMs-g*1.8),o.holdMs===0&&(o.holdCandidate=null),null;if(o.holdCandidate!==le&&(o.holdCandidate=le,o.holdMs=0),o.holdMs=Math.min(Ut.switchHoldMs,o.holdMs+g),o.holdMs>=Ut.switchHoldMs){let Se=le;return o.lockedMode=Se,a.gestureLock=Se,o.holdCandidate=null,o.holdMs=0,a.gestureNotice="已切换到“"+(Op[Se]||Se)+"”",a.gestureNoticeUntil=performance.now()+1600,Se}return null}if(ee||o.pinchLatched)return null;if(A&&!R)return o.fistFrames=Math.max(0,o.fistFrames-1),o.openFrames=0,o.heartFrames=0,o.galaxyFrames=0,null;let he=le=>(o.lockedMode=le,a.gestureLock=le,o.holdCandidate=null,o.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,le);if(R)return o.fistFrames=Math.min(Ut.fistFrames+1,o.fistFrames+1),o.openFrames=0,o.heartFrames=0,o.galaxyFrames=0,o.fistFrames>=Ut.fistFrames?he("TREE"):null;if(o.fistFrames=Math.max(0,o.fistFrames-1),T)return o.heartFrames++,o.openFrames=0,o.galaxyFrames=0,o.heartFrames>=Ut.heartFrames?(o.pinchLatched=!1,he("HEART")):null;if(o.heartFrames=0,D)return o.galaxyFrames++,o.openFrames=0,o.galaxyFrames>=Ut.galaxyFrames?he("GALAXY"):null;if(o.galaxyFrames=0,L&&a.mode==="HEART")return o.openFrames=0,null;if(L&&!(a.mode==="GALAXY"&&C)){if(o.openFrames++,o.openFrames>=Ut.openFrames)return o.pinchLatched=!1,he("SCATTER")}else o.openFrames=0;return null},Qh=function(o,y){return Kh.set(1-2*o.x,1-2*o.y,.5).unproject(_).sub(_.position).normalize(),y.copy(_.position).addScaledVector(Kh,qi.depth)},Bp=function(o,y,x){let M,w,g;return o===2?(M=x?1:0,w=x?.86:0,g=x?.55:0):o===1?(M=x?1:.86,w=x?.72:.68,g=x?.3:.42):(M=x?.48:.42,w=x?.72:.66,g=x?1:.98),[M*y,w*y,g*y]},Fp=function(){if(qi.group)return;let o=new zt;for(let R of Np){let T=new vt;T.setAttribute("position",new et(new Float32Array(qi.max*3),3).setUsage(Yt)),T.setAttribute("color",new et(new Float32Array(qi.max*3),3).setUsage(Yt)),T.setDrawRange(0,0);let D=new hs(T,new _n({vertexColors:!0,transparent:!0,opacity:.55,blending:ht,depthTest:!1,depthWrite:!1,toneMapped:!1})),L=new li(T,new ui({size:.3,map:Le,vertexColors:!0,transparent:!0,blending:ht,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));D.frustumCulled=L.frustumCulled=!1,D.renderOrder=901,L.renderOrder=901;let C=new ei(new Qt({map:Le,color:12181247,transparent:!0,opacity:.8,blending:ht,depthTest:!1,depthWrite:!1,toneMapped:!1}));C.renderOrder=902,C.visible=!1,o.add(D,L,C),qi.traces.push({tip:R,geo:T,line:D,dots:L,halo:C,pts:[]})}let y=new vt;y.setAttribute("position",new et(new Float32Array(wn.length*6),3).setUsage(Yt)),y.setAttribute("color",new et(new Float32Array(wn.length*6),3).setUsage(Yt));let x=new er(y,new _n({vertexColors:!0,transparent:!0,opacity:.3,blending:ht,depthTest:!1,depthWrite:!1,toneMapped:!1}));x.frustumCulled=!1,x.renderOrder=901,x.visible=!1,o.add(x);let M=new vt;M.setAttribute("position",new et(new Float32Array(wn.length*za*3),3).setUsage(Yt)),M.setAttribute("color",new et(new Float32Array(wn.length*za*3),3).setUsage(Yt));let w=new li(M,new ui({size:.12,map:Le,vertexColors:!0,transparent:!0,blending:ht,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));w.frustumCulled=!1,w.renderOrder=902,w.visible=!1,o.add(w);let g=new vt;g.setAttribute("position",new et(new Float32Array(63),3).setUsage(Yt)),g.setAttribute("color",new et(new Float32Array(63),3).setUsage(Yt));let A=new li(g,new ui({size:.24,map:Le,vertexColors:!0,transparent:!0,blending:ht,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));A.frustumCulled=!1,A.renderOrder=902,A.visible=!1,o.add(A),E.add(o),qi.group=o,qi.bones=x,qi.beads=w,qi.joints=A,window.LIGHT_PAINT=qi},$h=function(o,y){let x=qi;if(!x.group)return;if(!o){x.lastSeen=0;return}let M=performance.now();x.lastSeen=M,x.fingerHeart=!!(y&&y.fingerHeart),y&&y.extension&&(x.ext=y.extension);let w=Math.hypot((o[5].x-o[17].x)*2,(o[5].y-o[17].y)*2);x.palm=Math.max(.5,w*x.depth*Math.tan(_.fov*Math.PI/360));let g=x.joints.geometry.attributes.position.array;for(let A=0;A<21;A++)Qh(o[A],sr),g[A*3]=sr.x,g[A*3+1]=sr.y,g[A*3+2]=sr.z;x.joints.geometry.attributes.position.needsUpdate=!0;for(let A of x.traces){Qh(o[A.tip],sr);let R=A.pts[A.pts.length-1];(!R||R.p.distanceToSquared(sr)>.004)&&(A.pts.push({p:sr.clone(),t:M}),A.pts.length>x.max&&A.pts.shift())}},Hp=function(){let o=qi;if(!o.group)return;let y=performance.now(),x=y-o.lastSeen<160,M=o.life*1e3;for(let L of o.traces){for(;L.pts.length&&y-L.pts[0].t>M;)L.pts.shift();let C=L.pts.length,j=L.geo.attributes.position.array,k=L.geo.attributes.color.array;for(let ee=0;ee<C;ee++){let he=L.pts[ee],le=Math.pow(Math.max(0,1-(y-he.t)/M),1.6);j[ee*3]=he.p.x,j[ee*3+1]=he.p.y,j[ee*3+2]=he.p.z,k[ee*3]=.52*le,k[ee*3+1]=.76*le,k[ee*3+2]=le}L.geo.setDrawRange(0,C),L.geo.attributes.position.needsUpdate=!0,L.geo.attributes.color.needsUpdate=!0,L.dots.material.size=Math.max(.04,o.palm*.07);let z=L.pts[C-1];if(L.halo.visible=x&&!!z,z){L.halo.position.copy(z.p);let ee=o.palm*.26;L.halo.scale.set(ee,ee,1)}}if(o.bones.visible=o.beads.visible=o.joints.visible=x,!x)return;let w=o.joints.geometry.attributes.position.array,g=o.bones.geometry.attributes.position.array,A=o.bones.geometry.attributes.color.array,R=o.beads.geometry.attributes.position.array,T=o.beads.geometry.attributes.color.array;for(let L=0;L<wn.length;L++){let C=wn[L][0],j=wn[L][1],k=wn[L][2],z=wn[L][3],ee=w[C*3],he=w[C*3+1],le=w[C*3+2],Se=w[j*3],De=w[j*3+1],Ge=w[j*3+2],$=z>=0?.25+.75*Math.min(1,Math.max(0,o.ext[z]||0)):o.fingerHeart?1:.55,ie=Bp(k,$,o.fingerHeart);g[L*6]=ee,g[L*6+1]=he,g[L*6+2]=le,g[L*6+3]=Se,g[L*6+4]=De,g[L*6+5]=Ge;for(let de=0;de<2;de++)A[L*6+de*3]=ie[0],A[L*6+de*3+1]=ie[1],A[L*6+de*3+2]=ie[2];for(let de=1;de<=za;de++){let ae=de/(za+1),ye=(L*za+(de-1))*3;R[ye]=ee+(Se-ee)*ae,R[ye+1]=he+(De-he)*ae,R[ye+2]=le+(Ge-le)*ae,T[ye]=ie[0],T[ye+1]=ie[1],T[ye+2]=ie[2]}}o.bones.geometry.attributes.position.needsUpdate=!0,o.bones.geometry.attributes.color.needsUpdate=!0,o.beads.geometry.attributes.position.needsUpdate=!0,o.beads.geometry.attributes.color.needsUpdate=!0;let D=o.joints.geometry.attributes.color.array;for(let L=0;L<21;L++){let C=L===4||L===8||L===12||L===16||L===20?1:.7;D[L*3]=C,D[L*3+1]=(o.fingerHeart?.74:.5)*C,D[L*3+2]=(o.fingerHeart?.36:.66)*C}o.joints.geometry.attributes.color.needsUpdate=!0,o.joints.material.size=Math.max(.05,o.palm*(o.fingerHeart?.1:.09)),o.beads.material.size=Math.max(.03,o.palm*.055)},ed=function(){let o=null,y=1/0,x=a.hand.detected?a.hand.sx:0,M=a.hand.detected?a.hand.sy:0;return I.filter(w=>w.type==="PHOTO").forEach(w=>{w.mesh.updateMatrixWorld();let g=new N;w.mesh.getWorldPosition(g);let A=g.project(_),R=Math.hypot(A.x-x,A.y+M);A.z>-1&&A.z<1&&R<y&&(y=R,o=w.mesh)}),o},zp=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let o=ed();return o?(a.focusTarget===o&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=o,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},or=function(o){if(!a.dragging)return;a.dragging=!1;let y=a.dragMesh;a.dragMesh=null;let M=performance.now()-a.dragStart<450||a.dragMoved<.12;o&&y&&M?(setMode("FOCUS"),a.focusType=0,a.focusTarget=y,dn(),dt()):y&&a.mode==="FOCUS"&&setMode("SCATTER")},td=function(o,y){let x=document.getElementById("gesture-badge");if(!x)return;let M="未检测到手",w=Ir.movingSlot>=0,g=Ir.poseActive,A=o&&o.fingerHeart||y&&y.fingerHeart,R=a.mode==="GALAXY"&&Us.active&&performance.now()-Us.lastMoveAt<260,T=a.mode==="GALAXY"&&!!o!=!!y&&!!(o&&o.open&&o.palmFacing||y&&y.open&&y.palmFacing),D=a.mode==="SCATTER"||a.mode==="HEART"?Ds.zone:"";if(w?M="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&g&&(!A||a.mode==="FOCUS")?M="☝ 食指左右滑":R?M="✋ 手心上下左右移画面":T?M="✋ 掌心朝镜头 · 上下左右移画面":D==="out"?M="🤏 五指捏合 · 缩小":D==="in"?M="🖐 五指张开 · 放大":D==="mid"?M="🤏 五指开合缩放":o&&o.fist||y&&y.fist?M="握拳":o&&y&&o.open&&y.open?M="双手张开":A?M="比心 🫰":o&&o.pinchRatio<Ut.pinchStartRatio||y&&y.pinchRatio<Ut.pinchStartRatio?M="捏合":o&&o.open||y&&y.open?M="张手":(o||y)&&(M="手掌"),a.gestureLock&&M!=="未检测到手"){let L=Yi,C="";L&&L.holdCandidate&&L.holdCandidate!==L.lockedMode&&L.holdMs>60&&(C=" "+Math.min(99,Math.round(L.holdMs/Ut.switchHoldMs*100))+"%"),M="🔒 "+M+C}x.innerText!==M&&(x.innerText=M),x.classList.toggle("show",zi==="ready")},id=function(o){let y=o.landmarks&&o.landmarks[0],x=o.landmarks&&o.landmarks[1],M=wl(y,0,o.handednesses&&o.handednesses[0]),w=wl(x,1,o.handednesses&&o.handednesses[1]),g=performance.now();Yh(Us,M,w,y,x,g),Zh(Ds,M,w,y,x,_.position.z,g);let A=Jh(Ir,M,w,y,x,g);if(td(M,w),A&&(A.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=A.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Ha(Yi),dt()),!M&&!w){Cl(Yi,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,or(!1),$h(null));return}a.hand.detected=!0,a.hand2.detected=!!(M&&w);let R=a.dragging?Ut.pinchEndRatio:Ut.pinchStartRatio,T=M&&M.pinchRatio<R?y:w&&w.pinchRatio<R?x:null,D=T||y||x,L=T?T===y?M:w:M||w,C=T?{x:(D[4].x+D[8].x)/2,y:(D[4].y+D[8].y)/2}:D[9];if(a.hand.x=(C.x-.5)*2,a.hand.y=(C.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&rr.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let z=a.hand.sx-a.dragStartX,ee=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(z,ee))}let j=a.mode==="FOCUS"&&Ir.poseActive||a.mode==="GALAXY"&&(Ir.movingSlot>=0||!!(A&&A.direction));if(j){let z=Yi.lockedMode||a.gestureLock;Ha(Yi),Yi.lockedMode=z}let k=j?null:Cl(Yi,M,w);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),k||"-",M?[+M.average.toFixed(2),M.fist?1:0,M.open?1:0,M.fingerHeart?1:0]:null,w?[+w.average.toFixed(2),w.fist?1:0,w.open?1:0,w.fingerHeart?1:0]:null,Yi.fistFrames,Yi.openFrames,Math.round(Yi.holdMs),Yi.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),k==="HANDS_LOST"?or(!1):k==="TREE"?(or(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=g,dt()):k==="SCATTER"?(or(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=g,dt()):k==="HEART"?(or(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=g,dt()):k==="GALAXY"?(or(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=g,dt()):k==="PINCH_START"?Wh(M,w)&&zp():k==="PINCH_END"&&a.dragging&&or(!0),M&&w&&(a.mode==="GALAXY"||a.mode==="HEART")){let z=Math.abs(y[0].x-x[0].x),ee=M.pinchRatio<.58,he=w.pinchRatio<.58,le=a.mode==="HEART"&&Qe?20:16,Se=a.mode==="HEART"?Qe?88:90:Qe?88:80;if(ee&&he){a.hand2.span=0;let De={x:(y[4].x+y[8].x)/2,y:(y[4].y+y[8].y)/2},Ge={x:(x[4].x+x[8].x)/2,y:(x[4].y+x[8].y)/2},$=Math.hypot(De.x-Ge.x,De.y-Ge.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(le,Math.min(Se,(a.camZ!=null?a.camZ:_.position.z)-($-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=$}else if(a.mode==="GALAXY"&&M.open&&w.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let De=z-a.hand2.span;a.camZ=Math.max(le,Math.min(Se,(a.camZ!=null?a.camZ:_.position.z)-De*52))}a.hand2.span=z}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;$h(D,L)},nd=function(){requestAnimationFrame(nd);let o=Math.min(ue.getDelta(),.05);if(Qi){el();return}let y=ue.getElapsedTime();if(Ce(),el(),dl(y,o),ll(y,o),xt&&Z){xt.getByteFrequencyData(Nn);let T=0;for(let L=2;L<14;L++)T+=Nn[L];let D=Math.min(1,T/12/150);pi+=(D-pi)*Math.min(1,o*6)}else pi+=(0-pi)*Math.min(1,o*2.5);if(q&&a.mode==="TREE"){q.visible=!0;for(let T=0;T<r.snow.count;T++){q.getMatrixAt(T,W.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);let D=Q[T];W.position.y-=D.vy*r.snow.speed*o,W.position.x+=Math.sin(y*.5+T)*2.5*o,W.position.z+=Math.cos(y*.3+T)*1.5*o,W.rotation.x+=D.rx*o,W.rotation.y+=D.ry*o,W.rotation.z+=D.rz*o,W.position.y<-25&&(W.position.y=40,W.position.x=(Math.random()-.5)*r.snow.range,W.position.z=(Math.random()-.5)*r.snow.range),W.updateMatrix(),q.setMatrixAt(T,W.matrix)}q.instanceMatrix.needsUpdate=!0}else q&&(q.visible=!1);if(s.x!==0||s.y!==0){let T=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*T*o,a.rotation.y+=s.y*T*o}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!Ds.active){let D=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=D*o*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=D*o*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=D*o*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=D*o*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*o,a.rotation.x+=(0-a.rotation.x)*2*o):a.mode==="GALAXY"?(a.rotation.y+=(0-a.rotation.y)*2.2*o,a.rotation.x+=(0-a.rotation.x)*2.2*o):a.rotation.y+=.1*o;a.mode==="HEART"&&Er.lerp(rr,1-Math.exp(-4*o));let x=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==x&&(window.__particleBlendMode=x,K.forEach(T=>{if(T.isDust)return;let D=T.mesh.material,L=x!=="glow";D.blending=L?Ea:ht,D.opacity=L?T.baseOpacity*(x==="heart"?.9:.96):T.baseOpacity,D.needsUpdate=!0}));let M=a.mode==="GALAXY"?"galaxy":a.mode==="SCATTER"||a.mode==="FOCUS"?"scatter":"tree";it!==M&&(it=M,K.forEach(T=>{let D=M==="galaxy"?T.galaxyColors:M==="scatter"?T.scatterColors:T.winterColors;D&&T.mesh.instanceColor&&(T.mesh.instanceColor.array.set(D),T.mesh.instanceColor.needsUpdate=!0)}));let w=Qe?68:48,g=w;a.mode==="GALAXY"&&(g=w*.88),a.camZ!=null&&(g=a.camZ),_.position.z+=(g-_.position.z)*(1-Math.exp(-2.4*o));let A=Number.isFinite(a.camX)?a.camX:0;_.position.x+=(A-_.position.x)*(1-Math.exp(-3.2*o));let R=(Qe?1:2)+(Number.isFinite(a.camY)?a.camY:0);_.position.y+=(R-_.position.y)*(1-Math.exp(-3.2*o)),U.rotation.y=a.rotation.y,U.rotation.x=a.rotation.x,U.updateMatrixWorld(!0),_.updateMatrixWorld(),U.getWorldQuaternion(Ti).invert(),ir.copy(Ti).multiply(_.quaternion),ce=Et.lerp(ce,a.mode==="TREE"?1:0,1-Math.exp(-5*o)),pe.forEach(T=>{T.visible=ce>.01,T.material.opacity=T.userData.baseOpacity*ce*(1+pi*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(y*1.45+T.userData.phase)*.01+pi*(.022*Math.sin(y*3.1+T.userData.phase)+.01))}),we.forEach(T=>{T.visible=ce>.01&&$e.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*ce*$e.ground),T.userData.spin&&(T.rotation.y=y*T.userData.spin)}),Te&&(Te.visible=ce>.01&&$e.heart>.01,Te.scale.setScalar(ce*$e.heart*(1+.05*Math.sin(y*2.2)))),Ae.forEach(T=>{let D=T.userData,L=ce>.01&&$e.heart>.01;T.visible=L,L&&(T.material.opacity=D.baseOpacity*ce*$e.heart*(.92+.08*Math.sin(y*1.8+D.phase)),T.position.y=D.baseY+Math.sin(y*1.15+D.phase)*.07,T.material.rotation=D.baseRotation+Math.sin(y*.75+D.phase)*.045)}),O.forEach(T=>{let D=T.userData,L=ce>.01&&$e.heart>.01;if(T.visible=L,!L)return;let C=y*D.speed+D.phase;T.position.set(Math.cos(C)*D.radius,D.height+Math.sin(y*.9+D.tw)*.32,Math.sin(C)*D.radius);let j=.78+.22*Math.sin(y*2.6+D.tw)+pi*.3;T.scale.set(D.baseScale*j,D.baseScale*j,1),T.material.opacity=.9*ce*$e.heart*(.72+.28*Math.sin(y*3.1+D.tw*2))}),oe&&(oe.visible=ce>.01,oe.scale.setScalar(1.05*ce)),I.forEach(T=>T.update(o,a.mode,a.focusTarget)),K.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0;let D=T.baseOpacity*(T.isDust?$e.dust:1);a.mode==="TREE"&&!T.isDust?D*=1.06:a.mode==="HEART"&&!T.isDust?D*=.9:a.mode==="GALAXY"&&(D*=ct),T.mesh.material.opacity=D}),Hp(),Xi(y,o),P.render()};window.__TREE_APP_BOOTED__=!0;let n=null,e=null,t="GrandTreeDB_v17_Clean",i=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},l={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},c,E,_,v,P,U,I=[],H=new zt,q,W=new ni,Q=[],ue=new Sa,V,re,fe,Le,ze,Ee,_e,Re,se,ve,We,F,B,Y,me,X,ge=new Audio;ge.loop=!0;let Z=!1,K=[],pe=[],we=[],Ae=[],O=[],Te,oe,ce=1,Be=null,qe=null,Xe=null,je=0,ct=1,it="tree",tt=null,yt=null,jt=null,nt=0,Mt=null,xt=null,Nn=null,pi=0,ir=new Vi,Ti=new Vi,xi=new N,Mn=new N,be=new N,nr=new N,Bn=new N,fi=new N,Er=new N,rr=new N,Ms=new N,La=new N,$e={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88},Qi=!1,wr=!1;window.focusPhotoById=o=>{let y=I.find(x=>x.type==="PHOTO"&&String(x.photoId)===String(o));return y?(setMode("FOCUS"),a.focusType=0,a.focusTarget=y.mesh,dn(),dt(),!0):!1},window.focusNextPhoto=()=>{let o=I.filter(x=>x.type==="PHOTO");if(!o.length)return!1;let y=o.findIndex(x=>x.mesh===a.focusTarget);return focusPhotoById(o[(y+1)%o.length].photoId)},window.focusPrevPhoto=()=>{let o=I.filter(M=>M.type==="PHOTO");if(!o.length)return!1;let y=o.findIndex(M=>M.mesh===a.focusTarget),x=y<0?o.length-1:(y-1+o.length)%o.length;return focusPhotoById(o[x].photoId)};async function Es(){i&&(document.body.classList.add("exported-mode"),r=i.config,setTimeout(()=>Ke(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),Ss(),Rt(),Lt(),Zt(),$i(),Rr(),qe=Ua(),qe.group.visible=!1,cl(),hl(),Ts(),Fp(),Lh(),Ih(),Ri(),Mp(),Bi(),setupEvents(),Qi=!1,nd(),Qi=!!vp({isMobile:Qe,onFinish:xe,onReveal:xe,getSkeleton:Fe});let o=document.getElementById("loader");o&&(o.style.opacity=0,setTimeout(()=>o.remove(),500));try{await h(),i||Ue();let y=await p();y?.length>0&&(H.clear(),I=I.filter(M=>M.type!=="PHOTO"),y.forEach(M=>As(M.data,M.id)));let x=await S();x&&(ge.src=URL.createObjectURL(x),i&&document.body.addEventListener("click",()=>{Z||toggleMusicPlay()},{once:!0}),bt(!1))}catch(y){console.warn(y)}Qe?vl():Qi||(wr=!0,setTimeout(()=>{ji==="idle"&&Is()},700)),Tr(),setMode("TREE"),ws()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=G,window.updateTextConfig=()=>{let o=document.getElementById("font-select").value,y=document.getElementById("input-line1").value,x=document.getElementById("input-line2").value,M=document.getElementById("slider-fontsize").value,w=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:o,line1:y,line2:x,size:M,color:w})),Ke(o,y,x,M,w)},window.toggleMusicPlay=()=>{if(!ge.src)return alert("请先上传音乐");Z?(ge.pause(),Z=!1):(mt(),ge.play(),Z=!0),bt(Z)},window.replayMusic=()=>{ge.src&&(mt(),ge.currentTime=0,ge.play(),Z=!0,bt(!0))},window.updateVolume=o=>{ge.volume=o/100},window.updateRotationSpeed=o=>{r.interaction.rotationSpeed=parseFloat(o)},window.setMode=function(o,y=!1){if($e.active&&G(),!y){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let M=window.__treeDebug&&window.__treeDebug.gestureState;M&&(M.lockedMode=null,Ha(M))}let x=a.mode;a.mode=o,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,o==="HEART"&&(Er.set(0,0,0),rr.set(0,0,0),x!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",o==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",o==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",o==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",o==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",o==="FOCUS"),dn(),dt()},window.triggerPhotoGrab=()=>{$e.active&&G(),a.focusType=Math.floor(Math.random()*4);let o=ed();return o?(setMode("FOCUS"),a.focusTarget=o,dn(),!0):!1},window.startRotate=o=>{o==="up"&&(s.x=-1),o==="down"&&(s.x=1),o==="left"&&(s.y=-1),o==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{_.aspect=window.innerWidth/window.innerHeight,_.updateProjectionMatrix(),v.setSize(window.innerWidth,window.innerHeight),P.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",o=>{let y=o.target.files;y.length&&Array.from(y).forEach(x=>{let M=new FileReader;M.onload=w=>{let g=w.target.result,A=d(g);As(g,A)},M.readAsDataURL(x)})}),document.getElementById("music-input").addEventListener("change",o=>{let y=o.target.files[0];y&&(b(y),ge.src=URL.createObjectURL(y),mt(),ge.play().then(()=>{Z=!0,bt(!0)}).catch(console.error))}),window.addEventListener("keydown",o=>{if(o.target.tagName==="INPUT"||o.target.tagName==="TEXTAREA"||o.target.tagName==="SELECT")return;let y=o.key.toLowerCase(),x=o.code;y==="h"&&window.toggleUI(),x==="Space"&&(o.preventDefault(),setMode("TREE")),y==="z"&&setMode("SCATTER"),y==="x"&&triggerPhotoGrab(),y==="c"&&setMode("HEART"),y==="v"&&setMode("GALAXY"),x==="ArrowUp"&&(s.x=-1),x==="ArrowDown"&&(s.x=1),x==="ArrowLeft"&&(s.y=-1),x==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",o=>{let y=o.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(y)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),Ri()},window.updateSnowSpeed=o=>{r.snow.speed=parseFloat(o)};class Ci{constructor(y,x,M=!1){this.mesh=y,this.type=x,this.isDust=M,this.posTree=new N,this.posScatter=new N,this.posHeart=new N,this.posGalaxy=new N,this.baseScale=y.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let w=x==="PHOTO"?.3:2;this.spinSpeed=new N((Math.random()-.5)*w,(Math.random()-.5)*w,(Math.random()-.5)*w),this.calcPos()}calcPos(){let y=r.particles.treeHeight;if(this.type==="PHOTO"){let M=I.filter(R=>R.type==="PHOTO").length,w=.12+M%8*.108,g=M*2.399+.58,A=r.particles.treeRadius*Math.pow(1-w,.82)+.95;this.posTree.set(Math.cos(g)*A,(w-.5)*y,Math.sin(g)*A)}else{let w=Array.from({length:9},($,ie)=>Math.pow(.12+.88*(1-ie/8),1.3)),g=w.reduce(($,ie)=>$+ie,0),A=this.seed*g,R=0;for(;R<8&&(A-=w[R])>0;)R++;let T=R/8,D=-y/2+3.8+T*(y-4.5),L=4-T*1.1,C=Math.random()<.36;this.isRim=C;let j=Math.random()*Math.PI*2,k=r.particles.treeRadius*Math.pow(1-T,.86)+.18,z=.86+.13*Math.sin(j*6+R*1.7)+.075*Math.sin(j*11-R),ee=Math.random()<.62,he=C?.88+Math.random()*.16:ee?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,le=k*he*z,Se=(Math.sin(j*6+R*1.7)*.3+Math.sin(j*11-R)*.13)*he,De=C?Math.abs(Math.sin(j*6+R*1.7))*L*.14:0,Ge=C?D-L*(.94+Math.random()*.13)+Se-De:D-L*he*(.82+Math.random()*.18)+Se+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(j)*le,Ge,Math.sin(j)*le),!C&&Math.random()<.24){let $=Math.pow(Math.random(),1.35),ie=Math.random()*Math.PI*2,de=r.particles.treeRadius*Math.pow(1-$,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(ie)*de,-y/2+$*y,Math.sin(ie)*de)}}let x=kt(this.seed*4294967295>>>0);if(this.type==="PHOTO"){let M=I.filter(A=>A.type==="PHOTO").length,w=M*2.399+.82,g=(Qe?4.2:5.1)+Math.sqrt(M)*(Qe?1.85:2.25);this.posScatter.set(Math.cos(w)*g*1.36,Math.sin(w)*g*.68+1.15,7-M%4*1.45-Math.abs(Math.cos(w))*.5)}else this.isDust?Nt(this.posScatter,x,"halo"):Nt(this.posScatter,x,"star");if(this.type==="PHOTO"){let w=I.filter(A=>A.type==="PHOTO").length*2.4+.6,g=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(w)*g,Math.sin(w*1.3)*3.2+1.6,Math.sin(w)*g)}else{let M=r.particles.treeHeight/3.35,w=(k,z,ee)=>{let he=k*k+2.25*ee*ee+z*z-1;return he*he*he-k*k*z*z*z-.1125*ee*ee*z*z*z},g=0,A=0,R=0,T=0;do g=Math.random()*2-1,A=Math.random()*2-1,R=Math.random()*2-1,T=g*g+A*A+R*R;while(T>1||T<1e-6);let D=1/Math.sqrt(T);g*=D,A*=D,R*=D;let L=.02,C=2;for(let k=0;k<16;k++){let z=(L+C)*.5;w(g*z,A*z,R*z)<=0?L=z:C=z}let j=L*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(g*j*M,A*j*M+2.2,R*j*M)}{let M=()=>{let w=Math.max(1e-5,Math.random()),g=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(Math.PI*2*g)};if(this.isDust){let w=(Math.random()*2-1)*54,g=Math.exp(-Math.pow((w+13)/13,2));this.posGalaxy.set(w,w*.0982+1.6+M()*(2.5+g*3.3)+(Math.random()-.5)*5.5,-10+Math.random()*18)}else if(this.type==="PHOTO"){let w=I.filter(g=>g.type==="PHOTO").length;if(Qe){let g=w%4-1.5,A=Math.floor(w/4)%2===0?1:-1;this.posGalaxy.set(g*3.9+Math.sin(w*1.7)*.18,A>0?13.2:-5.5+Math.cos(w*1.3)*.4,-1+w%3*.6-Math.abs(g)*.18)}else{let g=w%8-3.5;this.posGalaxy.set(g*6.05-1.4+Math.sin(w*1.7)*.25,-2.85+Math.cos(w*1.3)*.38+Math.floor(w/8)*.55,-1.2+w%3*.42-Math.abs(g)*.12)}}else{let w=(Math.random()*2-1)*53,g=Math.exp(-Math.pow((w+13)/13,2)),A=Math.random()<.2?1.75:1;this.posGalaxy.set(w,w*.0982+1.6+M()*(2.25+g*3.65)*A+(Math.random()-.5)*.7,-8+Math.random()*17)}}}update(y,x,M){let w=a.dragMesh===this.mesh,g=!w&&x==="FOCUS"&&this.mesh===M,A=1,R=this.posTree;if(this.isDust?R=x==="GALAXY"?this.posGalaxy:this.posScatter:w?(be.set(a.hand.sx,-a.hand.sy,.5).unproject(_).sub(_.position).normalize(),nr.copy(_.position).addScaledVector(be,Qe?16:21),R=U.worldToLocal(nr)):x==="HEART"?R=Ms.copy(this.posHeart).add(Er):x==="GALAXY"?R=this.posGalaxy:(x==="SCATTER"||x==="FOCUS"&&!g)&&(R=this.posScatter),g&&(xi.set(0,.4,-13.5),_.localToWorld(xi),R=U.worldToLocal(xi)),x==="TREE"&&!$e.active&&!this.isDust&&this.type!=="PHOTO"&&!w){let L=r.particles.treeHeight,C=Et.clamp((this.posTree.y+L/2)/L,0,1),j=ue.elapsedTime,k=(.05+pi*.5)*(.25+C*.75);La.set(this.posTree.x+Math.sin(j*2.1+this.twinkle*4+C*3)*k,this.posTree.y+Math.sin(j*1.6+this.twinkle*2.6)*k*.35,this.posTree.z+Math.cos(j*1.7+this.twinkle*3+C*2.2)*k*.7),R=La}if($e.active&&x==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let L=r.particles.treeHeight,C=Et.clamp((this.posTree.y+L/2)/L,0,1),j=-L/2-.95;A=ci(C,C+.12,$e.tree*1.12),Mn.set(this.posTree.x*A,j+(this.posTree.y-j)*A,this.posTree.z*A),R=Mn}if(this.type==="PHOTO"&&!w&&!g&&(x==="SCATTER"||x==="GALAXY"||x==="HEART")){let L=ue.elapsedTime,C=x==="GALAXY"?.8:x==="SCATTER"?.78:1;Bn.set(Math.sin(L*.4*C+this.twinkle*3)*.95*C,Math.cos(L*.33*C+this.twinkle*2)*.75*C,Math.sin(L*.29*C+this.twinkle)*.6*C),R=fi.copy(R).add(Bn)}let T=1-Math.exp(-(g?8:w?11:4.2)*y);this.mesh.position.lerp(R,T);let D=this.baseScale;this.isDust?D=this.baseScale*(.78+.3*Math.sin(ue.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!g,this.mesh.userData.focus.visible=g,this.mesh.lookAt(_.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(g?.3:1)),(x==="SCATTER"||x==="FOCUS")&&!g&&!w&&(this.mesh.rotateX(Math.sin(this.twinkle*.91+ue.elapsedTime*.17)*.16),this.mesh.rotateY(Math.cos(this.twinkle*.73+ue.elapsedTime*.14)*.2)),g?(D=Qe?1.42:1.95,this.mesh.rotateZ(Math.sin(ue.elapsedTime*.7)*.012)):w?(D=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(ue.elapsedTime*1.6)*.05)):x==="SCATTER"?D=this.baseScale*(Qe?.78:.94):x==="GALAXY"?D=this.baseScale*(Qe?.52:.66):x==="HEART"?D=this.baseScale*1.06:x==="FOCUS"?D=this.baseScale*.62:D=this.baseScale*(1+.035*Math.sin(ue.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(ir),D=this.baseScale*(.86+.22*Math.sin(ue.elapsedTime*3+this.twinkle)),x==="TREE"&&(D*=1+pi*.22*Math.sin(ue.elapsedTime*3.2+this.twinkle*2)),x==="FOCUS"?D*=.6:x==="GALAXY"&&(D*=this.isDust?.72:.86)),$e.active&&x==="TREE"&&(this.type==="PHOTO"?D*=$e.photos:this.isDust||(D*=A)),this.mesh.scale.setScalar(Et.lerp(this.mesh.scale.x,D,1-Math.exp(-7*y))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{Sp(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),Lh(),Ih(),Ri()};let ji="idle",zi="idle",Dh="",Lr=null,gl=!1;async function Rs(){if(gl)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return un("no-device"),!1;gl=!0;try{Lr&&(Lr.getTracks().forEach(x=>{try{x.stop()}catch{}}),Lr=null),un("requesting");let o=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Lr=o,re=document.getElementById("webcam-video"),re.srcObject=o,await re.play().catch(()=>{}),Cp();let y=o.getVideoTracks()[0];return y&&y.addEventListener("ended",()=>un("ended")),un("live"),!0}catch(o){let y=o&&o.name||"";return y==="NotAllowedError"||y==="SecurityError"||y==="PermissionDeniedError"?un("denied","在地址栏摄像头图标里允许"):y==="NotReadableError"||y==="TrackStartError"||y==="AbortError"?(un("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{ji==="busy"&&Rs()},4e3)):y==="NotFoundError"||y==="DevicesNotFoundError"||y==="OverconstrainedError"?un("no-device"):un("error",y||String(o)),console.warn("camera unavailable",o),!1}finally{gl=!1}}let Nh="grand_tree_gesture_loader_v177",Ep=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],wp=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],Bh=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Cs=null,Na=null,Ba="",Tp=0;async function Ap(o,y,x){let M=new AbortController,w=null,g=()=>{w&&clearTimeout(w),w=setTimeout(()=>M.abort(),y||8e3)};g();try{let A=await fetch(o,{cache:"force-cache",signal:M.signal});if(!A.ok)throw new Error("HTTP "+A.status);if(A.body&&A.body.getReader){let T=A.body.getReader(),D=[],L=0,C=Number(A.headers.get("content-length"))||7819105,j=x?"（"+x+"）":"",k=-1;for(;;){g();let he=await T.read();if(he.done)break;D.push(he.value),L+=he.value.length;let le=Math.min(99,Math.round(L/C*100));Tp=le,(le===99||le-k>=3)&&(k=le,Hn("下载手部模型"+j+" "+le+"%"))}if(L<1e6)throw new Error("模型文件不完整");let z=new Uint8Array(L),ee=0;for(let he of D)z.set(he,ee),ee+=he.length;return z}let R=new Uint8Array(await A.arrayBuffer());if(R.length<1e6)throw new Error("模型文件不完整");return R}catch(A){throw A&&A.name==="AbortError"?new Error("下载超时"+(x?"（"+x+"）":"")):A}finally{w&&clearTimeout(w)}}async function Fh(o,y){let x=new AbortController,M=null,w=()=>{M&&clearTimeout(M),M=setTimeout(()=>x.abort(),7e3)};w();try{let g=await fetch(o,{cache:"force-cache",signal:x.signal});if(!g.ok)return!1;let A=g.body&&g.body.getReader?g.body.getReader():null;if(!A)return!0;let R=Number(g.headers.get("content-length"))||0,T=0,D=-1;for(;;){w();let L=await A.read();if(L.done)break;if(T+=L.value.length,y&&R>0){let C=Math.min(99,Math.round(T/R*100));(C-D>=2||C===99)&&(D=C,y(C))}}return!0}catch{return!1}finally{M&&clearTimeout(M)}}async function Rp(o,y){try{let M=await n.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([Fh(o.base+"/vision_"+M+".js"),Fh(o.base+"/vision_"+M+".wasm",y)])}catch{}}async function bl(){if(V)return V;if(Na)return Na;Ls("loading"),Na=(async()=>{let o=null,y=yl();if(!e){let w=!1;for(let g of Ps(Ep,"bundle",y))try{Hn("加载识别组件（"+g.label+"）");let A=await _l(import(g.url),15e3,"识别组件加载");if(!A.FilesetResolver||!A.HandLandmarker)throw new Error("识别组件内容异常");n=A.FilesetResolver,e=A.HandLandmarker,xl({bundle:g.key}),w=!0;break}catch(A){o=A,console.warn("vision bundle failed:",g.key,A)}if(!w)throw o||new Error("识别组件加载失败")}if(!Cs){let w=Ps(wp,"model",y),g=Ps(Bh,"wasm",y),A=!1,R=!1,T=0,D=Rp(g[0],C=>{T=C,A&&C<99&&Hn("预载识别引擎（"+g[0].label+"） "+C+"%")}).then(()=>{R=!0}),L=null;for(let C of w)try{if(Hn("下载手部模型（"+C.label+"）"),L=await Ap(C.url,8e3,C.label),L){xl({model:C.key});break}}catch(j){o=j,console.warn("hand model source failed:",C.key,j)}if(!L)throw D.catch(()=>{}),o||new Error("手部模型下载失败");A=!0,!R&&T<99&&Hn("预载识别引擎（"+g[0].label+"） "+T+"%"),await D,Cs=L}Hn("启动识别引擎");let x=w=>({baseOptions:{modelAssetBuffer:Cs.slice(),delegate:w},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),M=Ps(Bh,"wasm",yl());for(let w of M)try{Hn("启动 GPU 识别引擎（"+w.label+"）");let g=await n.forVisionTasks(w.base);if(w.bust){let R="?v="+w.bust;g.wasmLoaderPath+=R,g.wasmBinaryPath+=R}let A=null;try{A=await _l(e.createFromOptions(g,x("GPU")),9e3,"GPU 识别引擎")}catch(R){console.warn("GPU delegate failed/timeout, retry CPU:",w.key,R),Hn("切换 CPU 识别引擎（"+w.label+"）"),A=await _l(e.createFromOptions(g,x("CPU")),12e3,"CPU 识别引擎")}return V=A,xl({wasm:w.key}),Ls("ready"),Ba="",V}catch(g){o=g,console.warn("hand model load failed on:",w.key,g)}throw Ls("error",String(o&&o.message||o||"unknown")),o||new Error("hand model failed")})();try{return await Na}finally{Na=null,Ba="",dt()}}async function Is(){if(!(!await Rs()&&ji!=="live"))try{await bl(),Fa()}catch(y){console.warn("hand model failed",y)}}(function(){let y=document.getElementById("cam-retry");y&&y.addEventListener("click",async()=>{if(ji!=="live"&&await Rs(),!V)try{await bl(),Fa()}catch{}})})(),(function(){let y=document.getElementById("gesture-start");y&&y.addEventListener("click",async()=>{y.innerText="正在开启…";try{await Is()}catch(x){console.warn(x)}vl()})})(),window.addEventListener("pagehide",()=>{Lr&&Lr.getTracks().forEach(o=>{try{o.stop()}catch{}})});let Hh=-1,zh=0,Ml=0;async function Fa(){if(Fa.running)return;Fa.running=!0;function o(){if(re&&V&&re.readyState>=2&&re.currentTime!==Hh){let y=performance.now();if(y-zh>=(Qe?66:33)){zh=y,Hh=re.currentTime;try{let x=V.detectForVideo(re,y);Ml=0,id(x),dt(),document.getElementById("cam-status").classList.toggle("active",x.landmarks.length>0)}catch{++Ml>=8&&(Ml=0,V=null,Ls("error","detect"))}}}requestAnimationFrame(o)}o()}let Ut=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),Pp=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],Sl=[null,null],El=o=>o<0?0:o>1?1:o,en=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Ir=Tl(),pn=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),Us=Xh(),zn=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),Ds=qh(),Op={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Yi=Gh();window.__treeDebug={analyzeHand:wl,processGestures:id,advanceGesture:Cl,createGestureState:Gh,resetGestureState:Ha,refreshHint:dt,updateGestureBadge:td,GESTURE_TUNING:Ut,PHOTO_SWIPE_TUNING:en,GALAXY_PAN_TUNING:pn,SCATTER_PINCH_ZOOM_TUNING:zn,STATE:a,getMusicBeat:()=>pi,gestureState:Yi,photoSwipeState:Ir,galaxyPanState:Us,scatterPinchZoomState:Ds,createPhotoSwipeState:Tl,resetPhotoSwipeState:Ip,updatePhotoSwipe:Jh,createGalaxyPanState:Xh,resetGalaxyPanState:jh,updateGalaxyPan:Yh,isGalaxyPanHand:Al,createScatterPinchZoomState:qh,resetScatterPinchZoomState:Rl,updateScatterPinchZoom:Zh,isIndexOnlySwipePose:Vh,canPinchGrabPhoto:Wh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:rr,HandLandmarker:e,FilesetResolver:n,loadHandModel:bl,startCamera:Rs,initMediaPipe:Is,predictWebcam:Fa,get modelState(){return zi},get modelError(){return Dh},get modelBytes(){return Cs},get cameraX(){return _?_.position.x:null},get cameraY(){return _?_.position.y:null},get cameraZ(){return _?_.position.z:null},snapGalaxyPreview:()=>{a.mode!=="GALAXY"&&setMode("GALAXY"),je=1,ct=0,ce=0,I.forEach(o=>{o.mesh.position.copy(o.posGalaxy),o.type==="PHOTO"&&o.mesh.scale.setScalar(o.baseScale*(Qe?.52:.66))})},snapScatterPreview:()=>{a.mode!=="SCATTER"&&setMode("SCATTER"),nt=1,ct=0,ce=0,I.forEach(o=>{o.mesh.position.copy(o.posScatter),o.type==="PHOTO"&&o.mesh.scale.setScalar(o.baseScale*(Qe?.78:.94))})},getGalaxyBlend:()=>je,getGalaxyParticleStats:()=>Xe?{particleCount:Xe.particleCount,galaxyParticleCount:Xe.galaxyParticleCount,constellationParticleCount:Xe.constellationParticleCount,depthRange:Xe.depthRange,layers:Xe.layers.map(o=>({name:o.name,count:o.count,renderOrder:o.points.renderOrder}))}:null,getScatterBlend:()=>nt,getScatterParticleStats:()=>yt?{particleCount:yt.particleCount,fieldParticleCount:yt.fieldParticleCount,treeParticleCount:I.length,totalVisibleParticleCount:yt.fieldParticleCount+I.length,depthRange:yt.depthRange,layers:yt.layers.map(o=>({name:o.name,count:o.count,renderOrder:o.points.renderOrder}))}:null,getFireworkSummary:()=>tt?{visible:tt.root.visible,active:tt.slots.filter(o=>o.active).map(o=>({phase:o.phase,age:+o.age.toFixed(2),x:+o.center.x.toFixed(1),y:+o.center.y.toFixed(1),life:+o.life.toFixed(2)}))}:null};let qi={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},wn=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],za=4,Np=[4,8,12,16,20],Kh=new N,sr=new N;window.setupEvents=()=>{window.addEventListener("resize",()=>{_.aspect=window.innerWidth/window.innerHeight,_.updateProjectionMatrix(),v.setSize(window.innerWidth,window.innerHeight),P.setSize(window.innerWidth,window.innerHeight)});let o=y=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let x=a.camZ!=null?a.camZ:_.position.z,M=a.mode==="HEART"&&Qe?20:16;return a.camZ=Math.max(M,Math.min(Qe?88:90,x+y)),!0};window.addEventListener("wheel",y=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||y.target&&y.target.closest&&y.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(y.preventDefault(),o(y.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{$e.active&&G()},{capture:!0}),document.getElementById("file-input").addEventListener("change",y=>{hn(y.target.files),y.target.value=""}),document.getElementById("music-input").addEventListener("change",y=>{let x=y.target.files[0];x&&(b(x),ge.src=URL.createObjectURL(x),mt(),ge.play().then(()=>{Z=!0,bt(!0)}).catch(console.error))}),window.addEventListener("keydown",y=>{if(y.target.tagName==="INPUT"||y.target.tagName==="TEXTAREA"||y.target.tagName==="SELECT")return;let x=y.code,M=y.key.toLowerCase();M==="h"&&window.toggleUI(),x==="Space"&&(y.preventDefault(),setMode("TREE")),M==="z"&&setMode("SCATTER"),M==="x"&&triggerPhotoGrab(),M==="c"&&setMode("HEART"),M==="v"&&setMode("GALAXY"),(M==="+"||M==="=")&&o(-5),(M==="-"||M==="_")&&o(5),x==="ArrowUp"&&(s.x=-1),x==="ArrowDown"&&(s.x=1),x==="ArrowLeft"&&(s.y=-1),x==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",y=>{let x=y.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(x)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let o=document.getElementById("photo-grid");o.innerHTML="";let y=await p();!y||y.length===0?o.innerHTML='<div style="color:#888;">暂无照片</div>':y.forEach(x=>{let M=document.createElement("div");M.className="photo-item";let w=document.createElement("img");w.className="photo-thumb",w.src=x.data;let g=document.createElement("div");g.className="delete-x",g.innerText="X",g.onclick=A=>{A.stopPropagation(),confirmDelete(x.id,M)},M.appendChild(w),M.appendChild(g),o.appendChild(M)})},window.confirmDelete=(o,y)=>{u(o),y.remove();let x=I.find(M=>M.photoId===o);x&&(a.focusTarget===x.mesh&&setMode("TREE"),H.remove(x.mesh),I.splice(I.indexOf(x),1),dn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),I.filter(o=>o.type==="PHOTO").forEach(o=>H.remove(o.mesh)),I=I.filter(o=>o.type!=="PHOTO"),setMode("TREE"),dn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let Qe=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=Qe,Qe){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let o=(M,w,g)=>{let A=document.getElementById(M);A&&(g&&(A.max=g),A.value=w)};o("slider-tree",9e3,14e3),o("slider-dust",1e3,3e3),o("slider-snow-count",0,1500);let y=document.getElementById("left-sidebar"),x=document.querySelector(".bottom-left-panel");y&&x&&(y.appendChild(x),y.classList.remove("panel-hidden"),x.classList.remove("panel-hidden")),window.__sheet=function(M){let w=document.getElementById("left-sidebar");if(!w)return;w.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",w.style.transform=M?"none":"translateY(calc(100% + 130px))",w.style.opacity=M?"1":"0",w.style.pointerEvents=M?"auto":"none",window.__sheetOpen=!!M,a.uiVisible=!!M;let g=document.getElementById("mb-settings");g&&(g.style.borderColor=M?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=M?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(M=>{/\((SPACE|Z|X)\)/i.test(M.textContent||"")&&(M.textContent=M.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",M=>M.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let o=document.documentElement,y=o.requestFullscreen||o.webkitRequestFullscreen,x=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(x)try{x.call(document)}catch{}}else{if(!y){window.toggleUI();return}try{let w=y.call(o);w&&w.catch&&w.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let y=document.getElementById("canvas-container");if(y){y.style.touchAction="none";let w=new Map,g=0;y.addEventListener("pointerdown",R=>{w.set(R.pointerId,{x:R.clientX,y:R.clientY});try{y.setPointerCapture(R.pointerId)}catch{}}),y.addEventListener("pointermove",R=>{let T=w.get(R.pointerId);if(!T)return;let D=R.clientX-T.x,L=R.clientY-T.y;if(T.x=R.clientX,T.y=R.clientY,w.size===1)a.rotation.y+=D*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+L*.004)),s={x:0,y:0};else if(w.size===2){let C=[...w.values()],j=Math.hypot(C[0].x-C[1].x,C[0].y-C[1].y);if(g&&_){let k=a.mode==="HEART"?20:26;_.position.z=Math.max(k,Math.min(88,_.position.z-(j-g)*.22)),a.camZ=_.position.z}g=j}},{passive:!0});let A=R=>{w.delete(R.pointerId),w.size<2&&(g=0)};["pointerup","pointercancel","pointerleave"].forEach(R=>y.addEventListener(R,A))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(w=>{let g=(w.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!g)return;let A=g[1];w.onmousedown=null,w.onmouseup=null,w.onmouseleave=null,w.addEventListener("pointerdown",R=>{R.preventDefault(),window.startRotate(A)}),["pointerup","pointercancel","pointerleave"].forEach(R=>w.addEventListener(R,()=>window.stopRotate()))});let x=(w,g)=>{let A=document.getElementById(w);A&&A.addEventListener("click",g)};x("mb-tree",()=>window.setMode("TREE")),x("mb-scatter",()=>window.setMode("SCATTER")),x("mb-heart",()=>window.setMode("HEART")),x("mb-galaxy",()=>window.setMode("GALAXY")),x("mb-grab",()=>window.triggerPhotoGrab()),x("mb-cam",()=>window.toggleCameraDisplay()),x("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let M=()=>{ge&&ge.src&&ge.play().then(()=>{Z=!0,bt(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",M)};document.addEventListener("pointerdown",M)})(),Es()}})();
