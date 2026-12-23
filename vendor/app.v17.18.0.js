/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var gu=1,op=2,Ui=3,Qi=0,Mn=1,oi=2;var vu=0,Sa=1,ut=2;var ur=100;var ec=204,tc=205;var yu=0,lp=1,cp=2,Ji=0,hp=1,rh=2,dp=3,up=4,pp=5,fp=6;var _u=300,aa=301,sa=302,nc=303,ic=304,Wo=306,ts=1e3,Ni=1001,rc=1002,An=1003,Nh=1004;var gl=1005;var Hn=1006,mp=1007;var oa=1008;var mr=1009;var ah=1012,Mu=1013,Yi=1014,qi=1015,ri=1016,bu=1017,xu=1018,gr=1020;var mi=1023;var vr=1026,la=1027;var Su=1029;var Eu=1031,Tu=1033,vl=33776,yl=33777,_l=33778,Ml=33779,Oh=35840,Bh=35841,Fh=35842,zh=35843,wu=36196,Hh=37492,kh=37496,Gh=37808,Vh=37809,Wh=37810,Xh=37811,jh=37812,Yh=37813,qh=37814,Zh=37815,Jh=37816,Kh=37817,Qh=37818,$h=37819,ed=37820,td=37821,bl=36492,nd=36494,id=36495;var rd=36284,ad=36285,sd=36286;var uo=2300,po=2301,xl=2302,od=2400,ld=2401,cd=2402;var Au=3e3,yr=3001;var gi="",Vt="srgb",Oi="srgb-linear",sh="display-p3",Xo="display-p3-linear",fo="linear",kt="srgb",mo="rec709",go="p3";var Dr=7680;var ac=35044,li=35048;var hd="300 es",sc=1035,ca=2e3,vo=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,na=Math.PI/180,ha=180/Math.PI;function yi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(yn[255&i]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[255&e]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[63&t|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[255&n]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function dn(i,e,t){return Math.max(e,Math.min(t,i))}function oc(i,e){return(i%e+e)%e}function Za(i,e,t){return(1-t)*i+t*e}function lc(i){return(i&i-1)==0&&i!==0}function yo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var nn={DEG2RAD:na,RAD2DEG:ha,generateUUID:yi,clamp:dn,euclideanModulo:oc,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Za,damp:function(i,e,t,n){return Za(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(oc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*na},radToDeg:function(i){return i*ha},isPowerOfTwo:lc,ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:yo,setQuaternionFromProperEuler:function(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),p=a((e-n)/2),u=s((e-n)/2),f=a((n-e)/2),y=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*y,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*y,o*c);break;case"ZYZ":i.set(l*y,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Bt,denormalize:vi},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class i{constructor(e,t,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],f=n[5],y=n[8],M=r[0],m=r[3],x=r[6],v=r[1],g=r[4],w=r[7],C=r[2],P=r[5],O=r[8];return a[0]=s*M+o*v+l*C,a[3]=s*m+o*g+l*P,a[6]=s*x+o*w+l*O,a[1]=c*M+h*v+p*C,a[4]=c*m+h*g+p*P,a[7]=c*x+h*w+p*O,a[2]=u*M+f*v+y*C,a[5]=u*m+f*g+y*P,a[8]=u*x+f*w+y*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*s-o*c,u=o*l-h*a,f=c*a-s*l,y=t*p+n*u+r*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return e[0]=p*M,e[1]=(r*c-h*n)*M,e[2]=(o*n-r*s)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*a-o*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(s*t-n*a)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new Et;function Ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=_o("canvas");return i.style.display="block",i}var ud={};function Ja(i){i in ud||(ud[i]=!0,console.warn(i))}var pd=new Et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fd=new Et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cs={[Oi]:{transfer:fo,primaries:mo,toReference:i=>i,fromReference:i=>i},[Vt]:{transfer:kt,primaries:mo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Xo]:{transfer:fo,primaries:go,toReference:i=>i.applyMatrix3(fd),fromReference:i=>i.applyMatrix3(pd)},[sh]:{transfer:kt,primaries:go,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fd),fromReference:i=>i.applyMatrix3(pd).convertLinearToSRGB()}},vp=new Set([Oi,Xo]),Ft={enabled:!0,_workingColorSpace:Oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!vp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Cs[e].toReference;return(0,Cs[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Cs[i].primaries},getTransfer:function(i){return i===gi?fo:Cs[i].transfer}};function ia(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function El(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Nr,Mo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=_o("canvas")),Nr.width=e.width,Nr.height=e.height;let n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ia(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ia(t[n]/255)):t[n]=ia(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=yi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Tl(r[s].image)):a.push(Tl(r[s]))}else a=Tl(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,In=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=yi(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ja("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===yr?Vt:gi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ts:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ts:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ja("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vt?yr:Au}set encoding(e){Ja("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===yr?Vt:gi}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=_u,In.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],y=l[9],M=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(y+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,w=(f+1)/2,C=(x+1)/2,P=(h+u)/4,O=(p+M)/4,X=(y+m)/4;return g>w&&g>C?g<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(g),r=P/n,a=O/n):w>C?w<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),n=P/r,a=X/r):C<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),n=O/a,r=X/a),this.set(n,r,a,t),this}let v=Math.sqrt((m-y)*(m-y)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-y)/v,this.y=(p-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends $i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Ja("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===yr?Vt:gi),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new In(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hc=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],p=n[r+3],u=a[s+0],f=a[s+1],y=a[s+2],M=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=f,e[t+2]=y,void(e[t+3]=M);if(p!==M||l!==u||c!==f||h!==y){let m=1-o,x=l*u+c*f+h*y+p*M,v=x>=0?1:-1,g=1-x*x;if(g>Number.EPSILON){let C=Math.sqrt(g),P=Math.atan2(C,x*v);m=Math.sin(m*P)/C,o=Math.sin(o*P)/C}let w=o*v;if(l=l*m+u*w,c=c*m+f*w,h=h*m+y*w,p=p*m+M*w,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=C,c*=C,h*=C,p*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],p=a[s],u=a[s+1],f=a[s+2],y=a[s+3];return e[t]=o*y+h*p+l*f-c*u,e[t+1]=l*y+h*u+c*p-o*f,e[t+2]=c*y+h*f+o*u-l*p,e[t+3]=h*y-o*p-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),p=o(a/2),u=l(n/2),f=l(r/2),y=l(a/2);switch(s){case"XYZ":this._x=u*h*p+c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p-u*f*y;break;case"YXZ":this._x=u*h*p+c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p+u*f*y;break;case"ZXY":this._x=u*h*p-c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p-u*f*y;break;case"ZYX":this._x=u*h*p-c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p+u*f*y;break;case"YZX":this._x=u*h*p+c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p-u*f*y;break;case"XZY":this._x=u*h*p-c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p+u*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*p+this._w*u,this._x=n*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(a),n*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),p=2*(a*n-s*t);return this.x=t+l*c+s*p-o*h,this.y=n+l*h+o*c-a*p,this.z=r+l*p+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new U,md=new kn,ai=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ei):ei.fromBufferAttribute(a,s),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),Ls.subVectors(this.max,Fa),Or.subVectors(e.a,Fa),Br.subVectors(e.b,Fa),Fr.subVectors(e.c,Fa),Gi.subVectors(Br,Or),Vi.subVectors(Fr,Br),or.subVectors(Or,Fr);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-or.z,or.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,or.z,0,-or.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-or.y,or.x,0];return!!Al(t,Or,Br,Fr,Ls)&&(t=[1,0,0,0,1,0,0,0,1],!!Al(t,Or,Br,Fr,Ls)&&(Is.crossVectors(Gi,Vi),t=[Is.x,Is.y,Is.z],Al(t,Or,Br,Fr,Ls)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ei).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new U,new U,new U,new U,new U,new U,new U,new U],ei=new U,Ps=new ai,Or=new U,Br=new U,Fr=new U,Gi=new U,Vi=new U,or=new U,Fa=new U,Ls=new U,Is=new U,lr=new U;function Al(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){lr.fromArray(i,a);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mp=new ai,za=new U,Rl=new U,si=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(za,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Rl)),this.expandByPoint(za.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new U,Cl=new U,Us=new U,Wi=new U,Pl=new U,Ds=new U,Ll=new U,da=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cl.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Cl);let a=.5*e.distanceTo(t),s=-this.direction.dot(Us),o=Wi.dot(this.direction),l=-Wi.dot(Us),c=Wi.lengthSq(),h=Math.abs(1-s*s),p,u,f,y;if(h>0)if(p=s*l-o,u=s*o-l,y=a*h,p>=0)if(u>=-y)if(u<=y){let M=1/h;p*=M,u*=M,f=p*(p+s*u+2*o)+u*(s*p+u+2*l)+c}else u=a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-y?(p=Math.max(0,-(-s*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c):u<=y?(p=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(p=Math.max(0,-(s*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c);else u=s>0?-a:a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Cl).addScaledVector(Us,u),f}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,a){Pl.subVectors(t,e),Ds.subVectors(n,e),Ll.crossVectors(Pl,Ds);let s,o=this.direction.dot(Ll);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Wi.subVectors(this.origin,e);let l=s*this.direction.dot(Ds.crossVectors(Wi,Ds));if(l<0)return null;let c=s*this.direction.dot(Pl.cross(Wi));if(c<0||l+c>o)return null;let h=-s*Wi.dot(Ll);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,r,a,s,o,l,c,h,p,u,f,y,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,p,u,f,y,M,m)}set(e,t,n,r,a,s,o,l,c,h,p,u,f,y,M,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=a,x[5]=s,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=p,x[14]=u,x[3]=f,x[7]=y,x[11]=M,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),a=1/zr.setFromMatrixColumn(e,1).length(),s=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*h,f=s*p,y=o*h,M=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+y*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=y+f*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,f=l*p,y=c*h,M=c*p;t[0]=u+M*o,t[4]=y*o-f,t[8]=s*c,t[1]=s*p,t[5]=s*h,t[9]=-o,t[2]=f*o-y,t[6]=M+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,f=l*p,y=c*h,M=c*p;t[0]=u-M*o,t[4]=-s*p,t[8]=y+f*o,t[1]=f+y*o,t[5]=s*h,t[9]=M-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,f=s*p,y=o*h,M=o*p;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+M,t[1]=l*p,t[5]=M*c+u,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,f=s*c,y=o*l,M=o*c;t[0]=l*h,t[4]=M-u*p,t[8]=y*p+f,t[1]=p,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+y,t[10]=u-M*p}else if(e.order==="XZY"){let u=s*l,f=s*c,y=o*l,M=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+M,t[5]=s*h,t[9]=f*p-y,t[2]=y*p-f,t[6]=o*h,t[10]=M*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,xp)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),Ns.crossVectors(Fn,Xi),r[0]=Xi.x,r[4]=Ns.x,r[8]=Fn.x,r[1]=Xi.y,r[5]=Ns.y,r[9]=Fn.y,r[2]=Xi.z,r[6]=Ns.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],f=n[13],y=n[2],M=n[6],m=n[10],x=n[14],v=n[3],g=n[7],w=n[11],C=n[15],P=r[0],O=r[4],X=r[8],W=r[12],K=r[1],ce=r[5],H=r[9],J=r[13],ne=r[2],_e=r[6],Pe=r[10],ue=r[14],he=r[3],me=r[7],$=r[11],oe=r[15];return a[0]=s*P+o*K+l*ne+c*he,a[4]=s*O+o*ce+l*_e+c*me,a[8]=s*X+o*H+l*Pe+c*$,a[12]=s*W+o*J+l*ue+c*oe,a[1]=h*P+p*K+u*ne+f*he,a[5]=h*O+p*ce+u*_e+f*me,a[9]=h*X+p*H+u*Pe+f*$,a[13]=h*W+p*J+u*ue+f*oe,a[2]=y*P+M*K+m*ne+x*he,a[6]=y*O+M*ce+m*_e+x*me,a[10]=y*X+M*H+m*Pe+x*$,a[14]=y*W+M*J+m*ue+x*oe,a[3]=v*P+g*K+w*ne+C*he,a[7]=v*O+g*ce+w*_e+C*me,a[11]=v*X+g*H+w*Pe+C*$,a[15]=v*W+g*J+w*ue+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],f=e[14];return e[3]*(+a*l*p-r*c*p-a*o*u+n*c*u+r*o*f-n*l*f)+e[7]*(+t*l*f-t*c*u+a*s*u-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*p-t*o*f-a*s*p+n*s*f+a*o*h-n*c*h)+e[15]*(-r*o*h-t*l*p+t*o*u+r*s*p-n*s*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],f=e[11],y=e[12],M=e[13],m=e[14],x=e[15],v=p*m*c-M*u*c+M*l*f-o*m*f-p*l*x+o*u*x,g=y*u*c-h*m*c-y*l*f+s*m*f+h*l*x-s*u*x,w=h*M*c-y*p*c+y*o*f-s*M*f-h*o*x+s*p*x,C=y*p*l-h*M*l-y*o*u+s*M*u+h*o*m-s*p*m,P=t*v+n*g+r*w+a*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return e[0]=v*O,e[1]=(M*u*a-p*m*a-M*r*f+n*m*f+p*r*x-n*u*x)*O,e[2]=(o*m*a-M*l*a+M*r*c-n*m*c-o*r*x+n*l*x)*O,e[3]=(p*l*a-o*u*a-p*r*c+n*u*c+o*r*f-n*l*f)*O,e[4]=g*O,e[5]=(h*m*a-y*u*a+y*r*f-t*m*f-h*r*x+t*u*x)*O,e[6]=(y*l*a-s*m*a-y*r*c+t*m*c+s*r*x-t*l*x)*O,e[7]=(s*u*a-h*l*a+h*r*c-t*u*c-s*r*f+t*l*f)*O,e[8]=w*O,e[9]=(y*p*a-h*M*a-y*n*f+t*M*f+h*n*x-t*p*x)*O,e[10]=(s*M*a-y*o*a+y*n*c-t*M*c-s*n*x+t*o*x)*O,e[11]=(h*o*a-s*p*a-h*n*c+t*p*c+s*n*f-t*o*f)*O,e[12]=C*O,e[13]=(h*M*r-y*p*r+y*n*u-t*M*u-h*n*m+t*p*m)*O,e[14]=(y*o*r-s*M*r-y*n*l+t*M*l+s*n*m-t*o*m)*O,e[15]=(s*p*r-h*o*r+h*n*l-t*p*l-s*n*u+t*o*u)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,p=o+o,u=a*c,f=a*h,y=a*p,M=s*h,m=s*p,x=o*p,v=l*c,g=l*h,w=l*p,C=n.x,P=n.y,O=n.z;return r[0]=(1-(M+x))*C,r[1]=(f+w)*C,r[2]=(y-g)*C,r[3]=0,r[4]=(f-w)*P,r[5]=(1-(u+x))*P,r[6]=(m+v)*P,r[7]=0,r[8]=(y+g)*O,r[9]=(m-v)*O,r[10]=(1-(u+M))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=zr.set(r[0],r[1],r[2]).length(),s=zr.set(r[4],r[5],r[6]).length(),o=zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ti.copy(this);let l=1/a,c=1/s,h=1/o;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(n-r),p=(t+e)/(t-e),u=(n+r)/(n-r),f,y;if(o===ca)f=-(s+a)/(s-a),y=-2*s*a/(s-a);else{if(o!==vo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),y=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),p=1/(s-a),u=(t+e)*c,f=(n+r)*h,y,M;if(o===ca)y=(s+a)*p,M=-2*p;else{if(o!==vo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);y=a*p,M=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zr=new U,ti=new _t,bp=new U(0,0,0),xp=new U(1,1,1),Xi=new U,Ns=new U,Fn=new U,gd=new _t,vd=new kn,So=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};So.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Sp=0,yd=new U,Hr=new kn,Pi=new _t,Os=new U,Ha=new U,Ep=new U,Tp=new kn,_d=new U(1,0,0),Md=new U(0,1,0),bd=new U(0,0,1),wp={type:"added"},Ap={type:"removed"},Yt=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new So,n=new kn,r=new U(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Et}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Os.copy(e):Os.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ha,Os,this.up):Pi.lookAt(Os,Ha,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let a=t[n];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),y=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Yt.DEFAULT_UP=new U(0,1,0),Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new U,Li=new U,Il=new U,Ii=new U,kr=new U,Gr=new U,xd=new U,Ul=new U,Dl=new U,Nl=new U,Bs=!1,Zi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ni.subVectors(e,t),r.cross(ni);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){ni.subVectors(r,t),Li.subVectors(n,t),Il.subVectors(e,t);let s=ni.dot(ni),o=ni.dot(Li),l=ni.dot(Il),c=Li.dot(Li),h=Li.dot(Il),p=s*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,y=(s*h-o*l)*u;return a.set(1-f-y,y,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getUV(e,t,n,r,a,s,o,l){return Bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bs=!0),this.getInterpolation(e,t,n,r,a,s,o,l)}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ii.x),l.addScaledVector(s,Ii.y),l.addScaledVector(o,Ii.z),l)}static isFrontFacing(e,t,n,r){return ni.subVectors(n,t),Li.subVectors(e,t),ni.cross(Li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),.5*ni.cross(Li).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,a){return Bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bs=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;kr.subVectors(r,n),Gr.subVectors(a,n),Ul.subVectors(e,n);let l=kr.dot(Ul),c=Gr.dot(Ul);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,r);let h=kr.dot(Dl),p=Gr.dot(Dl);if(h>=0&&p<=h)return t.copy(r);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(kr,s);Nl.subVectors(e,a);let f=kr.dot(Nl),y=Gr.dot(Nl);if(y>=0&&f<=y)return t.copy(a);let M=f*c-l*y;if(M<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(Gr,o);let m=h*y-f*p;if(m<=0&&p-h>=0&&f-y>=0)return xd.subVectors(a,r),o=(p-h)/(p-h+(f-y)),t.copy(r).addScaledVector(xd,o);let x=1/(m+M+u);return s=M*x,o=u*x,t.copy(n).addScaledVector(kr,s).addScaledVector(Gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=oc(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ol(s,a,e+1/3),this.g=Ol(s,a,e),this.b=Ol(s,a,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}copyLinearToSRGB(e){return this.r=El(e.r),this.g=El(e.g),this.b=El(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ft.fromWorkingColorSpace(_n.copy(this),e),65536*Math.round(dn(255*_n.r,0,255))+256*Math.round(dn(255*_n.g,0,255))+Math.round(dn(255*_n.b,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,a=_n.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let p=s-o;switch(c=h<=.5?p/(s+o):p/(2-s-o),s){case n:l=(r-a)/p+(r<a?6:0);break;case r:l=(a-n)/p+2;break;case a:l=(n-r)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vt){Ft.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Fs);let n=Za(ji.h,Fs.h,t),r=Za(ji.s,Fs.s,t),a=Za(ji.l,Fs.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ye;Ye.NAMES=Cu;var Rp=0,_i=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=1,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$t=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Km=Cp();function Cp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var en=new U,zs=new Se,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var To=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Pp=0,jn=new _t,Bl=new Yt,Vr=new U,zn=new ai,ka=new ai,hn=new U,bt=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?wo:To)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Et().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new U,1/0);if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(zn.min,ka.min),zn.expandByPoint(hn),hn.addVectors(zn.max,ka.max),zn.expandByPoint(hn)):(zn.expandByPoint(ka.min),zn.expandByPoint(ka.max))}zn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)hn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(hn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),hn.add(Vr)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let K=0;K<o;K++)c[K]=new U,h[K]=new U;let p=new U,u=new U,f=new U,y=new Se,M=new Se,m=new Se,x=new U,v=new U;function g(K,ce,H){p.fromArray(r,3*K),u.fromArray(r,3*ce),f.fromArray(r,3*H),y.fromArray(s,2*K),M.fromArray(s,2*ce),m.fromArray(s,2*H),u.sub(p),f.sub(p),M.sub(y),m.sub(y);let J=1/(M.x*m.y-m.x*M.y);isFinite(J)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-M.y).multiplyScalar(J),v.copy(f).multiplyScalar(M.x).addScaledVector(u,-m.x).multiplyScalar(J),c[K].add(x),c[ce].add(x),c[H].add(x),h[K].add(v),h[ce].add(v),h[H].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let K=0,ce=w.length;K<ce;++K){let H=w[K],J=H.start;for(let ne=J,_e=J+H.count;ne<_e;ne+=3)g(n[ne+0],n[ne+1],n[ne+2])}let C=new U,P=new U,O=new U,X=new U;function W(K){O.fromArray(a,3*K),X.copy(O);let ce=c[K];C.copy(ce),C.sub(O.multiplyScalar(O.dot(ce))).normalize(),P.crossVectors(X,ce);let H=P.dot(h[K])<0?-1:1;l[4*K]=C.x,l[4*K+1]=C.y,l[4*K+2]=C.z,l[4*K+3]=H}for(let K=0,ce=w.length;K<ce;++K){let H=w[K],J=H.start;for(let ne=J,_e=J+H.count;ne<_e;ne+=3)W(n[ne+0]),W(n[ne+1]),W(n[ne+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let r=new U,a=new U,s=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,M),s.fromBufferAttribute(t,m),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let M=0,m=l.length;M<m;M++){f=o.isInterleavedBufferAttribute?l[M]*o.data.stride+o.offset:l[M]*h;for(let x=0;x<h;x++)u[y++]=c[f++]}return new Mt(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],p=a[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sd=new _t,cr=new da,Hs=new si,Ed=new U,Wr=new U,Xr=new U,jr=new U,Fl=new U,ks=new U,Gs=new Se,Vs=new Se,Ws=new Se,Td=new U,wd=new U,Ad=new U,Xs=new U,js=new U,at=class extends Yt{constructor(e=new bt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ks.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],p=a[l];h!==0&&(Fl.fromBufferAttribute(p,e),s?ks.addScaledVector(Fl,h):ks.addScaledVector(Fl.sub(t),h))}t.add(ks)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(a),cr.copy(e.ray).recast(e.near),Hs.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Hs,Ed)===null||cr.origin.distanceToSquared(Ed)>(e.far-e.near)**2))return;Sd.copy(a).invert(),cr.copy(e.ray).applyMatrix4(Sd),n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,cr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let y=0,M=u.length;y<M;y++){let m=u[y],x=s[m.materialIndex];for(let v=Math.max(m.start,f.start),g=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));v<g;v+=3)r=Ys(this,x,e,n,c,h,p,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let y=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);y<M;y+=3)r=Ys(this,s,e,n,c,h,p,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let y=0,M=u.length;y<M;y++){let m=u[y],x=s[m.materialIndex];for(let v=Math.max(m.start,f.start),g=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));v<g;v+=3)r=Ys(this,x,e,n,c,h,p,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let y=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);y<M;y+=3)r=Ys(this,s,e,n,c,h,p,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}};function Ys(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,jr);let h=(function(p,u,f,y,M,m,x,v){let g;if(g=u.side===Mn?y.intersectTriangle(x,m,M,!0,v):y.intersectTriangle(M,m,x,u.side===Qi,v),g===null)return null;js.copy(v),js.applyMatrix4(p.matrixWorld);let w=f.ray.origin.distanceTo(js);return w<f.near||w>f.far?null:{distance:w,point:js.clone(),object:p}})(i,e,t,n,Wr,Xr,jr,Xs);if(h){r&&(Gs.fromBufferAttribute(r,o),Vs.fromBufferAttribute(r,l),Ws.fromBufferAttribute(r,c),h.uv=Zi.getInterpolation(Xs,Wr,Xr,jr,Gs,Vs,Ws,new Se)),a&&(Gs.fromBufferAttribute(a,o),Vs.fromBufferAttribute(a,l),Ws.fromBufferAttribute(a,c),h.uv1=Zi.getInterpolation(Xs,Wr,Xr,jr,Gs,Vs,Ws,new Se),h.uv2=h.uv1),s&&(Td.fromBufferAttribute(s,o),wd.fromBufferAttribute(s,l),Ad.fromBufferAttribute(s,c),h.normal=Zi.getInterpolation(Xs,Wr,Xr,jr,Td,wd,Ad,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};Zi.getNormal(Wr,Xr,jr,p.normal),h.face=p}return h}var Gn=class i extends bt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=0,f=0;function y(M,m,x,v,g,w,C,P,O,X,W){let K=w/O,ce=C/X,H=w/2,J=C/2,ne=P/2,_e=O+1,Pe=X+1,ue=0,he=0,me=new U;for(let $=0;$<Pe;$++){let oe=$*ce-J;for(let Re=0;Re<_e;Re++){let D=Re*K-H;me[M]=D*v,me[m]=oe*g,me[x]=ne,c.push(me.x,me.y,me.z),me[M]=0,me[m]=0,me[x]=P>0?1:-1,h.push(me.x,me.y,me.z),p.push(Re/O),p.push(1-$/X),ue+=1}}for(let $=0;$<X;$++)for(let oe=0;oe<O;oe++){let Re=u+oe+_e*$,D=u+oe+_e*($+1),R=u+(oe+1)+_e*($+1),V=u+(oe+1)+_e*$;l.push(Re,D,V),l.push(D,R,V),he+=6}o.addGroup(f,he,W),f+=he,u+=ue}y("z","y","x",-1,-1,n,t,e,s,a,0),y("z","y","x",1,-1,n,t,-e,s,a,1),y("x","z","y",1,1,e,n,t,r,s,2),y("x","z","y",1,-1,e,n,-t,r,s,3),y("x","y","z",1,-1,e,t,n,r,a,4),y("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ua(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=ua(i[t]);for(let r in n)e[r]=n[r]}return e}function Pu(i){return i.getRenderTarget()===null?i.outputColorSpace:Ft.workingColorSpace}var Ea={clone:ua,merge:wn},tn=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ns=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ca}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=class extends ns{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ha*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*na*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ha*Math.atan(Math.tan(.5*na*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*na*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yr=-90,dc=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Yr,1,e,t);r.layers=this.layers,this.add(r);let a=new mn(Yr,1,e,t);a.layers=this.layers,this.add(a);let s=new mn(Yr,1,e,t);s.layers=this.layers,this.add(s);let o=new mn(Yr,1,e,t);o.layers=this.layers,this.add(o);let l=new mn(Yr,1,e,t);l.layers=this.layers,this.add(l);let c=new mn(Yr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===ca)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==vo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ao=class extends In{constructor(e,t,n,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:aa,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Ja("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===yr?Vt:gi),this.texture=new Ao(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),a=new tn({name:"CubemapFromEquirect",uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:0});a.uniforms.tEquirect.value=t;let s=new at(r,a),o=t.minFilter;return t.minFilter===oa&&(t.minFilter=Hn),new dc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},zl=new U,Lp=new U,Ip=new Et,Di=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zl.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ip.getNormalMatrix(e),r=this.coplanarPoint(zl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new si,qs=new U,pa=class{constructor(e=new Di,t=new Di,n=new Di,r=new Di,a=new Di,s=new Di){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],p=r[6],u=r[7],f=r[8],y=r[9],M=r[10],m=r[11],x=r[12],v=r[13],g=r[14],w=r[15];if(n[0].setComponents(l-a,u-c,m-f,w-x).normalize(),n[1].setComponents(l+a,u+c,m+f,w+x).normalize(),n[2].setComponents(l+s,u+h,m+y,w+v).normalize(),n[3].setComponents(l-s,u-h,m-y,w-v).normalize(),n[4].setComponents(l-o,u-p,m-M,w-g).normalize(),t===ca)n[5].setComponents(l+o,u+p,m+M,w+g).normalize();else{if(t!==vo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,M,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(qs.x=r.normal.x>0?e.max.x:e.min.x,qs.y=r.normal.y>0?e.max.y:e.min.y,qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lu(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Up(i,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),n.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=n.get(r);a&&(i.deleteBuffer(a.buffer),n.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=n.get(r);return void((!o||o.version<r.version)&&n.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=n.get(r);if(s===void 0)n.set(r,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer(),f;if(i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=i.HALF_FLOAT}else f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);f=i.UNSIGNED_BYTE}return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,u=l.updateRanges;if(i.bindBuffer(c,o),p.count===-1&&u.length===0&&i.bufferSubData(c,0,h),u.length!==0){for(let f=0,y=u.length;f<y;f++){let M=u[f];t?i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count):i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h.subarray(M.start,M.start+M.count))}l.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):i.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Yn=class i extends bt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,p=e/o,u=t/l,f=[],y=[],M=[],m=[];for(let x=0;x<h;x++){let v=x*u-s;for(let g=0;g<c;g++){let w=g*p-a;y.push(w,-v,0),M.push(0,0,1),m.push(g/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let g=v+c*x,w=v+c*(x+1),C=v+1+c*(x+1),P=v+1+c*x;f.push(g,w,P),f.push(w,C,P)}this.setIndex(f),this.setAttribute("position",new $e(y,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},dt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Oe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},fi={basic:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:wn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:wn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:wn([Oe.points,Oe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:wn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:wn([Oe.common,Oe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:wn([Oe.sprite,Oe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:wn([Oe.common,Oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:wn([Oe.lights,Oe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};fi.physical={uniforms:wn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Zs={r:0,b:0,g:0};function Dp(i,e,t,n,r,a,s){let o=new Ye(0),l,c,h=a===!0?0:1,p=null,u=0,f=null;function y(M,m){M.getRGB(Zs,Pu(i)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(M,m=1){o.set(M),h=m,y(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,y(o,h)},render:function(M,m){let x=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?y(o,h):v&&v.isColor&&(y(v,1),x=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Wo)?(c===void 0&&(c=new at(new Gn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ua(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,p===v&&u===v.version&&f===i.toneMapping||(c.material.needsUpdate=!0,p=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new at(new Yn(2,2),new tn({name:"BackgroundMaterial",uniforms:ua(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&u===v.version&&f===i.toneMapping||(l.material.needsUpdate=!0,p=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}}}function Np(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||a!==null,o={},l=f(null),c=l,h=!1;function p(C){return n.isWebGL2?i.bindVertexArray(C):a.bindVertexArrayOES(C)}function u(C){return n.isWebGL2?i.deleteVertexArray(C):a.deleteVertexArrayOES(C)}function f(C){let P=[],O=[],X=[];for(let W=0;W<r;W++)P[W]=0,O[W]=0,X[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:X,object:C,attributes:{},index:null}}function y(){let C=c.newAttributes;for(let P=0,O=C.length;P<O;P++)C[P]=0}function M(C){m(C,0)}function m(C,P){let O=c.newAttributes,X=c.enabledAttributes,W=c.attributeDivisors;O[C]=1,X[C]===0&&(i.enableVertexAttribArray(C),X[C]=1),W[C]!==P&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,P),W[C]=P)}function x(){let C=c.newAttributes,P=c.enabledAttributes;for(let O=0,X=P.length;O<X;O++)P[O]!==C[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function v(C,P,O,X,W,K,ce){ce===!0?i.vertexAttribIPointer(C,P,O,W,K):i.vertexAttribPointer(C,P,O,X,W,K)}function g(){w(),h=!0,c!==l&&(c=l,p(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(C,P,O,X,W){let K=!1;if(s){let ce=(function(H,J,ne){let _e=ne.wireframe===!0,Pe=o[H.id];Pe===void 0&&(Pe={},o[H.id]=Pe);let ue=Pe[J.id];ue===void 0&&(ue={},Pe[J.id]=ue);let he=ue[_e];return he===void 0&&(he=f(n.isWebGL2?i.createVertexArray():a.createVertexArrayOES()),ue[_e]=he),he})(X,O,P);c!==ce&&(c=ce,p(c.object)),K=(function(H,J,ne,_e){let Pe=c.attributes,ue=J.attributes,he=0,me=ne.getAttributes();for(let $ in me)if(me[$].location>=0){let oe=Pe[$],Re=ue[$];if(Re===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(Re=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(Re=H.instanceColor)),oe===void 0||oe.attribute!==Re||Re&&oe.data!==Re.data)return!0;he++}return c.attributesNum!==he||c.index!==_e})(C,X,O,W),K&&(function(H,J,ne,_e){let Pe={},ue=J.attributes,he=0,me=ne.getAttributes();for(let $ in me)if(me[$].location>=0){let oe=ue[$];oe===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(oe=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(oe=H.instanceColor));let Re={};Re.attribute=oe,oe&&oe.data&&(Re.data=oe.data),Pe[$]=Re,he++}c.attributes=Pe,c.attributesNum=he,c.index=_e})(C,X,O,W)}else{let ce=P.wireframe===!0;c.geometry===X.id&&c.program===O.id&&c.wireframe===ce||(c.geometry=X.id,c.program=O.id,c.wireframe=ce,K=!0)}W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,(function(ce,H,J,ne){if(n.isWebGL2===!1&&(ce.isInstancedMesh||ne.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let _e=ne.attributes,Pe=J.getAttributes(),ue=H.defaultAttributeValues;for(let he in Pe){let me=Pe[he];if(me.location>=0){let $=_e[he];if($===void 0&&(he==="instanceMatrix"&&ce.instanceMatrix&&($=ce.instanceMatrix),he==="instanceColor"&&ce.instanceColor&&($=ce.instanceColor)),$!==void 0){let oe=$.normalized,Re=$.itemSize,D=t.get($);if(D===void 0)continue;let R=D.buffer,V=D.type,ee=D.bytesPerElement,G=n.isWebGL2===!0&&(V===i.INT||V===i.UNSIGNED_INT||$.gpuType===Mu);if($.isInterleavedBufferAttribute){let ie=$.data,j=ie.stride,q=$.offset;if(ie.isInstancedInterleavedBuffer){for(let te=0;te<me.locationSize;te++)m(me.location+te,ie.meshPerAttribute);ce.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<me.locationSize;te++)M(me.location+te);i.bindBuffer(i.ARRAY_BUFFER,R);for(let te=0;te<me.locationSize;te++)v(me.location+te,Re/me.locationSize,V,oe,j*ee,(q+Re/me.locationSize*te)*ee,G)}else{if($.isInstancedBufferAttribute){for(let ie=0;ie<me.locationSize;ie++)m(me.location+ie,$.meshPerAttribute);ce.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<me.locationSize;ie++)M(me.location+ie);i.bindBuffer(i.ARRAY_BUFFER,R);for(let ie=0;ie<me.locationSize;ie++)v(me.location+ie,Re/me.locationSize,V,oe,Re*ee,Re/me.locationSize*ie*ee,G)}}else if(ue!==void 0){let oe=ue[he];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(me.location,oe);break;case 3:i.vertexAttrib3fv(me.location,oe);break;case 4:i.vertexAttrib4fv(me.location,oe);break;default:i.vertexAttrib1fv(me.location,oe)}}}}x()})(C,P,O,X),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))},reset:g,resetDefaultState:w,dispose:function(){g();for(let C in o){let P=o[C];for(let O in P){let X=P[O];for(let W in X)u(X[W].object),delete X[W];delete P[O]}delete o[C]}},releaseStatesOfGeometry:function(C){if(o[C.id]===void 0)return;let P=o[C.id];for(let O in P){let X=P[O];for(let W in X)u(X[W].object),delete X[W];delete P[O]}delete o[C.id]},releaseStatesOfProgram:function(C){for(let P in o){let O=o[P];if(O[C.id]===void 0)continue;let X=O[C.id];for(let W in X)u(X[W].object),delete X[W];delete O[C.id]}},initAttributes:y,enableAttribute:M,disableUnusedAttributes:x}}function Op(i,e,t,n){let r=n.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){i.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(r)c=i,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,a,1)}}}function Bp(i,e,t){let n;function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,g=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:f,maxAttributes:y,maxVertexUniforms:M,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:g,floatVertexTextures:v&&g,maxSamples:a?i.getParameter(i.MAX_SAMPLES):0}}function Fp(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Di,o=new Et,l={value:null,needsUpdate:!1};function c(h,p,u,f){let y=h!==null?h.length:0,M=null;if(y!==0){if(M=l.value,f!==!0||M===null){let m=u+4*y,x=p.matrixWorldInverse;o.getNormalMatrix(x),(M===null||M.length<m)&&(M=new Float32Array(m));for(let v=0,g=u;v!==y;++v,g+=4)s.copy(h[v]).applyMatrix4(x,o),s.normal.toArray(M,g),M[g+3]=s.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,M}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||n!==0||r;return r=p,n=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,u){let f=h.clippingPlanes,y=h.clipIntersection,M=h.clipShadows,m=i.get(h);if(!r||f===null||f.length===0||a&&!M)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=a?0:n,v=4*x,g=m.clippingState||null;l.value=g,g=c(f,p,v,u);for(let w=0;w!==v;++w)g[w]=t[w];m.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}}}function zp(i){let e=new WeakMap;function t(r,a){return a===nc?r.mapping=aa:a===ic&&(r.mapping=sa),r}function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===nc||a===ic){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new uc(s.height/2);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var fa=class extends ns{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rd=[.125,.215,.35,.446,.526,.582],Ga=20,Hl=new fa,Cd=new Ye,kl=null,Gl=0,Vl=0,dr=(1+Math.sqrt(5))/2,qr=1/dr,Pd=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,dr,qr),new U(0,dr,-qr),new U(qr,0,dr),new U(-qr,0,dr),new U(dr,qr,0),new U(-dr,qr,0)],ma=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){kl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,Gl,Vl),e.scissorTest=!1,Js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===aa||e.mapping===sa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:ri,format:mi,colorSpace:Oi,depthBuffer:!1},r=Ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,p=s-4+1+Rd.length;for(let u=0;u<p;u++){let f=Math.pow(2,h);l.push(f);let y=1/f;u>s-4?y=Rd[u-s+4-1]:u===0&&(y=0),c.push(y);let M=1/(f-2),m=-M,x=1+M,v=[m,m,x,m,x,x,m,m,x,x,m,x],g=6,w=6,C=3,P=2,O=1,X=new Float32Array(C*w*g),W=new Float32Array(P*w*g),K=new Float32Array(O*w*g);for(let H=0;H<g;H++){let J=H%3*2/3-1,ne=H>2?0:-1,_e=[J,ne,0,J+2/3,ne,0,J+2/3,ne+1,0,J,ne,0,J+2/3,ne+1,0,J,ne+1,0];X.set(_e,C*w*H),W.set(v,P*w*H);let Pe=[H,H,H,H,H,H];K.set(Pe,O*w*H)}let ce=new bt;ce.setAttribute("position",new Mt(X,C)),ce.setAttribute("uv",new Mt(W,P)),ce.setAttribute("faceIndex",new Mt(K,O)),o.push(ce),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Ga),h=new U(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Ga,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:oh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,r){let a=new mn(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Cd),l.toneMapping=Ji,l.autoClear=!1;let p=new $t({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),u=new at(new Gn,p),f=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,f=!0):(p.color.copy(Cd),f=!0);for(let M=0;M<6;M++){let m=M%3;m===0?(a.up.set(0,s[M],0),a.lookAt(o[M],0,0)):m===1?(a.up.set(0,0,s[M]),a.lookAt(0,o[M],0)):(a.up.set(0,s[M],0),a.lookAt(0,0,o[M]));let x=this._cubeSize;Js(r,m*x,M>2?x:0,x,x),l.setRenderTarget(r),f&&l.render(u,a),l.render(e,a)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===aa||e.mapping===sa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new at(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Js(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Pd[(r-1)%Pd.length];this._blur(e,r-1,r,a,s)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new at(this._lodPlanes[r],c),p=c.uniforms,u=this._sizeLods[n]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,y=a/f,M=isFinite(a)?1+Math.floor(3*y):Ga;M>Ga&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to 20`);let m=[],x=0;for(let w=0;w<Ga;++w){let C=w/y,P=Math.exp(-C*C/2);m.push(P),w===0?x+=P:w<M&&(x+=2*P)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=m,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=f,p.mipInt.value=v-n;let g=this._sizeLods[r];Js(t,3*g*(r>v-4?r-v+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Hl)}};function Ld(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Id(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ud(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function Hp(i){let e=new WeakMap,t=null;function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===nc||a===ic,o=a===aa||a===sa;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return t===null&&(t=new ma(i)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(s&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let u=0;u<p;u++)c[u]!==void 0&&h++;return h===p})(l)){t===null&&(t=new ma(i));let c=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",n),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function kp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Gp(i,e,t,n){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let u=c.morphAttributes[p];for(let f=0,y=u.length;f<y;f++)e.remove(u[f])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,u=0;if(h!==null){let M=h.array;u=h.version;for(let m=0,x=M.length;m<x;m+=3){let v=M[m+0],g=M[m+1],w=M[m+2];c.push(v,g,g,w,w,v)}}else{if(p===void 0)return;{let M=p.array;u=p.version;for(let m=0,x=M.length/3-1;m<x;m+=3){let v=m+0,g=m+1,w=m+2;c.push(v,g,g,w,w,v)}}}let f=new(Ru(c)?wo:To)(c,1);f.version=u;let y=a.get(l);y&&e.remove(y),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let u=h[p];for(let f=0,y=u.length;f<y;f++)e.update(u[f],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Vp(i,e,t,n){let r=n.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){i.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,u;if(r)p=i,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{p.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,a,1)}}}function Wp(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Xp(i,e){return i[0]-e[0]}function jp(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Yp(i,e,t){let n={},r=new Float32Array(8),a=new WeakMap,s=new Ot,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,y=a.get(c);if(y===void 0||y.count!==f){let J=function(){ce.dispose(),a.delete(c),c.removeEventListener("dispose",J)};y!==void 0&&y.texture.dispose();let x=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],P=c.morphAttributes.color||[],O=0;x===!0&&(O=1),v===!0&&(O=2),g===!0&&(O=3);let X=c.attributes.position.count*O,W=1;X>e.maxTextureSize&&(W=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);let K=new Float32Array(X*W*4*f),ce=new xo(K,X,W,f);ce.type=qi,ce.needsUpdate=!0;let H=4*O;for(let ne=0;ne<f;ne++){let _e=w[ne],Pe=C[ne],ue=P[ne],he=X*W*4*ne;for(let me=0;me<_e.count;me++){let $=me*H;x===!0&&(s.fromBufferAttribute(_e,me),K[he+$+0]=s.x,K[he+$+1]=s.y,K[he+$+2]=s.z,K[he+$+3]=0),v===!0&&(s.fromBufferAttribute(Pe,me),K[he+$+4]=s.x,K[he+$+5]=s.y,K[he+$+6]=s.z,K[he+$+7]=0),g===!0&&(s.fromBufferAttribute(ue,me),K[he+$+8]=s.x,K[he+$+9]=s.y,K[he+$+10]=s.z,K[he+$+11]=ue.itemSize===4?s.w:1)}}y={count:f,texture:ce,size:new Se(X,W)},a.set(c,y),c.addEventListener("dispose",J)}let M=0;for(let x=0;x<p.length;x++)M+=p[x];let m=c.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",p),h.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let u=p===void 0?0:p.length,f=n[c.id];if(f===void 0||f.length!==u){f=[];for(let v=0;v<u;v++)f[v]=[v,0];n[c.id]=f}for(let v=0;v<u;v++){let g=f[v];g[0]=v,g[1]=p[v]}f.sort(jp);for(let v=0;v<8;v++)v<u&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Xp);let y=c.morphAttributes.position,M=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let g=o[v],w=g[0],C=g[1];w!==Number.MAX_SAFE_INTEGER&&C?(y&&c.getAttribute("morphTarget"+v)!==y[w]&&c.setAttribute("morphTarget"+v,y[w]),M&&c.getAttribute("morphNormal"+v)!==M[w]&&c.setAttribute("morphNormal"+v,M[w]),r[v]=C,m+=C):(y&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),M&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),r[v]=0)}let x=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}}}function qp(i,e,t,n){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Ro=class extends In{constructor(e,t,n,r,a,s,o,l,c,h){if((h=h!==void 0?h:vr)!==vr&&h!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=Yi),n===void 0&&h===la&&(n=gr),super(null,r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Iu=new In,Uu=new Ro(1,1);Uu.compareFunction=515;var Du=new xo,Nu=new hc,Ou=new Ao,Dd=[],Nd=[],Od=new Float32Array(16),Bd=new Float32Array(9),Fd=new Float32Array(4);function Ta(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Dd[r];if(a===void 0&&(a=new Float32Array(r),Dd[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Qp(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function $p(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(an(t,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),sn(t,n)}}function ef(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(an(t,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),sn(t,n)}}function tf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(an(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),sn(t,n)}}function nf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function af(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function sf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function of(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function cf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function hf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function df(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a=this.type===i.SAMPLER_2D_SHADOW?Uu:Iu;t.setTexture2D(e||a,r)}function uf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Nu,r)}function pf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ou,r)}function ff(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Du,r)}function mf(i,e){i.uniform1fv(this.addr,e)}function gf(i,e){let t=Ta(e,this.size,2);i.uniform2fv(this.addr,t)}function vf(i,e){let t=Ta(e,this.size,3);i.uniform3fv(this.addr,t)}function yf(i,e){let t=Ta(e,this.size,4);i.uniform4fv(this.addr,t)}function _f(i,e){let t=Ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mf(i,e){let t=Ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bf(i,e){let t=Ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xf(i,e){i.uniform1iv(this.addr,e)}function Sf(i,e){i.uniform2iv(this.addr,e)}function Ef(i,e){i.uniform3iv(this.addr,e)}function Tf(i,e){i.uniform4iv(this.addr,e)}function wf(i,e){i.uniform1uiv(this.addr,e)}function Af(i,e){i.uniform2uiv(this.addr,e)}function Rf(i,e){i.uniform3uiv(this.addr,e)}function Cf(i,e){i.uniform4uiv(this.addr,e)}function Pf(i,e,t){let n=this.cache,r=e.length,a=jo(t,r);an(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Iu,a[s])}function Lf(i,e,t){let n=this.cache,r=e.length,a=jo(t,r);an(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Nu,a[s])}function If(i,e,t){let n=this.cache,r=e.length,a=jo(t,r);an(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Ou,a[s])}function Uf(i,e,t){let n=this.cache,r=e.length,a=jo(t,r);an(n,a)||(i.uniform1iv(this.addr,a),sn(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Du,a[s])}var pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Zp;case 35664:return Jp;case 35665:return Kp;case 35666:return Qp;case 35674:return $p;case 35675:return ef;case 35676:return tf;case 5124:case 35670:return nf;case 35667:case 35671:return rf;case 35668:case 35672:return af;case 35669:case 35673:return sf;case 5125:return of;case 36294:return lf;case 36295:return cf;case 36296:return hf;case 35678:case 36198:case 36298:case 36306:case 35682:return df;case 35679:case 36299:case 36307:return uf;case 35680:case 36300:case 36308:case 36293:return pf;case 36289:case 36303:case 36311:case 36292:return ff}})(t.type)}},fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return mf;case 35664:return gf;case 35665:return vf;case 35666:return yf;case 35674:return _f;case 35675:return Mf;case 35676:return bf;case 5124:case 35670:return xf;case 35667:case 35671:return Sf;case 35668:case 35672:return Ef;case 35669:case 35673:return Tf;case 5125:return wf;case 36294:return Af;case 36295:return Rf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return Lf;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Uf}})(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function Df(i,e,t){let n=i.name,r=n.length;for(Wl.lastIndex=0;;){let a=Wl.exec(n),s=Wl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){zd(t,c===void 0?new pc(o,i,e):new fc(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new mc(o),zd(t,h)),t=h}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r);Df(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nf=37297,Of=0;function kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let f=p;f<u;f++){let y=f+1;h.push(`${y===l?">":" "} ${y}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(e),s)}return r}function Bf(i,e){let t=(function(n){let r=Ft.getPrimaries(Ft.workingColorSpace),a=Ft.getPrimaries(n),s;switch(r===a?s="":r===go&&a===mo?s="LinearDisplayP3ToLinearSRGB":r===mo&&a===go&&(s="LinearSRGBToLinearDisplayP3"),n){case Oi:case Xo:return[s,"LinearTransferOETF"];case Vt:case sh:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[s,"LinearTransferOETF"]}})(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ff(i,e){let t;switch(e){case hp:t="Linear";break;case rh:t="Reinhard";break;case dp:t="OptimizedCineon";break;case up:t="ACESFilmic";break;case fp:t="AgX";break;case pp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Zr(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zf=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(zf,kf)}var Hf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kf(i,e){let t=dt[e];if(t===void 0){let n=Hf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return gc(t)}var Gf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(Gf,Vf)}function Vf(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Xd(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wf(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(H){let J="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===gu?J="SHADOWMAP_TYPE_PCF":H.shadowMapType===op?J="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===Ui&&(J="SHADOWMAP_TYPE_VSM"),J})(t),c=(function(H){let J="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case aa:case sa:J="ENVMAP_TYPE_CUBE";break;case Wo:J="ENVMAP_TYPE_CUBE_UV"}return J})(t),h=(function(H){let J="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===sa&&(J="ENVMAP_MODE_REFRACTION"),J})(t),p=(function(H){let J="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case yu:J="ENVMAP_BLENDING_MULTIPLY";break;case lp:J="ENVMAP_BLENDING_MIX";break;case cp:J="ENVMAP_BLENDING_ADD"}return J})(t),u=(function(H){let J=H.envMapCubeUVHeight;if(J===null)return null;let ne=Math.log2(J)-2,_e=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,ne),112)),texelHeight:_e,maxMip:ne}})(t),f=t.isWebGL2?"":(function(H){return[H.extensionDerivatives||H.envMapCubeUVHeight||H.bumpMap||H.normalMapTangentSpace||H.clearcoatNormalMap||H.flatShading||H.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(H.extensionFragDepth||H.logarithmicDepthBuffer)&&H.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",H.extensionDrawBuffers&&H.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(H.extensionShaderTextureLOD||H.envMap||H.transmission)&&H.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zr).join(`
`)})(t),y=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zr).join(`
`)})(t),M=(function(H){let J=[];for(let ne in H){let _e=H[ne];_e!==!1&&J.push("#define "+ne+" "+_e)}return J.join(`
`)})(a),m=r.createProgram(),x,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Zr).join(`
`),x.length>0&&(x+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Zr).join(`
`),v.length>0&&(v+=`
`)):(x=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),v=[f,Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Ff("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Bf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),s=gc(s),s=Gd(s,t),s=Vd(s,t),o=gc(o),o=Gd(o,t),o=Vd(o,t),s=Wd(s),o=Wd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=g+x+s,C=g+v+o,P=Hd(r,r.VERTEX_SHADER,w),O=Hd(r,r.FRAGMENT_SHADER,C);function X(H){if(i.debug.checkShaderErrors){let J=r.getProgramInfoLog(m).trim(),ne=r.getShaderInfoLog(P).trim(),_e=r.getShaderInfoLog(O).trim(),Pe=!0,ue=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,P,O);else{let he=kd(r,P,"vertex"),me=kd(r,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+he+`
`+me)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):ne!==""&&_e!==""||(ue=!1);ue&&(H.diagnostics={runnable:Pe,programLog:J,vertexShader:{log:ne,prefix:x},fragmentShader:{log:_e,prefix:v}})}r.deleteShader(P),r.deleteShader(O),W=new ra(r,m),K=(function(J,ne){let _e={},Pe=J.getProgramParameter(ne,J.ACTIVE_ATTRIBUTES);for(let ue=0;ue<Pe;ue++){let he=J.getActiveAttrib(ne,ue),me=he.name,$=1;he.type===J.FLOAT_MAT2&&($=2),he.type===J.FLOAT_MAT3&&($=3),he.type===J.FLOAT_MAT4&&($=4),_e[me]={type:he.type,location:J.getAttribLocation(ne,me),locationSize:$}}return _e})(r,m)}let W,K;r.attachShader(m,P),r.attachShader(m,O),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return W===void 0&&X(this),W},this.getAttributes=function(){return K===void 0&&X(this),K};let ce=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ce===!1&&(ce=r.getProgramParameter(m,Nf)),ce},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Of++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=O,this}var Xf=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}},yc=class{constructor(e){this.id=Xf++,this.code=e,this.usedTimes=0}};function jf(i,e,t,n,r,a,s){let o=new Eo,l=new vc,c=[],h=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,x,v,g,w){let C=g.fog,P=w.geometry,O=m.isMeshStandardMaterial?g.environment:null,X=(m.isMeshStandardMaterial?t:e).get(m.envMap||O),W=X&&X.mapping===Wo?X.image.height:null,K=y[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let ce=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=ce!==void 0?ce.length:0,J,ne,_e,Pe,ue=0;if(P.morphAttributes.position!==void 0&&(ue=1),P.morphAttributes.normal!==void 0&&(ue=2),P.morphAttributes.color!==void 0&&(ue=3),K){let on=fi[K];J=on.vertexShader,ne=on.fragmentShader}else J=m.vertexShader,ne=m.fragmentShader,l.update(m),_e=l.getVertexShaderID(m),Pe=l.getFragmentShaderID(m);let he=i.getRenderTarget(),me=w.isInstancedMesh===!0,$=w.isBatchedMesh===!0,oe=!!m.map,Re=!!m.matcap,D=!!X,R=!!m.aoMap,V=!!m.lightMap,ee=!!m.bumpMap,G=!!m.normalMap,ie=!!m.displacementMap,j=!!m.emissiveMap,q=!!m.metalnessMap,te=!!m.roughnessMap,ge=m.anisotropy>0,ve=m.clearcoat>0,A=m.iridescence>0,se=m.sheen>0,Q=m.transmission>0,Z=ge&&!!m.anisotropyMap,fe=ve&&!!m.clearcoatMap,Ae=ve&&!!m.clearcoatNormalMap,Ie=ve&&!!m.clearcoatRoughnessMap,Ge=A&&!!m.iridescenceMap,Je=A&&!!m.iridescenceThicknessMap,Ve=se&&!!m.sheenColorMap,We=se&&!!m.sheenRoughnessMap,lt=!!m.specularMap,Zt=!!m.specularColorMap,Ke=!!m.specularIntensityMap,wt=Q&&!!m.transmissionMap,pt=Q&&!!m.thicknessMap,Er=!!m.gradientMap,hi=!!m.alphaMap,Mi=m.alphaTest>0,Cn=!!m.alphaHash,gn=!!m.extensions,He=!!P.attributes.uv1,pe=!!P.attributes.uv2,tr=!!P.attributes.uv3,Dn=Ji;return m.toneMapped&&(he!==null&&he.isXRRenderTarget!==!0||(Dn=i.toneMapping)),{isWebGL2:h,shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:J,fragmentShader:ne,defines:m.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:$,instancing:me,instancingColor:me&&w.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Oi,map:oe,matcap:Re,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:W,aoMap:R,lightMap:V,bumpMap:ee,normalMap:G,displacementMap:u&&ie,emissiveMap:j,normalMapObjectSpace:G&&m.normalMapType===1,normalMapTangentSpace:G&&m.normalMapType===0,metalnessMap:q,roughnessMap:te,anisotropy:ge,anisotropyMap:Z,clearcoat:ve,clearcoatMap:fe,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Ie,iridescence:A,iridescenceMap:Ge,iridescenceThicknessMap:Je,sheen:se,sheenColorMap:Ve,sheenRoughnessMap:We,specularMap:lt,specularColorMap:Zt,specularIntensityMap:Ke,transmission:Q,transmissionMap:wt,thicknessMap:pt,gradientMap:Er,opaque:m.transparent===!1&&m.blending===1,alphaMap:hi,alphaTest:Mi,alphaHash:Cn,combine:m.combine,mapUv:oe&&M(m.map.channel),aoMapUv:R&&M(m.aoMap.channel),lightMapUv:V&&M(m.lightMap.channel),bumpMapUv:ee&&M(m.bumpMap.channel),normalMapUv:G&&M(m.normalMap.channel),displacementMapUv:ie&&M(m.displacementMap.channel),emissiveMapUv:j&&M(m.emissiveMap.channel),metalnessMapUv:q&&M(m.metalnessMap.channel),roughnessMapUv:te&&M(m.roughnessMap.channel),anisotropyMapUv:Z&&M(m.anisotropyMap.channel),clearcoatMapUv:fe&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:We&&M(m.sheenRoughnessMap.channel),specularMapUv:lt&&M(m.specularMap.channel),specularColorMapUv:Zt&&M(m.specularColorMap.channel),specularIntensityMapUv:Ke&&M(m.specularIntensityMap.channel),transmissionMapUv:wt&&M(m.transmissionMap.channel),thicknessMapUv:pt&&M(m.thicknessMap.channel),alphaMapUv:hi&&M(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(G||ge),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:pe,vertexUv3s:tr,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(oe||hi),fog:!!C,useFog:m.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:w.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ue,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dn,useLegacyLights:i._useLegacyLights,decodeVideoTexture:oe&&m.map.isVideoTexture===!0&&Ft.getTransfer(m.map.colorSpace)===kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Mn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:gn&&m.extensions.derivatives===!0,extensionFragDepth:gn&&m.extensions.fragDepth===!0,extensionDrawBuffers:gn&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:gn&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gn&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)x.push(v),x.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)})(x,m),(function(v,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(x,m),x.push(i.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=y[m.type],v;if(x){let g=fi[x];v=Ea.clone(g.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,x){let v;for(let g=0,w=c.length;g<w;g++){let C=c[g];if(C.cacheKey===x){v=C,++v.usedTimes;break}}return v===void 0&&(v=new Wf(i,x,m,a),c.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let x=c.indexOf(m);c[x]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Yf(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yd(){let i=[],e=0,t=[],n=[],r=[];function a(s,o,l,c,h,p){let u=i[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:p},i[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?n.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?n.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=i.length;s<o;s++){let l=i[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||qf),n.length>1&&n.sort(o||jd),r.length>1&&r.sort(o||jd)}}}function Zf(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Yd,i.set(e,[r])):t>=n.length?(r=new Yd,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function Jf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ye};break;case"SpotLight":t={position:new U,direction:new U,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new U,halfWidth:new U,halfHeight:new U}}return i[e.id]=t,t}}}var Kf=0;function Qf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $f(i,e){let t=new Jf,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new U);let a=new U,s=new _t,o=new _t;return{setup:function(l,c){let h=0,p=0,u=0;for(let K=0;K<9;K++)r.probe[K].set(0,0,0);let f=0,y=0,M=0,m=0,x=0,v=0,g=0,w=0,C=0,P=0,O=0;l.sort(Qf);let X=c===!0?Math.PI:1;for(let K=0,ce=l.length;K<ce;K++){let H=l[K],J=H.color,ne=H.intensity,_e=H.distance,Pe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)h+=J.r*ne*X,p+=J.g*ne*X,u+=J.b*ne*X;else if(H.isLightProbe){for(let ue=0;ue<9;ue++)r.probe[ue].addScaledVector(H.sh.coefficients[ue],ne);O++}else if(H.isDirectionalLight){let ue=t.get(H);if(ue.color.copy(H.color).multiplyScalar(H.intensity*X),H.castShadow){let he=H.shadow,me=n.get(H);me.shadowBias=he.bias,me.shadowNormalBias=he.normalBias,me.shadowRadius=he.radius,me.shadowMapSize=he.mapSize,r.directionalShadow[f]=me,r.directionalShadowMap[f]=Pe,r.directionalShadowMatrix[f]=H.shadow.matrix,v++}r.directional[f]=ue,f++}else if(H.isSpotLight){let ue=t.get(H);ue.position.setFromMatrixPosition(H.matrixWorld),ue.color.copy(J).multiplyScalar(ne*X),ue.distance=_e,ue.coneCos=Math.cos(H.angle),ue.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ue.decay=H.decay,r.spot[M]=ue;let he=H.shadow;if(H.map&&(r.spotLightMap[C]=H.map,C++,he.updateMatrices(H),H.castShadow&&P++),r.spotLightMatrix[M]=he.matrix,H.castShadow){let me=n.get(H);me.shadowBias=he.bias,me.shadowNormalBias=he.normalBias,me.shadowRadius=he.radius,me.shadowMapSize=he.mapSize,r.spotShadow[M]=me,r.spotShadowMap[M]=Pe,w++}M++}else if(H.isRectAreaLight){let ue=t.get(H);ue.color.copy(J).multiplyScalar(ne),ue.halfWidth.set(.5*H.width,0,0),ue.halfHeight.set(0,.5*H.height,0),r.rectArea[m]=ue,m++}else if(H.isPointLight){let ue=t.get(H);if(ue.color.copy(H.color).multiplyScalar(H.intensity*X),ue.distance=H.distance,ue.decay=H.decay,H.castShadow){let he=H.shadow,me=n.get(H);me.shadowBias=he.bias,me.shadowNormalBias=he.normalBias,me.shadowRadius=he.radius,me.shadowMapSize=he.mapSize,me.shadowCameraNear=he.camera.near,me.shadowCameraFar=he.camera.far,r.pointShadow[y]=me,r.pointShadowMap[y]=Pe,r.pointShadowMatrix[y]=H.shadow.matrix,g++}r.point[y]=ue,y++}else if(H.isHemisphereLight){let ue=t.get(H);ue.skyColor.copy(H.color).multiplyScalar(ne*X),ue.groundColor.copy(H.groundColor).multiplyScalar(ne*X),r.hemi[x]=ue,x++}}m>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=u;let W=r.hash;W.directionalLength===f&&W.pointLength===y&&W.spotLength===M&&W.rectAreaLength===m&&W.hemiLength===x&&W.numDirectionalShadows===v&&W.numPointShadows===g&&W.numSpotShadows===w&&W.numSpotMaps===C&&W.numLightProbes===O||(r.directional.length=f,r.spot.length=M,r.rectArea.length=m,r.point.length=y,r.hemi.length=x,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=w+C-P,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=O,W.directionalLength=f,W.pointLength=y,W.spotLength=M,W.rectAreaLength=m,W.hemiLength=x,W.numDirectionalShadows=v,W.numPointShadows=g,W.numSpotShadows=w,W.numSpotMaps=C,W.numLightProbes=O,r.version=Kf++)},setupView:function(l,c){let h=0,p=0,u=0,f=0,y=0,M=c.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let v=l[m];if(v.isDirectionalLight){let g=r.directional[h];g.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(M),h++}else if(v.isSpotLight){let g=r.spot[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(M),g.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(M),u++}else if(v.isRectAreaLight){let g=r.rectArea[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(M),o.identity(),s.copy(v.matrixWorld),s.premultiply(M),o.extractRotation(s),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){let g=r.point[p];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(M),p++}else if(v.isHemisphereLight){let g=r.hemi[y];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(M),y++}}},state:r}}function qd(i,e){let t=new $f(i,e),n=[],r=[];return{init:function(){n.length=0,r.length=0},state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:function(a){t.setup(n,a)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){r.push(a)}}}function em(i,e){let t=new WeakMap;return{get:function(n,r=0){let a=t.get(n),s;return a===void 0?(s=new qd(i,e),t.set(n,[s])):r>=a.length?(s=new qd(i,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var _c=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mc=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tm(i,e,t){let n=new pa,r=new Se,a=new Se,s=new Ot,o=new _c({depthPacking:3201}),l=new Mc,c={},h=t.maxTextureSize,p={[Qi]:Mn,[Mn]:Qi,2:2},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new bt;y.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new at(y,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let x=this.type;function v(P,O){let X=e.update(M);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Rn(r.x,r.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(O,null,X,u,M,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(O,null,X,f,M,null)}function g(P,O,X,W){let K=null,ce=X.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(ce!==void 0)K=ce;else if(K=X.isPointLight===!0?l:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let H=K.uuid,J=O.uuid,ne=c[H];ne===void 0&&(ne={},c[H]=ne);let _e=ne[J];_e===void 0&&(_e=K.clone(),ne[J]=_e,O.addEventListener("dispose",C)),K=_e}return K.visible=O.visible,K.wireframe=O.wireframe,K.side=W===Ui?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:p[O.side],K.alphaMap=O.alphaMap,K.alphaTest=O.alphaTest,K.map=O.map,K.clipShadows=O.clipShadows,K.clippingPlanes=O.clippingPlanes,K.clipIntersection=O.clipIntersection,K.displacementMap=O.displacementMap,K.displacementScale=O.displacementScale,K.displacementBias=O.displacementBias,K.wireframeLinewidth=O.wireframeLinewidth,K.linewidth=O.linewidth,X.isPointLight===!0&&K.isMeshDistanceMaterial===!0&&(i.properties.get(K).light=X),K}function w(P,O,X,W,K){if(P.visible===!1)return;if(P.layers.test(O.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&K===Ui)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld);let H=e.update(P),J=P.material;if(Array.isArray(J)){let ne=H.groups;for(let _e=0,Pe=ne.length;_e<Pe;_e++){let ue=ne[_e],he=J[ue.materialIndex];if(he&&he.visible){let me=g(P,he,W,K);P.onBeforeShadow(i,P,O,X,H,me,ue),i.renderBufferDirect(X,null,H,me,P,ue),P.onAfterShadow(i,P,O,X,H,me,ue)}}}else if(J.visible){let ne=g(P,J,W,K);P.onBeforeShadow(i,P,O,X,H,ne,null),i.renderBufferDirect(X,null,H,ne,P,null),P.onAfterShadow(i,P,O,X,H,ne,null)}}let ce=P.children;for(let H=0,J=ce.length;H<J;H++)w(ce[H],O,X,W,K)}function C(P){P.target.removeEventListener("dispose",C);for(let O in c){let X=c[O],W=P.target.uuid;W in X&&(X[W].dispose(),delete X[W])}}this.render=function(P,O,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let W=i.getRenderTarget(),K=i.getActiveCubeFace(),ce=i.getActiveMipmapLevel(),H=i.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let J=x!==Ui&&this.type===Ui,ne=x===Ui&&this.type!==Ui;for(let _e=0,Pe=P.length;_e<Pe;_e++){let ue=P[_e],he=ue.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;r.copy(he.mapSize);let me=he.getFrameExtents();if(r.multiply(me),a.copy(he.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/me.x),r.x=a.x*me.x,he.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/me.y),r.y=a.y*me.y,he.mapSize.y=a.y)),he.map===null||J===!0||ne===!0){let oe=this.type!==Ui?{minFilter:An,magFilter:An}:{};he.map!==null&&he.map.dispose(),he.map=new Rn(r.x,r.y,oe),he.map.texture.name=ue.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let $=he.getViewportCount();for(let oe=0;oe<$;oe++){let Re=he.getViewport(oe);s.set(a.x*Re.x,a.y*Re.y,a.x*Re.z,a.y*Re.w),H.viewport(s),he.updateMatrices(ue,oe),n=he.getFrustum(),w(O,X,he.camera,ue,this.type)}he.isPointLightShadow!==!0&&this.type===Ui&&v(he,X),he.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(W,K,ce)}}function nm(i,e,t){let n=t.isWebGL2,r=new function(){let A=!1,se=new Ot,Q=null,Z=new Ot(0,0,0,0);return{setMask:function(fe){Q===fe||A||(i.colorMask(fe,fe,fe,fe),Q=fe)},setLocked:function(fe){A=fe},setClear:function(fe,Ae,Ie,Ge,Je){Je===!0&&(fe*=Ge,Ae*=Ge,Ie*=Ge),se.set(fe,Ae,Ie,Ge),Z.equals(se)===!1&&(i.clearColor(fe,Ae,Ie,Ge),Z.copy(se))},reset:function(){A=!1,Q=null,Z.set(-1,0,0,0)}}},a=new function(){let A=!1,se=null,Q=null,Z=null;return{setTest:function(fe){fe?ee(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(fe){se===fe||A||(i.depthMask(fe),se=fe)},setFunc:function(fe){if(Q!==fe){switch(fe){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}Q=fe}},setLocked:function(fe){A=fe},setClear:function(fe){Z!==fe&&(i.clearDepth(fe),Z=fe)},reset:function(){A=!1,se=null,Q=null,Z=null}}},s=new function(){let A=!1,se=null,Q=null,Z=null,fe=null,Ae=null,Ie=null,Ge=null,Je=null;return{setTest:function(Ve){A||(Ve?ee(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Ve){se===Ve||A||(i.stencilMask(Ve),se=Ve)},setFunc:function(Ve,We,lt){Q===Ve&&Z===We&&fe===lt||(i.stencilFunc(Ve,We,lt),Q=Ve,Z=We,fe=lt)},setOp:function(Ve,We,lt){Ae===Ve&&Ie===We&&Ge===lt||(i.stencilOp(Ve,We,lt),Ae=Ve,Ie=We,Ge=lt)},setLocked:function(Ve){A=Ve},setClear:function(Ve){Je!==Ve&&(i.clearStencil(Ve),Je=Ve)},reset:function(){A=!1,se=null,Q=null,Z=null,fe=null,Ae=null,Ie=null,Ge=null,Je=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,u=[],f=null,y=!1,M=null,m=null,x=null,v=null,g=null,w=null,C=null,P=new Ye(0,0,0),O=0,X=!1,W=null,K=null,ce=null,H=null,J=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_e=!1,Pe=0,ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(Pe=parseFloat(/^WebGL (\d)/.exec(ue)[1]),_e=Pe>=1):ue.indexOf("OpenGL ES")!==-1&&(Pe=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),_e=Pe>=2);let he=null,me={},$=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Re=new Ot().fromArray($),D=new Ot().fromArray(oe);function R(A,se,Q,Z){let fe=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(A,Ae),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Q;Ie++)!n||A!==i.TEXTURE_3D&&A!==i.TEXTURE_2D_ARRAY?i.texImage2D(se+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage3D(se,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Ae}let V={};function ee(A){c[A]!==!0&&(i.enable(A),c[A]=!0)}function G(A){c[A]!==!1&&(i.disable(A),c[A]=!1)}V[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(V[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ee(i.DEPTH_TEST),a.setFunc(3),te(!1),ge(1),ee(i.CULL_FACE),q(0);let ie={[ur]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)ie[103]=i.MIN,ie[104]=i.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(ie[103]=A.MIN_EXT,ie[104]=A.MAX_EXT)}let j={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[ec]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function q(A,se,Q,Z,fe,Ae,Ie,Ge,Je,Ve){if(A!==0){if(y===!1&&(ee(i.BLEND),y=!0),A===5)fe=fe||se,Ae=Ae||Q,Ie=Ie||Z,se===m&&fe===g||(i.blendEquationSeparate(ie[se],ie[fe]),m=se,g=fe),Q===x&&Z===v&&Ae===w&&Ie===C||(i.blendFuncSeparate(j[Q],j[Z],j[Ae],j[Ie]),x=Q,v=Z,w=Ae,C=Ie),Ge.equals(P)!==!1&&Je===O||(i.blendColor(Ge.r,Ge.g,Ge.b,Je),P.copy(Ge),O=Je),M=A,X=!1;else if(A!==M||Ve!==X){if(m===ur&&g===ur||(i.blendEquation(i.FUNC_ADD),m=ur,g=ur),Ve)switch(A){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}x=null,v=null,w=null,C=null,P.set(0,0,0),O=0,M=A,X=Ve}}else y===!0&&(G(i.BLEND),y=!1)}function te(A){W!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),W=A)}function ge(A){A!==0?(ee(i.CULL_FACE),A!==K&&(A===1?i.cullFace(i.BACK):A===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),K=A}function ve(A,se,Q){A?(ee(i.POLYGON_OFFSET_FILL),H===se&&J===Q||(i.polygonOffset(se,Q),H=se,J=Q)):G(i.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:ee,disable:G,bindFramebuffer:function(A,se){return h[A]!==se&&(i.bindFramebuffer(A,se),h[A]=se,n&&(A===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),A===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se)),!0)},drawBuffers:function(A,se){let Q=u,Z=!1;if(A)if(Q=p.get(se),Q===void 0&&(Q=[],p.set(se,Q)),A.isWebGLMultipleRenderTargets){let fe=A.texture;if(Q.length!==fe.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ie=fe.length;Ae<Ie;Ae++)Q[Ae]=i.COLOR_ATTACHMENT0+Ae;Q.length=fe.length,Z=!0}}else Q[0]!==i.COLOR_ATTACHMENT0&&(Q[0]=i.COLOR_ATTACHMENT0,Z=!0);else Q[0]!==i.BACK&&(Q[0]=i.BACK,Z=!0);Z&&(t.isWebGL2?i.drawBuffers(Q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q))},useProgram:function(A){return f!==A&&(i.useProgram(A),f=A,!0)},setBlending:q,setMaterial:function(A,se){A.side===2?G(i.CULL_FACE):ee(i.CULL_FACE);let Q=A.side===Mn;se&&(Q=!Q),te(Q),A.blending===1&&A.transparent===!1?q(0):q(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let Z=A.stencilWrite;s.setTest(Z),Z&&(s.setMask(A.stencilWriteMask),s.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),s.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ve(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:te,setCullFace:ge,setLineWidth:function(A){A!==ce&&(_e&&i.lineWidth(A),ce=A)},setPolygonOffset:ve,setScissorTest:function(A){A?ee(i.SCISSOR_TEST):G(i.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=i.TEXTURE0+ne-1),he!==A&&(i.activeTexture(A),he=A)},bindTexture:function(A,se,Q){Q===void 0&&(Q=he===null?i.TEXTURE0+ne-1:he);let Z=me[Q];Z===void 0&&(Z={type:void 0,texture:void 0},me[Q]=Z),Z.type===A&&Z.texture===se||(he!==Q&&(i.activeTexture(Q),he=Q),i.bindTexture(A,se||V[A]),Z.type=A,Z.texture=se)},unbindTexture:function(){let A=me[he];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,se){let Q=l.get(se);Q===void 0&&(Q=new WeakMap,l.set(se,Q));let Z=Q.get(A);Z===void 0&&(Z=i.getUniformBlockIndex(se,A.name),Q.set(A,Z))},uniformBlockBinding:function(A,se){let Q=l.get(se).get(A);o.get(se)!==Q&&(i.uniformBlockBinding(se,Q,A.__bindingPointIndex),o.set(se,Q))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){Re.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),Re.copy(A))},viewport:function(A){D.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),D.copy(A))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},he=null,me={},h={},p=new WeakMap,u=[],f=null,y=!1,M=null,m=null,x=null,v=null,g=null,w=null,C=null,P=new Ye(0,0,0),O=0,X=!1,W=null,K=null,ce=null,H=null,J=null,Re.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),s.reset()}}}function im(i,e,t,n,r,a,s){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,R){return f?new OffscreenCanvas(D,R):_o("canvas")}function M(D,R,V,ee){let G=1;if((D.width>ee||D.height>ee)&&(G=ee/Math.max(D.width,D.height)),G<1||R===!0){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let ie=R?yo:Math.floor,j=ie(G*D.width),q=ie(G*D.height);p===void 0&&(p=y(j,q));let te=V?y(j,q):p;return te.width=j,te.height=q,te.getContext("2d").drawImage(D,0,0,j,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+j+"x"+q+")."),te}return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D}return D}function m(D){return lc(D.width)&&lc(D.height)}function x(D,R){return D.generateMipmaps&&R&&D.minFilter!==An&&D.minFilter!==Hn}function v(D){i.generateMipmap(D)}function g(D,R,V,ee,G=!1){if(o===!1)return R;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ie=R;if(R===i.RED&&(V===i.FLOAT&&(ie=i.R32F),V===i.HALF_FLOAT&&(ie=i.R16F),V===i.UNSIGNED_BYTE&&(ie=i.R8)),R===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ie=i.R8UI),V===i.UNSIGNED_SHORT&&(ie=i.R16UI),V===i.UNSIGNED_INT&&(ie=i.R32UI),V===i.BYTE&&(ie=i.R8I),V===i.SHORT&&(ie=i.R16I),V===i.INT&&(ie=i.R32I)),R===i.RG&&(V===i.FLOAT&&(ie=i.RG32F),V===i.HALF_FLOAT&&(ie=i.RG16F),V===i.UNSIGNED_BYTE&&(ie=i.RG8)),R===i.RGBA){let j=G?fo:Ft.getTransfer(ee);V===i.FLOAT&&(ie=i.RGBA32F),V===i.HALF_FLOAT&&(ie=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ie=j===kt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return ie!==i.R16F&&ie!==i.R32F&&ie!==i.RG16F&&ie!==i.RG32F&&ie!==i.RGBA16F&&ie!==i.RGBA32F||e.get("EXT_color_buffer_float"),ie}function w(D,R,V){return x(D,V)===!0||D.isFramebufferTexture&&D.minFilter!==An&&D.minFilter!==Hn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function C(D){return D===An||D===Nh||D===gl?i.NEAREST:i.LINEAR}function P(D){let R=D.target;R.removeEventListener("dispose",P),(function(V){let ee=n.get(V);if(ee.__webglInit===void 0)return;let G=V.source,ie=u.get(G);if(ie){let j=ie[ee.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(V),Object.keys(ie).length===0&&u.delete(G)}n.remove(V)})(R),R.isVideoTexture&&h.delete(R)}function O(D){let R=D.target;R.removeEventListener("dispose",O),(function(V){let ee=V.texture,G=n.get(V),ie=n.get(ee);if(ie.__webglTexture!==void 0&&(i.deleteTexture(ie.__webglTexture),s.memory.textures--),V.depthTexture&&V.depthTexture.dispose(),V.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(G.__webglFramebuffer[j]))for(let q=0;q<G.__webglFramebuffer[j].length;q++)i.deleteFramebuffer(G.__webglFramebuffer[j][q]);else i.deleteFramebuffer(G.__webglFramebuffer[j]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[j])}else{if(Array.isArray(G.__webglFramebuffer))for(let j=0;j<G.__webglFramebuffer.length;j++)i.deleteFramebuffer(G.__webglFramebuffer[j]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let j=0;j<G.__webglColorRenderbuffer.length;j++)G.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[j]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(V.isWebGLMultipleRenderTargets)for(let j=0,q=ee.length;j<q;j++){let te=n.get(ee[j]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),s.memory.textures--),n.remove(ee[j])}n.remove(ee),n.remove(V)})(R)}function X(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let V=D.source;delete u.get(V)[R.__cacheKey],s.memory.textures--}let W=0;function K(D,R){let V=n.get(D);if(D.isVideoTexture&&(function(ee){let G=s.render.frame;h.get(ee)!==G&&(h.set(ee,G),ee.update())})(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){let ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ee.complete!==!1)return void Pe(V,D,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+R)}let ce={[ts]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},H={[An]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[mp]:i.LINEAR_MIPMAP_NEAREST,[oa]:i.LINEAR_MIPMAP_LINEAR},J={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function ne(D,R,V){if(V?(i.texParameteri(D,i.TEXTURE_WRAP_S,ce[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ce[R.wrapT]),D!==i.TEXTURE_3D&&D!==i.TEXTURE_2D_ARRAY||i.texParameteri(D,i.TEXTURE_WRAP_R,ce[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,H[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,H[R.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),D!==i.TEXTURE_3D&&D!==i.TEXTURE_2D_ARRAY||i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),R.wrapS===Ni&&R.wrapT===Ni||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,C(R.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,C(R.minFilter)),R.minFilter!==An&&R.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ee=e.get("EXT_texture_filter_anisotropic");if(R.magFilter===An||R.minFilter!==gl&&R.minFilter!==oa||R.type===qi&&e.has("OES_texture_float_linear")===!1||o===!1&&R.type===ri&&e.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||n.get(R).__currentAnisotropy)&&(i.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy)}}function _e(D,R){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",P));let ee=R.source,G=u.get(ee);G===void 0&&(G={},u.set(ee,G));let ie=(function(j){let q=[];return q.push(j.wrapS),q.push(j.wrapT),q.push(j.wrapR||0),q.push(j.magFilter),q.push(j.minFilter),q.push(j.anisotropy),q.push(j.internalFormat),q.push(j.format),q.push(j.type),q.push(j.generateMipmaps),q.push(j.premultiplyAlpha),q.push(j.flipY),q.push(j.unpackAlignment),q.push(j.colorSpace),q.join()})(R);if(ie!==D.__cacheKey){G[ie]===void 0&&(G[ie]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,V=!0),G[ie].usedTimes++;let j=G[D.__cacheKey];j!==void 0&&(G[D.__cacheKey].usedTimes--,j.usedTimes===0&&X(R)),D.__cacheKey=ie,D.__webglTexture=G[ie].texture}return V}function Pe(D,R,V){let ee=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ee=i.TEXTURE_3D);let G=_e(D,R),ie=R.source;t.bindTexture(ee,D.__webglTexture,i.TEXTURE0+V);let j=n.get(ie);if(ie.version!==j.__version||G===!0){t.activeTexture(i.TEXTURE0+V);let q=Ft.getPrimaries(Ft.workingColorSpace),te=R.colorSpace===gi?null:Ft.getPrimaries(R.colorSpace),ge=R.colorSpace===gi||q===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ve=(function(We){return!o&&(We.wrapS!==Ni||We.wrapT!==Ni||We.minFilter!==An&&We.minFilter!==Hn)})(R)&&m(R.image)===!1,A=M(R.image,ve,!1,r.maxTextureSize);A=Re(R,A);let se=m(A)||o,Q=a.convert(R.format,R.colorSpace),Z,fe=a.convert(R.type),Ae=g(R.internalFormat,Q,fe,R.colorSpace,R.isVideoTexture);ne(ee,R,se);let Ie=R.mipmaps,Ge=o&&R.isVideoTexture!==!0&&Ae!==wu,Je=j.__version===void 0||G===!0,Ve=w(R,A,se);if(R.isDepthTexture)Ae=i.DEPTH_COMPONENT,o?Ae=R.type===qi?i.DEPTH_COMPONENT32F:R.type===Yi?i.DEPTH_COMPONENT24:R.type===gr?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT16:R.type===qi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===vr&&Ae===i.DEPTH_COMPONENT&&R.type!==ah&&R.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=Yi,fe=a.convert(R.type)),R.format===la&&Ae===i.DEPTH_COMPONENT&&(Ae=i.DEPTH_STENCIL,R.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=gr,fe=a.convert(R.type))),Je&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ae,A.width,A.height):t.texImage2D(i.TEXTURE_2D,0,Ae,A.width,A.height,0,Q,fe,null));else if(R.isDataTexture)if(Ie.length>0&&se){Ge&&Je&&t.texStorage2D(i.TEXTURE_2D,Ve,Ae,Ie[0].width,Ie[0].height);for(let We=0,lt=Ie.length;We<lt;We++)Z=Ie[We],Ge?t.texSubImage2D(i.TEXTURE_2D,We,0,0,Z.width,Z.height,Q,fe,Z.data):t.texImage2D(i.TEXTURE_2D,We,Ae,Z.width,Z.height,0,Q,fe,Z.data);R.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(i.TEXTURE_2D,Ve,Ae,A.width,A.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Q,fe,A.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,A.width,A.height,0,Q,fe,A.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ge&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ae,Ie[0].width,Ie[0].height,A.depth);for(let We=0,lt=Ie.length;We<lt;We++)Z=Ie[We],R.format!==mi?Q!==null?Ge?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,We,0,0,0,Z.width,Z.height,A.depth,Q,Z.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,We,Ae,Z.width,Z.height,A.depth,0,Z.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage3D(i.TEXTURE_2D_ARRAY,We,0,0,0,Z.width,Z.height,A.depth,Q,fe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,We,Ae,Z.width,Z.height,A.depth,0,Q,fe,Z.data)}else{Ge&&Je&&t.texStorage2D(i.TEXTURE_2D,Ve,Ae,Ie[0].width,Ie[0].height);for(let We=0,lt=Ie.length;We<lt;We++)Z=Ie[We],R.format!==mi?Q!==null?Ge?t.compressedTexSubImage2D(i.TEXTURE_2D,We,0,0,Z.width,Z.height,Q,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,We,Ae,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage2D(i.TEXTURE_2D,We,0,0,Z.width,Z.height,Q,fe,Z.data):t.texImage2D(i.TEXTURE_2D,We,Ae,Z.width,Z.height,0,Q,fe,Z.data)}else if(R.isDataArrayTexture)Ge?(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ae,A.width,A.height,A.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,Q,fe,A.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,A.width,A.height,A.depth,0,Q,fe,A.data);else if(R.isData3DTexture)Ge?(Je&&t.texStorage3D(i.TEXTURE_3D,Ve,Ae,A.width,A.height,A.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,Q,fe,A.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,A.width,A.height,A.depth,0,Q,fe,A.data);else if(R.isFramebufferTexture){if(Je)if(Ge)t.texStorage2D(i.TEXTURE_2D,Ve,Ae,A.width,A.height);else{let We=A.width,lt=A.height;for(let Zt=0;Zt<Ve;Zt++)t.texImage2D(i.TEXTURE_2D,Zt,Ae,We,lt,0,Q,fe,null),We>>=1,lt>>=1}}else if(Ie.length>0&&se){Ge&&Je&&t.texStorage2D(i.TEXTURE_2D,Ve,Ae,Ie[0].width,Ie[0].height);for(let We=0,lt=Ie.length;We<lt;We++)Z=Ie[We],Ge?t.texSubImage2D(i.TEXTURE_2D,We,0,0,Q,fe,Z):t.texImage2D(i.TEXTURE_2D,We,Ae,Q,fe,Z);R.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(i.TEXTURE_2D,Ve,Ae,A.width,A.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,fe,A)):t.texImage2D(i.TEXTURE_2D,0,Ae,Q,fe,A);x(R,se)&&v(ee),j.__version=ie.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ue(D,R,V,ee,G,ie){let j=a.convert(V.format,V.colorSpace),q=a.convert(V.type),te=g(V.internalFormat,j,q,V.colorSpace);if(!n.get(R).__hasExternalTextures){let ge=Math.max(1,R.width>>ie),ve=Math.max(1,R.height>>ie);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,ie,te,ge,ve,R.depth,0,j,q,null):t.texImage2D(G,ie,te,ge,ve,0,j,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),oe(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,G,n.get(V).__webglTexture,0,$(R)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,G,n.get(V).__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,R,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer&&!R.stencilBuffer){let ee=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(V||oe(R)){let G=R.depthTexture;G&&G.isDepthTexture&&(G.type===qi?ee=i.DEPTH_COMPONENT32F:G.type===Yi&&(ee=i.DEPTH_COMPONENT24));let ie=$(R);oe(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,ee,R.width,R.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ee,R.width,R.height)}else i.renderbufferStorage(i.RENDERBUFFER,ee,R.width,R.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(R.depthBuffer&&R.stencilBuffer){let ee=$(R);V&&oe(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,i.DEPTH24_STENCIL8,R.width,R.height):oe(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,i.DEPTH24_STENCIL8,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{let ee=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let G=0;G<ee.length;G++){let ie=ee[G],j=a.convert(ie.format,ie.colorSpace),q=a.convert(ie.type),te=g(ie.internalFormat,j,q,ie.colorSpace),ge=$(R);V&&oe(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,te,R.width,R.height):oe(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,te,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,te,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(D){let R=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");(function(ee,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,ee),!G.depthTexture||!G.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(G.depthTexture).__webglTexture&&G.depthTexture.image.width===G.width&&G.depthTexture.image.height===G.height||(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),K(G.depthTexture,0);let ie=n.get(G.depthTexture).__webglTexture,j=$(G);if(G.depthTexture.format===vr)oe(G)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else{if(G.depthTexture.format!==la)throw new Error("Unknown depthTexture format");oe(G)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0)}})(R.__webglFramebuffer,D)}else if(V){R.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ee]),R.__webglDepthbuffer[ee]=i.createRenderbuffer(),he(R.__webglDepthbuffer[ee],D,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=i.createRenderbuffer(),he(R.__webglDepthbuffer,D,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(D){return Math.min(r.maxSamples,D.samples)}function oe(D){let R=n.get(D);return o&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Re(D,R){let V=D.colorSpace,ee=D.format,G=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===sc||V!==Oi&&V!==gi&&(Ft.getTransfer(V)===kt?o===!1?e.has("EXT_sRGB")===!0&&ee===mi?(D.format=sc,D.minFilter=Hn,D.generateMipmaps=!1):R=Mo.sRGBToLinear(R):ee===mi&&G===mr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}this.allocateTextureUnit=function(){let D=W;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),W+=1,D},this.resetTextureUnits=function(){W=0},this.setTexture2D=K,this.setTexture2DArray=function(D,R){let V=n.get(D);D.version>0&&V.__version!==D.version?Pe(V,D,R):t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+R)},this.setTexture3D=function(D,R){let V=n.get(D);D.version>0&&V.__version!==D.version?Pe(V,D,R):t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+R)},this.setTextureCube=function(D,R){let V=n.get(D);D.version>0&&V.__version!==D.version?(function(ee,G,ie){if(G.image.length!==6)return;let j=_e(ee,G),q=G.source;t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+ie);let te=n.get(q);if(q.version!==te.__version||j===!0){t.activeTexture(i.TEXTURE0+ie);let ge=Ft.getPrimaries(Ft.workingColorSpace),ve=G.colorSpace===gi?null:Ft.getPrimaries(G.colorSpace),A=G.colorSpace===gi||ge===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let se=G.isCompressedTexture||G.image[0].isCompressedTexture,Q=G.image[0]&&G.image[0].isDataTexture,Z=[];for(let Ke=0;Ke<6;Ke++)Z[Ke]=se||Q?Q?G.image[Ke].image:G.image[Ke]:M(G.image[Ke],!1,!0,r.maxCubemapSize),Z[Ke]=Re(G,Z[Ke]);let fe=Z[0],Ae=m(fe)||o,Ie=a.convert(G.format,G.colorSpace),Ge=a.convert(G.type),Je=g(G.internalFormat,Ie,Ge,G.colorSpace),Ve=o&&G.isVideoTexture!==!0,We=te.__version===void 0||j===!0,lt,Zt=w(G,fe,Ae);if(ne(i.TEXTURE_CUBE_MAP,G,Ae),se){Ve&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Je,fe.width,fe.height);for(let Ke=0;Ke<6;Ke++){lt=Z[Ke].mipmaps;for(let wt=0;wt<lt.length;wt++){let pt=lt[wt];G.format!==mi?Ie!==null?Ve?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt,0,0,pt.width,pt.height,Ie,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt,Je,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt,0,0,pt.width,pt.height,Ie,Ge,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt,Je,pt.width,pt.height,0,Ie,Ge,pt.data)}}}else{lt=G.mipmaps,Ve&&We&&(lt.length>0&&Zt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Je,Z[0].width,Z[0].height));for(let Ke=0;Ke<6;Ke++)if(Q){Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Z[Ke].width,Z[Ke].height,Ie,Ge,Z[Ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,Z[Ke].width,Z[Ke].height,0,Ie,Ge,Z[Ke].data);for(let wt=0;wt<lt.length;wt++){let pt=lt[wt].image[Ke].image;Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt+1,0,0,pt.width,pt.height,Ie,Ge,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt+1,Je,pt.width,pt.height,0,Ie,Ge,pt.data)}}else{Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Ie,Ge,Z[Ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,Ie,Ge,Z[Ke]);for(let wt=0;wt<lt.length;wt++){let pt=lt[wt];Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt+1,0,0,Ie,Ge,pt.image[Ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,wt+1,Je,Ie,Ge,pt.image[Ke])}}}x(G,Ae)&&v(i.TEXTURE_CUBE_MAP),te.__version=q.version,G.onUpdate&&G.onUpdate(G)}ee.__version=G.version})(V,D,R):t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+R)},this.rebindTextures=function(D,R,V){let ee=n.get(D);R!==void 0&&ue(ee.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&me(D)},this.setupRenderTarget=function(D){let R=D.texture,V=n.get(D),ee=n.get(R);D.addEventListener("dispose",O),D.isWebGLMultipleRenderTargets!==!0&&(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=R.version,s.memory.textures++);let G=D.isWebGLCubeRenderTarget===!0,ie=D.isWebGLMultipleRenderTargets===!0,j=m(D)||o;if(G){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(o&&R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let te=0;te<R.mipmaps.length;te++)V.__webglFramebuffer[q][te]=i.createFramebuffer()}else V.__webglFramebuffer[q]=i.createFramebuffer()}else{if(o&&R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<R.mipmaps.length;q++)V.__webglFramebuffer[q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ie)if(r.drawBuffers){let q=D.texture;for(let te=0,ge=q.length;te<ge;te++){let ve=n.get(q[te]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&D.samples>0&&oe(D)===!1){let q=ie?R:[R];V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<q.length;te++){let ge=q[te];V.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[te]);let ve=a.convert(ge.format,ge.colorSpace),A=a.convert(ge.type),se=g(ge.internalFormat,ve,A,ge.colorSpace,D.isXRRenderTarget===!0),Q=$(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,se,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,V.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),he(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ne(i.TEXTURE_CUBE_MAP,R,j);for(let q=0;q<6;q++)if(o&&R.mipmaps&&R.mipmaps.length>0)for(let te=0;te<R.mipmaps.length;te++)ue(V.__webglFramebuffer[q][te],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,te);else ue(V.__webglFramebuffer[q],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);x(R,j)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let q=D.texture;for(let te=0,ge=q.length;te<ge;te++){let ve=q[te],A=n.get(ve);t.bindTexture(i.TEXTURE_2D,A.__webglTexture),ne(i.TEXTURE_2D,ve,j),ue(V.__webglFramebuffer,D,ve,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,0),x(ve,j)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(o?q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(q,ee.__webglTexture),ne(q,R,j),o&&R.mipmaps&&R.mipmaps.length>0)for(let te=0;te<R.mipmaps.length;te++)ue(V.__webglFramebuffer[te],D,R,i.COLOR_ATTACHMENT0,q,te);else ue(V.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,q,0);x(R,j)&&v(q),t.unbindTexture()}D.depthBuffer&&me(D)},this.updateRenderTargetMipmap=function(D){let R=m(D)||o,V=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ee=0,G=V.length;ee<G;ee++){let ie=V[ee];if(x(ie,R)){let j=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,q=n.get(ie).__webglTexture;t.bindTexture(j,q),v(j),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(D){if(o&&D.samples>0&&oe(D)===!1){let R=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],V=D.width,ee=D.height,G=i.COLOR_BUFFER_BIT,ie=[],j=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(D),te=D.isWebGLMultipleRenderTargets===!0;if(te)for(let ge=0;ge<R.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let ge=0;ge<R.length;ge++){ie.push(i.COLOR_ATTACHMENT0+ge),D.depthBuffer&&ie.push(j);let ve=q.__ignoreDepthValues!==void 0&&q.__ignoreDepthValues;if(ve===!1&&(D.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),te&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[ge]),ve===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[j]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[j])),te){let A=n.get(R[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,A,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,G,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<R.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,q.__webglColorRenderbuffer[ge]);let ve=n.get(R[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=oe}function rm(i,e,t){let n=t.isWebGL2;return{convert:function(r,a=""){let s,o=Ft.getTransfer(a);if(r===mr)return i.UNSIGNED_BYTE;if(r===bu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===ah)return i.UNSIGNED_SHORT;if(r===Mu)return i.INT;if(r===Yi)return i.UNSIGNED_INT;if(r===qi)return i.FLOAT;if(r===ri)return n?i.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===mi)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===vr)return i.DEPTH_COMPONENT;if(r===la)return i.DEPTH_STENCIL;if(r===sc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===Su)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===Eu)return i.RG_INTEGER;if(r===Tu)return i.RGBA_INTEGER;if(r===vl||r===yl||r===_l||r===Ml)if(o===kt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===vl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===vl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Oh||r===Bh||r===Fh||r===zh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===Oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===wu)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hh||r===kh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===Hh)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===Gh||r===Vh||r===Wh||r===Xh||r===jh||r===Yh||r===qh||r===Zh||r===Jh||r===Kh||r===Qh||r===$h||r===ed||r===td){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===Gh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Yh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$h)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ed)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===td)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===bl||r===nd||r===id){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===bl)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===id)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===rd||r===ad||r===sd){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===rd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ad)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===gr?n?i.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}}}var bc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},Ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),x=this._getHandJoint(c,M);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xc=class extends $i{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,y=null,M=t.getContextAttributes(),m=null,x=null,v=[],g=[],w=new Se,C=null,P=new mn;P.layers.enable(1),P.viewport=new Ot;let O=new mn;O.layers.enable(2),O.viewport=new Ot;let X=[P,O],W=new bc;W.layers.enable(1),W.layers.enable(2);let K=null,ce=null;function H($){let oe=g.indexOf($.inputSource);if(oe===-1)return;let Re=v[oe];Re!==void 0&&(Re.update($.inputSource,$.frame,c||s),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function J(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",ne);for(let $=0;$<v.length;$++){let oe=g[$];oe!==null&&(g[$]=null,v[$].disconnect(oe))}K=null,ce=null,e.setRenderTarget(m),f=null,u=null,p=null,r=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function ne($){for(let oe=0;oe<$.removed.length;oe++){let Re=$.removed[oe],D=g.indexOf(Re);D>=0&&(g[D]=null,v[D].disconnect(Re))}for(let oe=0;oe<$.added.length;oe++){let Re=$.added[oe],D=g.indexOf(Re);if(D===-1){for(let V=0;V<v.length;V++){if(V>=g.length){g.push(Re),D=V;break}if(g[V]===null){g[V]=Re,D=V;break}}if(D===-1)break}let R=v[D];R&&R.connect(Re)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=v[$];return oe===void 0&&(oe=new Ka,v[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=v[$];return oe===void 0&&(oe=new Ka,v[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=v[$];return oe===void 0&&(oe=new Ka,v[$]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",J),r.addEventListener("inputsourceschange",ne),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:r.renderState.layers!==void 0||M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Rn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let oe=null,Re=null,D=null;M.depth&&(D=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=M.stencil?la:vr,Re=M.stencil?gr:Yi);let R={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(R),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Rn(u.textureWidth,u.textureHeight,{format:mi,type:mr,depthTexture:new Ro(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=u.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let _e=new U,Pe=new U;function ue($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;W.near=O.near=P.near=$.near,W.far=O.far=P.far=$.far,K===W.near&&ce===W.far||(r.updateRenderState({depthNear:W.near,depthFar:W.far}),K=W.near,ce=W.far);let oe=$.parent,Re=W.cameras;ue(W,oe);for(let D=0;D<Re.length;D++)ue(Re[D],oe);Re.length===2?(function(D,R,V){_e.setFromMatrixPosition(R.matrixWorld),Pe.setFromMatrixPosition(V.matrixWorld);let ee=_e.distanceTo(Pe),G=R.projectionMatrix.elements,ie=V.projectionMatrix.elements,j=G[14]/(G[10]-1),q=G[14]/(G[10]+1),te=(G[9]+1)/G[5],ge=(G[9]-1)/G[5],ve=(G[8]-1)/G[0],A=(ie[8]+1)/ie[0],se=j*ve,Q=j*A,Z=ee/(-ve+A),fe=Z*-ve;R.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(fe),D.translateZ(Z),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();let Ae=j+Z,Ie=q+Z,Ge=se-fe,Je=Q+(ee-fe),Ve=te*q/Ie*Ae,We=ge*q/Ie*Ae;D.projectionMatrix.makePerspective(Ge,Je,Ve,We,Ae,Ie),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()})(W,P,O):W.projectionMatrix.copy(P.projectionMatrix),(function(D,R,V){V===null?D.matrix.copy(R.matrixWorld):(D.matrix.copy(V.matrixWorld),D.matrix.invert(),D.matrix.multiply(R.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=2*ha*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)})($,W,oe)},this.getCamera=function(){return W},this.getFoveation=function(){if(u!==null||f!==null)return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)};let he=null,me=new Lu;me.setAnimationLoop((function($,oe){if(h=oe.getViewerPose(c||s),y=oe,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let D=!1;Re.length!==W.cameras.length&&(W.cameras.length=0,D=!0);for(let R=0;R<Re.length;R++){let V=Re[R],ee=null;if(f!==null)ee=f.getViewport(V);else{let ie=p.getViewSubImage(u,V);ee=ie.viewport,R===0&&(e.setRenderTargetTextures(x,ie.colorTexture,u.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(x))}let G=X[R];G===void 0&&(G=new mn,G.layers.enable(R),G.viewport=new Ot,X[R]=G),G.matrix.fromArray(V.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(V.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ee.x,ee.y,ee.width,ee.height),R===0&&(W.matrix.copy(G.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),D===!0&&W.cameras.push(G)}}for(let Re=0;Re<v.length;Re++){let D=g[Re],R=v[Re];D!==null&&R!==void 0&&R.update(D,oe,c||s)}he&&he($,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),y=null})),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}};function sm(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Mn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Mn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Pu(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(r,a):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mn&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,p,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function om(i,e,t,n){let r={},a={},s=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,u,f,y){let M=p.value,m=u+"_"+f;if(y[m]===void 0)return y[m]=typeof M=="number"||typeof M=="boolean"?M:M.clone(),!0;{let x=y[m];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return y[m]=M,!0}else if(x.equals(M)===!1)return x.copy(M),!0}return!1}function c(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),i.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let f=u.program;n.uniformBlockBinding(p,f)},update:function(p,u){let f=r[p.id];f===void 0&&((function(m){let x=m.uniforms,v=0,g=16;for(let C=0,P=x.length;C<P;C++){let O=Array.isArray(x[C])?x[C]:[x[C]];for(let X=0,W=O.length;X<W;X++){let K=O[X],ce=Array.isArray(K.value)?K.value:[K.value];for(let H=0,J=ce.length;H<J;H++){let ne=c(ce[H]),_e=v%g;_e!==0&&g-_e<ne.boundary&&(v+=g-_e),K.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=ne.storage}}}let w=v%g;w>0&&(v+=g-w),m.__size=v,m.__cache={}})(p),f=(function(m){let x=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let v=i.createBuffer(),g=m.__size,w=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,g,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v})(p),r[p.id]=f,p.addEventListener("dispose",h));let y=u.program;n.updateUBOMapping(p,y);let M=e.render.frame;a[p.id]!==M&&((function(m){let x=r[m.id],v=m.uniforms,g=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,C=v.length;w<C;w++){let P=Array.isArray(v[w])?v[w]:[v[w]];for(let O=0,X=P.length;O<X;O++){let W=P[O];if(l(W,w,O,g)===!0){let K=W.__offset,ce=Array.isArray(W.value)?W.value:[W.value],H=0;for(let J=0;J<ce.length;J++){let ne=ce[J],_e=c(ne);typeof ne=="number"||typeof ne=="boolean"?(W.__data[0]=ne,i.bufferSubData(i.UNIFORM_BUFFER,K+H,W.__data)):ne.isMatrix3?(W.__data[0]=ne.elements[0],W.__data[1]=ne.elements[1],W.__data[2]=ne.elements[2],W.__data[3]=0,W.__data[4]=ne.elements[3],W.__data[5]=ne.elements[4],W.__data[6]=ne.elements[5],W.__data[7]=0,W.__data[8]=ne.elements[6],W.__data[9]=ne.elements[7],W.__data[10]=ne.elements[8],W.__data[11]=0):(ne.toArray(W.__data,H),H+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,W.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(p),a[p.id]=M)},dispose:function(){for(let p in r)i.deleteBuffer(r[p]);s=[],r={},a={}}}}var is=class{constructor(e={}){let{canvas:t=gp(),context:n=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:s;let f=new Uint32Array(4),y=new Int32Array(4),M=null,m=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this._useLegacyLights=!1,this.toneMapping=Ji,this.toneMappingExposure=1;let g=this,w=!1,C=0,P=0,O=null,X=-1,W=null,K=new Ot,ce=new Ot,H=null,J=new Ye(0),ne=0,_e=t.width,Pe=t.height,ue=1,he=null,me=null,$=new Ot(0,0,_e,Pe),oe=new Ot(0,0,_e,Pe),Re=!1,D=new pa,R=!1,V=!1,ee=null,G=new _t,ie=new Se,j=new U,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function te(){return O===null?ue:1}let ge,ve,A,se,Q,Z,fe,Ae,Ie,Ge,Je,Ve,We,lt,Zt,Ke,wt,pt,Er,hi,Mi,Cn,gn,He,pe=n;function tr(F,de){for(let ye=0;ye<F.length;ye++){let be=F[ye],Me=t.getContext(be,de);if(Me!==null)return Me}return null}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",vs,!1),t.addEventListener("webglcontextrestored",Pa,!1),t.addEventListener("webglcontextcreationerror",un,!1),pe===null){let de=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&de.shift(),pe=tr(de,F),pe===null)throw tr(de)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&pe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),pe.getShaderPrecisionFormat===void 0&&(pe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function Dn(){ge=new kp(pe),ve=new Bp(pe,ge,e),ge.init(ve),Cn=new rm(pe,ge,ve),A=new nm(pe,ge,ve),se=new Wp(pe),Q=new Yf,Z=new im(pe,ge,A,Q,ve,Cn,se),fe=new zp(g),Ae=new Hp(g),Ie=new Up(pe,ve),gn=new Np(pe,ge,Ie,ve),Ge=new Gp(pe,Ie,se,gn),Je=new qp(pe,Ge,Ie,se),Er=new Yp(pe,ve,Z),Ke=new Fp(Q),Ve=new jf(g,fe,Ae,ge,ve,gn,Ke),We=new sm(g,Q),lt=new Zf,Zt=new em(ge,ve),pt=new Dp(g,fe,Ae,A,Je,u,l),wt=new tm(g,Je,ve),He=new om(pe,se,ve,A),hi=new Op(pe,ge,se,ve),Mi=new Vp(pe,ge,se,ve),se.programs=Ve.programs,g.capabilities=ve,g.extensions=ge,g.properties=Q,g.renderLists=lt,g.shadowMap=wt,g.state=A,g.info=se}Dn();let on=new xc(g,pe);function vs(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Pa(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let F=se.autoReset,de=wt.enabled,ye=wt.autoUpdate,be=wt.needsUpdate,Me=wt.type;Dn(),se.autoReset=F,wt.enabled=de,wt.autoUpdate=ye,wt.needsUpdate=be,wt.type=Me}function un(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Tr(F){let de=F.target;de.removeEventListener("dispose",Tr),(function(ye){(function(be){let Me=Q.get(be).programs;Me!==void 0&&(Me.forEach((function(Fe){Ve.releaseProgram(Fe)})),be.isShaderMaterial&&Ve.releaseShaderCache(be))})(ye),Q.remove(ye)})(de)}function ys(F,de,ye){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=Mn,F.needsUpdate=!0,ln(F,de,ye),F.side=Qi,F.needsUpdate=!0,ln(F,de,ye),F.side=2):ln(F,de,ye)}this.xr=on,this.getContext=function(){return pe},this.getContextAttributes=function(){return pe.getContextAttributes()},this.forceContextLoss=function(){let F=ge.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ge.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(F){F!==void 0&&(ue=F,this.setSize(_e,Pe,!1))},this.getSize=function(F){return F.set(_e,Pe)},this.setSize=function(F,de,ye=!0){on.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(_e=F,Pe=de,t.width=Math.floor(F*ue),t.height=Math.floor(de*ue),ye===!0&&(t.style.width=F+"px",t.style.height=de+"px"),this.setViewport(0,0,F,de))},this.getDrawingBufferSize=function(F){return F.set(_e*ue,Pe*ue).floor()},this.setDrawingBufferSize=function(F,de,ye){_e=F,Pe=de,ue=ye,t.width=Math.floor(F*ye),t.height=Math.floor(de*ye),this.setViewport(0,0,F,de)},this.getCurrentViewport=function(F){return F.copy(K)},this.getViewport=function(F){return F.copy($)},this.setViewport=function(F,de,ye,be){F.isVector4?$.set(F.x,F.y,F.z,F.w):$.set(F,de,ye,be),A.viewport(K.copy($).multiplyScalar(ue).floor())},this.getScissor=function(F){return F.copy(oe)},this.setScissor=function(F,de,ye,be){F.isVector4?oe.set(F.x,F.y,F.z,F.w):oe.set(F,de,ye,be),A.scissor(ce.copy(oe).multiplyScalar(ue).floor())},this.getScissorTest=function(){return Re},this.setScissorTest=function(F){A.setScissorTest(Re=F)},this.setOpaqueSort=function(F){he=F},this.setTransparentSort=function(F){me=F},this.getClearColor=function(F){return F.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(F=!0,de=!0,ye=!0){let be=0;if(F){let Me=!1;if(O!==null){let Fe=O.texture.format;Me=Fe===Tu||Fe===Eu||Fe===Su}if(Me){let Fe=O.texture.type,et=Fe===mr||Fe===Yi||Fe===ah||Fe===gr||Fe===bu||Fe===xu,it=pt.getClearColor(),ft=pt.getClearAlpha(),mt=it.r,xt=it.g,gt=it.b;et?(f[0]=mt,f[1]=xt,f[2]=gt,f[3]=ft,pe.clearBufferuiv(pe.COLOR,0,f)):(y[0]=mt,y[1]=xt,y[2]=gt,y[3]=ft,pe.clearBufferiv(pe.COLOR,0,y))}else be|=pe.COLOR_BUFFER_BIT}de&&(be|=pe.DEPTH_BUFFER_BIT),ye&&(be|=pe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pe.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",vs,!1),t.removeEventListener("webglcontextrestored",Pa,!1),t.removeEventListener("webglcontextcreationerror",un,!1),lt.dispose(),Zt.dispose(),Q.dispose(),fe.dispose(),Ae.dispose(),Je.dispose(),gn.dispose(),He.dispose(),Ve.dispose(),on.dispose(),on.removeEventListener("sessionstart",_s),on.removeEventListener("sessionend",Ms),ee&&(ee.dispose(),ee=null),bi.stop()},this.renderBufferDirect=function(F,de,ye,be,Me,Fe){de===null&&(de=q);let et=Me.isMesh&&Me.matrixWorld.determinant()<0,it=(function(Jt,bn,pn,At,vt){bn.isScene!==!0&&(bn=q),Z.resetTextureUnits();let wr=bn.fog,Ar=At.isMeshStandardMaterial?bn.environment:null,nl=O===null?g.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Oi,vn=(At.isMeshStandardMaterial?Ae:fe).get(At.envMap||Ar),xn=At.vertexColors===!0&&!!pn.attributes.color&&pn.attributes.color.itemSize===4,Es=!!pn.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),zi=!!pn.morphAttributes.position,La=!!pn.morphAttributes.normal,Ts=!!pn.morphAttributes.color,Nn=Ji;At.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(Nn=g.toneMapping));let Rr=pn.morphAttributes.position||pn.morphAttributes.normal||pn.morphAttributes.color,Cr=Rr!==void 0?Rr.length:0,Ct=Q.get(At),il=m.state.lights;if(R===!0&&(V===!0||Jt!==W)){let Ln=Jt===W&&At.id===X;Ke.setState(At,Jt,Ln)}let On=!1;At.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==il.state.version||Ct.outputColorSpace!==nl||vt.isBatchedMesh&&Ct.batching===!1?On=!0:vt.isBatchedMesh||Ct.batching!==!0?vt.isInstancedMesh&&Ct.instancing===!1?On=!0:vt.isInstancedMesh||Ct.instancing!==!0?vt.isSkinnedMesh&&Ct.skinning===!1?On=!0:vt.isSkinnedMesh||Ct.skinning!==!0?vt.isInstancedMesh&&Ct.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&Ct.instancingColor===!1&&vt.instanceColor!==null||Ct.envMap!==vn||At.fog===!0&&Ct.fog!==wr?On=!0:Ct.numClippingPlanes===void 0||Ct.numClippingPlanes===Ke.numPlanes&&Ct.numIntersection===Ke.numIntersection?(Ct.vertexAlphas!==xn||Ct.vertexTangents!==Es||Ct.morphTargets!==zi||Ct.morphNormals!==La||Ct.morphColors!==Ts||Ct.toneMapping!==Nn||ve.isWebGL2===!0&&Ct.morphTargetsCount!==Cr)&&(On=!0):On=!0:On=!0:On=!0:On=!0:(On=!0,Ct.__version=At.version);let ui=Ct.currentProgram;On===!0&&(ui=ln(At,bn,vt));let ir=!1,Jn=!1,Ei=!1,cn=ui.getUniforms(),Kn=Ct.uniforms;if(A.useProgram(ui.program)&&(ir=!0,Jn=!0,Ei=!0),At.id!==X&&(X=At.id,Jn=!0),ir||W!==Jt){cn.setValue(pe,"projectionMatrix",Jt.projectionMatrix),cn.setValue(pe,"viewMatrix",Jt.matrixWorldInverse);let Ln=cn.map.cameraPosition;Ln!==void 0&&Ln.setValue(pe,j.setFromMatrixPosition(Jt.matrixWorld)),ve.logarithmicDepthBuffer&&cn.setValue(pe,"logDepthBufFC",2/(Math.log(Jt.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&cn.setValue(pe,"isOrthographic",Jt.isOrthographicCamera===!0),W!==Jt&&(W=Jt,Jn=!0,Ei=!0)}if(vt.isSkinnedMesh){cn.setOptional(pe,vt,"bindMatrix"),cn.setOptional(pe,vt,"bindMatrixInverse");let Ln=vt.skeleton;Ln&&(ve.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),cn.setValue(pe,"boneTexture",Ln.boneTexture,Z)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}vt.isBatchedMesh&&(cn.setOptional(pe,vt,"batchingTexture"),cn.setValue(pe,"batchingTexture",vt._matricesTexture,Z));let rr=pn.morphAttributes;(rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0&&ve.isWebGL2===!0)&&Er.update(vt,pn,ui),(Jn||Ct.receiveShadow!==vt.receiveShadow)&&(Ct.receiveShadow=vt.receiveShadow,cn.setValue(pe,"receiveShadow",vt.receiveShadow)),At.isMeshGouraudMaterial&&At.envMap!==null&&(Kn.envMap.value=vn,Kn.flipEnvMap.value=vn.isCubeTexture&&vn.isRenderTargetTexture===!1?-1:1),Jn&&(cn.setValue(pe,"toneMappingExposure",g.toneMappingExposure),Ct.needsLights&&(En=Ei,(Sn=Kn).ambientLightColor.needsUpdate=En,Sn.lightProbe.needsUpdate=En,Sn.directionalLights.needsUpdate=En,Sn.directionalLightShadows.needsUpdate=En,Sn.pointLights.needsUpdate=En,Sn.pointLightShadows.needsUpdate=En,Sn.spotLights.needsUpdate=En,Sn.spotLightShadows.needsUpdate=En,Sn.rectAreaLights.needsUpdate=En,Sn.hemisphereLights.needsUpdate=En),wr&&At.fog===!0&&We.refreshFogUniforms(Kn,wr),We.refreshMaterialUniforms(Kn,At,ue,Pe,ee),ra.upload(pe,xs(Ct),Kn,Z));var Sn,En;if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(ra.upload(pe,xs(Ct),Kn,Z),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&cn.setValue(pe,"center",vt.center),cn.setValue(pe,"modelViewMatrix",vt.modelViewMatrix),cn.setValue(pe,"normalMatrix",vt.normalMatrix),cn.setValue(pe,"modelMatrix",vt.matrixWorld),At.isShaderMaterial||At.isRawShaderMaterial){let Ln=At.uniformsGroups;for(let Pr=0,rl=Ln.length;Pr<rl;Pr++)if(ve.isWebGL2){let Qn=Ln[Pr];He.update(Qn,ui),He.bind(Qn,ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ui})(F,de,ye,be,Me);A.setMaterial(be,et);let ft=ye.index,mt=1;if(be.wireframe===!0){if(ft=Ge.getWireframeAttribute(ye),ft===void 0)return;mt=2}let xt=ye.drawRange,gt=ye.attributes.position,zt=xt.start*mt,Pn=(xt.start+xt.count)*mt;Fe!==null&&(zt=Math.max(zt,Fe.start*mt),Pn=Math.min(Pn,(Fe.start+Fe.count)*mt)),ft!==null?(zt=Math.max(zt,0),Pn=Math.min(Pn,ft.count)):gt!=null&&(zt=Math.max(zt,0),Pn=Math.min(Pn,gt.count));let di=Pn-zt;if(di<0||di===1/0)return;let Fi;gn.setup(Me,be,it,ye,ft);let Ht=hi;if(ft!==null&&(Fi=Ie.get(ft),Ht=Mi,Ht.setIndex(Fi)),Me.isMesh)be.wireframe===!0?(A.setLineWidth(be.wireframeLinewidth*te()),Ht.setMode(pe.LINES)):Ht.setMode(pe.TRIANGLES);else if(Me.isLine){let Jt=be.linewidth;Jt===void 0&&(Jt=1),A.setLineWidth(Jt*te()),Me.isLineSegments?Ht.setMode(pe.LINES):Me.isLineLoop?Ht.setMode(pe.LINE_LOOP):Ht.setMode(pe.LINE_STRIP)}else Me.isPoints?Ht.setMode(pe.POINTS):Me.isSprite&&Ht.setMode(pe.TRIANGLES);if(Me.isBatchedMesh)Ht.renderMultiDraw(Me._multiDrawStarts,Me._multiDrawCounts,Me._multiDrawCount);else if(Me.isInstancedMesh)Ht.renderInstances(zt,di,Me.count);else if(ye.isInstancedBufferGeometry){let Jt=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,bn=Math.min(ye.instanceCount,Jt);Ht.renderInstances(zt,di,bn)}else Ht.render(zt,di)},this.compile=function(F,de,ye=null){ye===null&&(ye=F),m=Zt.get(ye),m.init(),v.push(m),ye.traverseVisible((function(Me){Me.isLight&&Me.layers.test(de.layers)&&(m.pushLight(Me),Me.castShadow&&m.pushShadow(Me))})),F!==ye&&F.traverseVisible((function(Me){Me.isLight&&Me.layers.test(de.layers)&&(m.pushLight(Me),Me.castShadow&&m.pushShadow(Me))})),m.setupLights(g._useLegacyLights);let be=new Set;return F.traverse((function(Me){let Fe=Me.material;if(Fe)if(Array.isArray(Fe))for(let et=0;et<Fe.length;et++){let it=Fe[et];ys(it,ye,Me),be.add(it)}else ys(Fe,ye,Me),be.add(Fe)})),v.pop(),m=null,be},this.compileAsync=function(F,de,ye=null){let be=this.compile(F,de,ye);return new Promise((Me=>{function Fe(){be.forEach((function(et){Q.get(et).currentProgram.isReady()&&be.delete(et)})),be.size!==0?setTimeout(Fe,10):Me(F)}ge.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)}))};let Zn=null;function _s(){bi.stop()}function Ms(){bi.start()}let bi=new Lu;function nr(F,de,ye,be){if(F.visible===!1)return;if(F.layers.test(de.layers)){if(F.isGroup)ye=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(de);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||D.intersectsSprite(F)){be&&j.setFromMatrixPosition(F.matrixWorld).applyMatrix4(G);let Fe=Je.update(F),et=F.material;et.visible&&M.push(F,Fe,et,ye,j.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||D.intersectsObject(F))){let Fe=Je.update(F),et=F.material;if(be&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),j.copy(F.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),j.copy(Fe.boundingSphere.center)),j.applyMatrix4(F.matrixWorld).applyMatrix4(G)),Array.isArray(et)){let it=Fe.groups;for(let ft=0,mt=it.length;ft<mt;ft++){let xt=it[ft],gt=et[xt.materialIndex];gt&&gt.visible&&M.push(F,Fe,gt,ye,j.z,xt)}}else et.visible&&M.push(F,Fe,et,ye,j.z,null)}}let Me=F.children;for(let Fe=0,et=Me.length;Fe<et;Fe++)nr(Me[Fe],de,ye,be)}function bs(F,de,ye,be){let Me=F.opaque,Fe=F.transmissive,et=F.transparent;m.setupLightsView(ye),R===!0&&Ke.setGlobalState(g.clippingPlanes,ye),Fe.length>0&&(function(it,ft,mt,xt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;let zt=ve.isWebGL2;ee===null&&(ee=new Rn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")?ri:mr,minFilter:oa,samples:zt?4:0})),g.getDrawingBufferSize(ie),zt?ee.setSize(ie.x,ie.y):ee.setSize(yo(ie.x),yo(ie.y));let Pn=g.getRenderTarget();g.setRenderTarget(ee),g.getClearColor(J),ne=g.getClearAlpha(),ne<1&&g.setClearColor(16777215,.5),g.clear();let di=g.toneMapping;g.toneMapping=Ji,xi(it,mt,xt),Z.updateMultisampleRenderTarget(ee),Z.updateRenderTargetMipmap(ee);let Fi=!1;for(let Ht=0,Jt=ft.length;Ht<Jt;Ht++){let bn=ft[Ht],pn=bn.object,At=bn.geometry,vt=bn.material,wr=bn.group;if(vt.side===2&&pn.layers.test(xt.layers)){let Ar=vt.side;vt.side=Mn,vt.needsUpdate=!0,Si(pn,mt,xt,At,vt,wr),vt.side=Ar,vt.needsUpdate=!0,Fi=!0}}Fi===!0&&(Z.updateMultisampleRenderTarget(ee),Z.updateRenderTargetMipmap(ee)),g.setRenderTarget(Pn),g.setClearColor(J,ne),g.toneMapping=di})(Me,Fe,de,ye),be&&A.viewport(K.copy(be)),Me.length>0&&xi(Me,de,ye),Fe.length>0&&xi(Fe,de,ye),et.length>0&&xi(et,de,ye),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function xi(F,de,ye){let be=de.isScene===!0?de.overrideMaterial:null;for(let Me=0,Fe=F.length;Me<Fe;Me++){let et=F[Me],it=et.object,ft=et.geometry,mt=be===null?et.material:be,xt=et.group;it.layers.test(ye.layers)&&Si(it,de,ye,ft,mt,xt)}}function Si(F,de,ye,be,Me,Fe){F.onBeforeRender(g,de,ye,be,Me,Fe),F.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Me.onBeforeRender(g,de,ye,be,F,Fe),Me.transparent===!0&&Me.side===2&&Me.forceSinglePass===!1?(Me.side=Mn,Me.needsUpdate=!0,g.renderBufferDirect(ye,de,be,Me,F,Fe),Me.side=Qi,Me.needsUpdate=!0,g.renderBufferDirect(ye,de,be,Me,F,Fe),Me.side=2):g.renderBufferDirect(ye,de,be,Me,F,Fe),F.onAfterRender(g,de,ye,be,Me,Fe)}function ln(F,de,ye){de.isScene!==!0&&(de=q);let be=Q.get(F),Me=m.state.lights,Fe=m.state.shadowsArray,et=Me.state.version,it=Ve.getParameters(F,Me.state,Fe,de,ye),ft=Ve.getProgramCacheKey(it),mt=be.programs;be.environment=F.isMeshStandardMaterial?de.environment:null,be.fog=de.fog,be.envMap=(F.isMeshStandardMaterial?Ae:fe).get(F.envMap||be.environment),mt===void 0&&(F.addEventListener("dispose",Tr),mt=new Map,be.programs=mt);let xt=mt.get(ft);if(xt!==void 0){if(be.currentProgram===xt&&be.lightsStateVersion===et)return Ss(F,it),xt}else it.uniforms=Ve.getUniforms(F),F.onBuild(ye,it,g),F.onBeforeCompile(it,g),xt=Ve.acquireProgram(it,ft),mt.set(ft,xt),be.uniforms=it.uniforms;let gt=be.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(gt.clippingPlanes=Ke.uniform),Ss(F,it),be.needsLights=(function(zt){return zt.isMeshLambertMaterial||zt.isMeshToonMaterial||zt.isMeshPhongMaterial||zt.isMeshStandardMaterial||zt.isShadowMaterial||zt.isShaderMaterial&&zt.lights===!0})(F),be.lightsStateVersion=et,be.needsLights&&(gt.ambientLightColor.value=Me.state.ambient,gt.lightProbe.value=Me.state.probe,gt.directionalLights.value=Me.state.directional,gt.directionalLightShadows.value=Me.state.directionalShadow,gt.spotLights.value=Me.state.spot,gt.spotLightShadows.value=Me.state.spotShadow,gt.rectAreaLights.value=Me.state.rectArea,gt.ltc_1.value=Me.state.rectAreaLTC1,gt.ltc_2.value=Me.state.rectAreaLTC2,gt.pointLights.value=Me.state.point,gt.pointLightShadows.value=Me.state.pointShadow,gt.hemisphereLights.value=Me.state.hemi,gt.directionalShadowMap.value=Me.state.directionalShadowMap,gt.directionalShadowMatrix.value=Me.state.directionalShadowMatrix,gt.spotShadowMap.value=Me.state.spotShadowMap,gt.spotLightMatrix.value=Me.state.spotLightMatrix,gt.spotLightMap.value=Me.state.spotLightMap,gt.pointShadowMap.value=Me.state.pointShadowMap,gt.pointShadowMatrix.value=Me.state.pointShadowMatrix),be.currentProgram=xt,be.uniformsList=null,xt}function xs(F){if(F.uniformsList===null){let de=F.currentProgram.getUniforms();F.uniformsList=ra.seqWithValue(de.seq,F.uniforms)}return F.uniformsList}function Ss(F,de){let ye=Q.get(F);ye.outputColorSpace=de.outputColorSpace,ye.batching=de.batching,ye.instancing=de.instancing,ye.instancingColor=de.instancingColor,ye.skinning=de.skinning,ye.morphTargets=de.morphTargets,ye.morphNormals=de.morphNormals,ye.morphColors=de.morphColors,ye.morphTargetsCount=de.morphTargetsCount,ye.numClippingPlanes=de.numClippingPlanes,ye.numIntersection=de.numClipIntersection,ye.vertexAlphas=de.vertexAlphas,ye.vertexTangents=de.vertexTangents,ye.toneMapping=de.toneMapping}bi.setAnimationLoop((function(F){Zn&&Zn(F)})),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(F){Zn=F,on.setAnimationLoop(F),F===null?bi.stop():bi.start()},on.addEventListener("sessionstart",_s),on.addEventListener("sessionend",Ms),this.render=function(F,de){if(de!==void 0&&de.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.parent===null&&de.matrixWorldAutoUpdate===!0&&de.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(on.cameraAutoUpdate===!0&&on.updateCamera(de),de=on.getCamera()),F.isScene===!0&&F.onBeforeRender(g,F,de,O),m=Zt.get(F,v.length),m.init(),v.push(m),G.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),D.setFromProjectionMatrix(G),V=this.localClippingEnabled,R=Ke.init(this.clippingPlanes,V),M=lt.get(F,x.length),M.init(),x.push(M),nr(F,de,0,g.sortObjects),M.finish(),g.sortObjects===!0&&M.sort(he,me),this.info.render.frame++,R===!0&&Ke.beginShadows();let ye=m.state.shadowsArray;if(wt.render(ye,F,de),R===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),pt.render(M,F),m.setupLights(g._useLegacyLights),de.isArrayCamera){let be=de.cameras;for(let Me=0,Fe=be.length;Me<Fe;Me++){let et=be[Me];bs(M,F,et,et.viewport)}}else bs(M,F,de);O!==null&&(Z.updateMultisampleRenderTarget(O),Z.updateRenderTargetMipmap(O)),F.isScene===!0&&F.onAfterRender(g,F,de),gn.resetDefaultState(),X=-1,W=null,v.pop(),m=v.length>0?v[v.length-1]:null,x.pop(),M=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(F,de,ye){Q.get(F.texture).__webglTexture=de,Q.get(F.depthTexture).__webglTexture=ye;let be=Q.get(F);be.__hasExternalTextures=!0,be.__hasExternalTextures&&(be.__autoAllocateDepthBuffer=ye===void 0,be.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),be.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,de){let ye=Q.get(F);ye.__webglFramebuffer=de,ye.__useDefaultFramebuffer=de===void 0},this.setRenderTarget=function(F,de=0,ye=0){O=F,C=de,P=ye;let be=!0,Me=null,Fe=!1,et=!1;if(F){let it=Q.get(F);it.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(pe.FRAMEBUFFER,null),be=!1):it.__webglFramebuffer===void 0?Z.setupRenderTarget(F):it.__hasExternalTextures&&Z.rebindTextures(F,Q.get(F.texture).__webglTexture,Q.get(F.depthTexture).__webglTexture);let ft=F.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(et=!0);let mt=Q.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Me=Array.isArray(mt[de])?mt[de][ye]:mt[de],Fe=!0):Me=ve.isWebGL2&&F.samples>0&&Z.useMultisampledRTT(F)===!1?Q.get(F).__webglMultisampledFramebuffer:Array.isArray(mt)?mt[ye]:mt,K.copy(F.viewport),ce.copy(F.scissor),H=F.scissorTest}else K.copy($).multiplyScalar(ue).floor(),ce.copy(oe).multiplyScalar(ue).floor(),H=Re;if(A.bindFramebuffer(pe.FRAMEBUFFER,Me)&&ve.drawBuffers&&be&&A.drawBuffers(F,Me),A.viewport(K),A.scissor(ce),A.setScissorTest(H),Fe){let it=Q.get(F.texture);pe.framebufferTexture2D(pe.FRAMEBUFFER,pe.COLOR_ATTACHMENT0,pe.TEXTURE_CUBE_MAP_POSITIVE_X+de,it.__webglTexture,ye)}else if(et){let it=Q.get(F.texture),ft=de||0;pe.framebufferTextureLayer(pe.FRAMEBUFFER,pe.COLOR_ATTACHMENT0,it.__webglTexture,ye||0,ft)}X=-1},this.readRenderTargetPixels=function(F,de,ye,be,Me,Fe,et){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=Q.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&et!==void 0&&(it=it[et]),it){A.bindFramebuffer(pe.FRAMEBUFFER,it);try{let ft=F.texture,mt=ft.format,xt=ft.type;if(mt!==mi&&Cn.convert(mt)!==pe.getParameter(pe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let gt=xt===ri&&(ge.has("EXT_color_buffer_half_float")||ve.isWebGL2&&ge.has("EXT_color_buffer_float"));if(!(xt===mr||Cn.convert(xt)===pe.getParameter(pe.IMPLEMENTATION_COLOR_READ_TYPE)||xt===qi&&(ve.isWebGL2||ge.has("OES_texture_float")||ge.has("WEBGL_color_buffer_float"))||gt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");de>=0&&de<=F.width-be&&ye>=0&&ye<=F.height-Me&&pe.readPixels(de,ye,be,Me,Cn.convert(mt),Cn.convert(xt),Fe)}finally{let ft=O!==null?Q.get(O).__webglFramebuffer:null;A.bindFramebuffer(pe.FRAMEBUFFER,ft)}}},this.copyFramebufferToTexture=function(F,de,ye=0){let be=Math.pow(2,-ye),Me=Math.floor(de.image.width*be),Fe=Math.floor(de.image.height*be);Z.setTexture2D(de,0),pe.copyTexSubImage2D(pe.TEXTURE_2D,ye,0,0,F.x,F.y,Me,Fe),A.unbindTexture()},this.copyTextureToTexture=function(F,de,ye,be=0){let Me=de.image.width,Fe=de.image.height,et=Cn.convert(ye.format),it=Cn.convert(ye.type);Z.setTexture2D(ye,0),pe.pixelStorei(pe.UNPACK_FLIP_Y_WEBGL,ye.flipY),pe.pixelStorei(pe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ye.premultiplyAlpha),pe.pixelStorei(pe.UNPACK_ALIGNMENT,ye.unpackAlignment),de.isDataTexture?pe.texSubImage2D(pe.TEXTURE_2D,be,F.x,F.y,Me,Fe,et,it,de.image.data):de.isCompressedTexture?pe.compressedTexSubImage2D(pe.TEXTURE_2D,be,F.x,F.y,de.mipmaps[0].width,de.mipmaps[0].height,et,de.mipmaps[0].data):pe.texSubImage2D(pe.TEXTURE_2D,be,F.x,F.y,et,it,de.image),be===0&&ye.generateMipmaps&&pe.generateMipmap(pe.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(F,de,ye,be,Me=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Fe=F.max.x-F.min.x+1,et=F.max.y-F.min.y+1,it=F.max.z-F.min.z+1,ft=Cn.convert(be.format),mt=Cn.convert(be.type),xt;if(be.isData3DTexture)Z.setTexture3D(be,0),xt=pe.TEXTURE_3D;else{if(!be.isDataArrayTexture&&!be.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Z.setTexture2DArray(be,0),xt=pe.TEXTURE_2D_ARRAY}pe.pixelStorei(pe.UNPACK_FLIP_Y_WEBGL,be.flipY),pe.pixelStorei(pe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,be.premultiplyAlpha),pe.pixelStorei(pe.UNPACK_ALIGNMENT,be.unpackAlignment);let gt=pe.getParameter(pe.UNPACK_ROW_LENGTH),zt=pe.getParameter(pe.UNPACK_IMAGE_HEIGHT),Pn=pe.getParameter(pe.UNPACK_SKIP_PIXELS),di=pe.getParameter(pe.UNPACK_SKIP_ROWS),Fi=pe.getParameter(pe.UNPACK_SKIP_IMAGES),Ht=ye.isCompressedTexture?ye.mipmaps[Me]:ye.image;pe.pixelStorei(pe.UNPACK_ROW_LENGTH,Ht.width),pe.pixelStorei(pe.UNPACK_IMAGE_HEIGHT,Ht.height),pe.pixelStorei(pe.UNPACK_SKIP_PIXELS,F.min.x),pe.pixelStorei(pe.UNPACK_SKIP_ROWS,F.min.y),pe.pixelStorei(pe.UNPACK_SKIP_IMAGES,F.min.z),ye.isDataTexture||ye.isData3DTexture?pe.texSubImage3D(xt,Me,de.x,de.y,de.z,Fe,et,it,ft,mt,Ht.data):ye.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),pe.compressedTexSubImage3D(xt,Me,de.x,de.y,de.z,Fe,et,it,ft,Ht.data)):pe.texSubImage3D(xt,Me,de.x,de.y,de.z,Fe,et,it,ft,mt,Ht),pe.pixelStorei(pe.UNPACK_ROW_LENGTH,gt),pe.pixelStorei(pe.UNPACK_IMAGE_HEIGHT,zt),pe.pixelStorei(pe.UNPACK_SKIP_PIXELS,Pn),pe.pixelStorei(pe.UNPACK_SKIP_ROWS,di),pe.pixelStorei(pe.UNPACK_SKIP_IMAGES,Fi),Me===0&&be.generateMipmaps&&pe.generateMipmap(xt),A.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?Z.setTextureCube(F,0):F.isData3DTexture?Z.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Z.setTexture2DArray(F,0):Z.setTexture2D(F,0),A.unbindTexture()},this.resetState=function(){C=0,P=0,O=null,A.reset(),gn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===sh?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===Xo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vt?yr:Au}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===yr?Vt:Oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Sc=class extends is{};Sc.prototype.isWebGL1Renderer=!0;var Co=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ga=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ec=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new U,Po=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xt=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,Va=new U,Kr=new U,Qr=new U,$r=new Se,Wa=new Se,Bu=new _t,Ks=new U,Xa=new U,Qs=new U,Zd=new Se,Xl=new Se,Jd=new Se,qt=class extends Yt{constructor(e=new Xt){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ec(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new Po(n,3,0,!1)),Jr.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),Bu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-Qr.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;$s(Ks.set(-.5,-.5,0),Qr,s,Kr,r,a),$s(Xa.set(.5,-.5,0),Qr,s,Kr,r,a),$s(Qs.set(.5,.5,0),Qr,s,Kr,r,a),Zd.set(0,0),Xl.set(1,0),Jd.set(1,1);let o=e.ray.intersectTriangle(Ks,Xa,Qs,!1,Va);if(o===null&&($s(Xa.set(-.5,.5,0),Qr,s,Kr,r,a),Xl.set(0,1),o=e.ray.intersectTriangle(Ks,Qs,Xa,!1,Va),o===null))return;let l=e.ray.origin.distanceTo(Va);l<e.near||l>e.far||t.push({distance:l,point:Va.clone(),uv:Zi.getInterpolation(Va,Ks,Xa,Qs,Zd,Xl,Jd,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $s(i,e,t,n,r,a){$r.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Wa.x=a*$r.x-r*$r.y,Wa.y=r*$r.x+a*$r.y):Wa.copy($r),i.copy(e),i.x+=Wa.x,i.y+=Wa.y,i.applyMatrix4(Bu)}var Qm=new U,$m=new U;var e0=new U,t0=new Ot,n0=new Ot,i0=new U,r0=new _t,a0=new U,s0=new si,o0=new _t,l0=new da;var c0=new _t,h0=new _t;var Lo=class extends Mt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new _t,Kd=new _t,eo=[],Qd=new ai,lm=new _t,ja=new at,Ya=new si,rs=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),Qd.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),Ya.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),e.ray.intersectsSphere(Ya)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ea),Kd.multiplyMatrices(n,ea),ja.matrixWorld=Kd,ja.raycast(e,eo);for(let s=0,o=eo.length;s<o;s++){let l=eo[s];l.instanceId=a,l.object=this,t.push(l)}eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let a=n[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var d0=new _t,u0=new _t,p0=new _t,f0=new _t,m0=new pa,g0=new ai,v0=new si,y0=new U,_0=new Tc,M0=new at;var va=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$d=new U,eu=new U,tu=new _t,jl=new da,to=new si,as=class extends Yt{constructor(e=new bt,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)$d.fromBufferAttribute(t,r-1),eu.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=$d.distanceTo(eu);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),to.radius+=a,e.ray.intersectsSphere(to)===!1)return;tu.copy(r).invert(),jl.copy(e.ray).applyMatrix4(tu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new U,h=new U,p=new U,u=new U,f=this.isLineSegments?2:1,y=n.index,M=n.attributes.position;if(y!==null)for(let m=Math.max(0,s.start),x=Math.min(y.count,s.start+s.count)-1;m<x;m+=f){let v=y.getX(m),g=y.getX(m+1);if(c.fromBufferAttribute(M,v),h.fromBufferAttribute(M,g),jl.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(u);w<e.near||w>e.far||t.push({distance:w,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,s.start),x=Math.min(M.count,s.start+s.count)-1;m<x;m+=f){if(c.fromBufferAttribute(M,m),h.fromBufferAttribute(M,m+1),jl.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(u);v<e.near||v>e.far||t.push({distance:v,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},nu=new U,iu=new U,Io=class extends as{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)nu.fromBufferAttribute(t,r),iu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+nu.distanceTo(iu);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Un=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ru=new _t,wc=new da,no=new si,io=new U,Vn=class extends Yt{constructor(e=new bt,t=new Un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),no.radius+=a,e.ray.intersectsSphere(no)===!1)return;ru.copy(r).invert(),wc.copy(e.ray).applyMatrix4(ru);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let p=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);p<u;p++){let f=c.getX(p);io.fromBufferAttribute(h,f),au(io,f,l,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++)io.fromBufferAttribute(h,p),au(io,p,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function au(i,e,t,n,r,a,s){let o=wc.distanceSqToPoint(i);if(o<t){let l=new U;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:s})}}var _r=class extends In{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Se:new U);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,r=[],a=[],s=[],o=new U,l=new _t;for(let f=0;f<=e;f++){let y=f/e;r[f]=this.getTangentAt(y,new U)}a[0]=new U,s[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(dn(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,y))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(dn(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let y=1;y<=e;y++)a[y].applyMatrix4(l.makeRotationAxis(r[y],f*y)),s[y].crossVectors(r[y],a[y])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ss=class extends qn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Se,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ac=class extends ss{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,p){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+p)+(l-o)/p;u*=h,f*=h,r(s,o,u,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var ro=new U,Yl=new lh,ql=new lh,Zl=new lh,Mr=class extends qn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(ro.subVectors(r[0],r[1]).add(r[0]),o=ro);let p=r[c%a],u=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(ro.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(o.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);M<1e-4&&(M=1),y<1e-4&&(y=M),m<1e-4&&(m=M),Yl.initNonuniformCatmullRom(o.x,p.x,u.x,l.x,y,M,m),ql.initNonuniformCatmullRom(o.y,p.y,u.y,l.y,y,M,m),Zl.initNonuniformCatmullRom(o.z,p.z,u.z,l.z,y,M,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(o.x,p.x,u.x,l.x,this.tension),ql.initCatmullRom(o.y,p.y,u.y,l.y,this.tension),Zl.initCatmullRom(o.z,p.z,u.z,l.z,this.tension));return n.set(Yl.calc(h),ql.calc(h),Zl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function Qa(i,e,t,n){return(function(r,a){let s=1-r;return s*s*a})(i,e)+(function(r,a){return 2*(1-r)*r*a})(i,t)+(function(r,a){return r*r*a})(i,n)}function $a(i,e,t,n,r){return(function(a,s){let o=1-a;return o*o*o*s})(i,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(i,t)+(function(a,s){return 3*(1-a)*a*a*s})(i,n)+(function(a,s){return a*a*a*s})(i,r)}var Uo=class extends qn{constructor(e=new Se,t=new Se,n=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Se){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set($a(e,r.x,a.x,s.x,o.x),$a(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rc=class extends qn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set($a(e,r.x,a.x,s.x,o.x),$a(e,r.y,a.y,s.y,o.y),$a(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends qn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends qn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends qn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Qa(e,r.x,a.x,s.x),Qa(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends qn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Qa(e,r.x,a.x,s.x),Qa(e,r.y,a.y,s.y),Qa(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return n.set(su(o,l.x,c.x,h.x,p.x),su(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Mr,CubicBezierCurve:Uo,CubicBezierCurve3:Rc,EllipseCurve:ss,LineCurve:Do,LineCurve3:Cc,QuadraticBezierCurve:No,QuadraticBezierCurve3:Oo,SplineCurve:Bo}),Pc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Fo[r.type]().fromJSON(r))}return this}},os=class extends Pc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Do(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new No(this.currentPoint.clone(),new Se(e,t),new Se(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Uo(this.currentPoint.clone(),new Se(e,t),new Se(n,r),new Se(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new ss(e,t,n,r,a,s,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zo=class i extends bt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dn(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,p=new U,u=new Se,f=new U,y=new U,M=new U,m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=1*x,f.y=-m,f.z=0*x,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=1*x,f.y=-m,f.z=0*x,y.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(y)}for(let v=0;v<=t;v++){let g=n+v*h*r,w=Math.sin(g),C=Math.cos(g);for(let P=0;P<=e.length-1;P++){p.x=e[P].x*w,p.y=e[P].y,p.z=e[P].x*C,s.push(p.x,p.y,p.z),u.x=v/t,u.y=P/(e.length-1),o.push(u.x,u.y);let O=l[3*P+0]*w,X=l[3*P+1],W=l[3*P+0]*C;c.push(O,X,W)}}for(let v=0;v<t;v++)for(let g=0;g<e.length-1;g++){let w=g+v*e.length,C=w,P=w+e.length,O=w+e.length+1,X=w+1;a.push(C,P,X),a.push(O,X,P)}this.setIndex(a),this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Lc=class i extends zo{constructor(e=1,t=1,n=4,r=8){let a=new os;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ic=class i extends bt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new U,h=new Se;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=n+p/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ho=class i extends bt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],p=[],u=[],f=[],y=0,M=[],m=n/2,x=0;function v(g){let w=y,C=new Se,P=new U,O=0,X=g===!0?e:t,W=g===!0?1:-1;for(let ce=1;ce<=r;ce++)p.push(0,m*W,0),u.push(0,W,0),f.push(.5,.5),y++;let K=y;for(let ce=0;ce<=r;ce++){let H=ce/r*l+o,J=Math.cos(H),ne=Math.sin(H);P.x=X*ne,P.y=m*W,P.z=X*J,p.push(P.x,P.y,P.z),u.push(0,W,0),C.x=.5*J+.5,C.y=.5*ne*W+.5,f.push(C.x,C.y),y++}for(let ce=0;ce<r;ce++){let H=w+ce,J=K+ce;g===!0?h.push(J,J+1,H):h.push(J+1,J,H),O+=3}c.addGroup(x,O,g===!0?1:2),x+=O}(function(){let g=new U,w=new U,C=0,P=(t-e)/n;for(let O=0;O<=a;O++){let X=[],W=O/a,K=W*(t-e)+e;for(let ce=0;ce<=r;ce++){let H=ce/r,J=H*l+o,ne=Math.sin(J),_e=Math.cos(J);w.x=K*ne,w.y=-W*n+m,w.z=K*_e,p.push(w.x,w.y,w.z),g.set(ne,P,_e).normalize(),u.push(g.x,g.y,g.z),f.push(H,1-W),X.push(y++)}M.push(X)}for(let O=0;O<r;O++)for(let X=0;X<a;X++){let W=M[X][O],K=M[X+1][O],ce=M[X+1][O+1],H=M[X][O+1];h.push(W,K,H),h.push(K,ce,H),C+=6}c.addGroup(x,C,0),x+=C})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uc=class i extends Ho{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class i extends bt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(u,f,y,M){let m=M+1,x=[];for(let v=0;v<=m;v++){x[v]=[];let g=u.clone().lerp(y,v/m),w=f.clone().lerp(y,v/m),C=m-v;for(let P=0;P<=C;P++)x[v][P]=P===0&&v===m?g:g.clone().lerp(w,P/C)}for(let v=0;v<m;v++)for(let g=0;g<2*(m-v)-1;g++){let w=Math.floor(g/2);g%2==0?(l(x[v][w+1]),l(x[v+1][w]),l(x[v][w])):(l(x[v][w+1]),l(x[v+1][w+1]),l(x[v+1][w]))}}function l(u){a.push(u.x,u.y,u.z)}function c(u,f){let y=3*u;f.x=e[y+0],f.y=e[y+1],f.z=e[y+2]}function h(u,f,y,M){M<0&&u.x===1&&(s[f]=u.x-1),y.x===0&&y.z===0&&(s[f]=M/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new U,y=new U,M=new U;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],y),c(t[m+2],M),o(f,y,M,u)})(r),(function(u){let f=new U;for(let y=0;y<a.length;y+=3)f.x=a[y+0],f.y=a[y+1],f.z=a[y+2],f.normalize().multiplyScalar(u),a[y+0]=f.x,a[y+1]=f.y,a[y+2]=f.z})(n),(function(){let u=new U;for(let y=0;y<a.length;y+=3){u.x=a[y+0],u.y=a[y+1],u.z=a[y+2];let M=p(u)/2/Math.PI+.5,m=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(M,1-m)}var f;(function(){let y=new U,M=new U,m=new U,x=new U,v=new Se,g=new Se,w=new Se;for(let C=0,P=0;C<a.length;C+=9,P+=6){y.set(a[C+0],a[C+1],a[C+2]),M.set(a[C+3],a[C+4],a[C+5]),m.set(a[C+6],a[C+7],a[C+8]),v.set(s[P+0],s[P+1]),g.set(s[P+2],s[P+3]),w.set(s[P+4],s[P+5]),x.copy(y).add(M).add(m).divideScalar(3);let O=p(x);h(v,P+0,y,O),h(g,P+2,M,O),h(w,P+4,m,O)}})(),(function(){for(let y=0;y<s.length;y+=6){let M=s[y+0],m=s[y+2],x=s[y+4],v=Math.max(M,m,x),g=Math.min(M,m,x);v>.9&&g<.1&&(M<.2&&(s[y+0]+=1),m<.2&&(s[y+2]+=1),x<.2&&(s[y+4]+=1))}})()})(),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(a.slice(),3)),this.setAttribute("uv",new $e(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Dc=class i extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ao=new U,so=new U,Jl=new U,oo=new Zi,Nc=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(na*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u={},f=[];for(let y=0;y<l;y+=3){s?(c[0]=s.getX(y),c[1]=s.getX(y+1),c[2]=s.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:M,b:m,c:x}=oo;if(M.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),oo.getNormal(Jl),p[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let v=0;v<3;v++){let g=(v+1)%3,w=p[v],C=p[g],P=oo[h[v]],O=oo[h[g]],X=`${w}_${C}`,W=`${C}_${w}`;W in u&&u[W]?(Jl.dot(u[W].normal)<=a&&(f.push(P.x,P.y,P.z),f.push(O.x,O.y,O.z)),u[W]=null):X in u||(u[X]={index0:c[v],index1:c[g],normal:Jl.clone()})}}for(let y in u)if(u[y]){let{index0:M,index1:m}=u[y];ao.fromBufferAttribute(o,M),so.fromBufferAttribute(o,m),f.push(ao.x,ao.y,ao.z),f.push(so.x,so.y,so.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ko=class extends os{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new os().fromJSON(r))}return this}},cm=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=ou(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,p,u,f;if(n&&(a=(function(y,M,m,x){let v=[],g,w,C,P,O;for(g=0,w=M.length;g<w;g++)C=M[g]*x,P=g<w-1?M[g+1]*x:y.length,O=ou(y,C,P,x,!1),O===O.next&&(O.steiner=!0),v.push(vm(O));for(v.sort(fm),g=0;g<v.length;g++)m=mm(v[g],m);return m})(i,e,a,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let y=t;y<r;y+=t)p=i[y],u=i[y+1],p<o&&(o=p),u<l&&(l=u),p>c&&(c=p),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ls(a,s,t,o,l,f,0),s};function ou(i,e,t,n,r){let a,s;if(r===(function(o,l,c,h){let p=0;for(let u=l,f=c-h;u<c;u+=h)p+=(o[f]-o[u])*(o[u+1]+o[f+1]),f=u;return p})(i,e,t,n)>0)for(a=e;a<t;a+=n)s=lu(a,i[a],i[a+1],s);else for(a=t-n;a>=e;a-=n)s=lu(a,i[a],i[a+1],s);return s&&Yo(s,s.next)&&(hs(s),s=s.next),s}function xr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Yo(n,n.next)&&Wt(n.prev,n,n.next)!==0)n=n.next;else{if(hs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ls(i,e,t,n,r,a,s){if(!i)return;!s&&a&&(function(h,p,u,f){let y=h;do y.z===0&&(y.z=Oc(y.x,y.y,p,u,f)),y.prevZ=y.prev,y.nextZ=y.next,y=y.next;while(y!==h);y.prevZ.nextZ=null,y.prevZ=null,(function(M){let m,x,v,g,w,C,P,O,X=1;do{for(x=M,M=null,w=null,C=0;x;){for(C++,v=x,P=0,m=0;m<X&&(P++,v=v.nextZ,v);m++);for(O=X;P>0||O>0&&v;)P!==0&&(O===0||!v||x.z<=v.z)?(g=x,x=x.nextZ,P--):(g=v,v=v.nextZ,O--),w?w.nextZ=g:M=g,g.prevZ=w,w=g;x=v}w.nextZ=null,X*=2}while(C>1)})(y)})(i,n,r,a);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,a?dm(i,n,r,a):hm(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),hs(i),i=l.next,c=l.next;else if((i=l)===c){s?s===1?ls(i=um(xr(i),e,t),e,t,n,r,a,2):s===2&&pm(i,e,t,n,r,a):ls(xr(i),e,t,n,r,a,1);break}}function hm(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=r<a?r<s?r:s:a<s?a:s,p=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=u&&y.y>=p&&y.y<=f&&ta(r,o,a,l,s,c,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function dm(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Wt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,p=a.y,u=s.y,f=o<l?o<c?o:c:l<c?l:c,y=h<p?h<u?h:u:p<u?p:u,M=o>l?o>c?o:c:l>c?l:c,m=h>p?h>u?h:u:p>u?p:u,x=Oc(f,y,e,t,n),v=Oc(M,m,e,t,n),g=i.prevZ,w=i.nextZ;for(;g&&g.z>=x&&w&&w.z<=v;){if(g.x>=f&&g.x<=M&&g.y>=y&&g.y<=m&&g!==r&&g!==s&&ta(o,h,l,p,c,u,g.x,g.y)&&Wt(g.prev,g,g.next)>=0||(g=g.prevZ,w.x>=f&&w.x<=M&&w.y>=y&&w.y<=m&&w!==r&&w!==s&&ta(o,h,l,p,c,u,w.x,w.y)&&Wt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;g&&g.z>=x;){if(g.x>=f&&g.x<=M&&g.y>=y&&g.y<=m&&g!==r&&g!==s&&ta(o,h,l,p,c,u,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=M&&w.y>=y&&w.y<=m&&w!==r&&w!==s&&ta(o,h,l,p,c,u,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function um(i,e,t){let n=i;do{let r=n.prev,a=n.next.next;!Yo(r,a)&&Fu(r,n,n.next,a)&&cs(r,a)&&cs(a,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),hs(n),hs(n.next),n=i=a),n=n.next}while(n!==i);return xr(n)}function pm(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ym(s,o)){let l=zu(s,o);return s=xr(s,s.next),l=xr(l,l.next),ls(s,e,t,n,r,a,0),void ls(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function fm(i,e){return i.x-e.x}function mm(i,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let p=s,u=s.x,f=s.y,y,M=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&ta(h<f?c:l,h,u,f,h<f?l:c,h,o.x,o.y)&&(y=Math.abs(h-o.y)/(c-o.x),cs(o,r)&&(y<M||y===M&&(o.x>s.x||o.x===s.x&&gm(s,o)))&&(s=o,M=y)),o=o.next;while(o!==p);return s})(i,e);if(!t)return e;let n=zu(t,i);return xr(n,n.next),xr(t,t.next)}function gm(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Oc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ta(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function ym(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Fu(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(cs(i,e)&&cs(e,i)&&(function(t,n){let r=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Yo(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yo(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let r=co(Wt(i,e,t)),a=co(Wt(i,e,n)),s=co(Wt(t,n,i)),o=co(Wt(t,n,e));return r!==a&&s!==o||!(r!==0||!lo(i,t,e))||!(a!==0||!lo(i,n,e))||!(s!==0||!lo(t,i,n))||!(o!==0||!lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function cs(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function zu(i,e){let t=new Bc(i.i,i.x,i.y),n=new Bc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function lu(i,e,t,n){let r=new Bc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ki=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];cu(e),hu(n,e);let s=e.length;t.forEach(cu);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,hu(n,t[l]);let o=cm(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fc=class i extends bt{constructor(e=new ko([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_m,g,w,C,P,O,X=!1;x&&(g=x.getSpacedPoints(h),X=!0,u=!1,w=x.computeFrenetFrames(h,!1),C=new U,P=new U,O=new U),u||(m=0,f=0,y=0,M=0);let W=o.extractPoints(c),K=W.shape,ce=W.holes;if(!Ki.isClockWise(K)){K=K.reverse();for(let j=0,q=ce.length;j<q;j++){let te=ce[j];Ki.isClockWise(te)&&(ce[j]=te.reverse())}}let H=Ki.triangulateShape(K,ce),J=K;for(let j=0,q=ce.length;j<q;j++){let te=ce[j];K=K.concat(te)}function ne(j,q,te){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(q,te)}let _e=K.length,Pe=H.length;function ue(j,q,te){let ge,ve,A,se=j.x-q.x,Q=j.y-q.y,Z=te.x-j.x,fe=te.y-j.y,Ae=se*se+Q*Q,Ie=se*fe-Q*Z;if(Math.abs(Ie)>Number.EPSILON){let Ge=Math.sqrt(Ae),Je=Math.sqrt(Z*Z+fe*fe),Ve=q.x-Q/Ge,We=q.y+se/Ge,lt=((te.x-fe/Je-Ve)*fe-(te.y+Z/Je-We)*Z)/(se*fe-Q*Z);ge=Ve+se*lt-j.x,ve=We+Q*lt-j.y;let Zt=ge*ge+ve*ve;if(Zt<=2)return new Se(ge,ve);A=Math.sqrt(Zt/2)}else{let Ge=!1;se>Number.EPSILON?Z>Number.EPSILON&&(Ge=!0):se<-Number.EPSILON?Z<-Number.EPSILON&&(Ge=!0):Math.sign(Q)===Math.sign(fe)&&(Ge=!0),Ge?(ge=-Q,ve=se,A=Math.sqrt(Ae)):(ge=se,ve=Q,A=Math.sqrt(Ae/2))}return new Se(ge/A,ve/A)}let he=[];for(let j=0,q=J.length,te=q-1,ge=j+1;j<q;j++,te++,ge++)te===q&&(te=0),ge===q&&(ge=0),he[j]=ue(J[j],J[te],J[ge]);let me=[],$,oe=he.concat();for(let j=0,q=ce.length;j<q;j++){let te=ce[j];$=[];for(let ge=0,ve=te.length,A=ve-1,se=ge+1;ge<ve;ge++,A++,se++)A===ve&&(A=0),se===ve&&(se=0),$[ge]=ue(te[ge],te[A],te[se]);me.push($),oe=oe.concat($)}for(let j=0;j<m;j++){let q=j/m,te=f*Math.cos(q*Math.PI/2),ge=y*Math.sin(q*Math.PI/2)+M;for(let ve=0,A=J.length;ve<A;ve++){let se=ne(J[ve],he[ve],ge);R(se.x,se.y,-te)}for(let ve=0,A=ce.length;ve<A;ve++){let se=ce[ve];$=me[ve];for(let Q=0,Z=se.length;Q<Z;Q++){let fe=ne(se[Q],$[Q],ge);R(fe.x,fe.y,-te)}}}let Re=y+M;for(let j=0;j<_e;j++){let q=u?ne(K[j],oe[j],Re):K[j];X?(P.copy(w.normals[0]).multiplyScalar(q.x),C.copy(w.binormals[0]).multiplyScalar(q.y),O.copy(g[0]).add(P).add(C),R(O.x,O.y,O.z)):R(q.x,q.y,0)}for(let j=1;j<=h;j++)for(let q=0;q<_e;q++){let te=u?ne(K[q],oe[q],Re):K[q];X?(P.copy(w.normals[j]).multiplyScalar(te.x),C.copy(w.binormals[j]).multiplyScalar(te.y),O.copy(g[j]).add(P).add(C),R(O.x,O.y,O.z)):R(te.x,te.y,p/h*j)}for(let j=m-1;j>=0;j--){let q=j/m,te=f*Math.cos(q*Math.PI/2),ge=y*Math.sin(q*Math.PI/2)+M;for(let ve=0,A=J.length;ve<A;ve++){let se=ne(J[ve],he[ve],ge);R(se.x,se.y,p+te)}for(let ve=0,A=ce.length;ve<A;ve++){let se=ce[ve];$=me[ve];for(let Q=0,Z=se.length;Q<Z;Q++){let fe=ne(se[Q],$[Q],ge);X?R(fe.x,fe.y+g[h-1].y,g[h-1].x+te):R(fe.x,fe.y,p+te)}}}function D(j,q){let te=j.length;for(;--te>=0;){let ge=te,ve=te-1;ve<0&&(ve=j.length-1);for(let A=0,se=h+2*m;A<se;A++){let Q=_e*A,Z=_e*(A+1);ee(q+ge+Q,q+ve+Q,q+ve+Z,q+ge+Z)}}}function R(j,q,te){l.push(j),l.push(q),l.push(te)}function V(j,q,te){G(j),G(q),G(te);let ge=r.length/3,ve=v.generateTopUV(n,r,ge-3,ge-2,ge-1);ie(ve[0]),ie(ve[1]),ie(ve[2])}function ee(j,q,te,ge){G(j),G(q),G(ge),G(q),G(te),G(ge);let ve=r.length/3,A=v.generateSideWallUV(n,r,ve-6,ve-3,ve-2,ve-1);ie(A[0]),ie(A[1]),ie(A[3]),ie(A[1]),ie(A[2]),ie(A[3])}function G(j){r.push(l[3*j+0]),r.push(l[3*j+1]),r.push(l[3*j+2])}function ie(j){a.push(j.x),a.push(j.y)}(function(){let j=r.length/3;if(u){let q=0,te=_e*q;for(let ge=0;ge<Pe;ge++){let ve=H[ge];V(ve[2]+te,ve[1]+te,ve[0]+te)}q=h+2*m,te=_e*q;for(let ge=0;ge<Pe;ge++){let ve=H[ge];V(ve[0]+te,ve[1]+te,ve[2]+te)}}else{for(let q=0;q<Pe;q++){let te=H[q];V(te[2],te[1],te[0])}for(let q=0;q<Pe;q++){let te=H[q];V(te[0]+_e*h,te[1]+_e*h,te[2]+_e*h)}}n.addGroup(j,r.length/3-j,0)})(),(function(){let j=r.length/3,q=0;D(J,q),q+=J.length;for(let te=0,ge=ce.length;te<ge;te++){let ve=ce[te];D(ve,q),q+=ve.length}n.addGroup(j,r.length/3-j,1)})()}this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Fo[r.type]().fromJSON(r)),new i(n,e.options)}},_m={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new Se(a,s),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],p=e[3*n+2],u=e[3*r],f=e[3*r+1],y=e[3*r+2],M=e[3*a],m=e[3*a+1],x=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new Se(s,1-l),new Se(c,1-p),new Se(u,1-y),new Se(M,1-x)]:[new Se(o,1-l),new Se(h,1-p),new Se(f,1-y),new Se(m,1-x)]}},ds=class i extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zc=class i extends br{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ya=class i extends bt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/(r=Math.max(1,r)),f=new U,y=new Se;for(let M=0;M<=r;M++){for(let m=0;m<=n;m++){let x=a+m/n*s;f.x=p*Math.cos(x),f.y=p*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}p+=u}for(let M=0;M<r;M++){let m=M*(n+1);for(let x=0;x<n;x++){let v=x+m,g=v,w=v+n+1,C=v+n+2,P=v+1;o.push(g,w,P),o.push(w,C,P)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hc=class i extends bt{constructor(e=new ko([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=r.length/3,u=h.extractPoints(t),f=u.shape,y=u.holes;Ki.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=y.length;m<x;m++){let v=y[m];Ki.isClockWise(v)===!0&&(y[m]=v.reverse())}let M=Ki.triangulateShape(f,y);for(let m=0,x=y.length;m<x;m++){let v=y[m];f=f.concat(v)}for(let m=0,x=f.length;m<x;m++){let v=f[m];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let m=0,x=M.length;m<x;m++){let v=M[m],g=v[0]+p,w=v[1]+p,C=v[2]+p;n.push(g,w,C),l+=3}}this.setIndex(n),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}},kc=class i extends bt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new U,u=new U,f=[],y=[],M=[],m=[];for(let x=0;x<=n;x++){let v=[],g=x/n,w=0;x===0&&s===0?w=.5/t:x===n&&l===Math.PI&&(w=-.5/t);for(let C=0;C<=t;C++){let P=C/t;p.x=-e*Math.cos(r+P*a)*Math.sin(s+g*o),p.y=e*Math.cos(s+g*o),p.z=e*Math.sin(r+P*a)*Math.sin(s+g*o),y.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),m.push(P+w,1-g),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let g=h[x][v+1],w=h[x][v],C=h[x+1][v],P=h[x+1][v+1];(x!==0||s>0)&&f.push(g,w,P),(x!==n-1||l<Math.PI)&&f.push(w,C,P)}this.setIndex(f),this.setAttribute("position",new $e(y,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gc=class i extends br{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vc=class i extends bt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new U,p=new U,u=new U;for(let f=0;f<=n;f++)for(let y=0;y<=r;y++){let M=y/r*a,m=f/n*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(y/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let y=1;y<=r;y++){let M=(r+1)*f+y-1,m=(r+1)*(f-1)+y-1,x=(r+1)*(f-1)+y,v=(r+1)*f+y;s.push(M,m,v),s.push(m,x,v)}this.setIndex(s),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Wc=class i extends bt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],p=new U,u=new U,f=new U,y=new U,M=new U,m=new U,x=new U;for(let g=0;g<=n;++g){let w=g/n*a*Math.PI*2;v(w,a,s,e,f),v(w+.01,a,s,e,y),m.subVectors(y,f),x.addVectors(y,f),M.crossVectors(m,x),x.crossVectors(M,m),M.normalize(),x.normalize();for(let C=0;C<=r;++C){let P=C/r*Math.PI*2,O=-t*Math.cos(P),X=t*Math.sin(P);p.x=f.x+(O*x.x+X*M.x),p.y=f.y+(O*x.y+X*M.y),p.z=f.z+(O*x.z+X*M.z),l.push(p.x,p.y,p.z),u.subVectors(p,f).normalize(),c.push(u.x,u.y,u.z),h.push(g/n),h.push(C/r)}}for(let g=1;g<=n;g++)for(let w=1;w<=r;w++){let C=(r+1)*(g-1)+(w-1),P=(r+1)*g+(w-1),O=(r+1)*g+w,X=(r+1)*(g-1)+w;o.push(C,P,X),o.push(P,O,X)}function v(g,w,C,P,O){let X=Math.cos(g),W=Math.sin(g),K=C/w*g,ce=Math.cos(K);O.x=P*(2+ce)*.5*X,O.y=P*(2+ce)*W*.5,O.z=P*Math.sin(K)*.5}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},_a=class i extends bt{constructor(e=new Oo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,l=new U,c=new Se,h=new U,p=[],u=[],f=[],y=[];function M(m){h=e.getPointAt(m/t,h);let x=s.normals[m],v=s.binormals[m];for(let g=0;g<=r;g++){let w=g/r*Math.PI*2,C=Math.sin(w),P=-Math.cos(w);l.x=P*x.x+C*v.x,l.y=P*x.y+C*v.y,l.z=P*x.z+C*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)M(m);M(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=r;x++)c.x=m/t,c.y=x/r,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=r;x++){let v=(r+1)*(m-1)+(x-1),g=(r+1)*m+(x-1),w=(r+1)*m+x,C=(r+1)*(m-1)+x;y.push(v,g,C),y.push(g,w,C)}})()})(),this.setIndex(y),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xc=class extends bt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new U,a=new U;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start;for(let f=u,y=u+p.count;f<y;f+=3)for(let M=0;M<3;M++){let m=o.getX(f+M),x=o.getX(f+(M+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,x),du(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,p),du(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new $e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function du(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var b0=Object.freeze({__proto__:null,BoxGeometry:Gn,CapsuleGeometry:Lc,CircleGeometry:Ic,ConeGeometry:Uc,CylinderGeometry:Ho,DodecahedronGeometry:Dc,EdgesGeometry:Nc,ExtrudeGeometry:Fc,IcosahedronGeometry:ds,LatheGeometry:zo,OctahedronGeometry:zc,PlaneGeometry:Yn,PolyhedronGeometry:br,RingGeometry:ya,ShapeGeometry:Hc,SphereGeometry:kc,TetrahedronGeometry:Gc,TorusGeometry:Vc,TorusKnotGeometry:Wc,TubeGeometry:_a,WireframeGeometry:Xc});var Bi=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ho(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ma=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends Ma{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case ld:a=e,o=2*t-n;break;case cd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ld:s=e,l=2*n-t;break;case cd:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(n-t)/(r-t),M=y*y,m=M*y,x=-u*m+2*u*M-u*y,v=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*y+1,g=(-1-f)*m+(1.5+f)*M+.5*y,w=f*m-f*M;for(let C=0;C!==o;++C)a[C]=x*s[h+C]+v*s[c+C]+g*s[l+C]+w*s[p+C];return a}},Yc=class extends Ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),p=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*p+s[l+u]*h;return a}},qc=class extends Ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Mm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,p=h-n,u=h+n;for(let f=0;f!==n;++f){let y=t[h+f];if(y!==t[p+f]||y!==t[u+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,p=s*n;for(let u=0;u!==n;++u)t[p+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ii.prototype.TimeBufferType=Float32Array,ii.prototype.ValueBufferType=Float32Array,ii.prototype.DefaultInterpolation=po;var pr=class extends ii{};pr.prototype.ValueTypeName="bool",pr.prototype.ValueBufferType=Array,pr.prototype.DefaultInterpolation=uo,pr.prototype.InterpolantFactoryMethodLinear=void 0,pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends ii{};Zc.prototype.ValueTypeName="color";var Jc=class extends ii{};Jc.prototype.ValueTypeName="number";var Kc=class extends Ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(a,0,s,c-o,s,c,l);return a}},es=class extends ii{InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion",es.prototype.DefaultInterpolation=po,es.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends ii{};fr.prototype.ValueTypeName="string",fr.prototype.ValueBufferType=Array,fr.prototype.DefaultInterpolation=uo,fr.prototype.InterpolantFactoryMethodLinear=void 0,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends ii{};Qc.prototype.ValueTypeName="vector";var $c=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],y=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},bm=new $c,eh=class{constructor(e){this.manager=e!==void 0?e:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,a){n.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var Kl=new _t,uu=new U,pu=new U,us=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},th=class extends us{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*ha*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ps=class extends ba{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fu=new _t,qa=new U,Ql=new U,nh=class extends us{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),qa.setFromMatrixPosition(e.matrixWorld),n.position.copy(qa),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),r.makeTranslation(-qa.x,-qa.y,-qa.z),fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu)}},er=class extends ba{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new nh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ih=class extends us{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vo=class extends ba{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var x0=new _t,S0=new _t,E0=new _t;var xa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=mu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function mu(){return(typeof performance>"u"?Date:performance).now()}var T0=new U,w0=new kn,A0=new U,R0=new U;var C0=new U,P0=new kn,L0=new U,I0=new U;var ch="\\[\\]\\.:\\/",xm=new RegExp("["+ch+"]","g"),$l="[^"+ch+"]",Sm="[^"+ch.replace("\\.","")+"]",Em=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",$l)+/(WCOD+)?/.source.replace("WCOD",Sm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l)+"$"),Tm=["material","materials","bones","map"],Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Tm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=class{constructor(i,e,t){let n=t||Gt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray],Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U0=new Float32Array(1);var D0=new Se;var N0=new U,O0=new U;var B0=new U;var F0=new U,z0=new _t,H0=new _t;var k0=new U,G0=new Ye,V0=new Ye;var W0=new U,X0=new U,j0=new U;var Y0=new U,q0=new ns;var Z0=new ai;var J0=new U;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ae=null,qo=["// noel.js - a wish for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const halo = light.burst();","await halo.rings();","","const dust = halo.scatter();","await tree.fill(dust);"],Ze={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.48,bloomStart:4.34,bloomEnd:5.42,roseOut:5.26,cloudFull:6.36,skelStart:6.1,skelEnd:6.8,fillStart:6.4,fillEnd:9.25,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},Tt=Math.PI*2,ku=4.25,jt=(i,e,t)=>i<e?e:i>t?t:i,Lt=(i,e,t)=>{let n=jt((t-i)/(e-i),0,1);return n*n*(3-2*n)},hh=i=>1-Math.pow(1-i,3),Am=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Pt=(i,e)=>i+Math.random()*(e-i),ms=(i,e,t)=>i+(e-i)*t,wa=i=>"rgb("+(i[0]|0)+","+(i[1]|0)+","+(i[2]|0)+")";function Zo(i,e,t,n,r,a){a=Math.min(a,n/2,r/2),i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Rm(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),i}function Hu(i,e,t){let n=document.createElement("canvas");n.width=n.height=64;let r=n.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,i),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,Tt),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,Tt),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),n}function Cm(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Tt),e.fill();for(let n=0;n<6;n++)e.save(),e.rotate(n*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,Tt),e.fill(),i}function Pm(i){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let o=i?28:44;for(let p=0;p<o;p++){let u=Math.random()*Tt,f=Math.sqrt(Math.random())*501.76*.68,y=Math.cos(u)*f,M=Math.sin(u)*f*.74,m=501.76*Pt(.15,.31),x=s.createRadialGradient(y,M,0,y,M,m),v=Math.random(),g=v<.4?"255,174,214":v<.7?"255,208,232":v<.88?"240,164,226":"255,232,226";x.addColorStop(0,"rgba("+g+","+Pt(.12,.25).toFixed(3)+")"),x.addColorStop(.42,"rgba("+g+","+Pt(.06,.13).toFixed(3)+")"),x.addColorStop(1,"rgba("+g+",0)"),s.fillStyle=x,s.beginPath(),s.arc(y,M,m,0,Tt),s.fill()}s.filter="blur(10px)";for(let p=0;p<(i?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),f=501.76*Pt(.18,.6),y=Math.cos(u)*f,M=Math.sin(u)*f*.68,m=501.76*Pt(.055,.13),x=s.createRadialGradient(y,M,0,y,M,m);x.addColorStop(0,"rgba(255,235,246,"+Pt(.18,.32).toFixed(3)+")"),x.addColorStop(.52,"rgba(255,198,228,0.09)"),x.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=x,s.beginPath(),s.arc(y,M,m,0,Tt),s.fill()}s.filter="none";let l=i?11e3:24e3;for(let p=0;p<l;p++){let u=Math.pow(Math.random(),.62),f=Math.random()*Tt,y=501.76*u,M=Math.cos(f)*y,m=Math.sin(f)*y,x=.55+.45*Math.pow(.5+.5*Math.sin(f*3+u*10),2),v=jt(1.05-u*.88,.12,1)*x,g=Math.random(),w=g<.56?"255,186,218":g<.8?"255,228,240":g<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+w+","+(Pt(.06,.28)*v).toFixed(3)+")";let C=Pt(.55,1.55);s.beginPath(),s.arc(M,m,C,0,Tt),s.fill()}for(let p=0;p<(i?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,f=Math.random()*Tt,y=Math.cos(f)*501.76*u,M=Math.sin(f)*501.76*u,m=Pt(.8,2),x=s.createRadialGradient(y,M,0,y,M,m*3.2);x.addColorStop(0,"rgba(255,244,250,"+Pt(.55,.9).toFixed(2)+")"),x.addColorStop(.35,"rgba(255,206,234,"+Pt(.18,.32).toFixed(2)+")"),x.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=x,s.beginPath(),s.arc(y,M,m*3.2,0,Tt),s.fill()}let c=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);c.addColorStop(0,"rgba(255,196,226,0.08)"),c.addColorStop(.54,"rgba(255,182,220,0.12)"),c.addColorStop(.82,"rgba(250,162,214,0.06)"),c.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=c,s.beginPath(),s.arc(0,0,501.76,0,Tt),s.fill(),s.globalCompositeOperation="destination-in";let h=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.64,"rgba(0,0,0,0.96)"),h.addColorStop(.84,"rgba(0,0,0,0.48)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,Tt),s.fill(),a}function Lm(i,e,t,n){let r=Lt(Ze.lidStart,Ze.lidEnd,e),a=.9+.1*Lt(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,o=t.h,l=t.x,c=t.y,h=ae.minD,p=.35+.65*Lt(.2,.7,e),u=i.createRadialGradient(l,c-o*.1,0,l,c-o*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),i.fillStyle=u,i.beginPath(),i.arc(l,c-o*.1,s*1.95,0,Tt),i.fill();let f=(.1+.84*Lt(Ze.lidStart-.12,Ze.lidStart+.22,e))*(1-Lt(Ze.flashEnd,Ze.flashEnd+.5,e));if(f>.01){let Z=c-o*.52-r*o*.22,fe=i.createLinearGradient(l-s*2.6,0,l+s*2.6,0);fe.addColorStop(0,"rgba(255,150,200,0)"),fe.addColorStop(.5,"rgba(255,222,238,"+.62*f+")"),fe.addColorStop(1,"rgba(255,150,200,0)"),i.fillStyle=fe,i.fillRect(l-s*2.6,Z-Math.max(.8,o*.012),s*5.2,Math.max(1.6,o*.024))}i.save(),i.translate(l,c),i.scale(a,a);let y=s*.78,M=s*.2,m=s*.085,x=-s*.49,v=o*.48,g=o*.5,w=g-v,C=x+y;i.beginPath(),i.moveTo(x,w),i.lineTo(C,w),i.lineTo(C+M,w-m),i.lineTo(x+M,w-m),i.closePath();let P=i.createLinearGradient(0,w-m,0,w);if(P.addColorStop(0,"#5a2338"),P.addColorStop(1,"#8e3f5c"),i.fillStyle=P,i.fill(),r>.01){let Z=x+y*.46,fe=w-m*.5;i.save(),i.translate(Z,fe),i.scale(1,.66);let Ae=i.createRadialGradient(0,0,0,0,0,s*1.05);Ae.addColorStop(0,"rgba(255,247,251,"+.76*r+")"),Ae.addColorStop(.3,"rgba(255,212,232,"+.48*r+")"),Ae.addColorStop(.66,"rgba(255,150,200,"+.18*r+")"),Ae.addColorStop(1,"rgba(255,130,190,0)"),i.fillStyle=Ae,i.globalCompositeOperation="lighter",i.beginPath(),i.arc(0,0,s*1.05,0,Tt),i.fill(),i.restore()}let O=i.createLinearGradient(x,w,x+y,g);O.addColorStop(0,"#fbd2df"),O.addColorStop(.35,"#f6b7cc"),O.addColorStop(.72,"#ea9cb7"),O.addColorStop(1,"#d57f9d"),i.fillStyle=O,Zo(i,x,w,y,v,s*.018),i.fill(),i.save(),Zo(i,x,w,y,v,s*.018),i.clip();let X=i.createLinearGradient(x,g,x+y*.86,w);X.addColorStop(0,"rgba(255,255,255,0)"),X.addColorStop(.4,"rgba(255,248,252,0.03)"),X.addColorStop(.56,"rgba(255,252,254,0.30)"),X.addColorStop(.66,"rgba(255,240,247,0.07)"),X.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=X,i.fillRect(x,w,y,v);let W=i.createLinearGradient(0,w+v*.62,0,g);W.addColorStop(0,"rgba(120,36,68,0)"),W.addColorStop(1,"rgba(110,32,62,0.26)"),i.fillStyle=W,i.fillRect(x,w,y,v),i.restore(),i.strokeStyle="rgba(255,240,246,0.55)",i.lineWidth=Math.max(1,s*.006),i.beginPath(),i.moveTo(x+s*.015,w+s*.008),i.lineTo(C-s*.015,w+s*.008),i.stroke(),i.strokeStyle="rgba(140,56,86,0.35)",i.beginPath(),i.moveTo(x+s*.015,g-s*.008),i.lineTo(C-s*.015,g-s*.008),i.stroke();let K=i.createLinearGradient(C,w-m,C+M,g);K.addColorStop(0,"#e999b5"),K.addColorStop(.5,"#cf7695"),K.addColorStop(1,"#b25f7d"),i.fillStyle=K,i.beginPath(),i.moveTo(C,w),i.lineTo(C+M,w-m),i.lineTo(C+M,g-m),i.lineTo(C,g),i.closePath(),i.fill();let ce=y*.14,H=x+y*.45,J=i.createLinearGradient(H,0,H+ce,0);J.addColorStop(0,"#f6c9da"),J.addColorStop(.32,"#fff6fa"),J.addColorStop(.62,"#ffe4ee"),J.addColorStop(1,"#edb0c6"),i.fillStyle=J,i.fillRect(H,w,ce,v),i.strokeStyle="rgba(222,148,176,0.55)",i.lineWidth=Math.max(.8,s*.004),i.strokeRect(H,w,ce,v);let ne=C+M*.08,_e=y*.115,Pe=i.createLinearGradient(ne,0,ne+_e,0);Pe.addColorStop(0,"#edb3c8"),Pe.addColorStop(.5,"#ffe4ee"),Pe.addColorStop(1,"#d891ac"),i.fillStyle=Pe,i.beginPath(),i.moveTo(ne,w-m*.08),i.lineTo(ne+_e,w-m*.1),i.lineTo(ne+_e,g-m*.9),i.lineTo(ne,g-m*.88),i.closePath(),i.fill();let ue=w+v*.4,he=v*.13,me=i.createLinearGradient(0,ue,0,ue+he);me.addColorStop(0,"#ffe7f0"),me.addColorStop(.5,"#fff6fa"),me.addColorStop(1,"#f2bcd1"),i.fillStyle=me,i.fillRect(x,ue,y,he),i.beginPath(),i.moveTo(C,ue),i.lineTo(C+M,ue-m),i.lineTo(C+M,ue+he-m),i.lineTo(C,ue+he),i.closePath(),i.fillStyle="rgba(236,168,194,0.9)",i.fill(),i.strokeStyle="rgba(214,140,168,0.5)",i.lineWidth=Math.max(.8,s*.004),i.beginPath(),i.moveTo(x,ue),i.lineTo(x+y,ue),i.moveTo(x,ue+he),i.lineTo(x+y,ue+he),i.stroke();let $=r*o*.33,oe=s*.83,Re=s*.2,D=s*.088,R=o*.16,V=-oe*.5,ee=V+oe,G=V+oe*.48+Re*.3,ie=oe*.135,j=G-ie*.5,q=i.createLinearGradient(j,0,j+ie,0);q.addColorStop(0,"#f6c9da"),q.addColorStop(.32,"#fff6fa"),q.addColorStop(.62,"#ffe4ee"),q.addColorStop(1,"#edb0c6"),i.save(),i.translate(0,w-m*.35-$),i.rotate(-r*.17),i.translate(0,(1-r)*R);let te=i.createLinearGradient(V,-R-D,ee+Re,-R);te.addColorStop(0,"#ffe1ec"),te.addColorStop(.55,"#fbc4d8"),te.addColorStop(1,"#f0a4c0"),i.fillStyle=te,i.beginPath(),i.moveTo(V,-R),i.lineTo(ee,-R),i.lineTo(ee+Re,-R-D),i.lineTo(V+Re,-R-D),i.closePath(),i.fill(),i.fillStyle=q,i.beginPath(),i.moveTo(j,-R),i.lineTo(j+ie,-R),i.lineTo(j+ie+Re,-R-D),i.lineTo(j+Re,-R-D),i.closePath(),i.fill();let ge=i.createLinearGradient(ee,-R,ee+Re,0);ge.addColorStop(0,"#e294b0"),ge.addColorStop(1,"#b96481"),i.fillStyle=ge,i.beginPath(),i.moveTo(ee,-R),i.lineTo(ee+Re,-R-D),i.lineTo(ee+Re,-D),i.lineTo(ee,0),i.closePath(),i.fill();let ve=i.createLinearGradient(V,-R,ee,0);ve.addColorStop(0,"#ffe3ee"),ve.addColorStop(.38,"#fac0d5"),ve.addColorStop(1,"#e999b6"),i.fillStyle=ve,Zo(i,V,-R,oe,R,s*.016),i.fill(),i.fillStyle=q,i.fillRect(j,-R,ie,R),i.strokeStyle="rgba(228,156,184,0.55)",i.lineWidth=Math.max(.8,s*.004),i.strokeRect(j,-R,ie,R),i.strokeStyle="rgba(255,244,249,0.6)",i.beginPath(),i.moveTo(V+s*.02,-R+s*.007),i.lineTo(ee-s*.02,-R+s*.007),i.stroke(),i.save(),i.translate(G,-R-D*.62);let A=s*.2,se=o*.115;for(let Z of[-1,1]){let fe=i.createLinearGradient(0,0,Z*A*.6,se*1.9);fe.addColorStop(0,"#ffeaf2"),fe.addColorStop(.6,"#f9c2d6"),fe.addColorStop(1,"#eb9fbb"),i.fillStyle=fe,i.beginPath(),i.moveTo(Z*A*.12,se*.1),i.bezierCurveTo(Z*A*.42,se*.55,Z*A*.58,se*1.15,Z*A*.72,se*1.72),i.lineTo(Z*A*.5,se*1.52),i.lineTo(Z*A*.38,se*1.86),i.bezierCurveTo(Z*A*.3,se*1.22,Z*A*.12,se*.62,-Z*A*.04,se*.16),i.closePath(),i.fill(),i.strokeStyle="rgba(224,150,178,0.55)",i.lineWidth=Math.max(.8,s*.004),i.stroke()}for(let Z of[-1,1]){i.save(),i.translate(Z*A*.46,-se*.62),i.rotate(Z*.3);let fe=i.createRadialGradient(-Z*A*.24,-se*.18,0,0,0,A*.72);fe.addColorStop(0,"#fff8fb"),fe.addColorStop(.45,"#ffe1ec"),fe.addColorStop(.85,"#f7bdd3"),fe.addColorStop(1,"#e89bb8"),i.fillStyle=fe,i.beginPath(),i.ellipse(0,0,A*.6,se*.78,0,0,Tt),i.fill(),i.strokeStyle="rgba(222,148,176,0.60)",i.lineWidth=Math.max(1,s*.005),i.stroke(),i.beginPath(),i.ellipse(Z*A*.03,se*.03,A*.3,se*.43,Z*-.12,0,Tt);let Ae=i.createLinearGradient(0,-se*.45,0,se*.45);Ae.addColorStop(0,"rgba(98,16,44,0.42)"),Ae.addColorStop(.55,"rgba(132,34,66,0.25)"),Ae.addColorStop(1,"rgba(255,226,238,0.22)"),i.fillStyle=Ae,i.fill(),i.beginPath(),i.ellipse(Z*A*.06,se*.06,A*.27,se*.34,0,.2,Tt*.86),i.strokeStyle="rgba(210,130,160,0.45)",i.lineWidth=Math.max(.8,s*.004),i.stroke(),i.beginPath(),i.ellipse(-Z*A*.12,-se*.2,A*.22,se*.25,0,Math.PI*1.02,Math.PI*1.88),i.strokeStyle="rgba(255,255,255,0.62)",i.lineWidth=Math.max(.9,s*.005),i.stroke(),i.restore()}let Q=i.createRadialGradient(-A*.06,-se*.1,0,0,0,A*.24);if(Q.addColorStop(0,"#ffffff"),Q.addColorStop(.55,"#ffe8f1"),Q.addColorStop(1,"#eaa5bf"),i.fillStyle=Q,i.beginPath(),i.ellipse(0,0,A*.22,se*.42,0,0,Tt),i.fill(),i.strokeStyle="rgba(214,138,166,0.66)",i.lineWidth=Math.max(.9,s*.0045),i.stroke(),i.restore(),i.restore(),e>Ze.lidStart-.18&&e<Ze.flashEnd+.55){let Z=Lt(Ze.lidStart-.18,Ze.lidStart+.2,e)*(1-Lt(Ze.flashEnd,Ze.flashEnd+.55,e));for(let fe=0;fe<16;fe++){let Ae=fe*2.399,Ie=s*(.42+.55*(fe*37%10)/10),Ge=Math.cos(Ae)*Ie,Je=-o*.45+Math.sin(Ae)*Ie*.62,Ve=.4+.6*Math.sin(e*9+fe*1.7),We=Math.max(1,s*.012*(.6+.5*Ve));i.globalAlpha=Z*(.35+.45*Ve),i.fillStyle=fe%3===0?"#ffe0ee":"#fff4fa",i.fillRect(Ge-We/2,Je-We/2,We,We)}i.globalAlpha=1}i.restore()}function Im(i,e,t,n,r){let a=r?11:12.5,s=r?15:18,o=13,l=11,c=20,h=1-Lt(5.35,5.95,e);if(h<=.01)return;let p=Math.min(318,t*.42),u=c+qo.length*s+l*2;i.save(),i.globalAlpha=h*.92,i.fillStyle="rgba(6,10,18,0.70)",Zo(i,22,22,p,u,9),i.fill(),i.strokeStyle="rgba(150,190,235,0.16)",i.lineWidth=1,i.stroke(),i.textAlign="left",i.textBaseline="top",i.font="700 "+(a+1)+"px Consolas,Menlo,monospace",i.fillStyle="#e7c98e",i.fillText("noel.js",22+o,22+l),i.font=a+"px Consolas,Menlo,monospace";let f=qo.reduce((x,v)=>x+v.length,0),M=Math.floor(Lt(.25,Ze.codeEnd,e)*f),m=null;for(let x=0;x<qo.length;x++){let v=qo[x],g=v.slice(0,Math.max(0,Math.min(v.length,M)));M-=v.length,g&&(i.fillStyle=v.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",i.fillText(g,22+o,22+l+c+x*s)),M<0&&!m&&(m={x:22+o+(g?i.measureText(g).width:0),y:22+l+c+x*s}),M===0&&!m&&(m={x:22+o+(g?i.measureText(g).width:0),y:22+l+c+x*s})}m&&Math.floor(e*2.2)%2===0&&(i.fillStyle="#e8f4ff",i.fillText("|",m.x,m.y)),i.restore()}function Um(i,e){let t=i*.5,n=e*.095,r=e*.83,a=i*.215,s=[];for(let o=0;o<9;o++){let l=o/8,c=r-(r-e*.29)*Math.pow(l,1.05),h=e*(.105*(1-l*.55));s.push({cy:c,top:c-h,hw:a*(1-l*.86)*(o===8?.5:1),t:l})}return{cx:t,topY:n,bottomY:r,tiers:s,w:i,h:e}}function Gu(i){return[i.x+i.w*(-.49+.78*.46),i.y+i.h*.02-i.w*.085*.5]}function Dm(i,e,t,n,r){let a=e.bottomY+n*.028,s=e.topY+n*.03,o=Math.max(e.baseHW*1.045,r*.16),l=a-(a-s)*Math.pow(jt(i,0,1),.9),c=o*Math.pow(1-jt(i,0,1),.86)+r*.005,h=-Math.PI/2+i*Tt*ku;return[e.cx+Math.cos(h)*c,l+Math.sin(h)*c*.215,c]}function dh(i,e,t){let n=ae.skel,r=ae.minD,[a,s]=Dm(i,n,e,t,r),o=ae.gift,[l,c]=Gu(o),h=Lt(0,.105,i);return[l+(a-l)*h,c+(s-c)*h]}function Vu(i,e){let t=i.tiers.slice().sort((n,r)=>r.cy-n.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let n=0;n<t.length-1;n++){let r=t[n],a=t[n+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),o=s*s*(3-2*s);return Math.max(2,ms(r.hw,a.hw,o))}}return Math.max(2,t[t.length-1].hw)}function Nm(i){let e=[],t=ae.isMobile?300:460,n=i.bottomY+(i.topY-i.bottomY)*.015,r=i.topY+(i.bottomY-i.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let o=s/t,l=ms(n,r,Math.pow(o,.94)),c=Vu(i,l)*.925,h=-Math.PI*.62+o*Tt*a;e.push([i.cx+Math.cos(h)*c,l+Math.sin(h)*c*.165])}return e}function Wu(){let i=Math.random();return i<.42?[255,154,200]:i<.68?[255,196,222]:i<.84?[240,110,162]:i<.94?[255,232,242]:[255,214,170]}function Om(i){let e=Math.random();return i===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:i===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:i===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:i===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:i===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:i===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function Bm(i,e,t,n){let r=jt(n||0,0,Math.max(0,t-.002)),a=Math.max(18,Math.floor(460*Math.max(.04,t-r))),s=[];for(let o=0;o<=a;o++)s.push(dh(r+(t-r)*o/a,i,e));return s}function Fm(i,e,t,n,r,a,s){if(t<=5e-4||s<=.01)return;let o=jt(n||0,0,Math.max(0,t-.002)),l=Bm(r,a,t,o),c=ae.sc;i.save(),i.lineCap="round",i.lineJoin="round";let h=(u,f)=>{i.lineWidth=u*c,i.strokeStyle=f,i.beginPath(),i.moveTo(l[0][0],l[0][1]);for(let y=1;y<l.length-1;y++){let M=(l[y][0]+l[y+1][0])*.5,m=(l[y][1]+l[y+1][1])*.5;i.quadraticCurveTo(l[y][0],l[y][1],M,m)}i.lineTo(l[l.length-1][0],l[l.length-1][1]),i.stroke()};h(17.5,"rgba(255,126,186,"+.06*s+")"),h(9.5,"rgba(255,180,216,"+.105*s+")"),h(7.3,"rgba(186,30,46,"+.96*s+")"),h(4.55,"rgba(249,235,210,"+.99*s+")"),h(.95,"rgba(255,253,242,"+.72*s+")");let p=Math.floor((ae.isMobile?54:104)*Math.min(1,t*1.25));i.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let f=(u+.5)/p,y=Math.min(.34,t-o),M=Math.max(o,t-.34)+f*y,m=Math.min(l.length-1,Math.floor(jt((M-o)/Math.max(t-o,1e-4),0,1)*(l.length-1))),x=l[m],v=u*2.17,g=.35+.65*Math.sin(e*4.1+v);if(g<=.02)continue;let w=Math.sin(v*2.9)*10*c,C=(.8+1.9*(.5+.5*Math.sin(v*1.3)))*c;i.globalAlpha=jt(s*g,0,1)*.85,i.fillStyle=u%4===0?"#ffc3df":u%4===1?"#fff1f8":u%4===2?"#ff8fc4":"#ffe6c8",i.fillRect(x[0]+w,x[1]+Math.cos(v*1.7)*7,C,C)}i.restore()}function zm(i,e,t,n,r,a){if(r<=.01)return;let s=25*a,o=i.createRadialGradient(e,t,0,e,t,s);o.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),o.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),o.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),o.addColorStop(1,"rgba(255,130,190,0)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,s,0,Tt),i.fill();let l=r*(.62+.18*Math.sin(n*9)),c=i.createLinearGradient(e-s*3.4,0,e+s*3.4,0);c.addColorStop(0,"rgba(255,160,210,0)"),c.addColorStop(.5,"rgba(255,232,244,"+l+")"),c.addColorStop(1,"rgba(255,160,210,0)"),i.fillStyle=c,i.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),i.globalAlpha=l,i.fillStyle="#fff0f6",i.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),i.globalAlpha=1}function Sr(i,e){let t=Math.sin(i*127.1+e*311.7+.137)*43758.5453123;return t-Math.floor(t)}function Hm(i){let e=i?[82,62,44]:[176,132,104],t=[];for(let n=0;n<3;n++){let r=e[n];for(let a=0;a<r;a++){let s=n*1e3+a,o=Sr(s,5),l=o<.46?[255,243,250]:o<.74?[255,210,234]:o<.92?[255,164,214]:[255,228,190];t.push({a:a/r*Tt+(Sr(s,1)-.5)*.055+n*.41,layer:n,rj:.955+.09*Sr(s,2),size:.85+2.05*Math.pow(Sr(s,3),1.7),ph:Sr(s,4)*Tt,sp:2.1+3.6*Sr(s,6),lift:.55+.85*Sr(s,7),col:l})}}return t}function km(i,e,t){let n=Ze.climbEnd-.14,r=Ze.roseOut+.38;if(e<n||e>r)return;let a=jt((e-n)/(r-n),0,1),s=ae.roseHoldX,o=ae.roseHoldY,l=ae.minD,c=Lt(0,.14,a),h=1-Lt(.64,1,a);if(c*h<=.01)return;let p=hh(jt((e-n)/.38,0,1)),u=c*h*p;i.save(),i.globalCompositeOperation="lighter",i.translate(s,o),i.scale(1,.19);let f=i.createRadialGradient(0,0,l*.08,0,0,l*.48);f.addColorStop(0,"rgba(255,214,238,0)"),f.addColorStop(.68,"rgba(255,164,214,"+.04*u+")"),f.addColorStop(.86,"rgba(255,222,242,"+.095*u+")"),f.addColorStop(1,"rgba(255,150,205,0)"),i.fillStyle=f,i.beginPath(),i.arc(0,0,l*.48,0,Tt),i.fill(),i.restore();let y=[1,.7,1.22],M=[0,.075,.035],m=[1,.68,.38],x=[.55,1.05,.32];i.save(),i.globalCompositeOperation="lighter";let v=ae.bloomRings||[];for(let g=0;g<v.length;g++){let w=v[g],C=w.layer,P=jt((a-M[C])/(1-M[C]),0,1),O=hh(jt((e-n-M[C]*.55)/.36,0,1)),X=Lt(.27,.96,P),W=Lt(0,.17,P),K=1-Lt(.61,1,P),ce=W*K*m[C];if(ce<=.012)continue;let H=.58+.42*Math.sin(e*w.sp+w.ph),J=jt(ce*(.46+.54*H),0,1);if(J<=.015)continue;let ne=l*(.06+.34*O+.075*X)*y[C],_e=l*(.022+.058*O+.028*X)*y[C],Pe=w.a+(C===2?e*.2:0),ue=.5-.5*Math.sin(Pe),he=o+[.004,-.016,.012][C]*l-X*x[C]*l*.03,me=s+Math.cos(Pe)*ne*w.rj+Math.cos(Pe)*X*l*.016*w.lift,$=he+Math.sin(Pe)*_e*w.rj-X*l*(.008+.04*ue)*w.lift*(C===1?1.15:1),oe=w.size*t*(.78+.38*H);if(i.globalAlpha=J,w.size>2.15){let Re=oe*5.4;i.globalAlpha=J*.48,i.drawImage(ae.lightSprite,me-Re/2,$-Re/2,Re,Re),i.globalAlpha=J}i.fillStyle=wa(w.col),i.beginPath(),i.arc(me,$,oe*.62,0,Tt),i.fill(),w.size>2.05&&C===0&&(i.globalAlpha=J*.55,i.fillRect(me-oe*1.25,$-oe*.14,oe*2.5,oe*.28),i.fillRect(me-oe*.14,$-oe*1.25,oe*.28,oe*2.5))}i.restore()}function Gm(i,e,t){let n=Lt(Ze.roseOut-.34,Ze.roseOut+.46,e)*t;if(n<=.01)return;let r=ae.cloud,a=ae.w,s=ae.h,o=.042*e;i.save(),i.translate(r.x,r.y),i.scale(1,r.sq);let l=i.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);l.addColorStop(0,"rgba(255,192,224,"+.17*n+")"),l.addColorStop(.5,"rgba(255,164,212,"+.1*n+")"),l.addColorStop(.82,"rgba(240,136,200,"+.035*n+")"),l.addColorStop(1,"rgba(240,136,200,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,r.R*1.16,0,Tt),i.fill(),i.rotate(o),i.globalCompositeOperation="lighter",i.globalAlpha=n*.8;let c=r.R*2;i.drawImage(ae.cloudTex,-r.R,-r.R,c,c),i.rotate(.8-o*1.5),i.globalAlpha=n*.3,i.drawImage(ae.cloudTex,-r.R*.88,-r.R*.88,c*.88,c*.88),i.rotate(-2.1+o*.8),i.globalAlpha=n*.13;let h=c*1.08;i.drawImage(ae.cloudTex,-h/2,-h/2,h,h),i.restore()}function fs(i,e){return 1}function Vm(i,e,t,n,r){if(n<=.001)return;let a=30*r*(.55+.45*n),s=.94+.06*Math.sin(performance.now()*.0022),o=i.createRadialGradient(e,t,0,e,t,a*3.3);o.addColorStop(0,"rgba(255,247,214,"+.68*n+")"),o.addColorStop(.26,"rgba(255,218,146,"+.34*n+")"),o.addColorStop(.62,"rgba(255,192,108,"+.11*n+")"),o.addColorStop(1,"rgba(255,178,90,0)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,a*3.3,0,Tt),i.fill();let l=(u,f,y,M)=>{i.beginPath();for(let m=0;m<u*2;m++){let x=-Math.PI/2+M+m*Math.PI/u,v=m%2===0?f:y,g=e+Math.cos(x)*v,w=t+Math.sin(x)*v;m===0?i.moveTo(g,w):i.lineTo(g,w)}i.closePath()};i.save(),i.globalCompositeOperation="lighter",(u=>{let f=i.createLinearGradient(e-u,0,e+u,0);f.addColorStop(0,"rgba(255,214,140,0)"),f.addColorStop(.5,"rgba(255,246,214,"+.66*n+")"),f.addColorStop(1,"rgba(255,214,140,0)"),i.fillStyle=f,i.fillRect(e-u,t-.9*r,u*2,1.8*r),i.save(),i.translate(e,t),i.rotate(Math.PI/2),i.fillStyle=f,i.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),i.restore()})(a*2.6),i.restore(),i.save(),i.shadowColor="rgba(255,188,84,0.88)",i.shadowBlur=a*.62;let h=i.createLinearGradient(e,t-a,e,t+a);h.addColorStop(0,"rgba(255,242,178,"+.96*n+")"),h.addColorStop(.48,"rgba(255,205,98,"+.96*n+")"),h.addColorStop(1,"rgba(224,146,48,"+.92*n+")"),i.fillStyle=h,l(5,a*s,a*.43*s,0),i.fill(),i.restore();let p=i.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+n+")"),p.addColorStop(.42,"rgba(255,246,204,"+n+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*n+")"),i.fillStyle=p,l(5,a*.72*s,a*.3*s,0),i.fill(),i.fillStyle="rgba(255,255,248,"+.96*n+")",i.beginPath(),i.arc(e,t,a*.13,0,Tt),i.fill()}function Wm(){let e=ae.isMobile?3600:9e3,t=[];for(let n=0;n<e;n++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Pt(3.2,5.4):a===5?Pt(3,5.1):a===6?Pt(2.3,4.3):a===1?Pt(1.35,2.45):a===4?Pt(1.05,2.5):a===0?Pt(2,4.8):Pt(1.05,2.1);t.push({idx:n,kind:a,size:s,color:Om(a),pink:Wu(),delay:Math.random(),cloudAngle:Math.random()*Tt,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Pt(-.8,.8),burstAngle:Math.random()*Tt,burstDist:.14+.86*Math.random(),burstSpin:Pt(-1.4,1.4),swirl:Pt(-1,1),lift:Pt(.5,1),tw:Math.random()*Tt,twSpeed:Pt(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function Xm(){let i=ae.skel,e=ae.treeRibbonPts,t=ae.minD,n=i.bottomY+(i.topY-i.bottomY)*.012,r=i.topY+(i.bottomY-i.topY)*.072;for(let a of ae.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*Tt,u=ae.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=i.cx+Math.cos(p)*u,a.ty=i.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),o=ms(n,r,s),l=Vu(i,o)*(.91+.075*Math.random()),c=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(c=(c<0?-1:1)*(.52+.45*Math.random()));let h=i.cx+c*l;if(a.tx=h,a.ty=o,a.tnx=c,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=jt(.43*s+.33*(1-Math.abs(c))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Pt(-2.2,2.2),a.ty=u[1]+Pt(-2.2,2.2),a.tnx=(u[0]-i.cx)/Math.max(1,i.baseHW||t*.2),a.tny=.6,a.order=jt(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function jm(i,e){if(e<Ze.bloomStart)return;let t=ae.skel,n=ae.w,r=ae.h,a=ae.minD,s=ae.cloud,o=ae.sc,l=s.x,c=s.y,h=s.R,p=s.R*s.sq,u=ae.roseHoldX,f=ae.roseHoldY,y=ae.isMobile?420:880,M=Ze.bloomStart+.42,m=Lt(Ze.bloomStart+.34,Ze.bloomStart+.62,e),x=Lt(Ze.roseOut-.06,Ze.roseOut+.42,e);i.save(),i.globalCompositeOperation="lighter";for(let v=0;v<ae.parts.length;v++){if(v>=y&&e<Ze.roseOut)continue;let g=ae.parts[v],w=g.cloudAngle+g.cloudSpin*e,C=g.cloudR,P=l+Math.cos(w)*h*C,O=c+Math.sin(w)*p*C,X=hh(jt((e-M-g.delay*.16)/.72,0,1)),W=g.burstAngle,K=g.burstDist>.42?.8+.2*g.burstDist:.24+.55*g.burstDist,ce=.5-.5*Math.sin(W),H=u+Math.cos(W)*a*(.035+.56*X*K),J=f+Math.sin(W)*a*(.018+.038*X*K)-X*a*(.01+.032*ce)*g.lift;H+=Math.cos(W)*x*a*.03*K,J-=x*a*(.012+.026*ce)*K*g.lift;let ne=v<y?m*(.2+.66*X)*(.48+.52*Math.sin(e*g.twSpeed+g.tw))*(1-.5*x):0;ne<0&&(ne=0);let _e=g.pink[0],Pe=g.pink[1],ue=g.pink[2],he=_e,me=Pe,$=ue,oe=Lt(Ze.roseOut+g.delay*.24,Ze.cloudFull+g.delay*.16,e);if(oe>0){let V=Math.sin(oe*Math.PI)*a*.022*g.swirl;H+=(P-H)*oe+V,J+=(O-J)*oe+Math.sin(oe*Math.PI)*a*.025;let ee=oe*(.38+.44*Math.sin(e*g.twSpeed+g.tw));ne=v<y?Math.max(ne*(1-oe),ee):ee*Lt(Ze.roseOut,Ze.roseOut+.26,e)}let Re=0;if(e>=Ze.fillStart){let V=Ze.fillStart+g.order*1.38,ee=Lt(V,V+.95,e);if(Re=ee,ee>0){let G=1-ee,ie=(g.tx-t.cx)/Math.max(1,t.baseHW),j=a*.042*g.lift,q=l+jt(ie,-1.5,1.5)*h*(.22+.3*g.cloudR)+g.swirl*a*.012,te=c+(g.cloudR-.46)*p*.85,ge=g.tx,ve=g.ty,A=ms(q,ge,.32)+g.swirl*a*.05,se=ms(te,ve,.3)-j,Q=ge+(ie>=0?1:-1)*a*.03*(.3+.7*(1-g.tny)),Z=ve+a*.02,fe=G*G*G*q+3*G*G*ee*A+3*G*ee*ee*Q+ee*ee*ee*ge,Ae=G*G*G*te+3*G*G*ee*se+3*G*ee*ee*Z+ee*ee*ee*ve;H=fe,J=Ae;let Ie=Lt(.16,.82,ee);he=_e+(g.color[0]-_e)*Ie,me=Pe+(g.color[1]-Pe)*Ie,$=ue+(g.color[2]-ue)*Ie,ee>=1?(H=g.tx+Math.sin(e*.8+g.tw)*1.1,J=g.ty+Math.sin(e*1.15+g.tw)*.9,ne=.78+.22*Math.sin(e*g.twSpeed+g.tw)):ne=(.6+.4*Math.sin(e*g.twSpeed+g.tw))*Lt(0,.14,ee)}}if(ne<=.015)continue;let D=fs(H,J);if(D<=.015)continue;ne*=D,ne>1&&(ne=1);let R=Re>=.9;if(i.globalCompositeOperation=R&&(g.kind===0||g.kind===2||g.kind===3||g.kind===5||g.kind===6)?"source-over":"lighter",i.globalAlpha=ne*(R?1:.82),R&&g.kind===1){let V=g.size*3.7*o;i.globalAlpha=ne*.86,i.drawImage(ae.lightSprite,H-V/2,J-V/2,V,V),i.globalAlpha=ne,i.fillStyle=wa([Math.min(255,he+18),Math.min(255,me+18),Math.min(255,$+18)]);let ee=g.size*1.05*o;i.fillRect(H-ee/2,J-ee/2,ee,ee)}else if(R&&(g.kind===2||g.kind===5)){let V=g.size*1.14*o*g.sprite;i.drawImage(g.kind===2?ae.redBauble:ae.goldBauble,H-V,J-V,V*2,V*2)}else if(R&&g.kind===6){let V=g.size*1.35*o*g.sprite;i.globalAlpha=ne*.92,i.drawImage(ae.snowSprite,H-V,J-V,V*2,V*2)}else if(R&&g.kind===4){let V=g.size*1.05*o;i.fillStyle=wa([he,me,$]),i.fillRect(H-V*.16,J-V*1.35,V*.32,V*2.7),i.fillRect(H-V*1.35,J-V*.16,V*2.7,V*.32)}else if(R&&g.kind===0){let V=g.size*o;i.fillStyle=wa([he,me,$]),i.fillRect(H-V*.62,J-V*.32,V*1.24,V*.64),i.fillStyle="rgba(106,154,116,"+.55*ne+")",i.fillRect(H-V*.2,J-V*.58,V*.4,V*1.16)}else{let V=g.size*o*(R?1:.66);i.fillStyle=wa([he,me,$]),i.fillRect(H-V/2,J-V/2,V,V)}}i.restore()}function Ym(i,e,t,n){let r=ae.fallers,a=ae.isMobile?300:640;if(e>=Ze.climbStart&&e<=Ze.climbEnd+.05&&i>0){ae.emitAcc+=i*(ae.isMobile?170:330);let o=ae.sNow;for(;ae.emitAcc>=1;){if(ae.emitAcc-=1,o<=.01)continue;let l=Math.max(0,o-Math.pow(Math.random(),1.6)*.07),c=dh(l,t,n),h=Math.sin(l*Tt*ku-Math.PI/2),p={x:c[0]+Pt(-13,13),y:c[1]+Pt(-11,11),vx:Pt(-24,28)-h*10,vy:Pt(10,38),g:Pt(10,24),life:0,max:Pt(2.8,5),size:Pt(1.75,3.45),ph:Pt(0,Tt),col:Wu(),swirl:Pt(-1,1)};r.length>=a?r[ae.emitIdx++%a]=p:r.push(p)}}qm(i,e)}function qm(i,e){let t=ae.fallers;if(t.length){ae.ctx.save(),ae.ctx.globalCompositeOperation="lighter";for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life+=i,r.life>=r.max||r.y>ae.h+20){t.splice(n,1);continue}r.vy+=r.g*i,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*i,r.y+=r.vy*i;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let o=fs(r.x,r.y);if(o<=.01)continue;s*=o*Lt(0,.12,a);let l=r.size*ae.sc;if(ae.ctx.globalAlpha=s,r.size>2.35){let c=l*5.6;ae.ctx.globalAlpha=s*.55,ae.ctx.drawImage(ae.lightSprite,r.x-c/2,r.y-c/2,c,c),ae.ctx.globalAlpha=s}ae.ctx.fillStyle=wa(r.col),ae.ctx.beginPath(),ae.ctx.arc(r.x,r.y,l*.62,0,Tt),ae.ctx.fill(),r.size>2&&(ae.ctx.globalAlpha=s*.5,ae.ctx.fillRect(r.x-l*1.5,r.y-l*.16,l*3,l*.32),ae.ctx.fillRect(r.x-l*.16,r.y-l*1.5,l*.32,l*3))}ae.ctx.restore()}}function Xu(){let i=window.innerWidth,e=window.innerHeight,t=Math.min(i,e),n=null;try{n=ae.getSkeleton&&ae.getSkeleton()}catch{}(!n||!n.tiers||!n.tiers.length)&&(n=Um(i,e)),n.baseHW=n.tiers[0].hw,ae.w=i,ae.h=e,ae.minD=t,ae.skel=n,ae.sc=jt(t/900,.72,1.22);let r=jt(t*.225,142,238)*(ae.isMobile?.88:1),a=r*.88;ae.gift={w:r,h:a,x:n.cx,y:Math.min(e-a*.95,n.bottomY-a*.44)},ae.roseR=jt(t*.166,88,176),ae.roseHoldX=n.cx,ae.roseHoldY=n.topY+e*.03,ae.cloud={x:i*.5,y:Math.min(e*.93,n.bottomY+e*.095),R:i*.575,sq:ae.isMobile?.265:.205},ae.revealCx=n.cx,ae.revealCy=n.topY+(n.bottomY-n.topY)*.52,ae.feather=Math.max(150,t*.34),ae.maxR=Math.hypot(Math.max(ae.revealCx,i-ae.revealCx),Math.max(ae.revealCy,e-ae.revealCy))+ae.feather*.72,ae.treeRibbonPts=Nm(n),Xm()}function ju(i){if(ae||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=!!(i&&i.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"transparent"});let n=document.createElement("div");Object.assign(n.style,{position:"absolute",inset:"0",willChange:"mask-image, -webkit-mask-image"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),n.appendChild(r),n.appendChild(a),t.appendChild(n),document.body.appendChild(t);let s=a.getContext("2d"),o=Math.min(window.devicePixelRatio||1,2),l=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*o)),a.height=Math.max(1,Math.floor(window.innerHeight*o)),ae&&Xu()};ae={active:!0,start:performance.now(),stage:t,veil:n,dark:r,canvas:a,ctx:s,dpr:o,isMobile:e,getSkeleton:i&&i.getSkeleton||null,onFinish:i&&i.onFinish||null,onReveal:i&&i.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:l},ae.cloudTex=Pm(e),ae.lightSprite=Rm(),ae.redBauble=Hu("#ff6b5d","#a41622","#ffd4b2"),ae.goldBauble=Hu("#ffe28a","#b7781e","#fff9dd"),ae.snowSprite=Cm(),ae.bloomRings=Hm(e),ae.parts=Wm(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:ae.skel,roseHoldY:ae.roseHoldY,roseHoldX:ae.roseHoldX,roseR:ae.roseR,cloud:ae.cloud,gift:ae.gift,parts:ae.parts.length})),ae.bgStars=[];for(let c=0;c<90;c++)ae.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*Tt});l(),window.addEventListener("resize",l),t.addEventListener("pointerdown",()=>Yu(),{once:!0}),uh()}function uh(){if(!ae||!ae.active)return;let i=Math.max(0,(performance.now()-ae.start)/1e3),e=ae.lastT==null?0:jt(i-ae.lastT,0,.05);ae.lastT=i;let{ctx:t,dpr:n,isMobile:r}=ae,a=window.innerWidth,s=window.innerHeight;(a!==ae.w||s!==ae.h)&&Xu();let o=ae.minD,l=ae.sc,c=ae.skel;if(t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,a,s),i>=Ze.revealStart){if(!ae.revealed){ae.revealed=!0;try{ae.onReveal&&ae.onReveal()}catch{}}ae.revealK=Lt(Ze.revealStart,Ze.revealEnd,i),ae.holeR=(ae.maxR+ae.feather*.45)*Math.pow(ae.revealK,1.12);let m=Math.max(0,ae.holeR-ae.feather*.32),x=ae.holeR+ae.feather,v="radial-gradient(circle at "+ae.revealCx.toFixed(1)+"px "+ae.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+m.toFixed(1)+"px, rgba(0,0,0,1) "+x.toFixed(1)+"px)";ae.veil.style.webkitMaskImage=v,ae.veil.style.maskImage=v}if(ae.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let m=0;m<ae.bgStars.length;m++){let x=ae.bgStars[m],v=x.x*a,g=x.y*s,w=fs(v,g);w<=.01||(t.globalAlpha=x.a*w*(.65+.35*Math.sin(i*1.7+x.ph)),t.fillStyle="#a9c0dd",t.fillRect(v,g,x.r,x.r))}t.restore()}let h=fs(Math.max(0,c.cx-a*.5),s*.5)*1;Im(t,i,a,s,r);let p=jt((i-Ze.climbStart)/(Ze.climbEnd-Ze.climbStart),0,1),u=i<Ze.climbStart?0:i>=Ze.climbEnd?1:Am(p);ae.sNow=u;let f=dh(u,a,s),y=1,M=1-Lt(1.6,2.42,i);if(M>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=M,t.globalCompositeOperation="source-over",Lm(t,i,ae.gift,l),t.restore()),i>Ze.roseOut-.34&&Gm(t,i,1),i>=Ze.climbStart){let x=(1-Lt(Ze.fillStart+.35,Ze.fillStart+1.65,i))*fs(c.cx,s*.5),v=Lt(1.95,2.65,i)*.076;u>v+.01&&Fm(t,i,u,v,a,s,x);let w=(1-Lt(Ze.roseOut-.02,Ze.roseOut+.4,i))*Lt(Ze.flash-.08,Ze.flash+.12,i);if(w>.01){t.save(),t.globalCompositeOperation="lighter";let C=Lt(Ze.climbEnd-.18,Ze.climbEnd+.12,i)*(1-Lt(Ze.roseOut,Ze.roseOut+.34,i));zm(t,f[0],f[1],i,w,l*(1+.24*C)),t.restore()}if(i>=Ze.flash-.08&&i<=Ze.flashEnd){let C=Math.sin(jt((i-Ze.flash)/.36,0,1)*Math.PI),[P,O]=Gu(ae.gift);t.save(),t.globalCompositeOperation="lighter";let X=t.createRadialGradient(P,O,0,P,O,ae.gift.w*1.45);X.addColorStop(0,"rgba(255,255,255,"+.94*C+")"),X.addColorStop(.34,"rgba(255,206,232,"+.56*C+")"),X.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=X,t.beginPath(),t.arc(P,O,ae.gift.w*1.45,0,Tt),t.fill(),t.restore()}}Ym(e,i,a,s),jm(t,i),km(t,i,l),Vm(t,c.cx,c.topY,Lt(Ze.fillEnd-.1,Ze.fillEnd+.54,i)*y,l),i>=Ze.total&&Yu()}function Yu(){if(!ae||!ae.active)return;ae.active=!1;try{ae.resize&&window.removeEventListener("resize",ae.resize)}catch{}let i=ae.stage;if(i){i.style.pointerEvents="none";try{i.remove()}catch{}}let e=ae.onFinish;if(ae.onFinish=null,ae.onReveal=null,e)try{e()}catch{}}var Jo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zm=new fa(-1,1,1,-1,0,1),ph=class extends bt{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},Jm=new ph,Aa=class{constructor(e){this._mesh=new at(Jm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ko=class extends ci{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ea.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Aa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var gs=class extends ci{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Qo=class extends ci{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $o=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Se);this._width=n.width,this._height=n.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ko(Jo),this.copyPass.material.blending=vu,this.clock=new xa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),s.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gs!==void 0&&(s instanceof gs?n=!0:s instanceof Qo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var el=class extends ci{constructor(e,t,n=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ye}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var qu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ra=class i extends ci{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new Ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(a,s,{type:ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Rn(a,s,{type:ri});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Rn(a,s,{type:ri});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let o=qu;this.highPassUniforms=Ea.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Se(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Jo;this.copyUniforms=Ea.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ut,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ye,this.oldClearAlpha=1,this.basic=new $t,this.fsQuad=new Aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,r),this.renderTargetsVertical[a].setSize(n,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Se(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ra.BlurDirectionX=new Se(1,0);Ra.BlurDirectionY=new Se(0,1);var tl=class extends ga{constructor(e=null){super();let t=new Gn;t.deleteAttribute("uv");let n=new Bi({side:Mn}),r=new Bi,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new er(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new at(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new at(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new at(t,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new at(t,r);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let p=new at(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new at(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new at(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let y=new at(t,Ca(50));y.position.set(-16.116,14.37,8.208),y.scale.set(.1,2.428,2.739),this.add(y);let M=new at(t,Ca(50));M.position.set(-16.109,18.021,-8.207),M.scale.set(.1,2.425,2.751),this.add(M);let m=new at(t,Ca(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new at(t,Ca(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let v=new at(t,Ca(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let g=new at(t,Ca(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ca(i){let e=new $t;return e.color.setScalar(i),e}if(!window.__TREE_APP_BOOTED__){let c=function(){return n?Promise.resolve(null):new Promise(d=>{let b=indexedDB.open(t,1);b.onupgradeneeded=S=>{let E=S.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},b.onsuccess=S=>{l=S.target.result,d(l)},b.onerror=()=>d(null)})},h=function(d){if(!l)return null;let b=l.transaction("photos","readwrite"),S=Date.now()+Math.random().toString();return b.objectStore("photos").add({id:S,data:d}),S},p=function(){return n?Promise.resolve(n.photos||[]):l?new Promise(d=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=b=>d(b.target.result)}):Promise.resolve([])},u=function(d){l&&l.transaction("photos","readwrite").objectStore("photos").delete(d)},f=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},y=function(d){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:d})},M=function(){return n&&n.music?Promise.resolve(m(n.music)):l?new Promise(d=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=b=>d(b.target.result?b.target.result.data:null)}):Promise.resolve(null)},m=function(d){for(var b=d.split(","),S=b[0].match(/:(.*?);/)[1],E=atob(b[1]),L=E.length,_=new Uint8Array(L);L--;)_[L]=E.charCodeAt(L);return new Blob([_],{type:S})},pe=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=nt?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let d=document.getElementById("input-line2");if(d.tagName==="INPUT"){let _=document.createElement("textarea");_.id="input-line2",_.className="input-glass",_.placeholder="第二行文字，可输入多行",_.setAttribute("oninput","updateTextConfig()"),d.replaceWith(_)}let b=document.getElementById("font-select");if(!b.querySelector('option[value="cyber"]')){let _=document.createElement("option");_.value="cyber",_.textContent="赛博浪漫",b.appendChild(_)}if(!document.getElementById("cyber-code")){let _=document.createElement("div");_.id="cyber-code",_.setAttribute("aria-hidden","true"),_.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(_)}let S=Pa();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=S.line1,document.getElementById("display-line2").innerText=S.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let L=document.querySelector("#mb-grab span");L&&(L.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",_=>{tr(_.target.files),_.target.value=""}),nt||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},tr=function(d){Array.from(d||[]).forEach(b=>{if(!b.type.startsWith("image/"))return;let S=new FileReader;S.onload=E=>{let L=h(E.target.result);vt(E.target.result,L)},S.readAsDataURL(b)})},Dn=function(){let d=document.getElementById("photo-panel-list");if(!d)return;let b=P.filter(S=>S.type==="PHOTO");document.getElementById("photo-panel-count").textContent=b.length+" 张",d.innerHTML="",b.forEach((S,E)=>{let L=document.createElement("button");L.className="photo-list-button"+(a.focusTarget===S.mesh?" active":"");let _=document.createElement("img");_.alt="",_.src=S.source||S.roundTexture?.image?.toDataURL()||"";let I=document.createElement("span");I.textContent="回忆 "+String(E+1).padStart(2,"0"),L.append(_,I),L.addEventListener("click",()=>focusPhotoById(S.photoId)),d.appendChild(L)})},vs=function(){let d=document.getElementById("title-container"),b=!1,S=0,E=0,L=I=>{let T=d.getBoundingClientRect();b=!0,S=I.clientX-T.left,E=I.clientY-T.top,d.style.transform="none",d.style.right="auto",d.style.left=T.left+"px",d.style.top=T.top+"px"},_=I=>{if(!b)return;let T=window.innerWidth,N=window.innerHeight;d.style.left=Math.max(-30,Math.min(T-60,Math.round(I.clientX-S)))+"px",d.style.top=Math.max(0,Math.min(N-70,Math.round(I.clientY-E)))+"px"};d.addEventListener("pointerdown",I=>{try{d.setPointerCapture(I.pointerId)}catch{}L(I)}),d.addEventListener("pointermove",_),["pointerup","pointercancel","pointerleave"].forEach(I=>d.addEventListener(I,()=>{b=!1}))},Pa=function(){return{line1:"Merry Christmas",line2:nt?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},un=function(d,b,S){let E=nn.clamp((S-d)/(b-d),0,1);return E*E*(3-2*E)},Tr=function(d){te.forEach(b=>{let S=b.userData.introKind==="core"?b.geometry.index?.count||b.geometry.attributes.position.count:b.userData.count;if(!S)return;let E=Math.floor(S*d);b.geometry.setDrawRange(0,b.userData.introKind==="core"?Math.floor(E/3)*3:E)})},ys=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(He.active=!0,He.start=performance.now(),He.tree=0,He.ribbon=0,He.heart=0,He.ground=0,He.dust=0,He.photos=0,He.codeTyped=-1,He.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(d=>({element:d,html:d.innerHTML,text:d.textContent})),He.codeTotal=He.codeLines.reduce((d,b)=>d+b.text.length,0),He.line1=document.getElementById("display-line1").innerText,He.line2=document.getElementById("display-line2").innerText,He.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Tr(0))},Zn=function(){He.active&&(He.active=!1,He.tree=1,He.ribbon=1,He.heart=1,He.ground=1,He.dust=1,He.photos=1,He.codeLines.forEach(d=>{d.element.innerHTML=d.html}),document.getElementById("display-line1").innerText=He.line1,document.getElementById("display-line2").innerText=He.line2,document.getElementById("display-line2").style.opacity=He.line2Opacity,Q?.userData.lidGroup&&(Q.userData.lidGroup.position.y=0),Q?.userData.light&&(Q.userData.light.intensity=.6),Tr(1))},_s=function(){if(!He.active)return;let d=(performance.now()-He.start)/1e3;if(d>=10){Zn();return}He.tree=un(2.2,7,d),He.ribbon=un(.6,3.8,d),He.heart=un(6.7,7.7,d),He.ground=un(2.6,4.4,d),He.dust=un(3.8,7.8,d),He.photos=un(4.8,6.5,d);let b=Math.floor(un(0,6.4,d)*He.codeTotal);if(b!==He.codeTyped){He.codeTyped=b;let S=b,E=-1;He.codeLines.forEach((_,I)=>{let T=Math.max(0,Math.min(_.text.length,S));_.element.textContent=_.text.slice(0,T),S-=T,T<_.text.length&&E<0&&(E=I)}),E<0&&(E=He.codeLines.length-1);let L=He.codeLines[E];if(L){let _=document.createElement("span");_.className="code-cursor",_.textContent=L.element.textContent,L.element.replaceChildren(_)}}document.getElementById("display-line1").textContent=He.line1.slice(0,Math.floor(un(7,8.7,d)*He.line1.length)),document.getElementById("display-line2").textContent=He.line2.slice(0,Math.floor(un(8.1,9.8,d)*He.line2.length)),Q?.userData.lidGroup&&(Q.userData.lidGroup.position.y=.65*un(.2,1.1,d)*(1-un(3.8,5.4,d))),Q?.userData.light&&(Q.userData.light.intensity=.6+4*un(.4,1.4,d)*(1-un(4.5,7,d))),Tr(He.ribbon)},Ms=function(){let d=window.innerWidth,b=window.innerHeight;if(!C||!v||!r||!r.particles)return null;C.updateMatrixWorld(!0),v.updateMatrixWorld(!0);let S=r.particles.treeHeight,E=r.particles.treeRadius,L=(N,k,z=0)=>{let B=new U(N,k,z).applyMatrix4(C.matrixWorld).project(v);return[(B.x*.5+.5)*d,(1-(B.y*.5+.5))*b]},_=[];for(let N=0;N<=8;N++){let k=N/8,z=-S/2+3.8+k*(S-4.5),B=4-k*1.1,re=E*Math.pow(1-k,.86)+.18,Y=z-B*.52,le=L(0,Y),Te=L(re*1.02,Y),Ee=L(0,z);_.push({cy:le[1],top:Ee[1],hw:Math.abs(Te[0]-le[0]),t:k})}_.sort((N,k)=>k.cy-N.cy);let I=L(0,S/2+1.45,0),T=L(0,-S/2+3.8-4*.52,0);return{cx:L(0,0,0)[0],topY:I[1],bottomY:T[1],tiers:_,w:d,h:b}},bi=function(){let d=JSON.parse(localStorage.getItem("v16_text_config")),b=Pa(),S=d&&d.line1==="把回忆，"&&d.line2==="藏进一树星光。"&&(d.fontKey||"style1")==="style1"||d&&d.line1==="Merry Christmas"&&typeof d.line2=="string"&&(d.line2.includes("折成一棵粉色的树")||d.line2.includes("极光与星海")||d.line2.includes("发光的树"));d&&!S?(document.getElementById("input-line1").value=d.line1||"",document.getElementById("input-line2").value=d.line2||"",document.getElementById("font-select").value=d.fontKey||"cyber",document.getElementById("slider-fontsize").value=d.size||100,document.getElementById("color-picker").value=d.color||"#ffd5ea",nr(d.fontKey,d.line1,d.line2,d.size,d.color)):(S&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=b.line1,document.getElementById("input-line2").value=b.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",nr("cyber",b.line1,b.line2,100,"#e8f3ff"))},nr=function(d,b,S,E,L){let _=o[d]||o.style1,I=document.getElementById("display-line1"),T=document.getElementById("display-line2"),N=document.getElementById("title-container"),k=Number(E)||100;if(N.classList.toggle("cyber-copy",d==="cyber"),I.innerText=b,T.innerText=S,I.style.color=L,T.style.color=L,I.style.textTransform=_.transform,T.style.textTransform=_.transform,d==="cyber"){N.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",I.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",I.style.fontSize=(nt?.37:.52)*k+"px",T.style.fontSize=(nt?.17:.185)*k+"px",I.style.letterSpacing="1px",T.style.letterSpacing=nt?"2px":"3px",I.style.lineHeight="1.15",T.style.lineHeight=nt?"1.55":"1.75",I.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop=nt?"8px":"20px",T.style.opacity=".88",I.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",T.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}N.style.fontFamily=_.font,I.style.fontFamily="inherit",T.style.fontFamily="inherit",I.style.letterSpacing=_.spacing,T.style.letterSpacing=_.spacing,I.style.textShadow=_.shadow,T.style.textShadow=_.shadow,I.style.lineHeight="1.45",T.style.lineHeight="1.45",I.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop="2px",T.style.opacity="1";let z=nt?.34:.48;I.style.fontSize=z*k+"px",T.style.fontSize=z*k+"px"},bs=function(){if(!(Ie||!ie.src))try{Ae||(Ae=new(window.AudioContext||window.webkitAudioContext));let d=Ae.createMediaElementSource(ie);Ie=Ae.createAnalyser(),Ie.fftSize=256,Ie.smoothingTimeConstant=.78,d.connect(Ie),Ie.connect(Ae.destination),Ge=new Uint8Array(Ie.frequencyBinCount)}catch(d){console.warn("audio analyser unavailable",d),Ie=null}},xi=function(){bs(),Ae&&Ae.state==="suspended"&&Ae.resume()},Si=function(d){document.getElementById("play-btn").innerText=d?"⏸":"⏯"},ln=function(){let d=document.getElementById("gesture-hint");if(!d)return;let S={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,E=typeof nt<"u"&&nt,L=window.__treeDebug&&window.__treeDebug.gestureState,_={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},I={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},T;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)T=" · "+a.gestureNotice;else if(a.gestureLock){let z=L&&L.holdCandidate&&L.holdCandidate!==L.lockedMode&&L.holdMs>60?L.holdCandidate:null;if(z){let B=Math.min(99,Math.round(L.holdMs/Rt.switchHoldMs*100)),re=Math.max(0,(Rt.switchHoldMs-L.holdMs)/1e3);T=E?" · 🔒 保持"+_[z]+" "+B+"% → "+I[z]:" · 🔒 保持「"+_[z]+"」"+B+"%（再保持 "+re.toFixed(1)+" 秒 → "+I[z]+"）"}else{let B=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";T=E?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+S+B+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?T=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?T=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?T=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?T=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":T=E?" · 可做手势选择":" · 未锁定，可做手势选择";let N=typeof Ts=="function"?Ts():"",k="状态: "+S+T+N;d.innerText!==k&&(d.innerText=k)},xs=function(){let d=document.getElementById("canvas-container");x=new ga;let b=document.createElement("canvas");b.width=768,b.height=768;let S=b.getContext("2d"),E=S.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),S.fillStyle=E,S.fillRect(0,0,768,768);let L=be(17170);for(let I=0;I<8200;I++){let T=L()*768,N=L()*768,k=.012+L()*.024;S.fillStyle=L()<.54?`rgba(214,238,226,${k})`:`rgba(8,30,27,${k})`,S.fillRect(T,N,1+L()*1.6,1+L()*1.6)}let _=new _r(b);_.colorSpace=Vt,x.background=_,x.fog=new Co(1982779,.00125),v=new mn(42,window.innerWidth/window.innerHeight,.1,1e3),v.position.set(0,nt?1:2,nt?68:48),g=new is({antialias:!nt,alpha:!1,powerPreference:"high-performance"}),g.setSize(window.innerWidth,window.innerHeight),g.setPixelRatio(Math.min(window.devicePixelRatio,nt?1.25:1.5)),g.toneMapping=rh,g.toneMappingExposure=1.06,d.appendChild(g.domElement),C=new Qt,C.position.set(0,nt?-2.2:2.35,0),x.add(C)},Ss=function(){let d=new ma(g);x.environment=d.fromScene(new tl,.04).texture},F=function(){x.add(new Vo(16773338,.88));let d=new er(16763257,2.2,26);d.position.set(0,4,7),C.add(d);let b=new ps(16770227,720);b.position.set(26,36,42),b.angle=.52,b.penumbra=.55,x.add(b);let S=new ps(10999237,380);S.position.set(-28,16,22),x.add(S);let E=new Go(16773595,.82);E.position.set(0,0,50),x.add(E)},de=function(){let d=new el(x,v),b=new Ra(new Se(window.innerWidth,window.innerHeight),1.5,.4,.85);b.threshold=.66,b.strength=nt?.46:.6,b.radius=.58,w=new $o(g),w.addPass(d),w.addPass(b)},ye=function(){let d=(ht,fn=!1)=>{let rn=new _r(ht);return rn.colorSpace=Vt,rn.needsUpdate=!0,fn&&(rn.wrapS=rn.wrapT=ts),rn},b=document.createElement("canvas");b.width=128,b.height=128;let S=b.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,128,128),S.fillStyle="#880000",S.beginPath();for(let ht=-128;ht<256;ht+=32)S.moveTo(ht,0),S.lineTo(ht+32,128),S.lineTo(ht+16,128),S.lineTo(ht-16,0);S.fill(),ne=d(b,!0),ne.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let L=E.getContext("2d"),_=L.createRadialGradient(128,128,0,128,128,128);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.15,"rgba(255,246,220,.68)"),_.addColorStop(.42,"rgba(255,205,125,.18)"),_.addColorStop(1,"rgba(255,177,82,0)"),L.fillStyle=_,L.fillRect(0,0,256,256),_e=d(E);let I=document.createElement("canvas");I.width=128,I.height=128;let T=I.getContext("2d"),N=T.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.12,"rgba(255,247,226,.95)"),N.addColorStop(.34,"rgba(255,216,140,.30)"),N.addColorStop(1,"rgba(255,188,94,0)"),T.fillStyle=N,T.fillRect(0,0,128,128),Pe=d(I);let k=(ht,fn,rn,Bn,wi,Ai,Na)=>{ht.beginPath();for(let ki=0;ki<10;ki++){let Ir=-Math.PI/2+ki*Math.PI/5,Ur=ki%2===0?Bn:wi,Oa=fn+Math.cos(Ir)*Ur,Ba=rn+Math.sin(Ir)*Ur;ki===0?ht.moveTo(Oa,Ba):ht.lineTo(Oa,Ba)}ht.closePath(),ht.fillStyle=Ai,Na&&(ht.strokeStyle=Na,ht.lineWidth=Math.max(2,Bn*.045),ht.stroke()),ht.fill()},z=document.createElement("canvas");z.width=256,z.height=256;let B=z.getContext("2d");B.drawImage(E,32,32,192,192),B.save(),B.shadowColor="#ffd47c",B.shadowBlur=26,k(B,128,128,78,32,"#fff1bd","#ffd37a"),B.restore(),k(B,128,128,43,18,"#ffffff",null),ue=d(z);let re=document.createElement("canvas");re.width=512,re.height=512;let Y=re.getContext("2d"),le=Y.createRadialGradient(256,256,0,256,256,256);le.addColorStop(0,"rgba(255,249,224,.96)"),le.addColorStop(.17,"rgba(255,214,120,.52)"),le.addColorStop(.48,"rgba(255,170,60,.13)"),le.addColorStop(1,"rgba(255,150,40,0)"),Y.fillStyle=le,Y.fillRect(0,0,512,512),Y.save(),Y.shadowColor="#ffce5a",Y.shadowBlur=42;let Te=Y.createRadialGradient(256,248,6,256,256,175);Te.addColorStop(0,"#fffbe8"),Te.addColorStop(.42,"#ffedaa"),Te.addColorStop(.74,"#f4c348"),Te.addColorStop(1,"#d3931d"),k(Y,256,256,176,61,Te,"#ffe9a0"),Y.restore(),Y.save(),Y.shadowColor="#fff6d0",Y.shadowBlur=16,k(Y,256,256,92,34,"rgba(255,250,226,.92)",null),Y.restore(),me=d(re);let Ee=document.createElement("canvas");Ee.width=512,Ee.height=128;let we=Ee.getContext("2d"),Ue=we.createLinearGradient(0,0,512,0);Ue.addColorStop(0,"rgba(255,196,96,0)"),Ue.addColorStop(.28,"rgba(255,211,126,.14)"),Ue.addColorStop(.465,"rgba(255,239,197,.86)"),Ue.addColorStop(.5,"rgba(255,255,255,1)"),Ue.addColorStop(.535,"rgba(255,239,197,.86)"),Ue.addColorStop(.72,"rgba(255,211,126,.14)"),Ue.addColorStop(1,"rgba(255,196,96,0)"),we.fillStyle=Ue,we.fillRect(0,58,512,12);let ze=we.createLinearGradient(0,0,0,128);ze.addColorStop(0,"rgba(0,0,0,0)"),ze.addColorStop(.43,"rgba(0,0,0,.16)"),ze.addColorStop(.5,"rgba(0,0,0,1)"),ze.addColorStop(.57,"rgba(0,0,0,.16)"),ze.addColorStop(1,"rgba(0,0,0,0)"),we.globalCompositeOperation="destination-in",we.fillStyle=ze,we.fillRect(0,0,512,128),$=d(Ee);let Qe=document.createElement("canvas");Qe.width=256,Qe.height=256;let Ne=Qe.getContext("2d"),Xe=(ht,fn,rn)=>{Ne.save(),Ne.translate(128,128),Ne.strokeStyle=ht,Ne.lineWidth=fn,Ne.lineCap="round",Ne.shadowColor="#cfe9df",Ne.shadowBlur=rn;for(let Bn=0;Bn<6;Bn++)Ne.save(),Ne.rotate(Bn*Math.PI/3),Ne.beginPath(),Ne.moveTo(0,-106),Ne.lineTo(0,106),Ne.moveTo(0,-68),Ne.lineTo(-22,-88),Ne.moveTo(0,-68),Ne.lineTo(22,-88),Ne.moveTo(0,-40),Ne.lineTo(-17,-56),Ne.moveTo(0,-40),Ne.lineTo(17,-56),Ne.stroke(),Ne.restore();Ne.restore()};Xe("#b9dfd1",12,16),Xe("#ffffff",6,8),Ne.fillStyle="#ffffff",Ne.beginPath(),Ne.arc(128,128,11,0,Math.PI*2),Ne.fill(),oe=d(Qe);let xe=document.createElement("canvas");xe.width=256,xe.height=256;let Le=xe.getContext("2d");Le.save(),Le.shadowColor="#ffd77d",Le.shadowBlur=20;let ke=Le.createLinearGradient(66,75,190,210);ke.addColorStop(0,"#fff3bd"),ke.addColorStop(.38,"#e9b954"),ke.addColorStop(.72,"#c7892d"),ke.addColorStop(1,"#ffe29a"),Le.strokeStyle="#ffe4a0",Le.lineWidth=13,Le.beginPath(),Le.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Le.stroke(),Le.fillStyle=ke,Le.beginPath(),Le.moveTo(102,92),Le.bezierCurveTo(89,110,90,143,74,173),Le.quadraticCurveTo(60,185,52,185),Le.quadraticCurveTo(128,203,204,185),Le.quadraticCurveTo(196,185,182,173),Le.bezierCurveTo(166,143,167,110,154,92),Le.quadraticCurveTo(128,75,102,92),Le.closePath(),Le.fill(),Le.strokeStyle="rgba(255,244,197,.72)",Le.lineWidth=5,Le.beginPath(),Le.moveTo(88,170),Le.quadraticCurveTo(128,184,168,170),Le.stroke(),Le.restore(),Le.fillStyle="#f3bf5b",Le.beginPath(),Le.arc(128,199,13,0,Math.PI*2),Le.fill(),Re=d(xe);let ct=document.createElement("canvas");ct.width=256,ct.height=256;let Be=ct.getContext("2d");Be.save(),Be.shadowColor="rgba(255,228,176,.82)",Be.shadowBlur=20;let ot=Be.createLinearGradient(70,45,190,225);ot.addColorStop(0,"#fffdf5"),ot.addColorStop(.38,"#fff2d6"),ot.addColorStop(.72,"#e2c285"),ot.addColorStop(1,"#a9864e"),Be.fillStyle=ot,Be.beginPath(),Be.moveTo(128,26),Be.bezierCurveTo(154,70,198,112,193,164),Be.bezierCurveTo(188,214,159,232,128,232),Be.bezierCurveTo(97,232,68,214,63,164),Be.bezierCurveTo(58,112,102,70,128,26),Be.closePath(),Be.fill(),Be.restore(),Be.fillStyle="rgba(255,255,255,.48)",Be.beginPath(),Be.moveTo(128,43),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(108,112),Be.closePath(),Be.fill(),Be.fillStyle="rgba(255,255,255,.22)",Be.beginPath(),Be.moveTo(75,151),Be.lineTo(108,112),Be.lineTo(128,194),Be.lineTo(83,197),Be.closePath(),Be.fill(),Be.fillStyle="rgba(86,61,28,.16)",Be.beginPath(),Be.moveTo(181,151),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(173,197),Be.closePath(),Be.fill(),Be.strokeStyle="rgba(255,255,255,.78)",Be.lineWidth=5,Be.beginPath(),Be.moveTo(128,31),Be.bezierCurveTo(154,72,194,114,190,164),Be.stroke(),D=d(ct);let It=document.createElement("canvas");It.width=256,It.height=256;let je=It.getContext("2d");je.save(),je.shadowColor="rgba(255,255,255,.65)",je.shadowBlur=14;let Nt=je.createRadialGradient(102,92,10,128,132,102);Nt.addColorStop(0,"#ffffff"),Nt.addColorStop(.28,"#f2f2f2"),Nt.addColorStop(.62,"#b9b9b9"),Nt.addColorStop(1,"#6e6e6e"),je.fillStyle=Nt,je.beginPath(),je.arc(128,136,94,0,Math.PI*2),je.fill(),je.restore(),je.fillStyle="rgba(255,255,255,.85)",je.beginPath(),je.ellipse(98,98,26,16,-.6,0,Math.PI*2),je.fill(),je.fillStyle="rgba(255,255,255,.3)",je.beginPath(),je.ellipse(158,178,20,11,-.5,0,Math.PI*2),je.fill(),je.fillStyle="#d8d8d8",je.fillRect(116,30,24,16),je.strokeStyle="#a8a8a8",je.lineWidth=3,je.strokeRect(116,30,24,16),je.strokeStyle="#e8e8e8",je.lineWidth=5,je.beginPath(),je.arc(128,26,10,Math.PI,Math.PI*2),je.stroke(),R=d(It);let Ut=document.createElement("canvas");Ut.width=256,Ut.height=256;let St=Ut.getContext("2d");St.save(),St.translate(148,128),St.shadowColor="rgba(255,220,220,.55)",St.shadowBlur=10,St.strokeStyle="#fdfdfd",St.lineWidth=32,St.lineCap="round",St.beginPath(),St.moveTo(0,96),St.lineTo(0,-52),St.arc(-44,-52,44,0,Math.PI,!0),St.stroke(),St.strokeStyle="#d92b1f",St.lineWidth=32,St.setLineDash([24,20]),St.beginPath(),St.moveTo(0,96),St.lineTo(0,-52),St.arc(-44,-52,44,0,Math.PI,!0),St.stroke(),St.restore(),V=d(Ut);let tt=document.createElement("canvas");tt.width=128,tt.height=128;let Ce=tt.getContext("2d");Ce.fillStyle="#ffffff",Ce.strokeStyle="#b8b8b8",Ce.lineWidth=3,Ce.beginPath(),Ce.moveTo(64,58),Ce.bezierCurveTo(30,26,10,40,18,64),Ce.bezierCurveTo(22,82,44,84,64,62),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.moveTo(64,58),Ce.bezierCurveTo(98,26,118,40,110,64),Ce.bezierCurveTo(106,82,84,84,64,62),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.moveTo(58,66),Ce.lineTo(44,104),Ce.lineTo(56,100),Ce.lineTo(62,74),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.moveTo(70,66),Ce.lineTo(84,104),Ce.lineTo(72,100),Ce.lineTo(66,74),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.arc(64,60,10,0,Math.PI*2),Ce.fillStyle="#f4f4f4",Ce.fill(),Ce.stroke(),he=d(tt);let st=document.createElement("canvas");st.width=512,st.height=256;let De=st.getContext("2d");De.clearRect(0,0,512,256);let qe=be(17171);De.lineCap="round",De.lineJoin="round",De.strokeStyle="#263b2b",De.lineWidth=7,De.beginPath(),De.moveTo(7,130),De.bezierCurveTo(150,116,340,142,503,127),De.stroke(),De.strokeStyle="#61734a",De.lineWidth=2,De.beginPath(),De.moveTo(10,126),De.bezierCurveTo(154,112,340,137,500,123),De.stroke();let Dt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let ht=.03;ht<1;ht+=.032){let fn=20+ht*455,rn=130+Math.sin(ht*4.1)*12,Bn=(22+Math.pow(Math.sin(Math.PI*Math.min(1,ht*1.02)),.68)*88)*(.76+qe()*.28);for(let wi of[-1,1]){if(qe()<.14)continue;let Ai=Bn*(.62+qe()*.38),Na=fn+Ai*(.36+qe()*.24),ki=rn+wi*Ai*(.68+qe()*.2);De.strokeStyle=qe()<.5?"#314a31":"#4a5d39",De.lineWidth=2.1+qe()*1.3,De.beginPath(),De.moveTo(fn,rn),De.quadraticCurveTo(fn+Ai*.24,rn+wi*Ai*.35,Na,ki),De.stroke();for(let Ir=0;Ir<11;Ir++){let Ur=Ir/10,Oa=fn+(Na-fn)*Ur,Ba=rn+(ki-rn)*Ur+wi*Math.sin(Ur*Math.PI)*5;for(let ml=0;ml<2;ml++){let Uh=(ml?.5:-.5)+(qe()-.5)*.36,Dh=7+qe()*15;De.strokeStyle=Dt[Math.min(Dt.length-1,Math.floor(qe()*Dt.length))],De.globalAlpha=.72+qe()*.25,De.lineWidth=1.1+qe()*1.85,De.beginPath(),De.moveTo(Oa,Ba),De.lineTo(Oa+Math.cos(Uh)*Dh+(qe()-.5)*3,Ba+Math.sin(Uh)*Dh+wi*2.5),De.stroke()}}De.globalAlpha=1}}for(let ht=0;ht<720;ht++){let fn=10+qe()*496,rn=Math.sin(Math.PI*Math.min(1,fn/512))*.68+.28,Bn=130+(qe()-.5)*170*rn,wi=-Math.PI*.5+(qe()-.5)*2.75,Ai=10+qe()*20;De.strokeStyle=Dt[Math.floor(qe()*Dt.length)],De.globalAlpha=.42+qe()*.42,De.lineWidth=1.2+qe()*2.1,De.beginPath(),De.moveTo(fn,Bn),De.lineTo(fn+Math.cos(wi)*Ai,Bn+Math.sin(wi)*Ai),De.stroke()}De.globalAlpha=1,ee=d(st);let rt=document.createElement("canvas");rt.width=512,rt.height=96;let yt=rt.getContext("2d"),Kt=yt.createLinearGradient(0,0,0,96);Kt.addColorStop(0,"#d9ccb0"),Kt.addColorStop(.14,"#f7efdc"),Kt.addColorStop(.5,"#f3ead5"),Kt.addColorStop(.86,"#f7efdc"),Kt.addColorStop(1,"#d2c3a6"),yt.fillStyle=Kt,yt.fillRect(0,0,512,96);for(let ht=16;ht<82;ht+=5)yt.fillStyle=ht%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",yt.fillRect(0,ht,512,1);yt.fillStyle="#b82e28",yt.fillRect(0,0,512,13),yt.fillRect(0,83,512,13),yt.fillStyle="#8d1f1d",yt.fillRect(0,0,512,3),yt.fillRect(0,93,512,3),yt.fillStyle="#d7aa58",yt.fillRect(0,15,512,3),yt.fillRect(0,78,512,3),yt.fillStyle="rgba(255,255,255,.28)",yt.fillRect(0,22,512,2);for(let ht=32;ht<512;ht+=64)yt.fillStyle="rgba(115,89,56,.15)",yt.fillRect(ht,20,1,56),yt.fillStyle="rgba(255,255,255,.2)",yt.fillRect(ht+2,20,1,56);G=d(rt,!0)},be=function(d){let b=d>>>0;return()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296)},Me=function(){return new tn({transparent:!0,depthWrite:!1,blending:ut,side:oi,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Fe=function({z:d,baseY:b,width:S,maxPeak:E,seed:L,bottomColor:_,midColor:I,topColor:T,opacity:N}){let k=be(L),z=nt?88:148,B=S/(z-1),re=-S/2,Y=[];for(let tt of[-1,1])for(let Ce=0;Ce<6;Ce++){let st=tt*S*(.075+k()*.39),De=Ce===0?1:Ce===1?.82:.36+k()*.34;Y.push({x:st,h:E*De*(.76+k()*.25),w:E*(Ce<2?1.55+k()*.55:.88+k()*.5)})}Y.push({x:-S*.035,h:E*.23,w:E*1.25},{x:S*.07,h:E*.19,w:E*1.05});let le=[];for(let tt=0;tt<z;tt++){let Ce=re+tt*B,st=Math.abs(Ce)/(S*.5),De=E*(.065+.045*Math.min(1,st));for(let qe of Y){let Dt=qe.h*Math.max(0,1-Math.abs(Ce-qe.x)/qe.w);Dt>De&&(De=Dt)}De*=.93+.055*Math.sin(Ce*1.17+L*.13)+.035*Math.sin(Ce*2.83+L*.07),De+=Math.abs(Math.sin(Ce*1.62+L))*E*.032*(.22+st),tt%3===0&&(De*=1.04+k()*.055),le.push(Math.max(E*.025,De))}let Te=[0,.3,.62,.86,1],Ee=[],we=[],Ue=[],ze=new Ye,Qe=new Ye(_),Ne=new Ye(I),Xe=new Ye(T);for(let tt=0;tt<z;tt++){let Ce=re+tt*B,st=le[tt],De=nn.clamp((st/E-.18)/.58,0,1);for(let qe=0;qe<Te.length;qe++){let Dt=Te[qe],rt=qe===3?Math.sin(Ce*2.1+L)*.22:Math.sin(Ce*1.13+L*.7+qe)*.1;Ee.push(Ce+Math.sin(Ce*1.7+qe)*.18,b+st*Dt+rt,d),qe===0?ze.copy(Qe):qe===1?ze.copy(Qe).lerp(Ne,.5):qe===2?ze.copy(Ne).lerp(Xe,.18):ze.copy(Ne).lerp(Xe,.5+De*.38),ze.offsetHSL(0,0,(k()-.5)*.035),we.push(ze.r,ze.g,ze.b)}}for(let tt=0;tt<z-1;tt++)for(let Ce=0;Ce<Te.length-1;Ce++){let st=tt*5+Ce,De=(tt+1)*5+Ce,qe=tt*5+Ce+1,Dt=(tt+1)*5+Ce+1;(tt+Ce)%2===0?Ue.push(st,De,qe,De,Dt,qe):Ue.push(st,De,Dt,st,Dt,qe)}let xe=new bt;xe.setAttribute("position",new $e(Ee,3)),xe.setAttribute("color",new $e(we,3)),xe.setIndex(Ue);let Le=xe.toNonIndexed();xe.dispose();let ke=Le.attributes.color;for(let tt=0;tt<ke.count;tt+=3){let Ce=.85+k()*.22;for(let st=0;st<3;st++){let De=(tt+st)*3;ke.array[De]*=Ce,ke.array[De+1]*=Ce,ke.array[De+2]*=Math.min(1.25,Ce*1.04)}}ke.needsUpdate=!0;let ct=new at(Le,new $t({vertexColors:!0,transparent:N<1,opacity:N,depthWrite:!0,toneMapped:!1,fog:!1,side:oi})),Be=new Qt;Be.add(ct);let ot=nt?90:210,It=new Float32Array(ot*3),je=new Float32Array(ot*3),Nt=new Ye;for(let tt=0;tt<ot;tt++){let Ce=Math.floor(k()*(z-1)),st=.28+k()*.72,De=le[Ce]*st,qe=re+Ce*B+(k()-.5)*B;It[tt*3]=qe,It[tt*3+1]=b+De+.25,It[tt*3+2]=d+.55+k()*.3,Nt.set(k()<.34?15398143:10274047).multiplyScalar(.58+k()*.34),je[tt*3]=Nt.r,je[tt*3+1]=Nt.g,je[tt*3+2]=Nt.b}let Ut=new bt;Ut.setAttribute("position",new Mt(It,3)),Ut.setAttribute("color",new Mt(je,3));let St=new Vn(Ut,new Un({map:Pe,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Be.add(St),Be},et=function(){return new tn({depthWrite:!0,toneMapped:!1,side:oi,uniforms:{uTime:{value:0},uRippleA:{value:new Ot(0,0,9,0)},uRippleB:{value:new Ot(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},it=function(){let d=new Qt;d.name="ReferenceWinterScene",x.add(d);let b=nt?-16:-13.65,S=Me(),E=new at(new Yn(nt?270:235,96),S);E.position.set(0,nt?26:25,-121),E.renderOrder=-8,d.add(E);let L=nt?720:1750,_=new Float32Array(L*3),I=new Float32Array(L*3),T=new Ye,N=be(771877);for(let Xe=0;Xe<L;Xe++){_[Xe*3]=(N()-.5)*240,_[Xe*3+1]=b+12+Math.pow(N(),.72)*78,_[Xe*3+2]=-112+N()*4;let xe=N();T.set(xe<.5?14477823:xe<.78?16777215:xe<.92?10469618:16770736),T.multiplyScalar(.42+N()*.55),I[Xe*3]=T.r,I[Xe*3+1]=T.g,I[Xe*3+2]=T.b}let k=new bt;k.setAttribute("position",new Mt(_,3)),k.setAttribute("color",new Mt(I,3));let z=new Vn(k,new Un({map:Pe,size:nt?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));z.renderOrder=-7,d.add(z);let B=Fe({z:-126,baseY:b,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});d.add(B);let re=Fe({z:-109,baseY:b,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});d.add(re);let Y=Fe({z:-89,baseY:b,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});d.add(Y);let le=new qt(new Xt({map:_e,color:3102096,transparent:!0,opacity:.22,blending:ut,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));le.scale.set(300,7,1),le.position.set(0,b+3.2,-104),le.renderOrder=-5,d.add(le);let Te=et(),Ee=new at(new Yn(320,210),Te);Ee.rotation.x=-Math.PI/2,Ee.position.set(0,b,-35),Ee.renderOrder=-2,d.add(Ee);let we=new qt(new Xt({map:_e,color:4157365,transparent:!0,opacity:.34,blending:ut,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));we.scale.set(190,8,1),we.position.set(0,b+2.2,-112),d.add(we);let Ue=new Qt;Ue.visible=!1,d.add(Ue);let ze=new qt(new Xt({map:_e,color:7913471,transparent:!0,opacity:.6,blending:ut,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ze.scale.set(10,10,1),Ue.add(ze);let Qe=new qt(new Xt({map:me,color:16777215,transparent:!0,opacity:1,blending:ut,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Qe.scale.set(4.2,4.2,1),Qe.renderOrder=4,Ue.add(Qe);let Ne=[];for(let Xe=0;Xe<8;Xe++){let xe=new qt(new Xt({map:Xe<2?ue:_e,color:Xe<2?16770222:8043007,transparent:!0,opacity:0,blending:ut,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));xe.renderOrder=3,Ue.add(xe),Ne.push(xe)}return{group:d,baseY:b,auroraMaterial:S,lakeMaterial:Te,fallingStar:Ue,fallStarCore:Qe,fallStarGlow:ze,fallTrail:Ne,rippleA:Te.uniforms.uRippleA.value,rippleB:Te.uniforms.uRippleB.value,lastImpactCycle:-1}},ft=function(d,b){let S=fe;if(!S)return;S.auroraMaterial.uniforms.uTime.value=d,S.lakeMaterial.uniforms.uTime.value=d,S.rippleA.z<6.5&&(S.rippleA.z+=b),S.rippleB.z<6.5&&(S.rippleB.z+=b);let E=14,L=(d-.8)/E,_=Math.floor(L),I=L-_,T=.15,N=3.65,k=_>=0&&I>=T&&I<=N+.08;if(S.fallingStar.visible=k,k){let z=nn.clamp((I-T)/(N-T),0,1),B=Math.pow(z,1.55),re=_%2===0?-1:1,Y=re*2.8,le=S.baseY+43,Te=-76,Ee=re*(nt?10.5:14),we=S.baseY+.25,Ue=-22,ze=(Xe,xe,Le)=>{let ke=Math.pow(xe,1.55);Xe.position.set(nn.lerp(Y,Ee,ke),nn.lerp(le,we,ke*ke),nn.lerp(Te,Ue,ke));let ct=Math.sin(Math.min(1,xe*1.15)*Math.PI);Xe.visible=Xe===S.fallStarCore||Xe===S.fallStarGlow?Xe!==S.fallStarGlow||xe<.99:xe>.015},Qe=B;S.fallStarCore.position.set(nn.lerp(Y,Ee,Qe),nn.lerp(le,we,Qe*Qe),nn.lerp(Te,Ue,Qe)),S.fallStarGlow.position.copy(S.fallStarCore.position);let Ne=nn.smoothstep(z,.76,1);S.fallStarCore.scale.setScalar(4.2*(1-.34*z)),S.fallStarCore.material.opacity=1-Ne*.65,S.fallStarGlow.scale.setScalar(10-2.5*z),S.fallStarGlow.material.opacity=.6*(1-Ne*.5),S.fallTrail.forEach((Xe,xe)=>{let Le=Math.max(0,B-xe*.028);ze(Xe,Le,xe);let ke=Math.pow(Le,1.55);Xe.position.set(nn.lerp(Y,Ee,ke),nn.lerp(le,we,ke*ke),nn.lerp(Te,Ue,ke)),Xe.scale.setScalar((xe<2?2.2:4.2)-xe*.38),Xe.material.opacity=Math.max(0,.55-xe*.062)*(1-Ne*.55)})}if(_>=0&&I>=N&&S.lastImpactCycle!==_){S.lastImpactCycle=_;let z=_%2===0?-1:1,B=z*(nt?10.5:14),re=-22;_%2===0?S.rippleA.set(B,re,0,1):S.rippleB.set(B,re,0,1)}},mt=function(){let d=new Qt;d.name="WinterMemoriesBackground",x.add(d);let b=be(20261222),S=[],E=[],L=(Y,le,Te,Ee,we,Ue,ze)=>{let Qe=new qt(new Xt({map:_e,color:Y,transparent:!0,opacity:Ee,blending:ut,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Qe.scale.set(le,Te,1),Qe.position.set(we,Ue,ze),Qe.renderOrder=-7,d.add(Qe)};L(16762485,34,9,.24,0,-10.8,-22),L(15266527,20,8,.12,0,2,-58),L(16767128,14,5,.16,-14,-7,-28),L(16767128,12,4.5,.14,15,-6.5,-27);let _=nt?34:82;for(let Y=0;Y<_;Y++){let le=b(),Te=le<.62,Ee=le>=.62&&le<.83,we=le>=.83&&le<.94,Ue=Te?b()<.48?16758878:16765057:Ee?16772294:we?13625565:16777215,ze=new qt(new Xt({map:_e,color:Ue,transparent:!0,opacity:.05+b()*.12,blending:ut,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Qe=(b()-.5)*82,Ne=-16+b()*46,Xe=-68+b()*46,xe=1.1+Math.pow(b(),2.25)*6.4;ze.position.set(Qe,Ne,Xe),ze.scale.set(xe,xe,1),ze.renderOrder=-6,d.add(ze),S.push({sprite:ze,baseX:Qe,baseY:Ne,baseOpacity:ze.material.opacity,phase:b()*Math.PI*2,speed:.11+b()*.22,drift:.3+b()*.9,rise:.05+b()*.12})}let I=nt?70:220,T=new Float32Array(I*3),N=new Float32Array(I*3),k=new Ye;for(let Y=0;Y<I;Y++){T[Y*3]=(b()-.5)*118,T[Y*3+1]=-16+b()*48,T[Y*3+2]=-76+b()*55;let le=b();k.set(le<.38?16777215:le<.68?16772552:le<.86?13757151:16761975).multiplyScalar(.58+b()*.38),N[Y*3]=k.r,N[Y*3+1]=k.g,N[Y*3+2]=k.b}let z=new bt;z.setAttribute("position",new Mt(T,3)),z.setAttribute("color",new Mt(N,3));let B=new Vn(z,new Un({map:Pe,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));B.renderOrder=-6,d.add(B);let re=nt?20:58;for(let Y=0;Y<re;Y++){let le=b()<.18,Te=le?.72+b()*.52:.26+b()*.56,Ee=new qt(new Xt({map:oe,color:b()<.24?14216932:16777215,transparent:!0,opacity:le?.25+b()*.24:.18+b()*.3,blending:Sa,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),we=(b()-.5)*92,Ue=-16+b()*44,ze=-56+b()*45;Ee.position.set(we,Ue,ze),Ee.scale.set(Te,Te,1),Ee.material.rotation=(b()-.5)*.9,Ee.renderOrder=-5,d.add(Ee),E.push({sprite:Ee,baseX:we,phase:b()*Math.PI*2,vy:.45+b()*1.05,sway:.22+b()*.65,rot:(b()-.5)*.25,baseOpacity:Ee.material.opacity})}fe={group:d,bokeh:S,snowflakes:E,dots:B}},xt=function(d,b){let S=fe;!S||!S.bokeh||(S.bokeh.forEach((E,L)=>{E.sprite.position.x=E.baseX+Math.sin(d*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(d*E.speed*.63+E.phase*1.7)*.42+E.rise*((d*.12+L*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(d*(.7+E.speed)+E.phase*2.1))}),S.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*b,E.sprite.position.x=E.baseX+Math.sin(d*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*b,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(d*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},gt=function(){if(X&&(x.remove(X),X.geometry.dispose(),X.material.dispose(),X=null,K=[]),r.snow.count<=0)return;let d=new ds(r.snow.sizeBase,0),b=new $t({color:14216703,transparent:!0,opacity:.72,blending:ut,depthWrite:!1,toneMapped:!1});X=new rs(d,b,r.snow.count),X.instanceMatrix.setUsage(li);for(let S=0;S<r.snow.count;S++){W.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),W.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*r.snow.sizeVar;W.scale.set(E,E,E),W.updateMatrix(),X.setMatrixAt(S,W.matrix),K.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}x.add(X)},Pn=function(d,b){let S=new Yn(1,1),E=new $t({map:Pe,transparent:!0,opacity:b?.58:.76,depthWrite:!1,blending:ut,side:oi,toneMapped:!1}),L=new rs(S,E,d);L.instanceMatrix.setUsage(li),L.frustumCulled=!1;let _={mesh:L,particles:[],isDust:b,baseOpacity:E.opacity};q.push(_),C.add(L);let I=new Ye;for(let T=0;T<d;T++){let N=new Yt,k=new zt(N,b?"DUST":"SPARK",b);k.batch=_,k.instanceIndex=T;let z=b?.024+Math.random()*.065:k.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;N.scale.setScalar(z),k.baseScale=z,N.position.copy(b?k.posScatter:k.posTree),N.quaternion.copy(v.quaternion),N.updateMatrix(),L.setMatrixAt(T,N.matrix);let B=Math.random();b?I.set(B<.36?16770489:B<.61?14151395:B<.85?16777215:16762746):k.isRim?I.set(B<.3?16765820:B<.52?16770989:B<.72?16759904:B<.89?16774358:16751697):I.set(B<.17?1523503:B<.35?2119228:B<.53?2844743:B<.69?3700561:B<.82?4950364:B<.9?6919787:B<.96?14728310:16767377),I.multiplyScalar(b?.78:k.isRim?1.08:1),L.setColorAt(T,I),_.particles.push(k),P.push(k)}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0)},di=function(){let d=r.particles.treeHeight,b=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((B,re)=>{let Y=[];for(let ke=0;ke<=280;ke++){let ct=ke/280,Be=ct*Math.PI*2*B.turns+B.phase,ot=Math.max(.1,b*Math.pow(1-ct,.87)*B.scale);Y.push(new U(Math.cos(Be)*ot,-d/2+.62+ct*(d-1.08)+Math.sin(Be*1.9+B.phase)*B.wave,Math.sin(Be)*ot))}let le=new Mr(Y),Te=new $t({color:B.core,transparent:!0,opacity:B.coreOpacity,blending:ut,depthWrite:!1,toneMapped:!1,fog:!1}),Ee=new at(new _a(le,380,B.width,6,!1),Te);Ee.userData.baseOpacity=B.coreOpacity,Ee.userData.introKind="core",C.add(Ee),te.push(Ee);let we=nt?Math.floor(B.dust*.42):B.dust,Ue=new Float32Array(we*3),ze=new Float32Array(we*3),Qe=new Ye,Ne=new U;for(let ke=0;ke<we;ke++){let ct=ke/(we-1);le.getPoint(nn.clamp(ct+(Math.random()-.5)*.002,0,1),Ne);let Be=re===0?.13:.1;Ne.x+=(Math.random()-.5)*Be,Ne.y+=(Math.random()-.5)*Be*.8,Ne.z+=(Math.random()-.5)*Be,Ue.set([Ne.x,Ne.y,Ne.z],ke*3);let ot=Math.random();Qe.set(B.colors[ot<.52?0:ot<.84?1:2]).multiplyScalar(ot<.84?1.08:1.2),ze.set([Qe.r,Qe.g,Qe.b],ke*3)}let Xe=new bt;Xe.setAttribute("position",new Mt(Ue,3)),Xe.setAttribute("color",new Mt(ze,3));let xe=new Un({map:Pe,size:B.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Le=new Vn(Xe,xe);Le.userData.baseOpacity=.7,Le.userData.introKind="dust",Le.userData.count=we,C.add(Le),te.push(Le)}),se=new Qt,se.position.set(0,d/2+1.45,0);let E=(B,re,Y,le,Te,Ee=0,we=0)=>{let Ue=new qt(new Xt({map:B,color:re,transparent:!0,opacity:Te,blending:ut,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Ee}));return Ue.scale.set(Y,le,1),Ue.position.z=we,Ue.renderOrder=9,se.add(Ue),Ue},L=E(_e,10471679,11.5,11.5,.66,0,-.15),_=E(me,16777215,5.3,5.3,1,0,.12),I=E($,15004415,34,6.8,.98,0,.18);E($,13033727,21,4.6,.88,Math.PI/2,.16),E($,11128063,13,3.4,.46,.72,.1),E($,11128063,12,3.2,.4,-.72,.1),se.userData={halo:L,star:_,flareH:I};let T=new er(13624319,3.1,12);se.add(T),C.add(se);let N=be(17120),k=[8378111,16747716,10466559,16765578];for(let B=1;B<=8;B++){let re=B/8,Y=-d/2+3.8+re*(d-4.5),le=4-re*1.1,Te=b*Math.pow(1-re,.86)+.18,Ee=B>=7?6:B>=4?8:9,we=B*.73;for(let Ue=0;Ue<Ee;Ue++){let ze=Ue/Ee*Math.PI*2+we+(N()-.5)*.32,Qe=.88+.11*Math.sin(ze*6+B*1.7)+.065*Math.sin(ze*11-re),Ne=Te*Qe*.95+.2,Xe=Y-le*(.55+.11*Math.sin(ze*3+B)),xe=N(),Le,ke=16777215,ct,Be=.97,ot=!1;xe<.3?(Le=Re,ct=1.42):xe<.56?(Le=oe,ke=15923455,ct=1.78,Be=.96):xe<.78?(Le=ue,ke=16769696,ct=1.26,Be=.98,ot=!0):xe<.94?(Le=D,ke=k[Math.floor(N()*k.length)],ct=1.2,Be=.96):(Le=ue,ke=16777215,ct=.72,Be=.9,ot=!0),ct*=.9+N()*.24;let It=new Xt({map:Le,color:ke,transparent:!0,opacity:Be,blending:ot?ut:Sa,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(N()-.5)*.22}),je=new qt(It);je.position.set(Math.cos(ze)*Ne,Xe,Math.sin(ze)*Ne),je.scale.set(ct,ct,1),je.renderOrder=3,je.userData={baseOpacity:Be,baseY:Xe,phase:N()*Math.PI*2,baseRotation:It.rotation,spin:(N()-.5)*.08},C.add(je),ve.push(je)}}let z=nt?7:11;for(let B=0;B<z;B++){let re=[16777215,12574975,16770216][B%3],Y=new qt(new Xt({map:ue,color:re,transparent:!0,opacity:.9,blending:ut,depthWrite:!1,toneMapped:!1,fog:!1})),le=(B+.5)/z;Y.userData={radius:(b*Math.pow(1-le,.86)+.18)*(1.14+Math.random()*.3),height:-d/2+3.4+le*(d-4.2),speed:(.3+Math.random()*.32)*(B%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},Y.renderOrder=4,C.add(Y),A.push(Y)}createGiftAndGround(d)},Fi=function(d){let b=-d/2-1.3;for(let[k,z,B,re]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let Y=new $t({color:re,transparent:!0,opacity:B,blending:ut,depthWrite:!1,side:oi,toneMapped:!1,fog:!1}),le=new at(new ya(k,k+z,128),Y);le.rotation.x=-Math.PI/2,le.position.y=b,le.userData.baseOpacity=B,C.add(le),ge.push(le)}let S=(k,z,B,re,Y,le,Te)=>{let Ee=new qt(new Xt({map:_e,color:k,transparent:!0,opacity:re,blending:ut,depthWrite:!1,toneMapped:!1,fog:!1}));Ee.scale.set(z,B,1),Ee.position.set(Y,le,Te),Ee.userData.baseOpacity=re,C.add(Ee),ge.push(Ee)};S(9419007,21,3.2,.32,0,b+.12,-.5),S(16769704,9,1.35,.26,.4,b+.18,.4);let E=nt?560:1650,L=new Float32Array(E*3),_=new Float32Array(E*3),I=new Ye;for(let k=0;k<E;k++){let z=k%5,B=1.6+Math.pow(Math.random(),.72)*14.5,re=z/5*Math.PI*2+B*.57+(Math.random()-.5)*.62;L[k*3]=Math.cos(re)*B,L[k*3+1]=b+(Math.random()-.5)*.34+Math.sin(B*1.4)*.12,L[k*3+2]=Math.sin(re)*B;let Y=Math.random();I.set(Y<.48?11128063:Y<.74?16777215:Y<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),_[k*3]=I.r,_[k*3+1]=I.g,_[k*3+2]=I.b}let T=new bt;T.setAttribute("position",new Mt(L,3)),T.setAttribute("color",new Mt(_,3));let N=new Vn(T,new Un({map:Pe,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));N.userData.baseOpacity=.8,N.userData.spin=.15,C.add(N),ge.push(N),Q=null},Ht=function(){let d=r.particles.treeHeight,b=r.particles.treeRadius,S=new $t({map:ee,color:9739917,transparent:!0,alphaTest:.12,side:oi,depthWrite:!0,toneMapped:!1,fog:!1}),E=be(17177);for(let xe=0;xe<=8;xe++){let Le=xe/8,ke=-d/2+3.8+Le*(d-4.5),ct=4-Le*1.1,Be=b*Math.pow(1-Le,.86)+.18,ot=xe===8?10:xe<2?18:16;for(let It=0;It<ot;It++){let je=It/ot*Math.PI*2+xe*.57+(E()-.5)*.22,Nt=.86+.12*Math.sin(je*6+xe*1.7)+.06*Math.sin(je*11-Le),Ut=Be*Nt*(.92+E()*.12)+.34,St=Math.max(2.15,Ut*(.48+E()*.07)),tt=new Yn(Ut,St);tt.translate(Ut/2,0,0);let Ce=new at(tt,S);Ce.rotation.order="YXZ",Ce.rotation.y=-je;let st=-.075-E()*.075-(1-Le)*.03;Ce.rotation.z=st,Ce.position.set(0,ke-ct*(.3+E()*.07),0),Ce.renderOrder=-2,Ce.userData={bough:!0,baseOpacity:.95,baseTilt:st,phase:E()*Math.PI*2},C.add(Ce),te.push(Ce)}}let L=[],_=4.6,I=.66;for(let xe=0;xe<=420;xe++){let Le=xe/420,ke=Le*Math.PI*2*_+I,ct=Math.max(.42,b*Math.pow(1-Le,.87)*.82+.34);L.push(new U(Math.cos(ke)*ct,-d/2+1.25+Le*(d-3.42)+Math.sin(ke*1.85+I)*.16,Math.sin(ke)*ct))}let T=new Mr(L),N=460,k=new Float32Array((N+1)*6),z=new Float32Array((N+1)*4),B=[],re=.64;for(let xe=0;xe<=N;xe++){let Le=xe/N,ke=T.getPoint(Le),ct=T.getTangent(Le).normalize(),Be=new U(ke.x,0,ke.z).normalize(),ot=new U().crossVectors(ct,Be);ot.lengthSq()<1e-5?ot.set(0,1,0):ot.normalize(),ot.y<0&&ot.negate();let It=ke.clone().addScaledVector(Be,.27),je=It.clone().addScaledVector(ot,re*.5),Nt=It.clone().addScaledVector(ot,-re*.5);if(k.set([je.x,je.y,je.z,Nt.x,Nt.y,Nt.z],xe*6),z.set([Le*6.2,0,Le*6.2,1],xe*4),xe<N){let Ut=xe*2;B.push(Ut,Ut+1,Ut+2,Ut+1,Ut+3,Ut+2)}}let Y=new bt;Y.setAttribute("position",new Mt(k,3)),Y.setAttribute("uv",new Mt(z,2)),Y.setIndex(B),Y.computeVertexNormals();let le=new at(Y,new $t({map:G,color:12103320,transparent:!0,opacity:.99,side:oi,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:Sa}));le.renderOrder=1,le.userData={baseOpacity:.99,introKind:"core"},C.add(le),te.push(le),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((xe,Le)=>{let ke=[];for(let De=0;De<=280;De++){let qe=De/280,Dt=qe*Math.PI*2*xe.turns+xe.phase,rt=Math.max(.12,b*Math.pow(1-qe,.87)*xe.scale+.25);ke.push(new U(Math.cos(Dt)*rt,-d/2+.62+qe*(d-1.08)+Math.sin(Dt*1.9+xe.phase)*xe.wave,Math.sin(Dt)*rt))}let ct=new Mr(ke),Be=new $t({color:xe.core,transparent:!0,opacity:xe.coreOpacity,blending:ut,depthWrite:!1,toneMapped:!1,fog:!1}),ot=new at(new _a(ct,380,xe.width,6,!1),Be);ot.userData.baseOpacity=xe.coreOpacity,ot.userData.introKind="core",C.add(ot),te.push(ot);let It=nt?Math.floor(xe.dust*.42):xe.dust,je=new Float32Array(It*3),Nt=new Float32Array(It*3),Ut=new Ye,St=new U;for(let De=0;De<It;De++){let qe=De/(It-1);ct.getPoint(nn.clamp(qe+(Math.random()-.5)*.002,0,1),St);let Dt=Le===0?.095:.08;St.x+=(Math.random()-.5)*Dt,St.y+=(Math.random()-.5)*Dt*.8,St.z+=(Math.random()-.5)*Dt,je.set([St.x,St.y,St.z],De*3);let rt=Math.random();Ut.set(xe.colors[Math.floor(rt*xe.colors.length)]).multiplyScalar(.92+Math.random()*.24),Nt.set([Ut.r,Ut.g,Ut.b],De*3)}let tt=new bt;tt.setAttribute("position",new Mt(je,3)),tt.setAttribute("color",new Mt(Nt,3));let Ce=new Un({map:Pe,size:xe.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),st=new Vn(tt,Ce);st.userData.baseOpacity=.64,st.userData.introKind="dust",st.userData.count=It,C.add(st),te.push(st)}),se=new Qt,se.position.set(0,d/2+1.45,0);let Ee=(xe,Le,ke,ct,Be,ot=0,It=0)=>{let je=new qt(new Xt({map:xe,color:Le,transparent:!0,opacity:Be,blending:ut,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:ot}));return je.scale.set(ke,ct,1),je.position.z=It,je.renderOrder=9,se.add(je),je},we=Ee(_e,16762484,7.2,7.2,.25,0,-.15),Ue=Ee(me,13021563,4.5,4.5,1,0,.12),ze=Ee($,16767377,11.2,2.5,.28,0,.18);Ee($,16762997,7.6,2,.2,Math.PI/2,.16),Ee($,16766086,5.4,1.55,.12,.72,.1),Ee($,16766086,5,1.45,.1,-.72,.1),se.userData={halo:we,star:Ue,flareH:ze};let Qe=new er(16761966,2.2,13);se.add(Qe),C.add(se);let Ne=be(17120);for(let xe=1;xe<=8;xe++){let Le=xe/8,ke=-d/2+3.8+Le*(d-4.5),ct=4-Le*1.1,Be=b*Math.pow(1-Le,.86)+.18,ot=xe>=7?8:xe>=4?9:10,It=xe*.73;for(let je=0;je<ot;je++){let Nt=je/ot*Math.PI*2+It+(Ne()-.5)*.32,Ut=.88+.11*Math.sin(Nt*6+xe*1.7)+.065*Math.sin(Nt*11-Le),St=Be*Ut+.4,tt=ke-ct*(.49+.11*Math.sin(Nt*3+xe)),Ce=Ne(),st,De=16777215,qe,Dt=.97,rt=!1;Ce<.25?(st=R,De=13185577,qe=1.34):Ce<.47?(st=R,De=15053895,qe=1.26):Ce<.55?(st=R,De=15783316,qe=1.22):Ce<.6?(st=R,De=2058312,qe=1.2):Ce<.74?(st=V,qe=1.48):Ce<.83?(st=Re,qe=1.58):Ce<.92?(st=ue,De=16765562,qe=1.42,Dt=.98,rt=!0):Ce<.98?(st=D,De=16770738,qe=1.54,Dt=.97):(st=oe,De=16774365,qe=1.75,Dt=.92),qe*=1.02+Ne()*.24;let yt=new Xt({map:st,color:De,transparent:!0,opacity:Dt,blending:rt?ut:Sa,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ne()-.5)*.22}),Kt=new qt(yt);Kt.position.set(Math.cos(Nt)*St,tt,Math.sin(Nt)*St),Kt.scale.set(qe,qe,1),Kt.renderOrder=3,Kt.userData={baseOpacity:Dt,baseY:tt,phase:Ne()*Math.PI*2,baseRotation:yt.rotation,spin:(Ne()-.5)*.08},C.add(Kt),ve.push(Kt)}}let Xe=nt?8:13;for(let xe=0;xe<Xe;xe++){let Le=[16768928,16773063,16777215][xe%3],ke=new qt(new Xt({map:ue,color:Le,transparent:!0,opacity:.9,blending:ut,depthWrite:!1,toneMapped:!1,fog:!1})),ct=(xe+.5)/Xe;ke.userData={radius:(b*Math.pow(1-ct,.86)+.18)*(1.04+Math.random()*.24),height:-d/2+3.4+ct*(d-4.2),speed:(.26+Math.random()*.28)*(xe%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},ke.renderOrder=4,C.add(ke),A.push(ke)}Jt(d)},Jt=function(d){let b=-d/2-.55;for(let[z,B,re,Y]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let le=new $t({color:Y,transparent:!0,opacity:re,blending:ut,depthWrite:!1,side:oi,toneMapped:!1,fog:!1}),Te=new at(new ya(z,z+B,128),le);Te.rotation.x=-Math.PI/2,Te.position.y=b,Te.userData.baseOpacity=re,C.add(Te),ge.push(Te)}let S=(z,B,re,Y,le,Te,Ee)=>{let we=new qt(new Xt({map:_e,color:z,transparent:!0,opacity:Y,blending:ut,depthWrite:!1,toneMapped:!1,fog:!1}));we.scale.set(B,re,1),we.position.set(le,Te,Ee),we.userData.baseOpacity=Y,C.add(we),ge.push(we)};S(16762228,25,4.6,.32,0,b+.15,-.8),S(16772559,11,2,.2,.2,b+.2,.3);let E=nt?480:1350,L=new Float32Array(E*3),_=new Float32Array(E*3),I=new Ye;for(let z=0;z<E;z++){let B=z%5,re=1.6+Math.pow(Math.random(),.72)*13.5,Y=B/5*Math.PI*2+re*.57+(Math.random()-.5)*.62;L[z*3]=Math.cos(Y)*re,L[z*3+1]=b+(Math.random()-.5)*.34+Math.sin(re*1.4)*.12,L[z*3+2]=Math.sin(Y)*re;let le=Math.random();I.set(le<.52?16769704:le<.76?16774364:le<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),_[z*3]=I.r,_[z*3+1]=I.g,_[z*3+2]=I.b}let T=new bt;T.setAttribute("position",new Mt(L,3)),T.setAttribute("color",new Mt(_,3));let N=new Vn(T,new Un({map:Pe,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ut,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));N.userData.baseOpacity=.58,N.userData.spin=.11,C.add(N),ge.push(N),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(z=>{let B=new Qt,re=b+z.s/2-.05,Y=new Bi({color:z.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),le=new at(new Gn(z.s,z.s,z.s),Y);B.add(le);let Te=new Bi({color:new Ye(z.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),Ee=z.s*.155;B.add(new at(new Gn(Ee,z.s+.025,z.s+.025),Te)),B.add(new at(new Gn(z.s+.025,z.s+.025,Ee),Te));let we=new at(new Gn(z.s+.03,z.s*.12,z.s+.03),new Bi({color:new Ye(z.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));we.position.y=z.s*.44,B.add(we);let Ue=new qt(new Xt({map:he,color:new Ye(z.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Ue.scale.set(z.s*.72,z.s*.72,1),Ue.position.y=z.s/2+z.s*.18,B.add(Ue),B.position.set(z.x,re,z.z),B.rotation.y=z.r,B.userData.baseOpacity=1,C.add(B),ge.push(B)}),Q=null},bn=function(){Pn(r.particles.count,!1),Ht(),O.parent!==C&&C.add(O)},pn=function(){Pn(r.particles.dustCount,!0)},At=function(){let d=(_,I,T,N,k,z)=>{let B=be(z);for(let re=0;re<N;re++){let Y=B()*I,le=B()*T,Te=3+Math.pow(B(),1.8)*Math.min(I,T)*.085,Ee=_.createRadialGradient(Y,le,0,Y,le,Te);Ee.addColorStop(0,k[Math.floor(B()*k.length)]),Ee.addColorStop(.34,k[Math.floor(B()*k.length)]),Ee.addColorStop(1,"rgba(255,255,255,0)"),_.globalAlpha=.17+B()*.48,_.fillStyle=Ee,_.beginPath(),_.arc(Y,le,Te,0,Math.PI*2),_.fill()}_.globalAlpha=1},b=(_,I,T,N,k)=>{let z=be(k);for(let B=0;B<N;B++){let re=z()*I,Y=z()*T,le=.8+z()*3.4;_.fillStyle=`rgba(255,255,255,${.28+z()*.6})`,_.beginPath(),_.arc(re,Y,le,0,Math.PI*2),_.fill()}},S=(_,I,T,N,k)=>{_.fillStyle=k;for(let z=0;z<4;z++){let B=T-N*(z/4),re=N*(.46-z*.065);_.beginPath(),_.moveTo(I,B-N*.32),_.lineTo(I-re*.46,B+re*.23),_.lineTo(I+re*.46,B+re*.23),_.closePath(),_.fill()}_.fillStyle="#3a3028",_.fillRect(I-3,T-2,6,N*.15)},E=(_,I,T,N,k,z)=>{let B=116*N,re=62*N;_.fillStyle=k,_.fillRect(I-B/2,T-re,B,re),_.fillStyle="#4d2d24",_.beginPath(),_.moveTo(I-B*.58,T-re),_.lineTo(I,T-re-48*N),_.lineTo(I+B*.58,T-re),_.closePath(),_.fill(),_.fillStyle="rgba(250,252,251,.94)",_.beginPath(),_.moveTo(I-B*.59,T-re+3),_.lineTo(I,T-re-50*N),_.lineTo(I+B*.59,T-re+3),_.lineTo(I+B*.44,T-re-4),_.lineTo(I,T-re-34*N),_.lineTo(I-B*.44,T-re-4),_.closePath(),_.fill(),_.fillStyle=z,_.fillRect(I-9*N,T-re+8*N,18*N,re-8*N),_.fillRect(I-B*.42,T-re*.56,B*.84,8*N)},L=(_,I)=>{let T=document.createElement("canvas");T.width=512,T.height=384;let N=T.getContext("2d");I(N,512,384);let k=N.createRadialGradient(256,180,70,256,192,350);k.addColorStop(.5,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(8,18,16,.42)"),N.fillStyle=k,N.fillRect(0,0,512,384);let z=be(Number(_.slice(-2))||1);for(let B=0;B<1300;B++)N.fillStyle=z()<.5?`rgba(255,255,255,${.018+z()*.035})`:`rgba(0,0,0,${.018+z()*.03})`,N.fillRect(z()*512,z()*384,1+z()*1.3,1+z()*1.3);vt(T.toDataURL("image/jpeg",.92),_)};L("memory-01",(_,I,T)=>{let N=_.createLinearGradient(0,0,0,T);N.addColorStop(0,"#29395f"),N.addColorStop(.46,"#805c65"),N.addColorStop(.65,"#e3aa7d"),N.addColorStop(1,"#e9e7df"),_.fillStyle=N,_.fillRect(0,0,I,T),_.fillStyle="#3a4055",_.beginPath(),_.moveTo(0,250),_.lineTo(85,168),_.lineTo(150,222),_.lineTo(242,146),_.lineTo(326,232),_.lineTo(414,174),_.lineTo(512,250),_.lineTo(512,310),_.lineTo(0,310),_.fill(),_.fillStyle="rgba(255,245,228,.76)",_.beginPath(),_.moveTo(242,146),_.lineTo(270,186),_.lineTo(244,199),_.lineTo(218,182),_.closePath(),_.fill(),_.beginPath(),_.moveTo(85,168),_.lineTo(112,199),_.lineTo(85,211),_.lineTo(60,194),_.closePath(),_.fill(),N=_.createLinearGradient(0,255,0,384),N.addColorStop(0,"#dce5e4"),N.addColorStop(1,"#f8f7f2"),_.fillStyle=N,_.beginPath(),_.moveTo(0,292),_.quadraticCurveTo(130,268,250,286),_.quadraticCurveTo(388,250,512,288),_.lineTo(512,384),_.lineTo(0,384),_.fill(),E(_,305,295,.68,"#6c3d2d","#d5a54d"),_.fillStyle="#ffd77f",_.fillRect(274,256,14,18),_.fillRect(324,256,14,18),S(_,64,308,126,"#263d34"),S(_,116,304,92,"#30483d"),S(_,446,305,116,"#273d35"),d(_,I,T,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),b(_,I,T,44,12)}),L("memory-02",(_,I,T)=>{let N=_.createLinearGradient(0,0,0,T);N.addColorStop(0,"#6f6045"),N.addColorStop(.5,"#c99a5e"),N.addColorStop(.72,"#e8c995"),N.addColorStop(1,"#f3e8d4"),_.fillStyle=N,_.fillRect(0,0,I,T),d(_,I,T,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let k=be(22);for(let z=0;z<11;z++){let B=20+z*46+k()*18,re=6+k()*8;_.fillStyle="rgba(241,226,198,.88)",_.fillRect(B,86+k()*25,re,238);for(let Y=0;Y<5;Y++)_.fillStyle="rgba(58,48,40,.46)",_.fillRect(B-2,110+k()*190,re+4,5+k()*6)}N=_.createLinearGradient(0,285,0,384),N.addColorStop(0,"rgba(246,235,213,.85)"),N.addColorStop(1,"#fbf7ed"),_.fillStyle=N,_.fillRect(0,300,I,84),b(_,I,T,36,23)}),L("memory-03",(_,I,T)=>{let N=_.createRadialGradient(252,170,16,252,180,285);N.addColorStop(0,"#315d4a"),N.addColorStop(.52,"#17382f"),N.addColorStop(1,"#081b19"),_.fillStyle=N,_.fillRect(0,0,I,T),_.strokeStyle="#1f4d36",_.lineCap="round";for(let k=0;k<20;k++)_.lineWidth=3+k*7%8,_.beginPath(),_.moveTo(k<10?-10:522,k<10?30+k*28:360-k*24),_.quadraticCurveTo(k%2?420:90,90+k%5*32,140+k*29%260,160+k*17%150),_.stroke();d(_,I,T,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),N=_.createRadialGradient(226,152,10,262,184,110),N.addColorStop(0,"#ffab91"),N.addColorStop(.26,"#e24332"),N.addColorStop(.72,"#a91f20"),N.addColorStop(1,"#5e1118"),_.fillStyle=N,_.beginPath(),_.arc(256,188,92,0,Math.PI*2),_.fill(),_.fillStyle="rgba(255,255,255,.38)",_.beginPath(),_.ellipse(222,149,29,15,-.55,0,Math.PI*2),_.fill(),_.fillStyle="#d8a64d",_.fillRect(237,82,38,24),_.fillStyle="#f4d58c",_.fillRect(244,76,24,8),b(_,I,T,28,32)}),L("memory-04",(_,I,T)=>{let N=_.createLinearGradient(0,0,0,T);N.addColorStop(0,"#ab3d31"),N.addColorStop(.5,"#7e2023"),N.addColorStop(1,"#2c0b10"),_.fillStyle=N,_.fillRect(0,0,I,T),d(_,I,T,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),_.save(),_.translate(256,214),_.rotate(-.07),_.fillStyle="#c9342b",_.fillRect(-124,-86,248,172),_.fillStyle="#e54a35",_.fillRect(-124,-86,248,18),_.fillStyle="#f3e4c5",_.fillRect(-18,-88,36,176),_.fillRect(-126,-10,252,34),_.fillStyle="#d9ad58",_.fillRect(-8,-88,5,176),_.fillRect(-126,-3,252,5),_.strokeStyle="#f3e4c5",_.lineWidth=18,_.lineCap="round",_.beginPath(),_.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),_.stroke(),_.beginPath(),_.ellipse(38,-103,31,22,.38,0,Math.PI*2),_.stroke(),_.restore(),b(_,I,T,18,42)}),L("memory-05",(_,I,T)=>{let N=_.createLinearGradient(0,0,0,T);N.addColorStop(0,"#6d8390"),N.addColorStop(.56,"#b8c8ca"),N.addColorStop(1,"#f2f3ef"),_.fillStyle=N,_.fillRect(0,0,I,T),_.fillStyle="#eef2ef",_.beginPath(),_.moveTo(0,256),_.quadraticCurveTo(130,232,260,254),_.quadraticCurveTo(384,224,512,252),_.lineTo(512,384),_.lineTo(0,384),_.fill(),S(_,58,278,138,"#2a443b"),S(_,112,280,102,"#355045"),S(_,462,278,134,"#2c443d"),S(_,410,282,92,"#3c554b"),E(_,260,278,1,"#744938","#a8362d"),_.fillStyle="#ffd982",_.fillRect(220,234,24,25),_.fillRect(284,234,24,25),_.fillStyle="#f5efe0",_.fillRect(246,252,28,26),b(_,I,T,92,51)}),L("memory-06",(_,I,T)=>{let N=_.createLinearGradient(0,0,0,T);N.addColorStop(0,"#334962"),N.addColorStop(.45,"#b98167"),N.addColorStop(.68,"#edc391"),N.addColorStop(1,"#f0e9da"),_.fillStyle=N,_.fillRect(0,0,I,T),_.fillStyle="#364255",_.beginPath(),_.moveTo(0,238),_.lineTo(112,170),_.lineTo(208,226),_.lineTo(318,154),_.lineTo(400,222),_.lineTo(512,180),_.lineTo(512,296),_.lineTo(0,296),_.fill(),_.fillStyle="rgba(248,245,236,.84)",_.beginPath(),_.moveTo(0,292),_.quadraticCurveTo(120,260,260,286),_.quadraticCurveTo(400,260,512,290),_.lineTo(512,384),_.lineTo(0,384),_.fill(),E(_,142,306,1.08,"#a53c2d","#f1dec0"),_.fillStyle="#ffd884",_.fillRect(98,266,25,23),_.fillRect(164,266,25,23);for(let k=292;k<500;k+=38)_.fillStyle="#6f5543",_.fillRect(k,280,5,60),_.fillRect(k,290,38,5);S(_,458,312,120,"#293e37"),d(_,I,T,12,["rgba(255,221,153,.7)"],61),b(_,I,T,30,62)}),L("memory-07",(_,I,T)=>{let N=_.createRadialGradient(256,180,20,256,190,290);N.addColorStop(0,"#2d5b45"),N.addColorStop(.65,"#14372e"),N.addColorStop(1,"#061715"),_.fillStyle=N,_.fillRect(0,0,I,T),d(_,I,T,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let k=be(72);for(let z=0;z<22;z++)_.save(),_.translate(40+k()*432,50+k()*280),_.rotate(k()*Math.PI*2),_.fillStyle=z%3?"#235b3d":"#37744d",_.beginPath(),_.ellipse(0,0,34+k()*16,11+k()*7,0,0,Math.PI*2),_.fill(),_.strokeStyle="rgba(170,203,156,.34)",_.lineWidth=2,_.beginPath(),_.moveTo(-24,0),_.lineTo(24,0),_.stroke(),_.restore();for(let z=0;z<36;z++){let B=48+k()*416,re=55+k()*270,Y=7+k()*9,le=_.createRadialGradient(B-3,re-4,1,B,re,Y);le.addColorStop(0,"#ff9c82"),le.addColorStop(.35,"#d93932"),le.addColorStop(1,"#76171d"),_.fillStyle=le,_.beginPath(),_.arc(B,re,Y,0,Math.PI*2),_.fill()}b(_,I,T,42,73)}),L("memory-08",(_,I,T)=>{let N=_.createLinearGradient(0,0,0,T);N.addColorStop(0,"#1f4840"),N.addColorStop(.55,"#163a35"),N.addColorStop(1,"#0c2524"),_.fillStyle=N,_.fillRect(0,0,I,T),d(_,I,T,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),_.fillStyle="rgba(13,41,34,.8)";for(let z=0;z<6;z++){let B=250+z*21;_.beginPath(),_.moveTo(256,B-225),_.lineTo(256-(38+z*27),B),_.lineTo(256+(38+z*27),B),_.closePath(),_.fill()}let k=be(82);for(let z=0;z<48;z++){let B=256+(k()-.5)*(90+k()*90),re=100+k()*210,Y=2+k()*7,le=_.createRadialGradient(B,re,0,B,re,Y);le.addColorStop(0,"rgba(255,250,220,.95)"),le.addColorStop(.35,"rgba(255,211,115,.62)"),le.addColorStop(1,"rgba(255,180,80,0)"),_.fillStyle=le,_.beginPath(),_.arc(B,re,Y,0,Math.PI*2),_.fill()}b(_,I,T,34,83)})},vt=function(d,b){let S=new Image;S.decoding="async",S.onload=()=>{try{let L=S.naturalWidth||S.width||1,_=S.naturalHeight||S.height||1,I=Math.min(1,1024/Math.max(L,_)),T=Math.max(2,Math.round(L*I)),N=Math.max(2,Math.round(_*I)),k=document.createElement("canvas");k.width=T,k.height=N;let z=k.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});z.imageSmoothingEnabled=!0,z.imageSmoothingQuality="high",z.fillStyle="#000",z.fillRect(0,0,T,N),z.drawImage(S,0,0,T,N);let B=new _r(k);B.colorSpace=Vt,B.magFilter=Hn,B.minFilter=oa,B.generateMipmaps=!0,B.anisotropy=Math.min(8,g&&g.capabilities?g.capabilities.getMaxAnisotropy():1),B.needsUpdate=!0,Ar(B,b,{width:T,height:N},d)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let L=new In(S);L.colorSpace=Vt,L.needsUpdate=!0,Ar(L,b,S,d)}},S.onerror=()=>console.warn("photo decode failed",b),S.src=d},wr=function(d){let b=document.createElement("canvas");b.width=384,b.height=384;let S=b.getContext("2d"),E=d.naturalWidth||d.width,L=d.naturalHeight||d.height,_=Math.min(E,L),I=(E-_)/2,T=(L-_)/2;S.beginPath(),S.arc(192,192,190,0,Math.PI*2),S.clip(),S.drawImage(d,I,T,_,_,0,0,384,384);let N=new _r(b);return N.colorSpace=Vt,N.anisotropy=Math.min(8,g.capabilities.getMaxAnisotropy()),N},Ar=function(d,b,S,E){let L=S.width/S.height,_=4.9,I=4.9;L>1?I=_/L:_=I*L;let T=new Qt,N=new Qt,k=new Qt,z=(re,Y,le,Te,Ee,we)=>{let Ue=new Qt,ze=re+le*2,Qe=Y+le+Te,Ne=new at(new Yn(ze,Qe),new $t({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ne.position.set(.055,-.06,-.03),Ue.add(Ne);let Xe=new at(new Yn(ze,Qe),new $t({color:12827819,toneMapped:!1,side:oi}));Ue.add(Xe);let xe=new at(new Yn(re,Y),new $t({map:d,color:14209733,toneMapped:!1,side:oi}));xe.position.set(0,(Te-le)/2,.02),Ue.add(xe);let Le=new qt(new Xt({map:_e,color:Ee,transparent:!0,opacity:we,blending:ut,depthWrite:!1}));return Le.scale.set(ze*2.3,Qe*2.3,1),Le.position.z=-.12,Ue.add(Le),Ue};N.add(z(_*.78,I*.78,_*.045,I*.2,16770749,.05)),k.add(z(_,I,_*.075,I*.22,16769966,.07)),k.visible=!1,T.add(N,k),T.userData={circle:N,focus:k,tilt:(Math.random()-.5)*.17},T.scale.setScalar(.9),O.add(T);let B=new zt(T,"PHOTO",!1);B.photoId=b,B.texture=d,B.source=E,T.position.copy(B.posTree),P.push(B),Dn()},nl=function(){q.forEach(d=>{C.remove(d.mesh),d.mesh.geometry.dispose(),d.mesh.material.dispose()}),q=[],te.forEach(d=>{C.remove(d),d.geometry.dispose(),d.material.dispose()}),te=[],ge.forEach(d=>{C.remove(d),d.traverse?d.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()}):(d.geometry?.dispose(),d.material?.dispose())}),ge=[],ve.forEach(d=>{C.remove(d),d.material?.dispose()}),ve=[],A.forEach(d=>{C.remove(d),d.material?.dispose()}),A=[],se&&(C.remove(se),se.traverse(d=>{d.material&&d.material.dispose()}),se=null),Q&&(C.remove(Q),Q.traverse(d=>{d.geometry?.dispose(),d.material?.dispose()}),Q=null),P=P.filter(d=>d.type==="PHOTO")},Ts=function(){if(vn==="live"){if(xn==="loading")return" · "+(Ei||"手势模型加载中…");if(xn==="error")return" · 手势模型加载失败：点『重试』"}switch(vn){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},Nn=function(d,b){vn=d,window.CAM_STATE=d;let S=document.getElementById("cam-status");if(S){S.classList.toggle("active",d==="live");let I=d==="live"?"#00ff00":d==="requesting"?"#ffcc00":"#ff3333";S.style.background=I,S.style.boxShadow="0 0 6px "+I}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},L=document.getElementById("cam-msg");if(L){let I=b?(E[d]||d)+" · "+b:E[d]||d;xn==="loading"?I+=" · "+(Ei||"模型加载中"):xn==="error"?I+=" · 手势模型失败":xn==="ready"&&d==="live"&&(I+=" · 手势就绪"),L.innerText=I}let _=document.getElementById("cam-retry");_&&_.classList.toggle("show",d!=="live"&&d!=="requesting"||xn==="error"),ln(),Rr()},Rr=function(){let d=document.getElementById("gesture-start");if(!d)return;let b=vn!=="live"||xn==="error"||xn==="idle";d.classList.toggle("show",b),vn!=="live"?d.innerText="✋ 开启手势识别":xn==="error"&&(d.innerText="⟳ 重试手势模型")},Kn=function(){try{return JSON.parse(localStorage.getItem(Ct)||"null")||{}}catch{return{}}},rr=function(d){try{localStorage.setItem(Ct,JSON.stringify(Object.assign(Kn(),d)))}catch{}},Sn=function(d,b,S){let E=S&&S[b],L=E?d.findIndex(_=>_.key===E):-1;return L<=0?d.slice():[d[L],...d.slice(0,L),...d.slice(L+1)]},En=function(d,b,S){let E=null,L=new Promise((_,I)=>{E=setTimeout(()=>I(new Error((S||"操作")+"超时")),b)});return Promise.race([d,L]).finally(()=>{E&&clearTimeout(E)})},Qn=function(d){Ei=d||"",xn==="loading"&&(Nn(vn,""),ln())},ws=function(d,b){xn=d,Es=b||"",window.MODEL_STATE=d,Nn(vn,"")},Zu=function(){let d=document.getElementById("webcam-canvas"),b=d.getContext("2d",{willReadFrequently:!0});function S(){J.readyState>=2&&b.drawImage(J,0,0,d.width,d.height),requestAnimationFrame(S)}S()},gh=function(d,b,S){let E=d.x-b.x,L=d.y-b.y,_=(d.z||0)-(b.z||0),I=S.x-b.x,T=S.y-b.y,N=(S.z||0)-(b.z||0),k=Math.hypot(E,L,_)||1e-6,z=Math.hypot(I,T,N)||1e-6,B=(E*I+L*T+_*N)/(k*z);return Math.acos(Math.max(-1,Math.min(1,B)))*180/Math.PI},Ku=function(d){if(typeof d=="string")return d;let b=Array.isArray(d)?d[0]:d;return String(b&&(b.name||b.categoryName||b.label||b.displayName)||"")},hl=function(d,b,S){if(!d||d.length<21)return b!=null&&(ll[b]=null),null;let E=(rt,yt)=>Math.hypot(rt.x-yt.x,rt.y-yt.y,(rt.z||0)-(yt.z||0)),L=E(d[0],d[9]),_=E(d[5],d[17]),I=Math.max(L,_*.9,1e-4),T=Ju.map(rt=>{let yt=gh(d[rt.tip],d[rt.pip],d[rt.mcp]),Kt=E(d[rt.tip],d[rt.mcp])/I,ht=E(d[rt.tip],d[0])/Math.max(E(d[rt.pip],d[0]),1e-4),fn=cl((yt-60)/105),rn=cl((Kt-.4)/.85),Bn=cl((ht-.95)/.55);return .5*fn+.3*rn+.2*Bn}),N=T;if(b!=null){let rt=ll[b];rt&&(N=T.map((yt,Kt)=>rt[Kt]*.4+yt*.6)),ll[b]=N}let k=N.reduce((rt,yt)=>rt+yt,0)/N.length,z=N.filter(rt=>rt<Rt.foldedFinger).length,B=N.filter(rt=>rt>Rt.openFinger).length,re=E(d[4],d[8])/I,Y=gh(d[4],d[3],d[2]),le=E(d[4],d[5])/I,Te=Math.min(E(d[4],d[7]),E(d[8],d[3]),E(d[4],d[8]))/I,Ee=[4,8,12,16,20],we=0,Ue=0,ze=0;for(let rt of Ee)we+=d[rt].x,Ue+=d[rt].y,ze+=d[rt].z||0;we/=5,Ue/=5,ze/=5;let Qe=0,Ne=0,Xe=0;for(let rt=0;rt<5;rt++){let yt=d[Ee[rt]];Qe+=Math.hypot(yt.x-we,yt.y-Ue,(yt.z||0)-ze),Ne+=E(yt,d[0]);for(let Kt=rt+1;Kt<5;Kt++)Xe=Math.max(Xe,E(yt,d[Ee[Kt]]))}let xe=Qe/5/I,Le=Ne/5/I,ke=Xe/I,ct=xe<=Rt.fivePinchMaxSpread&&ke<=Rt.fivePinchMaxPair&&Le>=Rt.fivePinchMinReach,Be=d[5].x-d[0].x,ot=d[5].y-d[0].y,It=d[17].x-d[0].x,je=d[17].y-d[0].y,Nt=(Be*je-ot*It)/Math.max(1e-6,Math.hypot(Be,ot)*Math.hypot(It,je)),Ut=Ku(S),St=Ut==="Right"&&Nt>Rt.palmFacingMin||Ut==="Left"&&Nt<-Rt.palmFacingMin,tt=!ct&&N[0]>.5&&N[1]<.68&&N[2]<.25&&N[3]<.3&&Te<.72&&re<.95,Ce=N.filter(rt=>rt>.78).length,st=Y>Rt.thumbUpMinAngle&&le>Rt.thumbUpMinReach,De=z>=3&&Ce===0&&N[0]<Rt.fistIndexMax&&!tt&&!ct&&!st&&Le<Rt.fistMaxReach,qe=De&&z>=4&&k<.3,Dt=B>=3&&k>Rt.openAverage;return{fist:De,fistStrong:qe,fivePinch:ct,thumbUp:st,open:Dt,palmFacing:St,palmSin:Nt,handedness:Ut,tipSpread:xe,tipReach:Le,tipMaxPair:ke,pinch:re<Rt.pinchStartRatio,fingerHeart:tt,pinchRatio:re,tipNear:Te,thumbAngle:Y,thumbReach:le,extension:N,extensions:N,curls:N,average:k}},vh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Ua=function(d){d.fistFrames=0,d.openFrames=0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.pinchLatched=!1,d.heartFrames=0,d.galaxyFrames=0,d.lostFrames=0,d.holdCandidate=null,d.holdMs=0,d.lastT=0},yh=function(d){if(!d||!d.extension)return!1;let b=d.extension;return b[0]>Rt.fistIndexMax&&b[1]<$n.otherFolded&&b[2]<$n.otherFolded&&b[3]<$n.otherFolded&&d.pinchRatio>$n.notPinching},_h=function(d,b){return a.mode!=="GALAXY"||a.dragging?!1:[d,b].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Rt.pinchEndRatio).length===1},dl=function(){let d=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[d(),d()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Qu=function(d){let b=dl();d.slots=b.slots,d.lastTrigger=-1e9,d.lastDirection=null,d.movingSlot=-1,d.poseActive=!1},$u=function(d){return(d[0].x+d[5].x+d[9].x+d[13].x+d[17].x)/5},ep=function(d){return(d[0].y+d[5].y+d[9].y+d[13].y+d[17].y)/5},ul=function(d,b){return!!d&&!!b&&b.length>=21&&!!d.open&&!!d.palmFacing&&!d.fivePinch&&!(typeof d.pinchRatio=="number"&&d.pinchRatio<Rt.pinchEndRatio)},Mh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},bh=function(d){d.active=!1,d.lastX=[null,null],d.lastY=[null,null],d.driver=-1,d.cands=[],d.moved=!1,d.lastMoveAt=-1e9},xh=function(d,b,S,E,L,_){let I=!!b!=!!S,T=[];if(a.mode==="GALAXY"&&!a.dragging&&I&&(ul(b,E)&&T.push(0),ul(S,L)&&T.push(1)),!T.length)return bh(d),!1;let N=[null,null],k=[null,null];for(let Ue of T){let ze=Ue===0?E:L;N[Ue]=$u(ze),k[Ue]=ep(ze)}if(!(d.active&&d.cands.length===T.length&&d.cands.every((Ue,ze)=>Ue===T[ze])))return d.active=!0,d.cands=T.slice(),d.lastX=N.slice(),d.lastY=k.slice(),d.driver=T.length===1?T[0]:-1,d.moved=!1,!1;let B=T[0],re=N[B]-d.lastX[B],Y=k[B]-d.lastY[B];if(d.moved=!1,Math.hypot(re,Y)<pi.startDelta)return!1;if(Math.abs(re)>pi.maxStep||Math.abs(Y)>pi.maxStep)return d.lastX=N.slice(),d.lastY=k.slice(),d.driver=-1,!1;d.lastX=N.slice(),d.lastY=k.slice(),d.driver=B;let le=Number.isFinite(a.camX)?a.camX:0,Te=Number.isFinite(a.camY)?a.camY:0,Ee=Math.max(-pi.maxOffset,Math.min(pi.maxOffset,le+re*pi.gain)),we=Math.max(-pi.maxOffset,Math.min(pi.maxOffset,Te+Y*pi.gain));return a.camX=Ee,a.camY=we,d.moved=Ee!==le||we!==Te,d.moved&&(d.lastMoveAt=typeof _=="number"?_:performance.now()),d.moved},Sh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},pl=function(d){d.active=!1,d.spread=null,d.zone="",d.moved=!1,d.lastMoveAt=-1e9},Eh=function(d,b,S,E,L,_,I){let T=!!b!=!!S,N=T?b||S:null,k=T?b?E:L:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&T&&!!N&&!!k&&k.length>=21))return pl(d),!1;if(N.fist||N.fingerHeart)return d.active=!1,d.spread=null,d.zone="",d.moved=!1,!1;let B=typeof N.tipSpread=="number"&&Number.isFinite(N.tipSpread)?N.tipSpread:null;if(B==null)return pl(d),!1;let re=Hi.smooth;d.spread=d.spread==null?B:d.spread*(1-re)+B*re;let Y=Hi.openSpread-Hi.pinchSpread,le=(d.spread-Hi.pinchSpread)/Y;le=Math.max(0,Math.min(1,le)),le=le*le*(3-2*le);let Te=Hi.maxZ+(Hi.minZ-Hi.maxZ)*le,Ee=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(_)?_:48;return d.zone=le<.35?"out":le>.65?"in":"mid",d.moved=Math.abs(Te-Ee)>.3,d.active=d.zone!=="in"||d.moved||Number.isFinite(_)&&Math.abs(Te-_)>.8,a.camZ=Te,d.moved&&(d.lastMoveAt=typeof I=="number"?I:performance.now()),d.moved},Th=function(d,b,S,E,L,_){let I=typeof _=="number"?_:performance.now(),T=a.mode==="FOCUS"||a.mode==="GALAXY",N=!!b!=!!S,k=!(typeof P<"u"&&Array.isArray(P))||P.some(re=>re.type==="PHOTO"),z=T&&N&&!a.dragging&&k,B=null;d.movingSlot=-1,d.poseActive=!1;for(let re=0;re<2;re++){let Y=d.slots[re],le=re===0?b:S,Te=re===0?E:L;if(!(z&&!!le&&!!Te&&Te.length>=21&&yh(le))){Y.missed++,Y.moved=!1,Y.missed>=2&&(Y.active=!1,Y.triggered=!1,Y.anchorT=0,Y.lastSeen=0,Y.lastDx=0);continue}Y.missed=0,d.poseActive=!0;let we=1-Te[8].x,Ue=Te[8].y;if(Y.triggered){Y.lastSeen=I;continue}if(!Y.active){Y.active=!0,Y.anchorX=we,Y.anchorY=Ue,Y.anchorT=I,Y.lastSeen=I,Y.moved=!1,Y.lastDx=0;continue}if(I-Y.lastSeen>$n.gapResetMs){Y.anchorX=we,Y.anchorY=Ue,Y.anchorT=I,Y.lastSeen=I,Y.moved=!1,Y.lastDx=0;continue}Y.lastSeen=I;let ze=we-Y.anchorX,Qe=Ue-Y.anchorY,Ne=I-Y.anchorT;if(Ne>$n.maxDurationMs||Math.abs(Y.lastDx)>.03&&Y.lastDx*ze<0){Y.anchorX=we,Y.anchorY=Ue,Y.anchorT=I,Y.moved=!1,Y.lastDx=0;continue}if(Y.lastDx=ze,Math.abs(ze)>=$n.startDistance&&Math.abs(ze)>=Math.abs(Qe)*1.25&&(Y.moved=!0),!!Y.moved&&(d.movingSlot=re,Math.abs(ze)>=$n.triggerDistance&&Math.abs(ze)>=Math.abs(Qe)*$n.horizontalRatio)){Y.triggered=!0,Y.moved=!1,Y.lastDx=0;let Xe=ze<0?"NEXT":"PREV";I-d.lastTrigger>=$n.cooldownMs&&(d.lastTrigger=I,d.lastDirection=Xe,B={direction:Xe,slot:re,dx:ze,dy:Qe,dt:Ne});break}}return B},fl=function(d,b,S,E){let L=typeof E=="number"?E:performance.now(),_=d.lastT?Math.min(90,Math.max(0,L-d.lastT)):33;if(d.lastT=L,!b&&!S)return d.lostFrames++,d.lostFrames<Rt.lostFrames?(d.lockedMode&&d.holdMs>0&&(d.holdMs=Math.max(0,d.holdMs-_*.3),d.holdMs===0&&(d.holdCandidate=null)),null):(Ua(d),d.lockedMode=a.gestureLock||d.lockedMode,"HANDS_LOST");d.lostFrames=0;let I=!!(b&&b.fivePinch||S&&S.fivePinch),T=!!(b&&b.fist&&!b.fivePinch&&b.average<.4||S&&S.fist&&!S.fivePinch&&S.average<.4),N=!T&&!!(b&&b.fingerHeart||S&&S.fingerHeart),k=!!(b&&S&&b.open&&S.open),z=!!(b&&b.open||S&&S.open),B=!!b!=!!S&&!!(b&&b.open&&b.palmFacing||S&&S.open&&S.palmFacing),re=[b&&b.pinchRatio,S&&S.pinchRatio].filter(we=>typeof we=="number"),Y=re.some(we=>we<Rt.pinchStartRatio),le=re.some(we=>we<Rt.pinchEndRatio),Te=(d.pinchLatched?le:Y)&&!T&&!N&&!I;if(d.pinchLatched){if(Te)d.pinchReleaseFrames=0;else if(d.pinchReleaseFrames++,d.pinchReleaseFrames>=Rt.pinchReleaseFrames)return d.pinchLatched=!1,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_END"}if(Te&&!d.pinchLatched){if(d.pinchFrames++,d.pinchFrames>=Rt.pinchFrames)return d.pinchLatched=!0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_START"}else Te||(d.pinchFrames=0);if(d.lockedMode){let we=null;if(T?we="TREE":k?we="GALAXY":N?we="HEART":z&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&B)&&(we="SCATTER"),Te||d.pinchLatched||!T&&I||!we||we===d.lockedMode)return d.holdMs=Math.max(0,d.holdMs-_*1.8),d.holdMs===0&&(d.holdCandidate=null),null;if(d.holdCandidate!==we&&(d.holdCandidate=we,d.holdMs=0),d.holdMs=Math.min(Rt.switchHoldMs,d.holdMs+_),d.holdMs>=Rt.switchHoldMs){let Ue=we;return d.lockedMode=Ue,a.gestureLock=Ue,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="已切换到“"+(tp[Ue]||Ue)+"”",a.gestureNoticeUntil=performance.now()+1600,Ue}return null}if(Te||d.pinchLatched)return null;if(I&&!T)return d.fistFrames=Math.max(0,d.fistFrames-1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,null;let Ee=we=>(d.lockedMode=we,a.gestureLock=we,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,we);if(T)return d.fistFrames=Math.min(Rt.fistFrames+1,d.fistFrames+1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,d.fistFrames>=Rt.fistFrames?Ee("TREE"):null;if(d.fistFrames=Math.max(0,d.fistFrames-1),N)return d.heartFrames++,d.openFrames=0,d.galaxyFrames=0,d.heartFrames>=Rt.heartFrames?(d.pinchLatched=!1,Ee("HEART")):null;if(d.heartFrames=0,k)return d.galaxyFrames++,d.openFrames=0,d.galaxyFrames>=Rt.galaxyFrames?Ee("GALAXY"):null;if(d.galaxyFrames=0,z&&a.mode==="HEART")return d.openFrames=0,null;if(z&&!(a.mode==="GALAXY"&&B)){if(d.openFrames++,d.openFrames>=Rt.openFrames)return d.pinchLatched=!1,Ee("SCATTER")}else d.openFrames=0;return null},Ah=function(d,b){return wh.set(1-2*d.x,1-2*d.y,.5).unproject(v).sub(v.position).normalize(),b.copy(v.position).addScaledVector(wh,Xn.depth)},ip=function(d,b,S){let E,L,_;return d===2?(E=S?1:0,L=S?.86:0,_=S?.55:0):d===1?(E=S?1:.86,L=S?.72:.68,_=S?.3:.42):(E=S?.48:.42,L=S?.72:.66,_=S?1:.98),[E*b,L*b,_*b]},rp=function(){if(Xn.group)return;let d=new Qt;for(let T of np){let N=new bt;N.setAttribute("position",new Mt(new Float32Array(Xn.max*3),3).setUsage(li)),N.setAttribute("color",new Mt(new Float32Array(Xn.max*3),3).setUsage(li)),N.setDrawRange(0,0);let k=new as(N,new va({vertexColors:!0,transparent:!0,opacity:.55,blending:ut,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new Vn(N,new Un({size:.3,map:_e,vertexColors:!0,transparent:!0,blending:ut,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));k.frustumCulled=z.frustumCulled=!1,k.renderOrder=901,z.renderOrder=901;let B=new qt(new Xt({map:_e,color:12181247,transparent:!0,opacity:.8,blending:ut,depthTest:!1,depthWrite:!1,toneMapped:!1}));B.renderOrder=902,B.visible=!1,d.add(k,z,B),Xn.traces.push({tip:T,geo:N,line:k,dots:z,halo:B,pts:[]})}let b=new bt;b.setAttribute("position",new Mt(new Float32Array(Ti.length*6),3).setUsage(li)),b.setAttribute("color",new Mt(new Float32Array(Ti.length*6),3).setUsage(li));let S=new Io(b,new va({vertexColors:!0,transparent:!0,opacity:.3,blending:ut,depthTest:!1,depthWrite:!1,toneMapped:!1}));S.frustumCulled=!1,S.renderOrder=901,S.visible=!1,d.add(S);let E=new bt;E.setAttribute("position",new Mt(new Float32Array(Ti.length*Da*3),3).setUsage(li)),E.setAttribute("color",new Mt(new Float32Array(Ti.length*Da*3),3).setUsage(li));let L=new Vn(E,new Un({size:.12,map:_e,vertexColors:!0,transparent:!0,blending:ut,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));L.frustumCulled=!1,L.renderOrder=902,L.visible=!1,d.add(L);let _=new bt;_.setAttribute("position",new Mt(new Float32Array(63),3).setUsage(li)),_.setAttribute("color",new Mt(new Float32Array(63),3).setUsage(li));let I=new Vn(_,new Un({size:.24,map:_e,vertexColors:!0,transparent:!0,blending:ut,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));I.frustumCulled=!1,I.renderOrder=902,I.visible=!1,d.add(I),x.add(d),Xn.group=d,Xn.bones=S,Xn.beads=L,Xn.joints=I,window.LIGHT_PAINT=Xn},Rh=function(d,b){let S=Xn;if(!S.group)return;if(!d){S.lastSeen=0;return}let E=performance.now();S.lastSeen=E,S.fingerHeart=!!(b&&b.fingerHeart),b&&b.extension&&(S.ext=b.extension);let L=Math.hypot((d[5].x-d[17].x)*2,(d[5].y-d[17].y)*2);S.palm=Math.max(.5,L*S.depth*Math.tan(v.fov*Math.PI/360));let _=S.joints.geometry.attributes.position.array;for(let I=0;I<21;I++)Ah(d[I],ar),_[I*3]=ar.x,_[I*3+1]=ar.y,_[I*3+2]=ar.z;S.joints.geometry.attributes.position.needsUpdate=!0;for(let I of S.traces){Ah(d[I.tip],ar);let T=I.pts[I.pts.length-1];(!T||T.p.distanceToSquared(ar)>.004)&&(I.pts.push({p:ar.clone(),t:E}),I.pts.length>S.max&&I.pts.shift())}},ap=function(){let d=Xn;if(!d.group)return;let b=performance.now(),S=b-d.lastSeen<160,E=d.life*1e3;for(let z of d.traces){for(;z.pts.length&&b-z.pts[0].t>E;)z.pts.shift();let B=z.pts.length,re=z.geo.attributes.position.array,Y=z.geo.attributes.color.array;for(let Te=0;Te<B;Te++){let Ee=z.pts[Te],we=Math.pow(Math.max(0,1-(b-Ee.t)/E),1.6);re[Te*3]=Ee.p.x,re[Te*3+1]=Ee.p.y,re[Te*3+2]=Ee.p.z,Y[Te*3]=.52*we,Y[Te*3+1]=.76*we,Y[Te*3+2]=we}z.geo.setDrawRange(0,B),z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0,z.dots.material.size=Math.max(.04,d.palm*.07);let le=z.pts[B-1];if(z.halo.visible=S&&!!le,le){z.halo.position.copy(le.p);let Te=d.palm*.26;z.halo.scale.set(Te,Te,1)}}if(d.bones.visible=d.beads.visible=d.joints.visible=S,!S)return;let L=d.joints.geometry.attributes.position.array,_=d.bones.geometry.attributes.position.array,I=d.bones.geometry.attributes.color.array,T=d.beads.geometry.attributes.position.array,N=d.beads.geometry.attributes.color.array;for(let z=0;z<Ti.length;z++){let B=Ti[z][0],re=Ti[z][1],Y=Ti[z][2],le=Ti[z][3],Te=L[B*3],Ee=L[B*3+1],we=L[B*3+2],Ue=L[re*3],ze=L[re*3+1],Qe=L[re*3+2],Ne=le>=0?.25+.75*Math.min(1,Math.max(0,d.ext[le]||0)):d.fingerHeart?1:.55,Xe=ip(Y,Ne,d.fingerHeart);_[z*6]=Te,_[z*6+1]=Ee,_[z*6+2]=we,_[z*6+3]=Ue,_[z*6+4]=ze,_[z*6+5]=Qe;for(let xe=0;xe<2;xe++)I[z*6+xe*3]=Xe[0],I[z*6+xe*3+1]=Xe[1],I[z*6+xe*3+2]=Xe[2];for(let xe=1;xe<=Da;xe++){let Le=xe/(Da+1),ke=(z*Da+(xe-1))*3;T[ke]=Te+(Ue-Te)*Le,T[ke+1]=Ee+(ze-Ee)*Le,T[ke+2]=we+(Qe-we)*Le,N[ke]=Xe[0],N[ke+1]=Xe[1],N[ke+2]=Xe[2]}}d.bones.geometry.attributes.position.needsUpdate=!0,d.bones.geometry.attributes.color.needsUpdate=!0,d.beads.geometry.attributes.position.needsUpdate=!0,d.beads.geometry.attributes.color.needsUpdate=!0;let k=d.joints.geometry.attributes.color.array;for(let z=0;z<21;z++){let B=z===4||z===8||z===12||z===16||z===20?1:.7;k[z*3]=B,k[z*3+1]=(d.fingerHeart?.74:.5)*B,k[z*3+2]=(d.fingerHeart?.36:.66)*B}d.joints.geometry.attributes.color.needsUpdate=!0,d.joints.material.size=Math.max(.05,d.palm*(d.fingerHeart?.1:.09)),d.beads.material.size=Math.max(.03,d.palm*.055)},Ch=function(){let d=null,b=1/0,S=a.hand.detected?a.hand.sx:0,E=a.hand.detected?a.hand.sy:0;return P.filter(L=>L.type==="PHOTO").forEach(L=>{L.mesh.updateMatrixWorld();let _=new U;L.mesh.getWorldPosition(_);let I=_.project(v),T=Math.hypot(I.x-S,I.y+E);I.z>-1&&I.z<1&&T<b&&(b=T,d=L.mesh)}),d},sp=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let d=Ch();return d?(a.focusTarget===d&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=d,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},sr=function(d){if(!a.dragging)return;a.dragging=!1;let b=a.dragMesh;a.dragMesh=null;let E=performance.now()-a.dragStart<450||a.dragMoved<.12;d&&b&&E?(setMode("FOCUS"),a.focusType=0,a.focusTarget=b,Dn(),ln()):b&&a.mode==="FOCUS"&&setMode("SCATTER")},Ph=function(d,b){let S=document.getElementById("gesture-badge");if(!S)return;let E="未检测到手",L=Lr.movingSlot>=0,_=Lr.poseActive,I=d&&d.fingerHeart||b&&b.fingerHeart,T=a.mode==="GALAXY"&&As.active&&performance.now()-As.lastMoveAt<260,N=a.mode==="GALAXY"&&!!d!=!!b&&!!(d&&d.open&&d.palmFacing||b&&b.open&&b.palmFacing),k=a.mode==="SCATTER"||a.mode==="HEART"?Rs.zone:"";if(L?E="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&_&&(!I||a.mode==="FOCUS")?E="☝ 食指左右滑":T?E="✋ 手心上下左右移画面":N?E="✋ 掌心朝镜头 · 上下左右移画面":k==="out"?E="🤏 五指捏合 · 缩小":k==="in"?E="🖐 五指张开 · 放大":k==="mid"?E="🤏 五指开合缩放":d&&d.fist||b&&b.fist?E="握拳":d&&b&&d.open&&b.open?E="双手张开":I?E="比心 🫰":d&&d.pinchRatio<Rt.pinchStartRatio||b&&b.pinchRatio<Rt.pinchStartRatio?E="捏合":d&&d.open||b&&b.open?E="张手":(d||b)&&(E="手掌"),a.gestureLock&&E!=="未检测到手"){let z=Wn,B="";z&&z.holdCandidate&&z.holdCandidate!==z.lockedMode&&z.holdMs>60&&(B=" "+Math.min(99,Math.round(z.holdMs/Rt.switchHoldMs*100))+"%"),E="🔒 "+E+B}S.innerText!==E&&(S.innerText=E),S.classList.toggle("show",xn==="ready")},Lh=function(d){let b=d.landmarks&&d.landmarks[0],S=d.landmarks&&d.landmarks[1],E=hl(b,0,d.handednesses&&d.handednesses[0]),L=hl(S,1,d.handednesses&&d.handednesses[1]),_=performance.now();xh(As,E,L,b,S,_),Eh(Rs,E,L,b,S,v.position.z,_);let I=Th(Lr,E,L,b,S,_);if(Ph(E,L),I&&(I.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=I.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Ua(Wn),ln()),!E&&!L){fl(Wn,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,sr(!1),Rh(null));return}a.hand.detected=!0,a.hand2.detected=!!(E&&L);let T=a.dragging?Rt.pinchEndRatio:Rt.pinchStartRatio,N=E&&E.pinchRatio<T?b:L&&L.pinchRatio<T?S:null,k=N||b||S,z=N?N===b?E:L:E||L,B=N?{x:(k[4].x+k[8].x)/2,y:(k[4].y+k[8].y)/2}:k[9];if(a.hand.x=(B.x-.5)*2,a.hand.y=(B.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&Mi.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let le=a.hand.sx-a.dragStartX,Te=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(le,Te))}let re=a.mode==="FOCUS"&&Lr.poseActive||a.mode==="GALAXY"&&(Lr.movingSlot>=0||!!(I&&I.direction));if(re){let le=Wn.lockedMode||a.gestureLock;Ua(Wn),Wn.lockedMode=le}let Y=re?null:fl(Wn,E,L);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),Y||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,L?[+L.average.toFixed(2),L.fist?1:0,L.open?1:0,L.fingerHeart?1:0]:null,Wn.fistFrames,Wn.openFrames,Math.round(Wn.holdMs),Wn.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),Y==="HANDS_LOST"?sr(!1):Y==="TREE"?(sr(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=_,ln()):Y==="SCATTER"?(sr(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=_,ln()):Y==="HEART"?(sr(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=_,ln()):Y==="GALAXY"?(sr(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=_,ln()):Y==="PINCH_START"?_h(E,L)&&sp():Y==="PINCH_END"&&a.dragging&&sr(!0),E&&L&&(a.mode==="GALAXY"||a.mode==="HEART")){let le=Math.abs(b[0].x-S[0].x),Te=E.pinchRatio<.58,Ee=L.pinchRatio<.58,we=a.mode==="HEART"&&nt?20:16,Ue=a.mode==="HEART"?nt?88:90:nt?88:80;if(Te&&Ee){a.hand2.span=0;let ze={x:(b[4].x+b[8].x)/2,y:(b[4].y+b[8].y)/2},Qe={x:(S[4].x+S[8].x)/2,y:(S[4].y+S[8].y)/2},Ne=Math.hypot(ze.x-Qe.x,ze.y-Qe.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(we,Math.min(Ue,(a.camZ!=null?a.camZ:v.position.z)-(Ne-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=Ne}else if(a.mode==="GALAXY"&&E.open&&L.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let ze=le-a.hand2.span;a.camZ=Math.max(we,Math.min(Ue,(a.camZ!=null?a.camZ:v.position.z)-ze*52))}a.hand2.span=le}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;Rh(k,z)},Ih=function(){requestAnimationFrame(Ih);let d=Math.min(ce.getDelta(),.05),b=ce.getElapsedTime();if(_s(),uh(),xt(b,d),Ie&&j){Ie.getByteFrequencyData(Ge);let T=0;for(let k=2;k<14;k++)T+=Ge[k];let N=Math.min(1,T/12/150);Je+=(N-Je)*Math.min(1,d*6)}else Je+=(0-Je)*Math.min(1,d*2.5);if(X&&a.mode==="TREE"){X.visible=!0;for(let T=0;T<r.snow.count;T++){X.getMatrixAt(T,W.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);let N=K[T];W.position.y-=N.vy*r.snow.speed*d,W.position.x+=Math.sin(b*.5+T)*2.5*d,W.position.z+=Math.cos(b*.3+T)*1.5*d,W.rotation.x+=N.rx*d,W.rotation.y+=N.ry*d,W.rotation.z+=N.rz*d,W.position.y<-25&&(W.position.y=40,W.position.x=(Math.random()-.5)*r.snow.range,W.position.z=(Math.random()-.5)*r.snow.range),W.updateMatrix(),X.setMatrixAt(T,W.matrix)}X.instanceMatrix.needsUpdate=!0}else X&&(X.visible=!1);if(s.x!==0||s.y!==0){let T=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*T*d,a.rotation.y+=s.y*T*d}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!Rs.active){let N=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=N*d*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=N*d*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=N*d*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=N*d*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*d,a.rotation.x+=(0-a.rotation.x)*2*d):a.mode==="GALAXY"?a.rotation.y+=.06*d:a.rotation.y+=.1*d;a.mode==="HEART"&&hi.lerp(Mi,1-Math.exp(-4*d));let S=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==S&&(window.__particleBlendMode=S,q.forEach(T=>{if(T.isDust)return;let N=T.mesh.material,k=S!=="glow";N.blending=k?Sa:ut,N.opacity=k?T.baseOpacity*(S==="heart"?.9:.96):T.baseOpacity,N.needsUpdate=!0}));let E=nt?68:48,L=E;a.mode==="GALAXY"&&(L=E*.62),a.camZ!=null&&(L=a.camZ),v.position.z+=(L-v.position.z)*(1-Math.exp(-2.4*d));let _=Number.isFinite(a.camX)?a.camX:0;v.position.x+=(_-v.position.x)*(1-Math.exp(-3.2*d));let I=(nt?1:2)+(Number.isFinite(a.camY)?a.camY:0);v.position.y+=(I-v.position.y)*(1-Math.exp(-3.2*d)),C.rotation.y=a.rotation.y,C.rotation.x=a.rotation.x,C.updateMatrixWorld(!0),v.updateMatrixWorld(),C.getWorldQuaternion(We).invert(),Ve.copy(We).multiply(v.quaternion),Z=nn.lerp(Z,a.mode==="TREE"?1:0,1-Math.exp(-5*d)),te.forEach(T=>{T.visible=Z>.01,T.material.opacity=T.userData.baseOpacity*Z*(1+Je*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(b*1.45+T.userData.phase)*.01+Je*(.022*Math.sin(b*3.1+T.userData.phase)+.01))}),ge.forEach(T=>{T.visible=Z>.01&&He.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*Z*He.ground),T.userData.spin&&(T.rotation.y=b*T.userData.spin)}),se&&(se.visible=Z>.01&&He.heart>.01,se.scale.setScalar(Z*He.heart*(1+.05*Math.sin(b*2.2)))),ve.forEach(T=>{let N=T.userData,k=Z>.01&&He.heart>.01;T.visible=k,k&&(T.material.opacity=N.baseOpacity*Z*He.heart*(.92+.08*Math.sin(b*1.8+N.phase)),T.position.y=N.baseY+Math.sin(b*1.15+N.phase)*.07,T.material.rotation=N.baseRotation+Math.sin(b*.75+N.phase)*.045)}),A.forEach(T=>{let N=T.userData,k=Z>.01&&He.heart>.01;if(T.visible=k,!k)return;let z=b*N.speed+N.phase;T.position.set(Math.cos(z)*N.radius,N.height+Math.sin(b*.9+N.tw)*.32,Math.sin(z)*N.radius);let B=.78+.22*Math.sin(b*2.6+N.tw)+Je*.3;T.scale.set(N.baseScale*B,N.baseScale*B,1),T.material.opacity=.9*Z*He.heart*(.72+.28*Math.sin(b*3.1+N.tw*2))}),Q&&(Q.visible=Z>.01,Q.scale.setScalar(1.05*Z)),P.forEach(T=>T.update(d,a.mode,a.focusTarget)),q.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0,T.mesh.material.opacity=T.baseOpacity*(T.isDust?He.dust:1)*(a.mode==="TREE"&&!T.isDust?1.06:a.mode==="HEART"&&!T.isDust?.9:1)}),ap(),w.render()};window.__TREE_APP_BOOTED__=!0;let i=null,e=null,t="GrandTreeDB_v17_Clean",n=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,x,v,g,w,C,P=[],O=new Qt,X,W=new Yt,K=[],ce=new xa,H,J,ne,_e,Pe,ue,he,me,$,oe,Re,D,R,V,ee,G,ie=new Audio;ie.loop=!0;let j=!1,q=[],te=[],ge=[],ve=[],A=[],se,Q,Z=1,fe=null,Ae=null,Ie=null,Ge=null,Je=0,Ve=new kn,We=new kn,lt=new U,Zt=new U,Ke=new U,wt=new U,pt=new U,Er=new U,hi=new U,Mi=new U,Cn=new U,gn=new U,He={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88};window.focusPhotoById=d=>{let b=P.find(S=>S.type==="PHOTO"&&String(S.photoId)===String(d));return b?(setMode("FOCUS"),a.focusType=0,a.focusTarget=b.mesh,Dn(),ln(),!0):!1},window.focusNextPhoto=()=>{let d=P.filter(S=>S.type==="PHOTO");if(!d.length)return!1;let b=d.findIndex(S=>S.mesh===a.focusTarget);return focusPhotoById(d[(b+1)%d.length].photoId)},window.focusPrevPhoto=()=>{let d=P.filter(E=>E.type==="PHOTO");if(!d.length)return!1;let b=d.findIndex(E=>E.mesh===a.focusTarget),S=b<0?d.length-1:(b-1+d.length)%d.length;return focusPhotoById(d[S].photoId)};async function on(){n&&(document.body.classList.add("exported-mode"),r=n.config,setTimeout(()=>nr(n.text.fontKey,n.text.line1,n.text.line2,n.text.size,n.text.color),100)),pe(),xs(),Ss(),F(),ye(),mt(),rp(),bn(),pn(),gt(),At(),de(),setupEvents(),Ih(),ju({isMobile:nt,onFinish:Zn,onReveal:Zn,getSkeleton:Ms});let d=document.getElementById("loader");d&&(d.style.opacity=0,setTimeout(()=>d.remove(),500));try{await c(),n||bi();let b=await p();b?.length>0&&(O.clear(),P=P.filter(E=>E.type!=="PHOTO"),b.forEach(E=>vt(E.data,E.id)));let S=await M();S&&(ie.src=URL.createObjectURL(S),n&&document.body.addEventListener("click",()=>{j||toggleMusicPlay()},{once:!0}),Si(!1))}catch(b){console.warn(b)}nt?Rr():setTimeout(()=>{vn==="idle"&&sl()},700),vs(),setMode("TREE"),ys()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=Zn,window.updateTextConfig=()=>{let d=document.getElementById("font-select").value,b=document.getElementById("input-line1").value,S=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,L=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:d,line1:b,line2:S,size:E,color:L})),nr(d,b,S,E,L)},window.toggleMusicPlay=()=>{if(!ie.src)return alert("请先上传音乐");j?(ie.pause(),j=!1):(xi(),ie.play(),j=!0),Si(j)},window.replayMusic=()=>{ie.src&&(xi(),ie.currentTime=0,ie.play(),j=!0,Si(!0))},window.updateVolume=d=>{ie.volume=d/100},window.updateRotationSpeed=d=>{r.interaction.rotationSpeed=parseFloat(d)},window.setMode=function(d,b=!1){if(He.active&&Zn(),!b){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,Ua(E))}let S=a.mode;a.mode=d,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,d==="HEART"&&(hi.set(0,0,0),Mi.set(0,0,0),S!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",d==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",d==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",d==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",d==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",d==="FOCUS"),Dn(),ln()},window.triggerPhotoGrab=()=>{He.active&&Zn(),a.focusType=Math.floor(Math.random()*4);let d=Ch();return d?(setMode("FOCUS"),a.focusTarget=d,Dn(),!0):!1},window.startRotate=d=>{d==="up"&&(s.x=-1),d==="down"&&(s.x=1),d==="left"&&(s.y=-1),d==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),g.setSize(window.innerWidth,window.innerHeight),w.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",d=>{let b=d.target.files;b.length&&Array.from(b).forEach(S=>{let E=new FileReader;E.onload=L=>{let _=L.target.result,I=h(_);vt(_,I)},E.readAsDataURL(S)})}),document.getElementById("music-input").addEventListener("change",d=>{let b=d.target.files[0];b&&(y(b),ie.src=URL.createObjectURL(b),xi(),ie.play().then(()=>{j=!0,Si(!0)}).catch(console.error))}),window.addEventListener("keydown",d=>{if(d.target.tagName==="INPUT"||d.target.tagName==="TEXTAREA"||d.target.tagName==="SELECT")return;let b=d.key.toLowerCase(),S=d.code;b==="h"&&window.toggleUI(),S==="Space"&&(d.preventDefault(),setMode("TREE")),b==="z"&&setMode("SCATTER"),b==="x"&&triggerPhotoGrab(),b==="c"&&setMode("HEART"),b==="v"&&setMode("GALAXY"),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",d=>{let b=d.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(b)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),gt()},window.updateSnowSpeed=d=>{r.snow.speed=parseFloat(d)};class zt{constructor(b,S,E=!1){this.mesh=b,this.type=S,this.isDust=E,this.posTree=new U,this.posScatter=new U,this.posHeart=new U,this.posGalaxy=new U,this.baseScale=b.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let L=S==="PHOTO"?.3:2;this.spinSpeed=new U((Math.random()-.5)*L,(Math.random()-.5)*L,(Math.random()-.5)*L),this.calcPos()}calcPos(){let b=r.particles.treeHeight;if(this.type==="PHOTO"){let E=P.filter(T=>T.type==="PHOTO").length,L=.12+E%8*.108,_=E*2.399+.58,I=r.particles.treeRadius*Math.pow(1-L,.82)+.95;this.posTree.set(Math.cos(_)*I,(L-.5)*b,Math.sin(_)*I)}else{let L=Array.from({length:9},(Ne,Xe)=>Math.pow(.12+.88*(1-Xe/8),1.3)),_=L.reduce((Ne,Xe)=>Ne+Xe,0),I=this.seed*_,T=0;for(;T<8&&(I-=L[T])>0;)T++;let N=T/8,k=-b/2+3.8+N*(b-4.5),z=4-N*1.1,B=Math.random()<.36;this.isRim=B;let re=Math.random()*Math.PI*2,Y=r.particles.treeRadius*Math.pow(1-N,.86)+.18,le=.86+.13*Math.sin(re*6+T*1.7)+.075*Math.sin(re*11-T),Te=Math.random()<.62,Ee=B?.88+Math.random()*.16:Te?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,we=Y*Ee*le,Ue=(Math.sin(re*6+T*1.7)*.3+Math.sin(re*11-T)*.13)*Ee,ze=B?Math.abs(Math.sin(re*6+T*1.7))*z*.14:0,Qe=B?k-z*(.94+Math.random()*.13)+Ue-ze:k-z*Ee*(.82+Math.random()*.18)+Ue+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(re)*we,Qe,Math.sin(re)*we),!B&&Math.random()<.24){let Ne=Math.pow(Math.random(),1.35),Xe=Math.random()*Math.PI*2,xe=r.particles.treeRadius*Math.pow(1-Ne,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Xe)*xe,-b/2+Ne*b,Math.sin(Xe)*xe)}}let S=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(S)*E,Math.sin(S)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,L=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(L)*Math.cos(S),E*Math.sin(L)*Math.sin(S),E*Math.cos(L))}if(this.type==="PHOTO"){let L=P.filter(I=>I.type==="PHOTO").length*2.4+.6,_=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(L)*_,Math.sin(L*1.3)*3.2+1.6,Math.sin(L)*_)}else{let E=r.particles.treeHeight/3.35,L=(Y,le,Te)=>{let Ee=Y*Y+2.25*Te*Te+le*le-1;return Ee*Ee*Ee-Y*Y*le*le*le-.1125*Te*Te*le*le*le},_=0,I=0,T=0,N=0;do _=Math.random()*2-1,I=Math.random()*2-1,T=Math.random()*2-1,N=_*_+I*I+T*T;while(N>1||N<1e-6);let k=1/Math.sqrt(N);_*=k,I*=k,T*=k;let z=.02,B=2;for(let Y=0;Y<16;Y++){let le=(z+B)*.5;L(_*le,I*le,T*le)<=0?z=le:B=le}let re=z*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(_*re*E,I*re*E+2.2,T*re*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let L=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*L,(Math.random()-.5)*24,Math.sin(E)*L*.6-8)}else if(this.type==="PHOTO"){let L=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*L,(Math.random()-.5)*15,Math.sin(E)*L*.72-4)}else{let L=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*L,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*L*.8-6)}}}update(b,S,E){let L=a.dragMesh===this.mesh,_=!L&&S==="FOCUS"&&this.mesh===E,I=1,T=this.posTree;if(this.isDust?T=S==="GALAXY"?this.posGalaxy:this.posScatter:L?(Ke.set(a.hand.sx,-a.hand.sy,.5).unproject(v).sub(v.position).normalize(),wt.copy(v.position).addScaledVector(Ke,nt?16:21),T=C.worldToLocal(wt)):S==="HEART"?T=Cn.copy(this.posHeart).add(hi):S==="GALAXY"?T=this.posGalaxy:(S==="SCATTER"||S==="FOCUS"&&!_)&&(T=this.posScatter),_&&(lt.set(0,.4,-13.5),v.localToWorld(lt),T=C.worldToLocal(lt)),S==="TREE"&&!He.active&&!this.isDust&&this.type!=="PHOTO"&&!L){let z=r.particles.treeHeight,B=nn.clamp((this.posTree.y+z/2)/z,0,1),re=ce.elapsedTime,Y=(.05+Je*.5)*(.25+B*.75);gn.set(this.posTree.x+Math.sin(re*2.1+this.twinkle*4+B*3)*Y,this.posTree.y+Math.sin(re*1.6+this.twinkle*2.6)*Y*.35,this.posTree.z+Math.cos(re*1.7+this.twinkle*3+B*2.2)*Y*.7),T=gn}if(He.active&&S==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let z=r.particles.treeHeight,B=nn.clamp((this.posTree.y+z/2)/z,0,1),re=-z/2-.95;I=un(B,B+.12,He.tree*1.12),Zt.set(this.posTree.x*I,re+(this.posTree.y-re)*I,this.posTree.z*I),T=Zt}if(this.type==="PHOTO"&&!L&&!_&&(S==="SCATTER"||S==="GALAXY"||S==="HEART")){let z=ce.elapsedTime,B=S==="GALAXY"?1.6:1;pt.set(Math.sin(z*.4*B+this.twinkle*3)*.95*B,Math.cos(z*.33*B+this.twinkle*2)*.75*B,Math.sin(z*.29*B+this.twinkle)*.6*B),T=Er.copy(T).add(pt)}let N=1-Math.exp(-(_?8:L?11:4.2)*b);this.mesh.position.lerp(T,N);let k=this.baseScale;this.isDust?k=this.baseScale*(.78+.3*Math.sin(ce.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!_,this.mesh.userData.focus.visible=_,this.mesh.lookAt(v.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(_?.3:1)),_?(k=nt?1.42:1.95,this.mesh.rotateZ(Math.sin(ce.elapsedTime*.7)*.012)):L?(k=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(ce.elapsedTime*1.6)*.05)):S==="SCATTER"?k=this.baseScale*1.28:S==="GALAXY"?k=this.baseScale*1.18:S==="HEART"?k=this.baseScale*1.06:S==="FOCUS"?k=this.baseScale*.62:k=this.baseScale*(1+.035*Math.sin(ce.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(Ve),k=this.baseScale*(.86+.22*Math.sin(ce.elapsedTime*3+this.twinkle)),S==="TREE"&&(k*=1+Je*.22*Math.sin(ce.elapsedTime*3.2+this.twinkle*2)),S==="FOCUS"?k*=.6:S==="GALAXY"&&(k*=1.15)),He.active&&S==="TREE"&&(this.type==="PHOTO"?k*=He.photos:this.isDust||(k*=I)),this.mesh.scale.setScalar(nn.lerp(this.mesh.scale.x,k,1-Math.exp(-7*b))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{nl(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),bn(),pn(),gt()};let vn="idle",xn="idle",Es="",zi=null,La=!1;async function Cr(){if(La)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Nn("no-device"),!1;La=!0;try{zi&&(zi.getTracks().forEach(S=>{try{S.stop()}catch{}}),zi=null),Nn("requesting");let d=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});zi=d,J=document.getElementById("webcam-video"),J.srcObject=d,await J.play().catch(()=>{}),Zu();let b=d.getVideoTracks()[0];return b&&b.addEventListener("ended",()=>Nn("ended")),Nn("live"),!0}catch(d){let b=d&&d.name||"";return b==="NotAllowedError"||b==="SecurityError"||b==="PermissionDeniedError"?Nn("denied","在地址栏摄像头图标里允许"):b==="NotReadableError"||b==="TrackStartError"||b==="AbortError"?(Nn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{vn==="busy"&&Cr()},4e3)):b==="NotFoundError"||b==="DevicesNotFoundError"||b==="OverconstrainedError"?Nn("no-device"):Nn("error",b||String(d)),console.warn("camera unavailable",d),!1}finally{La=!1}}let Ct="grand_tree_gesture_loader_v177",il=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],On=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],ui=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],ir=null,Jn=null,Ei="",cn=0;async function Ln(d,b,S){let E=new AbortController,L=null,_=()=>{L&&clearTimeout(L),L=setTimeout(()=>E.abort(),b||8e3)};_();try{let I=await fetch(d,{cache:"force-cache",signal:E.signal});if(!I.ok)throw new Error("HTTP "+I.status);if(I.body&&I.body.getReader){let N=I.body.getReader(),k=[],z=0,B=Number(I.headers.get("content-length"))||7819105,re=S?"（"+S+"）":"",Y=-1;for(;;){_();let Ee=await N.read();if(Ee.done)break;k.push(Ee.value),z+=Ee.value.length;let we=Math.min(99,Math.round(z/B*100));cn=we,(we===99||we-Y>=3)&&(Y=we,Qn("下载手部模型"+re+" "+we+"%"))}if(z<1e6)throw new Error("模型文件不完整");let le=new Uint8Array(z),Te=0;for(let Ee of k)le.set(Ee,Te),Te+=Ee.length;return le}let T=new Uint8Array(await I.arrayBuffer());if(T.length<1e6)throw new Error("模型文件不完整");return T}catch(I){throw I&&I.name==="AbortError"?new Error("下载超时"+(S?"（"+S+"）":"")):I}finally{L&&clearTimeout(L)}}async function Pr(d,b){let S=new AbortController,E=null,L=()=>{E&&clearTimeout(E),E=setTimeout(()=>S.abort(),7e3)};L();try{let _=await fetch(d,{cache:"force-cache",signal:S.signal});if(!_.ok)return!1;let I=_.body&&_.body.getReader?_.body.getReader():null;if(!I)return!0;let T=Number(_.headers.get("content-length"))||0,N=0,k=-1;for(;;){L();let z=await I.read();if(z.done)break;if(N+=z.value.length,b&&T>0){let B=Math.min(99,Math.round(N/T*100));(B-k>=2||B===99)&&(k=B,b(B))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function rl(d,b){try{let E=await i.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([Pr(d.base+"/vision_"+E+".js"),Pr(d.base+"/vision_"+E+".wasm",b)])}catch{}}async function al(){if(H)return H;if(Jn)return Jn;ws("loading"),Jn=(async()=>{let d=null,b=Kn();if(!e){let L=!1;for(let _ of Sn(il,"bundle",b))try{Qn("加载识别组件（"+_.label+"）");let I=await En(import(_.url),15e3,"识别组件加载");if(!I.FilesetResolver||!I.HandLandmarker)throw new Error("识别组件内容异常");i=I.FilesetResolver,e=I.HandLandmarker,rr({bundle:_.key}),L=!0;break}catch(I){d=I,console.warn("vision bundle failed:",_.key,I)}if(!L)throw d||new Error("识别组件加载失败")}if(!ir){let L=Sn(On,"model",b),_=Sn(ui,"wasm",b),I=!1,T=!1,N=0,k=rl(_[0],B=>{N=B,I&&B<99&&Qn("预载识别引擎（"+_[0].label+"） "+B+"%")}).then(()=>{T=!0}),z=null;for(let B of L)try{if(Qn("下载手部模型（"+B.label+"）"),z=await Ln(B.url,8e3,B.label),z){rr({model:B.key});break}}catch(re){d=re,console.warn("hand model source failed:",B.key,re)}if(!z)throw k.catch(()=>{}),d||new Error("手部模型下载失败");I=!0,!T&&N<99&&Qn("预载识别引擎（"+_[0].label+"） "+N+"%"),await k,ir=z}Qn("启动识别引擎");let S=L=>({baseOptions:{modelAssetBuffer:ir.slice(),delegate:L},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=Sn(ui,"wasm",Kn());for(let L of E)try{Qn("启动 GPU 识别引擎（"+L.label+"）");let _=await i.forVisionTasks(L.base);if(L.bust){let T="?v="+L.bust;_.wasmLoaderPath+=T,_.wasmBinaryPath+=T}let I=null;try{I=await En(e.createFromOptions(_,S("GPU")),9e3,"GPU 识别引擎")}catch(T){console.warn("GPU delegate failed/timeout, retry CPU:",L.key,T),Qn("切换 CPU 识别引擎（"+L.label+"）"),I=await En(e.createFromOptions(_,S("CPU")),12e3,"CPU 识别引擎")}return H=I,rr({wasm:L.key}),ws("ready"),Ei="",H}catch(_){d=_,console.warn("hand model load failed on:",L.key,_)}throw ws("error",String(d&&d.message||d||"unknown")),d||new Error("hand model failed")})();try{return await Jn}finally{Jn=null,Ei="",ln()}}async function sl(){if(!(!await Cr()&&vn!=="live"))try{await al(),Ia()}catch(b){console.warn("hand model failed",b)}}(function(){let b=document.getElementById("cam-retry");b&&b.addEventListener("click",async()=>{if(vn!=="live"&&await Cr(),!H)try{await al(),Ia()}catch{}})})(),(function(){let b=document.getElementById("gesture-start");b&&b.addEventListener("click",async()=>{b.innerText="正在开启…";try{await sl()}catch(S){console.warn(S)}Rr()})})(),window.addEventListener("pagehide",()=>{zi&&zi.getTracks().forEach(d=>{try{d.stop()}catch{}})});let fh=-1,mh=0,ol=0;async function Ia(){if(Ia.running)return;Ia.running=!0;function d(){if(J&&H&&J.readyState>=2&&J.currentTime!==fh){let b=performance.now();if(b-mh>=(nt?66:33)){mh=b,fh=J.currentTime;try{let S=H.detectForVideo(J,b);ol=0,Lh(S),ln(),document.getElementById("cam-status").classList.toggle("active",S.landmarks.length>0)}catch{++ol>=8&&(ol=0,H=null,ws("error","detect"))}}}requestAnimationFrame(d)}d()}let Rt=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),Ju=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],ll=[null,null],cl=d=>d<0?0:d>1?1:d,$n=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Lr=dl(),pi=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),As=Mh(),Hi=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),Rs=Sh(),tp={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Wn=vh();window.__treeDebug={analyzeHand:hl,processGestures:Lh,advanceGesture:fl,createGestureState:vh,resetGestureState:Ua,refreshHint:ln,updateGestureBadge:Ph,GESTURE_TUNING:Rt,PHOTO_SWIPE_TUNING:$n,GALAXY_PAN_TUNING:pi,SCATTER_PINCH_ZOOM_TUNING:Hi,STATE:a,getMusicBeat:()=>Je,gestureState:Wn,photoSwipeState:Lr,galaxyPanState:As,scatterPinchZoomState:Rs,createPhotoSwipeState:dl,resetPhotoSwipeState:Qu,updatePhotoSwipe:Th,createGalaxyPanState:Mh,resetGalaxyPanState:bh,updateGalaxyPan:xh,isGalaxyPanHand:ul,createScatterPinchZoomState:Sh,resetScatterPinchZoomState:pl,updateScatterPinchZoom:Eh,isIndexOnlySwipePose:yh,canPinchGrabPhoto:_h,focusNextPhoto,focusPrevPhoto,heartMoveTarget:Mi,HandLandmarker:e,FilesetResolver:i,loadHandModel:al,startCamera:Cr,initMediaPipe:sl,predictWebcam:Ia,get modelState(){return xn},get modelError(){return Es},get modelBytes(){return ir},get cameraX(){return v?v.position.x:null},get cameraY(){return v?v.position.y:null},get cameraZ(){return v?v.position.z:null}};let Xn={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},Ti=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Da=4,np=[4,8,12,16,20],wh=new U,ar=new U;window.setupEvents=()=>{window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),g.setSize(window.innerWidth,window.innerHeight),w.setSize(window.innerWidth,window.innerHeight)});let d=b=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let S=a.camZ!=null?a.camZ:v.position.z,E=a.mode==="HEART"&&nt?20:16;return a.camZ=Math.max(E,Math.min(nt?88:90,S+b)),!0};window.addEventListener("wheel",b=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||b.target&&b.target.closest&&b.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(b.preventDefault(),d(b.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{He.active&&Zn()},{capture:!0}),document.getElementById("file-input").addEventListener("change",b=>{tr(b.target.files),b.target.value=""}),document.getElementById("music-input").addEventListener("change",b=>{let S=b.target.files[0];S&&(y(S),ie.src=URL.createObjectURL(S),xi(),ie.play().then(()=>{j=!0,Si(!0)}).catch(console.error))}),window.addEventListener("keydown",b=>{if(b.target.tagName==="INPUT"||b.target.tagName==="TEXTAREA"||b.target.tagName==="SELECT")return;let S=b.code,E=b.key.toLowerCase();E==="h"&&window.toggleUI(),S==="Space"&&(b.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&d(-5),(E==="-"||E==="_")&&d(5),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",b=>{let S=b.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let d=document.getElementById("photo-grid");d.innerHTML="";let b=await p();!b||b.length===0?d.innerHTML='<div style="color:#888;">暂无照片</div>':b.forEach(S=>{let E=document.createElement("div");E.className="photo-item";let L=document.createElement("img");L.className="photo-thumb",L.src=S.data;let _=document.createElement("div");_.className="delete-x",_.innerText="X",_.onclick=I=>{I.stopPropagation(),confirmDelete(S.id,E)},E.appendChild(L),E.appendChild(_),d.appendChild(E)})},window.confirmDelete=(d,b)=>{u(d),b.remove();let S=P.find(E=>E.photoId===d);S&&(a.focusTarget===S.mesh&&setMode("TREE"),O.remove(S.mesh),P.splice(P.indexOf(S),1),Dn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),P.filter(d=>d.type==="PHOTO").forEach(d=>O.remove(d.mesh)),P=P.filter(d=>d.type!=="PHOTO"),setMode("TREE"),Dn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let nt=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=nt,nt){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let d=(E,L,_)=>{let I=document.getElementById(E);I&&(_&&(I.max=_),I.value=L)};d("slider-tree",9e3,14e3),d("slider-dust",1e3,3e3),d("slider-snow-count",0,1500);let b=document.getElementById("left-sidebar"),S=document.querySelector(".bottom-left-panel");b&&S&&(b.appendChild(S),b.classList.remove("panel-hidden"),S.classList.remove("panel-hidden")),window.__sheet=function(E){let L=document.getElementById("left-sidebar");if(!L)return;L.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",L.style.transform=E?"none":"translateY(calc(100% + 130px))",L.style.opacity=E?"1":"0",L.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,a.uiVisible=!!E;let _=document.getElementById("mb-settings");_&&(_.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let d=document.documentElement,b=d.requestFullscreen||d.webkitRequestFullscreen,S=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(S)try{S.call(document)}catch{}}else{if(!b){window.toggleUI();return}try{let L=b.call(d);L&&L.catch&&L.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let b=document.getElementById("canvas-container");if(b){b.style.touchAction="none";let L=new Map,_=0;b.addEventListener("pointerdown",T=>{L.set(T.pointerId,{x:T.clientX,y:T.clientY});try{b.setPointerCapture(T.pointerId)}catch{}}),b.addEventListener("pointermove",T=>{let N=L.get(T.pointerId);if(!N)return;let k=T.clientX-N.x,z=T.clientY-N.y;if(N.x=T.clientX,N.y=T.clientY,L.size===1)a.rotation.y+=k*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+z*.004)),s={x:0,y:0};else if(L.size===2){let B=[...L.values()],re=Math.hypot(B[0].x-B[1].x,B[0].y-B[1].y);if(_&&v){let Y=a.mode==="HEART"?20:26;v.position.z=Math.max(Y,Math.min(88,v.position.z-(re-_)*.22)),a.camZ=v.position.z}_=re}},{passive:!0});let I=T=>{L.delete(T.pointerId),L.size<2&&(_=0)};["pointerup","pointercancel","pointerleave"].forEach(T=>b.addEventListener(T,I))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(L=>{let _=(L.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!_)return;let I=_[1];L.onmousedown=null,L.onmouseup=null,L.onmouseleave=null,L.addEventListener("pointerdown",T=>{T.preventDefault(),window.startRotate(I)}),["pointerup","pointercancel","pointerleave"].forEach(T=>L.addEventListener(T,()=>window.stopRotate()))});let S=(L,_)=>{let I=document.getElementById(L);I&&I.addEventListener("click",_)};S("mb-tree",()=>window.setMode("TREE")),S("mb-scatter",()=>window.setMode("SCATTER")),S("mb-heart",()=>window.setMode("HEART")),S("mb-galaxy",()=>window.setMode("GALAXY")),S("mb-grab",()=>window.triggerPhotoGrab()),S("mb-cam",()=>window.toggleCameraDisplay()),S("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{ie&&ie.src&&ie.play().then(()=>{j=!0,Si(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),on()}})();
