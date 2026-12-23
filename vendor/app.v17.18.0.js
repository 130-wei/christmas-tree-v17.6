/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var ld=1,Yd=2,Pi=3,Ki=0,vn=1,ai=2;var cd=0,_s=1,ft=2;var dr=100;var ql=204,Yl=205;var hd=0,Zd=1,Jd=2,Zi=0,Kd=1,Kc=2,Qd=3,$d=4,ep=5,tp=6;var ud=300,ts=301,ns=302,Zl=303,Jl=304,Ho=306,$s=1e3,Ii=1001,Kl=1002,Sn=1003,Ah=1004;var cl=1005;var On=1006,np=1007;var is=1008;var mr=1009;var Qc=1012,dd=1013,ji=1014,qi=1015,ii=1016,pd=1017,fd=1018,gr=1020;var mi=1023;var vr=1026,rs=1027;var md=1029;var gd=1031,vd=1033,hl=33776,ul=33777,dl=33778,pl=33779,Rh=35840,Ch=35841,Ph=35842,Lh=35843,yd=36196,Ih=37492,Uh=37496,Dh=37808,Nh=37809,Oh=37810,Bh=37811,Fh=37812,zh=37813,Hh=37814,Gh=37815,kh=37816,Vh=37817,Wh=37818,Xh=37819,jh=37820,qh=37821,fl=36492,Yh=36494,Zh=36495;var Jh=36284,Kh=36285,Qh=36286;var oo=2300,lo=2301,ml=2302,$h=2400,eu=2401,tu=2402;var _d=3e3,yr=3001;var gi="",Gt="srgb",Ui="srgb-linear",$c="display-p3",Go="display-p3-linear",co="linear",Ft="srgb",ho="rec709",uo="p3";var Pr=7680;var Ql=35044,oi=35048;var nu="300 es",$l=1035,ss=2e3,po=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,Qr=Math.PI/180,as=180/Math.PI;function yi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(mn[255&r]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]+"-"+mn[255&e]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[63&t|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[255&n]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ln(r,e,t){return Math.max(e,Math.min(t,r))}function ec(r,e){return(r%e+e)%e}function qs(r,e,t){return(1-t)*r+t*e}function tc(r){return(r&r-1)==0&&r!==0}function fo(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function vi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Dt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var en={DEG2RAD:Qr,RAD2DEG:as,generateUUID:yi,clamp:ln,euclideanModulo:ec,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:qs,damp:function(r,e,t,n){return qs(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(ec(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(iu=r);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Qr},radToDeg:function(r){return r*as},isPowerOfTwo:tc,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:fo,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),p=a((e-n)/2),f=s((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*v,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*v,o*c);break;case"ZYZ":r.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Dt,denormalize:vi},Me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],v=n[8],x=i[0],m=i[3],b=i[6],y=i[1],_=i[4],D=i[7],N=i[2],R=i[5],O=i[8];return s[0]=a*x+o*y+l*N,s[3]=a*m+o*_+l*R,s[6]=a*b+o*D+l*O,s[1]=c*x+h*y+d*N,s[4]=c*m+h*_+d*R,s[7]=c*b+h*D+d*O,s[2]=p*x+f*y+v*N,s[5]=p*m+f*_+v*R,s[8]=p*b+f*D+v*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,p=o*l-h*s,f=c*s-a*l,v=t*d+n*p+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=p*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new St;function xd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function mo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ip(){let r=mo("canvas");return r.style.display="block",r}var ru={};function Ys(r){r in ru||(ru[r]=!0,console.warn(r))}var su=new St().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),au=new St().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ta={[Ui]:{transfer:co,primaries:ho,toReference:r=>r,fromReference:r=>r},[Gt]:{transfer:Ft,primaries:ho,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Go]:{transfer:co,primaries:uo,toReference:r=>r.applyMatrix3(au),fromReference:r=>r.applyMatrix3(su)},[$c]:{transfer:Ft,primaries:uo,toReference:r=>r.convertSRGBToLinear().applyMatrix3(au),fromReference:r=>r.applyMatrix3(su).convertLinearToSRGB()}},rp=new Set([Ui,Go]),Nt={enabled:!0,_workingColorSpace:Ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!rp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Ta[e].toReference;return(0,Ta[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ta[r].primaries},getTransfer:function(r){return r===gi?co:Ta[r].transfer}};function $r(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function vl(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Lr,go=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Lr===void 0&&(Lr=mo("canvas")),Lr.width=e.width,Lr.height=e.height;let n=Lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*$r(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*$r(t[n]/255)):t[n]=$r(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=yi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(yl(i[a].image)):s.push(yl(i[a]))}else s=yl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function yl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?go.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ap=0,Rn=class r extends Qi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=yi(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ys("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===yr?Gt:gi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ys("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?yr:_d}set encoding(e){Ys("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===yr?Gt:gi}};Rn.DEFAULT_IMAGE=null,Rn.DEFAULT_MAPPING=ud,Rn.DEFAULT_ANISOTROPY=1;var Ut=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],v=l[9],x=l[2],m=l[6],b=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,D=(f+1)/2,N=(b+1)/2,R=(h+p)/4,O=(d+x)/4,q=(v+m)/4;return _>D&&_>N?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=R/n,s=O/n):D>N?D<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(D),n=R/i,s=q/i):N<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(N),n=O/s,i=q/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-v)*(m-v)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(d-x)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ys("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===yr?Gt:gi),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=s[a+0],f=s[a+1],v=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=f,e[t+2]=v,void(e[t+3]=x);if(d!==x||l!==p||c!==f||h!==v){let m=1-o,b=l*p+c*f+h*v+d*x,y=b>=0?1:-1,_=1-b*b;if(_>Number.EPSILON){let N=Math.sqrt(_),R=Math.atan2(N,b*y);m=Math.sin(m*R)/N,o=Math.sin(o*R)/N}let D=o*y;if(l=l*m+p*D,c=c*m+f*D,h=h*m+v*D,d=d*m+x*D,m===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],p=s[a+1],f=s[a+2],v=s[a+3];return e[t]=o*v+h*d+l*f-c*p,e[t+1]=l*v+h*p+c*d-o*f,e[t+2]=c*v+h*f+o*p-l*d,e[t+3]=h*v-o*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),p=l(n/2),f=l(i/2),v=l(s/2);switch(a){case"XYZ":this._x=p*h*d+c*f*v,this._y=c*f*d-p*h*v,this._z=c*h*v+p*f*d,this._w=c*h*d-p*f*v;break;case"YXZ":this._x=p*h*d+c*f*v,this._y=c*f*d-p*h*v,this._z=c*h*v-p*f*d,this._w=c*h*d+p*f*v;break;case"ZXY":this._x=p*h*d-c*f*v,this._y=c*f*d+p*h*v,this._z=c*h*v+p*f*d,this._w=c*h*d-p*f*v;break;case"ZYX":this._x=p*h*d-c*f*v,this._y=c*f*d+p*h*v,this._z=c*h*v-p*f*d,this._w=c*h*d+p*f*v;break;case"YZX":this._x=p*h*d+c*f*v,this._y=c*f*d+p*h*v,this._z=c*h*v-p*f*d,this._w=c*h*d-p*f*v;break;case"XZY":this._x=p*h*d-c*f*v,this._y=c*f*d-p*h*v,this._z=c*h*v+p*f*d,this._w=c*h*d+p*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new P,ou=new Bn,ri=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(s,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Aa.subVectors(this.max,Os),Ir.subVectors(e.a,Os),Ur.subVectors(e.b,Os),Dr.subVectors(e.c,Os),Gi.subVectors(Ur,Ir),ki.subVectors(Dr,Ur),or.subVectors(Ir,Dr);let t=[0,-Gi.z,Gi.y,0,-ki.z,ki.y,0,-or.z,or.y,Gi.z,0,-Gi.x,ki.z,0,-ki.x,or.z,0,-or.x,-Gi.y,Gi.x,0,-ki.y,ki.x,0,-or.y,or.x,0];return!!xl(t,Ir,Ur,Dr,Aa)&&(t=[1,0,0,0,1,0,0,0,1],!!xl(t,Ir,Ur,Dr,Aa)&&(Ra.crossVectors(Gi,ki),t=[Ra.x,Ra.y,Ra.z],xl(t,Ir,Ur,Dr,Aa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize($n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,wa=new ri,Ir=new P,Ur=new P,Dr=new P,Gi=new P,ki=new P,or=new P,Os=new P,Aa=new P,Ra=new P,lr=new P;function xl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){lr.fromArray(r,s);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var op=new ri,Bs=new P,Ml=new P,si=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):op.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Ml)),this.expandByPoint(Bs.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new P,bl=new P,Ca=new P,Vi=new P,Sl=new P,Pa=new P,El=new P,os=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bl.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(bl);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ca),o=Vi.dot(this.direction),l=-Vi.dot(Ca),c=Vi.lengthSq(),h=Math.abs(1-a*a),d,p,f,v;if(h>0)if(d=a*l-o,p=a*o-l,v=s*h,d>=0)if(p>=-v)if(p<=v){let x=1/h;d*=x,p*=x,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p<=-v?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+p*(p+2*l)+c):p<=v?(d=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(bl).addScaledVector(Ca,p),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),i=wi.dot(wi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,s){Sl.subVectors(t,e),Pa.subVectors(n,e),El.crossVectors(Sl,Pa);let a,o=this.direction.dot(El);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Vi.subVectors(this.origin,e);let l=a*this.direction.dot(Pa.crossVectors(Vi,Pa));if(l<0)return null;let c=a*this.direction.dot(Sl.cross(Vi));if(c<0||l+c>o)return null;let h=-a*Vi.dot(El);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,p,f,v,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,p,f,v,x,m)}set(e,t,n,i,s,a,o,l,c,h,d,p,f,v,x,m){let b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=s,b[5]=a,b[9]=o,b[13]=l,b[2]=c,b[6]=h,b[10]=d,b[14]=p,b[3]=f,b[7]=v,b[11]=x,b[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Nr.setFromMatrixColumn(e,0).length(),s=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,f=a*d,v=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+v*c,t[5]=p-x*c,t[9]=-o*l,t[2]=x-p*c,t[6]=v+f*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*d,v=c*h,x=c*d;t[0]=p+x*o,t[4]=v*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-v,t[6]=x+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*d,v=c*h,x=c*d;t[0]=p-x*o,t[4]=-a*d,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*h,t[9]=x-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*d,v=o*h,x=o*d;t[0]=l*h,t[4]=v*c-f,t[8]=p*c+x,t[1]=l*d,t[5]=x*c+p,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*c,v=o*l,x=o*c;t[0]=l*h,t[4]=x-p*d,t[8]=v*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+v,t[10]=p-x*d}else if(e.order==="XZY"){let p=a*l,f=a*c,v=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+x,t[5]=a*h,t[9]=f*d-v,t[2]=v*d-f,t[6]=o*h,t[10]=x*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,n){let i=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Wi.crossVectors(n,Dn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Wi.crossVectors(n,Dn)),Wi.normalize(),La.crossVectors(Dn,Wi),i[0]=Wi.x,i[4]=La.x,i[8]=Dn.x,i[1]=Wi.y,i[5]=La.y,i[9]=Dn.y,i[2]=Wi.z,i[6]=La.z,i[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],v=n[2],x=n[6],m=n[10],b=n[14],y=n[3],_=n[7],D=n[11],N=n[15],R=i[0],O=i[4],q=i[8],V=i[12],$=i[1],le=i[5],H=i[9],ne=i[13],re=i[2],ye=i[6],Ne=i[10],me=i[14],pe=i[3],ge=i[7],Z=i[11],se=i[15];return s[0]=a*R+o*$+l*re+c*pe,s[4]=a*O+o*le+l*ye+c*ge,s[8]=a*q+o*H+l*Ne+c*Z,s[12]=a*V+o*ne+l*me+c*se,s[1]=h*R+d*$+p*re+f*pe,s[5]=h*O+d*le+p*ye+f*ge,s[9]=h*q+d*H+p*Ne+f*Z,s[13]=h*V+d*ne+p*me+f*se,s[2]=v*R+x*$+m*re+b*pe,s[6]=v*O+x*le+m*ye+b*ge,s[10]=v*q+x*H+m*Ne+b*Z,s[14]=v*V+x*ne+m*me+b*se,s[3]=y*R+_*$+D*re+N*pe,s[7]=y*O+_*le+D*ye+N*ge,s[11]=y*q+_*H+D*Ne+N*Z,s[15]=y*V+_*ne+D*me+N*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],f=e[14];return e[3]*(+s*l*d-i*c*d-s*o*p+n*c*p+i*o*f-n*l*f)+e[7]*(+t*l*f-t*c*p+s*a*p-i*a*f+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*p+i*a*d-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],f=e[11],v=e[12],x=e[13],m=e[14],b=e[15],y=d*m*c-x*p*c+x*l*f-o*m*f-d*l*b+o*p*b,_=v*p*c-h*m*c-v*l*f+a*m*f+h*l*b-a*p*b,D=h*x*c-v*d*c+v*o*f-a*x*f-h*o*b+a*d*b,N=v*d*l-h*x*l-v*o*p+a*x*p+h*o*m-a*d*m,R=t*y+n*_+i*D+s*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return e[0]=y*O,e[1]=(x*p*s-d*m*s-x*i*f+n*m*f+d*i*b-n*p*b)*O,e[2]=(o*m*s-x*l*s+x*i*c-n*m*c-o*i*b+n*l*b)*O,e[3]=(d*l*s-o*p*s-d*i*c+n*p*c+o*i*f-n*l*f)*O,e[4]=_*O,e[5]=(h*m*s-v*p*s+v*i*f-t*m*f-h*i*b+t*p*b)*O,e[6]=(v*l*s-a*m*s-v*i*c+t*m*c+a*i*b-t*l*b)*O,e[7]=(a*p*s-h*l*s+h*i*c-t*p*c-a*i*f+t*l*f)*O,e[8]=D*O,e[9]=(v*d*s-h*x*s-v*n*f+t*x*f+h*n*b-t*d*b)*O,e[10]=(a*x*s-v*o*s+v*n*c-t*x*c-a*n*b+t*o*b)*O,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*f-t*o*f)*O,e[12]=N*O,e[13]=(h*x*i-v*d*i+v*n*p-t*x*p-h*n*m+t*d*m)*O,e[14]=(v*o*i-a*x*i-v*n*l+t*x*l+a*n*m-t*o*m)*O,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*p+t*o*p)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,p=s*c,f=s*h,v=s*d,x=a*h,m=a*d,b=o*d,y=l*c,_=l*h,D=l*d,N=n.x,R=n.y,O=n.z;return i[0]=(1-(x+b))*N,i[1]=(f+D)*N,i[2]=(v-_)*N,i[3]=0,i[4]=(f-D)*R,i[5]=(1-(p+b))*R,i[6]=(m+y)*R,i[7]=0,i[8]=(v+_)*O,i[9]=(m-y)*O,i[10]=(1-(p+x))*O,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Nr.set(i[0],i[1],i[2]).length(),a=Nr.set(i[4],i[5],i[6]).length(),o=Nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let l=1/s,c=1/a,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),f,v;if(o===ss)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==po)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),v=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),p=(t+e)*c,f=(n+i)*h,v,x;if(o===ss)v=(a+s)*d,x=-2*d;else{if(o!==po)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=s*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nr=new P,ei=new yt,lp=new P(0,0,0),cp=new P(1,1,1),Wi=new P,La=new P,Dn=new P,lu=new yt,cu=new Bn,_o=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_o.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},hp=0,hu=new P,Or=new Bn,Ai=new yt,Ia=new P,Fs=new P,up=new P,dp=new Bn,uu=new P(1,0,0),du=new P(0,1,0),pu=new P(0,0,1),pp={type:"added"},fp={type:"removed"},jt=class r extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new _o,n=new Bn,i=new P(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new St}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(pu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Fs,Ia,this.up):Ai.lookAt(Ia,Fs,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),Or.setFromRotationMatrix(Ai),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(pp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};jt.DEFAULT_UP=new P(0,1,0),jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new P,Ri=new P,Tl=new P,Ci=new P,Br=new P,Fr=new P,fu=new P,wl=new P,Al=new P,Rl=new P,Ua=!1,Yi=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ti.subVectors(i,t),Ri.subVectors(n,t),Tl.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Ri),l=ti.dot(Tl),c=Ri.dot(Ri),h=Ri.dot(Tl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,f=(c*l-o*h)*p,v=(a*h-o*l)*p;return s.set(1-f-v,v,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getUV(e,t,n,i,s,a,o,l){return Ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ua=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Ri.subVectors(e,t),ti.cross(Ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),.5*ti.cross(Ri).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ua=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Br.subVectors(i,n),Fr.subVectors(s,n),wl.subVectors(e,n);let l=Br.dot(wl),c=Fr.dot(wl);if(l<=0&&c<=0)return t.copy(n);Al.subVectors(e,i);let h=Br.dot(Al),d=Fr.dot(Al);if(h>=0&&d<=h)return t.copy(i);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Br,a);Rl.subVectors(e,s);let f=Br.dot(Rl),v=Fr.dot(Rl);if(v>=0&&f<=v)return t.copy(s);let x=f*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Fr,o);let m=h*v-f*d;if(m<=0&&d-h>=0&&f-v>=0)return fu.subVectors(s,i),o=(d-h)/(d-h+(f-v)),t.copy(i).addScaledVector(fu,o);let b=1/(m+x+p);return a=x*b,o=p*b,t.copy(n).addScaledVector(Br,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Cl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Nt.workingColorSpace){if(e=ec(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Cl(a,s,e+1/3),this.g=Cl(a,s,e),this.b=Cl(a,s,e-1/3)}return Nt.toWorkingColorSpace(this,i),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}copyLinearToSRGB(e){return this.r=vl(e.r),this.g=vl(e.g),this.b=vl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Nt.fromWorkingColorSpace(gn.copy(this),e),65536*Math.round(ln(255*gn.r,0,255))+256*Math.round(ln(255*gn.g,0,255))+Math.round(ln(255*gn.b,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,s=gn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Gt){Nt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Da);let n=qs(Xi.h,Da.h,t),i=qs(Xi.s,Da.s,t),s=qs(Xi.l,Da.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new qe;qe.NAMES=Md;var mp=0,_i=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=1,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Yl,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ql&&(n.blendSrc=this.blendSrc),this.blendDst!==Yl&&(n.blendDst=this.blendDst),this.blendEquation!==dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pm=gp();function gp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Qt=new P,Na=new Me,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var Mo=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var vp=0,jn=new yt,Pl=new jt,zr=new P,Nn=new ri,zs=new ri,on=new P,xt=class r extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?bo:Mo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new St().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Nn.min,zs.min),Nn.expandByPoint(on),on.addVectors(Nn.max,zs.max),Nn.expandByPoint(on)):(Nn.expandByPoint(zs.min),Nn.expandByPoint(zs.max))}Nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)on.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(on));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(zr.fromBufferAttribute(e,c),on.add(zr)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let $=0;$<o;$++)c[$]=new P,h[$]=new P;let d=new P,p=new P,f=new P,v=new Me,x=new Me,m=new Me,b=new P,y=new P;function _($,le,H){d.fromArray(i,3*$),p.fromArray(i,3*le),f.fromArray(i,3*H),v.fromArray(a,2*$),x.fromArray(a,2*le),m.fromArray(a,2*H),p.sub(d),f.sub(d),x.sub(v),m.sub(v);let ne=1/(x.x*m.y-m.x*x.y);isFinite(ne)&&(b.copy(p).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(ne),y.copy(f).multiplyScalar(x.x).addScaledVector(p,-m.x).multiplyScalar(ne),c[$].add(b),c[le].add(b),c[H].add(b),h[$].add(y),h[le].add(y),h[H].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:n.length}]);for(let $=0,le=D.length;$<le;++$){let H=D[$],ne=H.start;for(let re=ne,ye=ne+H.count;re<ye;re+=3)_(n[re+0],n[re+1],n[re+2])}let N=new P,R=new P,O=new P,q=new P;function V($){O.fromArray(s,3*$),q.copy(O);let le=c[$];N.copy(le),N.sub(O.multiplyScalar(O.dot(le))).normalize(),R.crossVectors(q,le);let H=R.dot(h[$])<0?-1:1;l[4*$]=N.x,l[4*$+1]=N.y,l[4*$+2]=N.z,l[4*$+3]=H}for(let $=0,le=D.length;$<le;++$){let H=D[$],ne=H.start;for(let re=ne,ye=ne+H.count;re<ye;re+=3)V(n[re+0]),V(n[re+1]),V(n[re+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let p=0,f=e.count;p<f;p+=3){let v=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),f=0,v=0;for(let x=0,m=l.length;x<m;x++){f=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let b=0;b<h;b++)p[v++]=c[f++]}return new _t(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let p=e(c[h],n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new yt,cr=new os,Oa=new si,gu=new P,Hr=new P,Gr=new P,kr=new P,Ll=new P,Ba=new P,Fa=new Me,za=new Me,Ha=new Me,vu=new P,yu=new P,_u=new P,Ga=new P,ka=new P,st=class extends jt{constructor(e=new xt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Ll.fromBufferAttribute(d,e),a?Ba.addScaledVector(Ll,h):Ba.addScaledVector(Ll.sub(t),h))}t.add(Ba)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),cr.copy(e.ray).recast(e.near),Oa.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Oa,gu)===null||cr.origin.distanceToSquared(gu)>(e.far-e.near)**2))return;mu.copy(s).invert(),cr.copy(e.ray).applyMatrix4(mu),n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,cr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=p.length;v<x;v++){let m=p[v],b=a[m.materialIndex];for(let y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));y<_;y+=3)i=Va(this,b,e,n,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let v=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);v<x;v+=3)i=Va(this,a,e,n,c,h,d,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=p.length;v<x;v++){let m=p[v],b=a[m.materialIndex];for(let y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));y<_;y+=3)i=Va(this,b,e,n,c,h,d,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let v=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);v<x;v+=3)i=Va(this,a,e,n,c,h,d,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}};function Va(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Hr),r.getVertexPosition(l,Gr),r.getVertexPosition(c,kr);let h=(function(d,p,f,v,x,m,b,y){let _;if(_=p.side===vn?v.intersectTriangle(b,m,x,!0,y):v.intersectTriangle(x,m,b,p.side===Ki,y),_===null)return null;ka.copy(y),ka.applyMatrix4(d.matrixWorld);let D=f.ray.origin.distanceTo(ka);return D<f.near||D>f.far?null:{distance:D,point:ka.clone(),object:d}})(r,e,t,n,Hr,Gr,kr,Ga);if(h){i&&(Fa.fromBufferAttribute(i,o),za.fromBufferAttribute(i,l),Ha.fromBufferAttribute(i,c),h.uv=Yi.getInterpolation(Ga,Hr,Gr,kr,Fa,za,Ha,new Me)),s&&(Fa.fromBufferAttribute(s,o),za.fromBufferAttribute(s,l),Ha.fromBufferAttribute(s,c),h.uv1=Yi.getInterpolation(Ga,Hr,Gr,kr,Fa,za,Ha,new Me),h.uv2=h.uv1),a&&(vu.fromBufferAttribute(a,o),yu.fromBufferAttribute(a,l),_u.fromBufferAttribute(a,c),h.normal=Yi.getInterpolation(Ga,Hr,Gr,kr,vu,yu,_u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Yi.getNormal(Hr,Gr,kr,d.normal),h.face=d}return h}var Fn=class r extends xt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,f=0;function v(x,m,b,y,_,D,N,R,O,q,V){let $=D/O,le=N/q,H=D/2,ne=N/2,re=R/2,ye=O+1,Ne=q+1,me=0,pe=0,ge=new P;for(let Z=0;Z<Ne;Z++){let se=Z*le-ne;for(let Le=0;Le<ye;Le++){let I=Le*$-H;ge[x]=I*y,ge[m]=se*_,ge[b]=re,c.push(ge.x,ge.y,ge.z),ge[x]=0,ge[m]=0,ge[b]=R>0?1:-1,h.push(ge.x,ge.y,ge.z),d.push(Le/O),d.push(1-Z/q),me+=1}}for(let Z=0;Z<q;Z++)for(let se=0;se<O;se++){let Le=p+se+ye*Z,I=p+se+ye*(Z+1),L=p+(se+1)+ye*(Z+1),ee=p+(se+1)+ye*Z;l.push(Le,I,ee),l.push(I,L,ee),pe+=6}o.addGroup(f,pe,V),f+=pe,p+=me}v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ls(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bn(r){let e={};for(let t=0;t<r.length;t++){let n=ls(r[t]);for(let i in n)e[i]=n[i]}return e}function bd(r){return r.getRenderTarget()===null?r.outputColorSpace:Nt.workingColorSpace}var xs={clone:ls,merge:bn},$t=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ea=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},un=class extends ea{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*as*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Qr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*as*Math.atan(Math.tan(.5*Qr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Qr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vr=-90,rc=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new un(Vr,1,e,t);i.layers=this.layers,this.add(i);let s=new un(Vr,1,e,t);s.layers=this.layers,this.add(s);let a=new un(Vr,1,e,t);a.layers=this.layers,this.add(a);let o=new un(Vr,1,e,t);o.layers=this.layers,this.add(o);let l=new un(Vr,1,e,t);l.layers=this.layers,this.add(l);let c=new un(Vr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ss)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==po)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},So=class extends Rn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ts,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ys("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===yr?Gt:gi),this.texture=new So(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:0});s.uniforms.tEquirect.value=t;let a=new st(i,s),o=t.minFilter;return t.minFilter===is&&(t.minFilter=On),new rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Il=new P,yp=new P,_p=new St,Li=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Il.subVectors(n,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_p.getNormalMatrix(e),i=this.coplanarPoint(Il).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new si,Wa=new P,cs=class{constructor(e=new Li,t=new Li,n=new Li,i=new Li,s=new Li,a=new Li){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],p=i[7],f=i[8],v=i[9],x=i[10],m=i[11],b=i[12],y=i[13],_=i[14],D=i[15];if(n[0].setComponents(l-s,p-c,m-f,D-b).normalize(),n[1].setComponents(l+s,p+c,m+f,D+b).normalize(),n[2].setComponents(l+a,p+h,m+v,D+y).normalize(),n[3].setComponents(l-a,p-h,m-v,D-y).normalize(),n[4].setComponents(l-o,p-d,m-x,D-_).normalize(),t===ss)n[5].setComponents(l+o,p+d,m+x,D+_).normalize();else{if(t!==po)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,x,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wa.x=i.normal.x>0?e.max.x:e.min.x,Wa.y=i.normal.y>0?e.max.y:e.min.y,Wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sd(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function xp(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=r.createBuffer(),f;if(r.bindBuffer(l,p),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=r.HALF_FLOAT}else f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);f=r.UNSIGNED_BYTE}return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,p=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&p.length===0&&r.bufferSubData(c,0,h),p.length!==0){for(let f=0,v=p.length;f<v;f++){let x=p[f];t?r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count):r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h.subarray(x.start,x.start+x.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var qn=class r extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,p=t/l,f=[],v=[],x=[],m=[];for(let b=0;b<h;b++){let y=b*p-a;for(let _=0;_<c;_++){let D=_*d-s;v.push(D,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-b/l)}}for(let b=0;b<l;b++)for(let y=0;y<o;y++){let _=y+c*b,D=y+c*(b+1),N=y+1+c*(b+1),R=y+1+c*b;f.push(_,D,R),f.push(D,N,R)}this.setIndex(f),this.setAttribute("position",new Ke(v,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},pt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},De={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},fi={basic:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:bn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:bn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:bn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:bn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:bn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:bn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:bn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:bn([De.lights,De.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:bn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Xa={r:0,b:0,g:0};function Mp(r,e,t,n,i,s,a){let o=new qe(0),l,c,h=s===!0?0:1,d=null,p=0,f=null;function v(x,m){x.getRGB(Xa,bd(r)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(x,m=1){o.set(x),h=m,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,v(o,h)},render:function(x,m){let b=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?v(o,h):y&&y.isColor&&(v(y,1),b=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||b)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ho)?(c===void 0&&(c=new st(new Fn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ls(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Ft,d===y&&p===y.version&&f===r.toneMapping||(c.material.needsUpdate=!0,d=y,p=y.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new st(new qn(2,2),new $t({name:"BackgroundMaterial",uniforms:ls(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&p===y.version&&f===r.toneMapping||(l.material.needsUpdate=!0,d=y,p=y.version,f=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}}}function bp(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=f(null),c=l,h=!1;function d(N){return n.isWebGL2?r.bindVertexArray(N):s.bindVertexArrayOES(N)}function p(N){return n.isWebGL2?r.deleteVertexArray(N):s.deleteVertexArrayOES(N)}function f(N){let R=[],O=[],q=[];for(let V=0;V<i;V++)R[V]=0,O[V]=0,q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:q,object:N,attributes:{},index:null}}function v(){let N=c.newAttributes;for(let R=0,O=N.length;R<O;R++)N[R]=0}function x(N){m(N,0)}function m(N,R){let O=c.newAttributes,q=c.enabledAttributes,V=c.attributeDivisors;O[N]=1,q[N]===0&&(r.enableVertexAttribArray(N),q[N]=1),V[N]!==R&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,R),V[N]=R)}function b(){let N=c.newAttributes,R=c.enabledAttributes;for(let O=0,q=R.length;O<q;O++)R[O]!==N[O]&&(r.disableVertexAttribArray(O),R[O]=0)}function y(N,R,O,q,V,$,le){le===!0?r.vertexAttribIPointer(N,R,O,V,$):r.vertexAttribPointer(N,R,O,q,V,$)}function _(){D(),h=!0,c!==l&&(c=l,d(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(N,R,O,q,V){let $=!1;if(a){let le=(function(H,ne,re){let ye=re.wireframe===!0,Ne=o[H.id];Ne===void 0&&(Ne={},o[H.id]=Ne);let me=Ne[ne.id];me===void 0&&(me={},Ne[ne.id]=me);let pe=me[ye];return pe===void 0&&(pe=f(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),me[ye]=pe),pe})(q,O,R);c!==le&&(c=le,d(c.object)),$=(function(H,ne,re,ye){let Ne=c.attributes,me=ne.attributes,pe=0,ge=re.getAttributes();for(let Z in ge)if(ge[Z].location>=0){let se=Ne[Z],Le=me[Z];if(Le===void 0&&(Z==="instanceMatrix"&&H.instanceMatrix&&(Le=H.instanceMatrix),Z==="instanceColor"&&H.instanceColor&&(Le=H.instanceColor)),se===void 0||se.attribute!==Le||Le&&se.data!==Le.data)return!0;pe++}return c.attributesNum!==pe||c.index!==ye})(N,q,O,V),$&&(function(H,ne,re,ye){let Ne={},me=ne.attributes,pe=0,ge=re.getAttributes();for(let Z in ge)if(ge[Z].location>=0){let se=me[Z];se===void 0&&(Z==="instanceMatrix"&&H.instanceMatrix&&(se=H.instanceMatrix),Z==="instanceColor"&&H.instanceColor&&(se=H.instanceColor));let Le={};Le.attribute=se,se&&se.data&&(Le.data=se.data),Ne[Z]=Le,pe++}c.attributes=Ne,c.attributesNum=pe,c.index=ye})(N,q,O,V)}else{let le=R.wireframe===!0;c.geometry===q.id&&c.program===O.id&&c.wireframe===le||(c.geometry=q.id,c.program=O.id,c.wireframe=le,$=!0)}V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,(function(le,H,ne,re){if(n.isWebGL2===!1&&(le.isInstancedMesh||re.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let ye=re.attributes,Ne=ne.getAttributes(),me=H.defaultAttributeValues;for(let pe in Ne){let ge=Ne[pe];if(ge.location>=0){let Z=ye[pe];if(Z===void 0&&(pe==="instanceMatrix"&&le.instanceMatrix&&(Z=le.instanceMatrix),pe==="instanceColor"&&le.instanceColor&&(Z=le.instanceColor)),Z!==void 0){let se=Z.normalized,Le=Z.itemSize,I=t.get(Z);if(I===void 0)continue;let L=I.buffer,ee=I.type,fe=I.bytesPerElement,k=n.isWebGL2===!0&&(ee===r.INT||ee===r.UNSIGNED_INT||Z.gpuType===dd);if(Z.isInterleavedBufferAttribute){let W=Z.data,X=W.stride,Y=Z.offset;if(W.isInstancedInterleavedBuffer){for(let K=0;K<ge.locationSize;K++)m(ge.location+K,W.meshPerAttribute);le.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<ge.locationSize;K++)x(ge.location+K);r.bindBuffer(r.ARRAY_BUFFER,L);for(let K=0;K<ge.locationSize;K++)y(ge.location+K,Le/ge.locationSize,ee,se,X*fe,(Y+Le/ge.locationSize*K)*fe,k)}else{if(Z.isInstancedBufferAttribute){for(let W=0;W<ge.locationSize;W++)m(ge.location+W,Z.meshPerAttribute);le.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let W=0;W<ge.locationSize;W++)x(ge.location+W);r.bindBuffer(r.ARRAY_BUFFER,L);for(let W=0;W<ge.locationSize;W++)y(ge.location+W,Le/ge.locationSize,ee,se,Le*fe,Le/ge.locationSize*W*fe,k)}}else if(me!==void 0){let se=me[pe];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(ge.location,se);break;case 3:r.vertexAttrib3fv(ge.location,se);break;case 4:r.vertexAttrib4fv(ge.location,se);break;default:r.vertexAttrib1fv(ge.location,se)}}}}b()})(N,R,O,q),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))},reset:_,resetDefaultState:D,dispose:function(){_();for(let N in o){let R=o[N];for(let O in R){let q=R[O];for(let V in q)p(q[V].object),delete q[V];delete R[O]}delete o[N]}},releaseStatesOfGeometry:function(N){if(o[N.id]===void 0)return;let R=o[N.id];for(let O in R){let q=R[O];for(let V in q)p(q[V].object),delete q[V];delete R[O]}delete o[N.id]},releaseStatesOfProgram:function(N){for(let R in o){let O=o[R];if(O[N.id]===void 0)continue;let q=O[N.id];for(let V in q)p(q[V].object),delete q[V];delete O[N.id]}},initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function Sp(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function Ep(r,e,t){let n;function i(D){if(D==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,_=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:f,maxAttributes:v,maxVertexUniforms:x,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:y&&_,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Tp(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Li,o=new St,l={value:null,needsUpdate:!1};function c(h,d,p,f){let v=h!==null?h.length:0,x=null;if(v!==0){if(x=l.value,f!==!0||x===null){let m=p+4*v,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(b,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,v=h.clipIntersection,x=h.clipShadows,m=r.get(h);if(!i||f===null||f.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let b=s?0:n,y=4*b,_=m.clippingState||null;l.value=_,_=c(f,d,y,p);for(let D=0;D!==y;++D)_[D]=t[D];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}}}function wp(r){let e=new WeakMap;function t(i,s){return s===Zl?i.mapping=ts:s===Jl&&(i.mapping=ns),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Zl||s===Jl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new sc(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var hs=class extends ea{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xu=[.125,.215,.35,.446,.526,.582],Hs=20,Ul=new hs,Mu=new qe,Dl=null,Nl=0,Ol=0,ur=(1+Math.sqrt(5))/2,Wr=1/ur,bu=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,ur,Wr),new P(0,ur,-Wr),new P(Wr,0,ur),new P(-Wr,0,ur),new P(ur,Wr,0),new P(-ur,Wr,0)],us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Nl,Ol),e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:ii,format:mi,colorSpace:Ui,depthBuffer:!1},i=Su(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+xu.length;for(let p=0;p<d;p++){let f=Math.pow(2,h);l.push(f);let v=1/f;p>a-4?v=xu[p-a+4-1]:p===0&&(v=0),c.push(v);let x=1/(f-2),m=-x,b=1+x,y=[m,m,b,m,b,b,m,m,b,b,m,b],_=6,D=6,N=3,R=2,O=1,q=new Float32Array(N*D*_),V=new Float32Array(R*D*_),$=new Float32Array(O*D*_);for(let H=0;H<_;H++){let ne=H%3*2/3-1,re=H>2?0:-1,ye=[ne,re,0,ne+2/3,re,0,ne+2/3,re+1,0,ne,re,0,ne+2/3,re+1,0,ne,re+1,0];q.set(ye,N*D*H),V.set(y,R*D*H);let Ne=[H,H,H,H,H,H];$.set(Ne,O*D*H)}let le=new xt;le.setAttribute("position",new _t(q,N)),le.setAttribute("uv",new _t(V,R)),le.setAttribute("faceIndex",new _t($,O)),o.push(le),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Hs),h=new P(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:eh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,n,i){let s=new un(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Mu),l.toneMapping=Zi,l.autoClear=!1;let d=new Jt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new st(new Fn,d),f=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,f=!0):(d.color.copy(Mu),f=!0);for(let x=0;x<6;x++){let m=x%3;m===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):m===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let b=this._cubeSize;ja(i,m*b,x>2?b:0,b,b),l.setRenderTarget(i),f&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ts||e.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ja(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=bu[(i-1)%bu.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new st(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,v=s/f,x=isFinite(s)?1+Math.floor(3*v):Hs;x>Hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let m=[],b=0;for(let D=0;D<Hs;++D){let N=D/v,R=Math.exp(-N*N/2);m.push(R),D===0?b+=R:D<x&&(b+=2*R)}for(let D=0;D<m.length;D++)m[D]=m[D]/b;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=f,d.mipInt.value=y-n;let _=this._sizeLods[i];ja(t,3*_*(i>y-4?i-y+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Ul)}};function Su(r,e,t){let n=new En(r,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Eu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tu(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function Ap(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Zl||s===Jl,o=s===ts||s===ns;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new us(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let p=0;p<d;p++)c[p]!==void 0&&h++;return h===d})(l)){t===null&&(t=new us(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Rp(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cp(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let p=c.morphAttributes[d];for(let f=0,v=p.length;f<v;f++)e.remove(p[f])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,p=0;if(h!==null){let x=h.array;p=h.version;for(let m=0,b=x.length;m<b;m+=3){let y=x[m+0],_=x[m+1],D=x[m+2];c.push(y,_,_,D,D,y)}}else{if(d===void 0)return;{let x=d.array;p=d.version;for(let m=0,b=x.length/3-1;m<b;m+=3){let y=m+0,_=m+1,D=m+2;c.push(y,_,_,D,D,y)}}}let f=new(xd(c)?bo:Mo)(c,1);f.version=p;let v=s.get(l);v&&e.remove(v),s.set(l,f)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let p=h[d];for(let f=0,v=p.length;f<v;f++)e.update(p[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Pp(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,p;if(i)d=r,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h;p++)this.render(l[p]/o,c[p]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];t.update(p,s,1)}}}function Lp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Ip(r,e){return r[0]-e[0]}function Up(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Dp(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new Ut,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=p!==void 0?p.length:0,v=s.get(c);if(v===void 0||v.count!==f){let ne=function(){le.dispose(),s.delete(c),c.removeEventListener("dispose",ne)};v!==void 0&&v.texture.dispose();let b=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,D=c.morphAttributes.position||[],N=c.morphAttributes.normal||[],R=c.morphAttributes.color||[],O=0;b===!0&&(O=1),y===!0&&(O=2),_===!0&&(O=3);let q=c.attributes.position.count*O,V=1;q>e.maxTextureSize&&(V=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);let $=new Float32Array(q*V*4*f),le=new yo($,q,V,f);le.type=qi,le.needsUpdate=!0;let H=4*O;for(let re=0;re<f;re++){let ye=D[re],Ne=N[re],me=R[re],pe=q*V*4*re;for(let ge=0;ge<ye.count;ge++){let Z=ge*H;b===!0&&(a.fromBufferAttribute(ye,ge),$[pe+Z+0]=a.x,$[pe+Z+1]=a.y,$[pe+Z+2]=a.z,$[pe+Z+3]=0),y===!0&&(a.fromBufferAttribute(Ne,ge),$[pe+Z+4]=a.x,$[pe+Z+5]=a.y,$[pe+Z+6]=a.z,$[pe+Z+7]=0),_===!0&&(a.fromBufferAttribute(me,ge),$[pe+Z+8]=a.x,$[pe+Z+9]=a.y,$[pe+Z+10]=a.z,$[pe+Z+11]=me.itemSize===4?a.w:1)}}v={count:f,texture:le,size:new Me(q,V)},s.set(c,v),c.addEventListener("dispose",ne)}let x=0;for(let b=0;b<d.length;b++)x+=d[b];let m=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}else{let p=d===void 0?0:d.length,f=n[c.id];if(f===void 0||f.length!==p){f=[];for(let y=0;y<p;y++)f[y]=[y,0];n[c.id]=f}for(let y=0;y<p;y++){let _=f[y];_[0]=y,_[1]=d[y]}f.sort(Up);for(let y=0;y<8;y++)y<p&&f[y][1]?(o[y][0]=f[y][0],o[y][1]=f[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Ip);let v=c.morphAttributes.position,x=c.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let _=o[y],D=_[0],N=_[1];D!==Number.MAX_SAFE_INTEGER&&N?(v&&c.getAttribute("morphTarget"+y)!==v[D]&&c.setAttribute("morphTarget"+y,v[D]),x&&c.getAttribute("morphNormal"+y)!==x[D]&&c.setAttribute("morphNormal"+y,x[D]),i[y]=N,m+=N):(v&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),x&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),i[y]=0)}let b=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",b),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Np(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Eo=class extends Rn{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:vr)!==vr&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=ji),n===void 0&&h===rs&&(n=gr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ed=new Rn,Td=new Eo(1,1);Td.compareFunction=515;var wd=new yo,Ad=new ic,Rd=new So,wu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Ms(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=wu[i];if(s===void 0&&(s=new Float32Array(i),wu[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function nn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function rn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ko(r,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Op(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Bp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;r.uniform2fv(this.addr,e),rn(t,e)}}function Fp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;r.uniform3fv(this.addr,e),rn(t,e)}}function zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;r.uniform4fv(this.addr,e),rn(t,e)}}function Hp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Pu.set(n),r.uniformMatrix2fv(this.addr,!1,Pu),rn(t,n)}}function Gp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Cu.set(n),r.uniformMatrix3fv(this.addr,!1,Cu),rn(t,n)}}function kp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Ru.set(n),r.uniformMatrix4fv(this.addr,!1,Ru),rn(t,n)}}function Vp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Wp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;r.uniform2iv(this.addr,e),rn(t,e)}}function Xp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;r.uniform3iv(this.addr,e),rn(t,e)}}function jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;r.uniform4iv(this.addr,e),rn(t,e)}}function qp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Yp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;r.uniform2uiv(this.addr,e),rn(t,e)}}function Zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;r.uniform3uiv(this.addr,e),rn(t,e)}}function Jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;r.uniform4uiv(this.addr,e),rn(t,e)}}function Kp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Td:Ed;t.setTexture2D(e||s,i)}function Qp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ad,i)}function $p(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Rd,i)}function ef(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wd,i)}function tf(r,e){r.uniform1fv(this.addr,e)}function nf(r,e){let t=Ms(e,this.size,2);r.uniform2fv(this.addr,t)}function rf(r,e){let t=Ms(e,this.size,3);r.uniform3fv(this.addr,t)}function sf(r,e){let t=Ms(e,this.size,4);r.uniform4fv(this.addr,t)}function af(r,e){let t=Ms(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function of(r,e){let t=Ms(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function lf(r,e){let t=Ms(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function cf(r,e){r.uniform1iv(this.addr,e)}function hf(r,e){r.uniform2iv(this.addr,e)}function uf(r,e){r.uniform3iv(this.addr,e)}function df(r,e){r.uniform4iv(this.addr,e)}function pf(r,e){r.uniform1uiv(this.addr,e)}function ff(r,e){r.uniform2uiv(this.addr,e)}function mf(r,e){r.uniform3uiv(this.addr,e)}function gf(r,e){r.uniform4uiv(this.addr,e)}function vf(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ed,s[a])}function yf(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ad,s[a])}function _f(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Rd,s[a])}function xf(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||wd,s[a])}var ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Op;case 35664:return Bp;case 35665:return Fp;case 35666:return zp;case 35674:return Hp;case 35675:return Gp;case 35676:return kp;case 5124:case 35670:return Vp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return jp;case 5125:return qp;case 36294:return Yp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return ef}})(t.type)}},oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return tf;case 35664:return nf;case 35665:return rf;case 35666:return sf;case 35674:return af;case 35675:return of;case 35676:return lf;case 5124:case 35670:return cf;case 35667:case 35671:return hf;case 35668:case 35672:return uf;case 35669:case 35673:return df;case 5125:return pf;case 36294:return ff;case 36295:return mf;case 36296:return gf;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return _f;case 36289:case 36303:case 36311:case 36292:return xf}})(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Lu(r,e){r.seq.push(e),r.map[e.id]=e}function Mf(r,e,t){let n=r.name,i=n.length;for(Bl.lastIndex=0;;){let s=Bl.exec(n),a=Bl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Lu(t,c===void 0?new ac(o,r,e):new oc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new lc(o),Lu(t,h)),t=h}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Mf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Iu(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var bf=37297,Sf=0;function Uu(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let f=d;f<p;f++){let v=f+1;h.push(`${v===l?">":" "} ${v}: ${c[f]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Ef(r,e){let t=(function(n){let i=Nt.getPrimaries(Nt.workingColorSpace),s=Nt.getPrimaries(n),a;switch(i===s?a="":i===uo&&s===ho?a="LinearDisplayP3ToLinearSRGB":i===ho&&s===uo&&(a="LinearSRGBToLinearDisplayP3"),n){case Ui:case Go:return[a,"LinearTransferOETF"];case Gt:case $c:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Tf(r,e){let t;switch(e){case Kd:t="Linear";break;case Kc:t="Reinhard";break;case Qd:t="OptimizedCineon";break;case $d:t="ACESFilmic";break;case tp:t="AgX";break;case ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Xr(r){return r!==""}function Du(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wf=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(r){return r.replace(wf,Rf)}var Af=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Rf(r,e){let t=pt[e];if(t===void 0){let n=Af.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return cc(t)}var Cf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(r){return r.replace(Cf,Pf)}function Pf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Bu(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lf(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(H){let ne="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===ld?ne="SHADOWMAP_TYPE_PCF":H.shadowMapType===Yd?ne="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===Pi&&(ne="SHADOWMAP_TYPE_VSM"),ne})(t),c=(function(H){let ne="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case ts:case ns:ne="ENVMAP_TYPE_CUBE";break;case Ho:ne="ENVMAP_TYPE_CUBE_UV"}return ne})(t),h=(function(H){let ne="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===ns&&(ne="ENVMAP_MODE_REFRACTION"),ne})(t),d=(function(H){let ne="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case hd:ne="ENVMAP_BLENDING_MULTIPLY";break;case Zd:ne="ENVMAP_BLENDING_MIX";break;case Jd:ne="ENVMAP_BLENDING_ADD"}return ne})(t),p=(function(H){let ne=H.envMapCubeUVHeight;if(ne===null)return null;let re=Math.log2(ne)-2,ye=1/ne;return{texelWidth:1/(3*Math.max(Math.pow(2,re),112)),texelHeight:ye,maxMip:re}})(t),f=t.isWebGL2?"":(function(H){return[H.extensionDerivatives||H.envMapCubeUVHeight||H.bumpMap||H.normalMapTangentSpace||H.clearcoatNormalMap||H.flatShading||H.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(H.extensionFragDepth||H.logarithmicDepthBuffer)&&H.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",H.extensionDrawBuffers&&H.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(H.extensionShaderTextureLOD||H.envMap||H.transmission)&&H.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xr).join(`
`)})(t),v=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Xr).join(`
`)})(t),x=(function(H){let ne=[];for(let re in H){let ye=H[re];ye!==!1&&ne.push("#define "+re+" "+ye)}return ne.join(`
`)})(s),m=i.createProgram(),b,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Xr).join(`
`),b.length>0&&(b+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Xr).join(`
`),y.length>0&&(y+=`
`)):(b=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),y=[f,Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Tf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Ef("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),a=cc(a),a=Du(a,t),a=Nu(a,t),o=cc(o),o=Du(o,t),o=Nu(o,t),a=Ou(a),o=Ou(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let D=_+b+a,N=_+y+o,R=Iu(i,i.VERTEX_SHADER,D),O=Iu(i,i.FRAGMENT_SHADER,N);function q(H){if(r.debug.checkShaderErrors){let ne=i.getProgramInfoLog(m).trim(),re=i.getShaderInfoLog(R).trim(),ye=i.getShaderInfoLog(O).trim(),Ne=!0,me=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Ne=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,R,O);else{let pe=Uu(i,R,"vertex"),ge=Uu(i,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+pe+`
`+ge)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):re!==""&&ye!==""||(me=!1);me&&(H.diagnostics={runnable:Ne,programLog:ne,vertexShader:{log:re,prefix:b},fragmentShader:{log:ye,prefix:y}})}i.deleteShader(R),i.deleteShader(O),V=new es(i,m),$=(function(ne,re){let ye={},Ne=ne.getProgramParameter(re,ne.ACTIVE_ATTRIBUTES);for(let me=0;me<Ne;me++){let pe=ne.getActiveAttrib(re,me),ge=pe.name,Z=1;pe.type===ne.FLOAT_MAT2&&(Z=2),pe.type===ne.FLOAT_MAT3&&(Z=3),pe.type===ne.FLOAT_MAT4&&(Z=4),ye[ge]={type:pe.type,location:ne.getAttribLocation(re,ge),locationSize:Z}}return ye})(i,m)}let V,$;i.attachShader(m,R),i.attachShader(m,O),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return V===void 0&&q(this),V},this.getAttributes=function(){return $===void 0&&q(this),$};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=i.getProgramParameter(m,bf)),le},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sf++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=O,this}var If=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uc(e),t.set(e,n)),n}},uc=class{constructor(e){this.id=If++,this.code=e,this.usedTimes=0}};function Uf(r,e,t,n,i,s,a){let o=new xo,l=new hc,c=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,b,y,_,D){let N=_.fog,R=D.geometry,O=m.isMeshStandardMaterial?_.environment:null,q=(m.isMeshStandardMaterial?t:e).get(m.envMap||O),V=q&&q.mapping===Ho?q.image.height:null,$=v[m.type];m.precision!==null&&(f=i.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let le=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,H=le!==void 0?le.length:0,ne,re,ye,Ne,me=0;if(R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3),$){let sn=fi[$];ne=sn.vertexShader,re=sn.fragmentShader}else ne=m.vertexShader,re=m.fragmentShader,l.update(m),ye=l.getVertexShaderID(m),Ne=l.getFragmentShaderID(m);let pe=r.getRenderTarget(),ge=D.isInstancedMesh===!0,Z=D.isBatchedMesh===!0,se=!!m.map,Le=!!m.matcap,I=!!q,L=!!m.aoMap,ee=!!m.lightMap,fe=!!m.bumpMap,k=!!m.normalMap,W=!!m.displacementMap,X=!!m.emissiveMap,Y=!!m.metalnessMap,K=!!m.roughnessMap,ue=m.anisotropy>0,ce=m.clearcoat>0,w=m.iridescence>0,de=m.sheen>0,J=m.transmission>0,Q=ue&&!!m.anisotropyMap,_e=ce&&!!m.clearcoatMap,we=ce&&!!m.clearcoatNormalMap,Ce=ce&&!!m.clearcoatRoughnessMap,Fe=w&&!!m.iridescenceMap,He=w&&!!m.iridescenceThicknessMap,Ge=de&&!!m.sheenColorMap,We=de&&!!m.sheenRoughnessMap,et=!!m.specularMap,zt=!!m.specularColorMap,Ze=!!m.specularIntensityMap,Et=J&&!!m.transmissionMap,mt=J&&!!m.thicknessMap,Sr=!!m.gradientMap,ci=!!m.alphaMap,xi=m.alphaTest>0,Tn=!!m.alphaHash,dn=!!m.extensions,ke=!!R.attributes.uv1,he=!!R.attributes.uv2,tr=!!R.attributes.uv3,Pn=Zi;return m.toneMapped&&(pe!==null&&pe.isXRRenderTarget!==!0||(Pn=r.toneMapping)),{isWebGL2:h,shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:ne,fragmentShader:re,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:Z,instancing:ge,instancingColor:ge&&D.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:pe===null?r.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ui,map:se,matcap:Le,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:ee,bumpMap:fe,normalMap:k,displacementMap:p&&W,emissiveMap:X,normalMapObjectSpace:k&&m.normalMapType===1,normalMapTangentSpace:k&&m.normalMapType===0,metalnessMap:Y,roughnessMap:K,anisotropy:ue,anisotropyMap:Q,clearcoat:ce,clearcoatMap:_e,clearcoatNormalMap:we,clearcoatRoughnessMap:Ce,iridescence:w,iridescenceMap:Fe,iridescenceThicknessMap:He,sheen:de,sheenColorMap:Ge,sheenRoughnessMap:We,specularMap:et,specularColorMap:zt,specularIntensityMap:Ze,transmission:J,transmissionMap:Et,thicknessMap:mt,gradientMap:Sr,opaque:m.transparent===!1&&m.blending===1,alphaMap:ci,alphaTest:xi,alphaHash:Tn,combine:m.combine,mapUv:se&&x(m.map.channel),aoMapUv:L&&x(m.aoMap.channel),lightMapUv:ee&&x(m.lightMap.channel),bumpMapUv:fe&&x(m.bumpMap.channel),normalMapUv:k&&x(m.normalMap.channel),displacementMapUv:W&&x(m.displacementMap.channel),emissiveMapUv:X&&x(m.emissiveMap.channel),metalnessMapUv:Y&&x(m.metalnessMap.channel),roughnessMapUv:K&&x(m.roughnessMap.channel),anisotropyMapUv:Q&&x(m.anisotropyMap.channel),clearcoatMapUv:_e&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(m.sheenRoughnessMap.channel),specularMapUv:et&&x(m.specularMap.channel),specularColorMapUv:zt&&x(m.specularColorMap.channel),specularIntensityMapUv:Ze&&x(m.specularIntensityMap.channel),transmissionMapUv:Et&&x(m.transmissionMap.channel),thicknessMapUv:mt&&x(m.thicknessMap.channel),alphaMapUv:ci&&x(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(k||ue),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:he,vertexUv3s:tr,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(se||ci),fog:!!N,useFog:m.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:Pn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&Nt.getTransfer(m.map.colorSpace)===Ft,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===vn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:dn&&m.extensions.derivatives===!0,extensionFragDepth:dn&&m.extensions.fragDepth===!0,extensionDrawBuffers:dn&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:dn&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:dn&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)b.push(y),b.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)})(b,m),(function(y,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(b,m),b.push(r.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()},getUniforms:function(m){let b=v[m.type],y;if(b){let _=fi[b];y=xs.clone(_.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,b){let y;for(let _=0,D=c.length;_<D;_++){let N=c[_];if(N.cacheKey===b){y=N,++y.usedTimes;break}}return y===void 0&&(y=new Lf(r,b,m,s),c.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Df(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Nf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Fu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function zu(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=a.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?n.push(p):l.transparent===!0?i.push(p):t.push(p)},unshift:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?n.unshift(p):l.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Nf),n.length>1&&n.sort(o||Fu),i.length>1&&i.sort(o||Fu)}}}function Of(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new zu,r.set(e,[i])):t>=n.length?(i=new zu,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Bf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new qe};break;case"SpotLight":t={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new P,halfWidth:new P,halfHeight:new P}}return r[e.id]=t,t}}}var Ff=0;function zf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Hf(r,e){let t=new Bf,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,a=new yt,o=new yt;return{setup:function(l,c){let h=0,d=0,p=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let f=0,v=0,x=0,m=0,b=0,y=0,_=0,D=0,N=0,R=0,O=0;l.sort(zf);let q=c===!0?Math.PI:1;for(let $=0,le=l.length;$<le;$++){let H=l[$],ne=H.color,re=H.intensity,ye=H.distance,Ne=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)h+=ne.r*re*q,d+=ne.g*re*q,p+=ne.b*re*q;else if(H.isLightProbe){for(let me=0;me<9;me++)i.probe[me].addScaledVector(H.sh.coefficients[me],re);O++}else if(H.isDirectionalLight){let me=t.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity*q),H.castShadow){let pe=H.shadow,ge=n.get(H);ge.shadowBias=pe.bias,ge.shadowNormalBias=pe.normalBias,ge.shadowRadius=pe.radius,ge.shadowMapSize=pe.mapSize,i.directionalShadow[f]=ge,i.directionalShadowMap[f]=Ne,i.directionalShadowMatrix[f]=H.shadow.matrix,y++}i.directional[f]=me,f++}else if(H.isSpotLight){let me=t.get(H);me.position.setFromMatrixPosition(H.matrixWorld),me.color.copy(ne).multiplyScalar(re*q),me.distance=ye,me.coneCos=Math.cos(H.angle),me.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),me.decay=H.decay,i.spot[x]=me;let pe=H.shadow;if(H.map&&(i.spotLightMap[N]=H.map,N++,pe.updateMatrices(H),H.castShadow&&R++),i.spotLightMatrix[x]=pe.matrix,H.castShadow){let ge=n.get(H);ge.shadowBias=pe.bias,ge.shadowNormalBias=pe.normalBias,ge.shadowRadius=pe.radius,ge.shadowMapSize=pe.mapSize,i.spotShadow[x]=ge,i.spotShadowMap[x]=Ne,D++}x++}else if(H.isRectAreaLight){let me=t.get(H);me.color.copy(ne).multiplyScalar(re),me.halfWidth.set(.5*H.width,0,0),me.halfHeight.set(0,.5*H.height,0),i.rectArea[m]=me,m++}else if(H.isPointLight){let me=t.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity*q),me.distance=H.distance,me.decay=H.decay,H.castShadow){let pe=H.shadow,ge=n.get(H);ge.shadowBias=pe.bias,ge.shadowNormalBias=pe.normalBias,ge.shadowRadius=pe.radius,ge.shadowMapSize=pe.mapSize,ge.shadowCameraNear=pe.camera.near,ge.shadowCameraFar=pe.camera.far,i.pointShadow[v]=ge,i.pointShadowMap[v]=Ne,i.pointShadowMatrix[v]=H.shadow.matrix,_++}i.point[v]=me,v++}else if(H.isHemisphereLight){let me=t.get(H);me.skyColor.copy(H.color).multiplyScalar(re*q),me.groundColor.copy(H.groundColor).multiplyScalar(re*q),i.hemi[b]=me,b++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let V=i.hash;V.directionalLength===f&&V.pointLength===v&&V.spotLength===x&&V.rectAreaLength===m&&V.hemiLength===b&&V.numDirectionalShadows===y&&V.numPointShadows===_&&V.numSpotShadows===D&&V.numSpotMaps===N&&V.numLightProbes===O||(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=v,i.hemi.length=b,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=D,i.spotShadowMap.length=D,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=D+N-R,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=O,V.directionalLength=f,V.pointLength=v,V.spotLength=x,V.rectAreaLength=m,V.hemiLength=b,V.numDirectionalShadows=y,V.numPointShadows=_,V.numSpotShadows=D,V.numSpotMaps=N,V.numLightProbes=O,i.version=Ff++)},setupView:function(l,c){let h=0,d=0,p=0,f=0,v=0,x=c.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let y=l[m];if(y.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),h++}else if(y.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let _=i.rectArea[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),o.identity(),a.copy(y.matrixWorld),a.premultiply(x),o.extractRotation(a),_.halfWidth.set(.5*y.width,0,0),_.halfHeight.set(0,.5*y.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),f++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(x),v++}}},state:i}}function Hu(r,e){let t=new Hf(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function Gf(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new Hu(r,e),t.set(n,[a])):i>=s.length?(a=new Hu(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var dc=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kf(r,e,t){let n=new cs,i=new Me,s=new Me,a=new Ut,o=new dc({depthPacking:3201}),l=new pc,c={},h=t.maxTextureSize,d={[Ki]:vn,[vn]:Ki,2:2},p=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let v=new xt;v.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let b=this.type;function y(R,O){let q=e.update(x);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new En(i.x,i.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(O,null,q,p,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(O,null,q,f,x,null)}function _(R,O,q,V){let $=null,le=q.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(le!==void 0)$=le;else if($=q.isPointLight===!0?l:o,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let H=$.uuid,ne=O.uuid,re=c[H];re===void 0&&(re={},c[H]=re);let ye=re[ne];ye===void 0&&(ye=$.clone(),re[ne]=ye,O.addEventListener("dispose",N)),$=ye}return $.visible=O.visible,$.wireframe=O.wireframe,$.side=V===Pi?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:d[O.side],$.alphaMap=O.alphaMap,$.alphaTest=O.alphaTest,$.map=O.map,$.clipShadows=O.clipShadows,$.clippingPlanes=O.clippingPlanes,$.clipIntersection=O.clipIntersection,$.displacementMap=O.displacementMap,$.displacementScale=O.displacementScale,$.displacementBias=O.displacementBias,$.wireframeLinewidth=O.wireframeLinewidth,$.linewidth=O.linewidth,q.isPointLight===!0&&$.isMeshDistanceMaterial===!0&&(r.properties.get($).light=q),$}function D(R,O,q,V,$){if(R.visible===!1)return;if(R.layers.test(O.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&$===Pi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld);let H=e.update(R),ne=R.material;if(Array.isArray(ne)){let re=H.groups;for(let ye=0,Ne=re.length;ye<Ne;ye++){let me=re[ye],pe=ne[me.materialIndex];if(pe&&pe.visible){let ge=_(R,pe,V,$);R.onBeforeShadow(r,R,O,q,H,ge,me),r.renderBufferDirect(q,null,H,ge,R,me),R.onAfterShadow(r,R,O,q,H,ge,me)}}}else if(ne.visible){let re=_(R,ne,V,$);R.onBeforeShadow(r,R,O,q,H,re,null),r.renderBufferDirect(q,null,H,re,R,null),R.onAfterShadow(r,R,O,q,H,re,null)}}let le=R.children;for(let H=0,ne=le.length;H<ne;H++)D(le[H],O,q,V,$)}function N(R){R.target.removeEventListener("dispose",N);for(let O in c){let q=c[O],V=R.target.uuid;V in q&&(q[V].dispose(),delete q[V])}}this.render=function(R,O,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let V=r.getRenderTarget(),$=r.getActiveCubeFace(),le=r.getActiveMipmapLevel(),H=r.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let ne=b!==Pi&&this.type===Pi,re=b===Pi&&this.type!==Pi;for(let ye=0,Ne=R.length;ye<Ne;ye++){let me=R[ye],pe=me.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;i.copy(pe.mapSize);let ge=pe.getFrameExtents();if(i.multiply(ge),s.copy(pe.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ge.x),i.x=s.x*ge.x,pe.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ge.y),i.y=s.y*ge.y,pe.mapSize.y=s.y)),pe.map===null||ne===!0||re===!0){let se=this.type!==Pi?{minFilter:Sn,magFilter:Sn}:{};pe.map!==null&&pe.map.dispose(),pe.map=new En(i.x,i.y,se),pe.map.texture.name=me.name+".shadowMap",pe.camera.updateProjectionMatrix()}r.setRenderTarget(pe.map),r.clear();let Z=pe.getViewportCount();for(let se=0;se<Z;se++){let Le=pe.getViewport(se);a.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),H.viewport(a),pe.updateMatrices(me,se),n=pe.getFrustum(),D(O,q,pe.camera,me,this.type)}pe.isPointLightShadow!==!0&&this.type===Pi&&y(pe,q),pe.needsUpdate=!1}b=this.type,m.needsUpdate=!1,r.setRenderTarget(V,$,le)}}function Vf(r,e,t){let n=t.isWebGL2,i=new function(){let w=!1,de=new Ut,J=null,Q=new Ut(0,0,0,0);return{setMask:function(_e){J===_e||w||(r.colorMask(_e,_e,_e,_e),J=_e)},setLocked:function(_e){w=_e},setClear:function(_e,we,Ce,Fe,He){He===!0&&(_e*=Fe,we*=Fe,Ce*=Fe),de.set(_e,we,Ce,Fe),Q.equals(de)===!1&&(r.clearColor(_e,we,Ce,Fe),Q.copy(de))},reset:function(){w=!1,J=null,Q.set(-1,0,0,0)}}},s=new function(){let w=!1,de=null,J=null,Q=null;return{setTest:function(_e){_e?fe(r.DEPTH_TEST):k(r.DEPTH_TEST)},setMask:function(_e){de===_e||w||(r.depthMask(_e),de=_e)},setFunc:function(_e){if(J!==_e){switch(_e){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}J=_e}},setLocked:function(_e){w=_e},setClear:function(_e){Q!==_e&&(r.clearDepth(_e),Q=_e)},reset:function(){w=!1,de=null,J=null,Q=null}}},a=new function(){let w=!1,de=null,J=null,Q=null,_e=null,we=null,Ce=null,Fe=null,He=null;return{setTest:function(Ge){w||(Ge?fe(r.STENCIL_TEST):k(r.STENCIL_TEST))},setMask:function(Ge){de===Ge||w||(r.stencilMask(Ge),de=Ge)},setFunc:function(Ge,We,et){J===Ge&&Q===We&&_e===et||(r.stencilFunc(Ge,We,et),J=Ge,Q=We,_e=et)},setOp:function(Ge,We,et){we===Ge&&Ce===We&&Fe===et||(r.stencilOp(Ge,We,et),we=Ge,Ce=We,Fe=et)},setLocked:function(Ge){w=Ge},setClear:function(Ge){He!==Ge&&(r.clearStencil(Ge),He=Ge)},reset:function(){w=!1,de=null,J=null,Q=null,_e=null,we=null,Ce=null,Fe=null,He=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,p=[],f=null,v=!1,x=null,m=null,b=null,y=null,_=null,D=null,N=null,R=new qe(0,0,0),O=0,q=!1,V=null,$=null,le=null,H=null,ne=null,re=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Ne=0,me=r.getParameter(r.VERSION);me.indexOf("WebGL")!==-1?(Ne=parseFloat(/^WebGL (\d)/.exec(me)[1]),ye=Ne>=1):me.indexOf("OpenGL ES")!==-1&&(Ne=parseFloat(/^OpenGL ES (\d)/.exec(me)[1]),ye=Ne>=2);let pe=null,ge={},Z=r.getParameter(r.SCISSOR_BOX),se=r.getParameter(r.VIEWPORT),Le=new Ut().fromArray(Z),I=new Ut().fromArray(se);function L(w,de,J,Q){let _e=new Uint8Array(4),we=r.createTexture();r.bindTexture(w,we),r.texParameteri(w,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(w,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ce=0;Ce<J;Ce++)!n||w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY?r.texImage2D(de+Ce,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage3D(de,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,_e);return we}let ee={};function fe(w){c[w]!==!0&&(r.enable(w),c[w]=!0)}function k(w){c[w]!==!1&&(r.disable(w),c[w]=!1)}ee[r.TEXTURE_2D]=L(r.TEXTURE_2D,r.TEXTURE_2D,1),ee[r.TEXTURE_CUBE_MAP]=L(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ee[r.TEXTURE_2D_ARRAY]=L(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ee[r.TEXTURE_3D]=L(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),fe(r.DEPTH_TEST),s.setFunc(3),K(!1),ue(1),fe(r.CULL_FACE),Y(0);let W={[dr]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)W[103]=r.MIN,W[104]=r.MAX;else{let w=e.get("EXT_blend_minmax");w!==null&&(W[103]=w.MIN_EXT,W[104]=w.MAX_EXT)}let X={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[ql]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Yl]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function Y(w,de,J,Q,_e,we,Ce,Fe,He,Ge){if(w!==0){if(v===!1&&(fe(r.BLEND),v=!0),w===5)_e=_e||de,we=we||J,Ce=Ce||Q,de===m&&_e===_||(r.blendEquationSeparate(W[de],W[_e]),m=de,_=_e),J===b&&Q===y&&we===D&&Ce===N||(r.blendFuncSeparate(X[J],X[Q],X[we],X[Ce]),b=J,y=Q,D=we,N=Ce),Fe.equals(R)!==!1&&He===O||(r.blendColor(Fe.r,Fe.g,Fe.b,He),R.copy(Fe),O=He),x=w,q=!1;else if(w!==x||Ge!==q){if(m===dr&&_===dr||(r.blendEquation(r.FUNC_ADD),m=dr,_=dr),Ge)switch(w){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}b=null,y=null,D=null,N=null,R.set(0,0,0),O=0,x=w,q=Ge}}else v===!0&&(k(r.BLEND),v=!1)}function K(w){V!==w&&(w?r.frontFace(r.CW):r.frontFace(r.CCW),V=w)}function ue(w){w!==0?(fe(r.CULL_FACE),w!==$&&(w===1?r.cullFace(r.BACK):w===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):k(r.CULL_FACE),$=w}function ce(w,de,J){w?(fe(r.POLYGON_OFFSET_FILL),H===de&&ne===J||(r.polygonOffset(de,J),H=de,ne=J)):k(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:fe,disable:k,bindFramebuffer:function(w,de){return h[w]!==de&&(r.bindFramebuffer(w,de),h[w]=de,n&&(w===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=de),w===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=de)),!0)},drawBuffers:function(w,de){let J=p,Q=!1;if(w)if(J=d.get(de),J===void 0&&(J=[],d.set(de,J)),w.isWebGLMultipleRenderTargets){let _e=w.texture;if(J.length!==_e.length||J[0]!==r.COLOR_ATTACHMENT0){for(let we=0,Ce=_e.length;we<Ce;we++)J[we]=r.COLOR_ATTACHMENT0+we;J.length=_e.length,Q=!0}}else J[0]!==r.COLOR_ATTACHMENT0&&(J[0]=r.COLOR_ATTACHMENT0,Q=!0);else J[0]!==r.BACK&&(J[0]=r.BACK,Q=!0);Q&&(t.isWebGL2?r.drawBuffers(J):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))},useProgram:function(w){return f!==w&&(r.useProgram(w),f=w,!0)},setBlending:Y,setMaterial:function(w,de){w.side===2?k(r.CULL_FACE):fe(r.CULL_FACE);let J=w.side===vn;de&&(J=!J),K(J),w.blending===1&&w.transparent===!1?Y(0):Y(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),s.setFunc(w.depthFunc),s.setTest(w.depthTest),s.setMask(w.depthWrite),i.setMask(w.colorWrite);let Q=w.stencilWrite;a.setTest(Q),Q&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ce(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):k(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:ue,setLineWidth:function(w){w!==le&&(ye&&r.lineWidth(w),le=w)},setPolygonOffset:ce,setScissorTest:function(w){w?fe(r.SCISSOR_TEST):k(r.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=r.TEXTURE0+re-1),pe!==w&&(r.activeTexture(w),pe=w)},bindTexture:function(w,de,J){J===void 0&&(J=pe===null?r.TEXTURE0+re-1:pe);let Q=ge[J];Q===void 0&&(Q={type:void 0,texture:void 0},ge[J]=Q),Q.type===w&&Q.texture===de||(pe!==J&&(r.activeTexture(J),pe=J),r.bindTexture(w,de||ee[w]),Q.type=w,Q.texture=de)},unbindTexture:function(){let w=ge[pe];w!==void 0&&w.type!==void 0&&(r.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,de){let J=l.get(de);J===void 0&&(J=new WeakMap,l.set(de,J));let Q=J.get(w);Q===void 0&&(Q=r.getUniformBlockIndex(de,w.name),J.set(w,Q))},uniformBlockBinding:function(w,de){let J=l.get(de).get(w);o.get(de)!==J&&(r.uniformBlockBinding(de,J,w.__bindingPointIndex),o.set(de,J))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){Le.equals(w)===!1&&(r.scissor(w.x,w.y,w.z,w.w),Le.copy(w))},viewport:function(w){I.equals(w)===!1&&(r.viewport(w.x,w.y,w.z,w.w),I.copy(w))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},pe=null,ge={},h={},d=new WeakMap,p=[],f=null,v=!1,x=null,m=null,b=null,y=null,_=null,D=null,N=null,R=new qe(0,0,0),O=0,q=!1,V=null,$=null,le=null,H=null,ne=null,Le.set(0,0,r.canvas.width,r.canvas.height),I.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Wf(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,L){return f?new OffscreenCanvas(I,L):mo("canvas")}function x(I,L,ee,fe){let k=1;if((I.width>fe||I.height>fe)&&(k=fe/Math.max(I.width,I.height)),k<1||L===!0){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let W=L?fo:Math.floor,X=W(k*I.width),Y=W(k*I.height);d===void 0&&(d=v(X,Y));let K=ee?v(X,Y):d;return K.width=X,K.height=Y,K.getContext("2d").drawImage(I,0,0,X,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+X+"x"+Y+")."),K}return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I}return I}function m(I){return tc(I.width)&&tc(I.height)}function b(I,L){return I.generateMipmaps&&L&&I.minFilter!==Sn&&I.minFilter!==On}function y(I){r.generateMipmap(I)}function _(I,L,ee,fe,k=!1){if(o===!1)return L;if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let W=L;if(L===r.RED&&(ee===r.FLOAT&&(W=r.R32F),ee===r.HALF_FLOAT&&(W=r.R16F),ee===r.UNSIGNED_BYTE&&(W=r.R8)),L===r.RED_INTEGER&&(ee===r.UNSIGNED_BYTE&&(W=r.R8UI),ee===r.UNSIGNED_SHORT&&(W=r.R16UI),ee===r.UNSIGNED_INT&&(W=r.R32UI),ee===r.BYTE&&(W=r.R8I),ee===r.SHORT&&(W=r.R16I),ee===r.INT&&(W=r.R32I)),L===r.RG&&(ee===r.FLOAT&&(W=r.RG32F),ee===r.HALF_FLOAT&&(W=r.RG16F),ee===r.UNSIGNED_BYTE&&(W=r.RG8)),L===r.RGBA){let X=k?co:Nt.getTransfer(fe);ee===r.FLOAT&&(W=r.RGBA32F),ee===r.HALF_FLOAT&&(W=r.RGBA16F),ee===r.UNSIGNED_BYTE&&(W=X===Ft?r.SRGB8_ALPHA8:r.RGBA8),ee===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),ee===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return W!==r.R16F&&W!==r.R32F&&W!==r.RG16F&&W!==r.RG32F&&W!==r.RGBA16F&&W!==r.RGBA32F||e.get("EXT_color_buffer_float"),W}function D(I,L,ee){return b(I,ee)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==On?Math.log2(Math.max(L.width,L.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?L.mipmaps.length:1}function N(I){return I===Sn||I===Ah||I===cl?r.NEAREST:r.LINEAR}function R(I){let L=I.target;L.removeEventListener("dispose",R),(function(ee){let fe=n.get(ee);if(fe.__webglInit===void 0)return;let k=ee.source,W=p.get(k);if(W){let X=W[fe.__cacheKey];X.usedTimes--,X.usedTimes===0&&q(ee),Object.keys(W).length===0&&p.delete(k)}n.remove(ee)})(L),L.isVideoTexture&&h.delete(L)}function O(I){let L=I.target;L.removeEventListener("dispose",O),(function(ee){let fe=ee.texture,k=n.get(ee),W=n.get(fe);if(W.__webglTexture!==void 0&&(r.deleteTexture(W.__webglTexture),a.memory.textures--),ee.depthTexture&&ee.depthTexture.dispose(),ee.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(k.__webglFramebuffer[X]))for(let Y=0;Y<k.__webglFramebuffer[X].length;Y++)r.deleteFramebuffer(k.__webglFramebuffer[X][Y]);else r.deleteFramebuffer(k.__webglFramebuffer[X]);k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer[X])}else{if(Array.isArray(k.__webglFramebuffer))for(let X=0;X<k.__webglFramebuffer.length;X++)r.deleteFramebuffer(k.__webglFramebuffer[X]);else r.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&r.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let X=0;X<k.__webglColorRenderbuffer.length;X++)k.__webglColorRenderbuffer[X]&&r.deleteRenderbuffer(k.__webglColorRenderbuffer[X]);k.__webglDepthRenderbuffer&&r.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(ee.isWebGLMultipleRenderTargets)for(let X=0,Y=fe.length;X<Y;X++){let K=n.get(fe[X]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(fe[X])}n.remove(fe),n.remove(ee)})(L)}function q(I){let L=n.get(I);r.deleteTexture(L.__webglTexture);let ee=I.source;delete p.get(ee)[L.__cacheKey],a.memory.textures--}let V=0;function $(I,L){let ee=n.get(I);if(I.isVideoTexture&&(function(fe){let k=a.render.frame;h.get(fe)!==k&&(h.set(fe,k),fe.update())})(I),I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){let fe=I.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(fe.complete!==!1)return void Ne(ee,I,L);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,ee.__webglTexture,r.TEXTURE0+L)}let le={[$s]:r.REPEAT,[Ii]:r.CLAMP_TO_EDGE,[Kl]:r.MIRRORED_REPEAT},H={[Sn]:r.NEAREST,[Ah]:r.NEAREST_MIPMAP_NEAREST,[cl]:r.NEAREST_MIPMAP_LINEAR,[On]:r.LINEAR,[np]:r.LINEAR_MIPMAP_NEAREST,[is]:r.LINEAR_MIPMAP_LINEAR},ne={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function re(I,L,ee){if(ee?(r.texParameteri(I,r.TEXTURE_WRAP_S,le[L.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,le[L.wrapT]),I!==r.TEXTURE_3D&&I!==r.TEXTURE_2D_ARRAY||r.texParameteri(I,r.TEXTURE_WRAP_R,le[L.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,H[L.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,H[L.minFilter])):(r.texParameteri(I,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(I,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),I!==r.TEXTURE_3D&&I!==r.TEXTURE_2D_ARRAY||r.texParameteri(I,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),L.wrapS===Ii&&L.wrapT===Ii||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(I,r.TEXTURE_MAG_FILTER,N(L.magFilter)),r.texParameteri(I,r.TEXTURE_MIN_FILTER,N(L.minFilter)),L.minFilter!==Sn&&L.minFilter!==On&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),L.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ne[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let fe=e.get("EXT_texture_filter_anisotropic");if(L.magFilter===Sn||L.minFilter!==cl&&L.minFilter!==is||L.type===qi&&e.has("OES_texture_float_linear")===!1||o===!1&&L.type===ii&&e.has("OES_texture_half_float_linear")===!1)return;(L.anisotropy>1||n.get(L).__currentAnisotropy)&&(r.texParameterf(I,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy)}}function ye(I,L){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,L.addEventListener("dispose",R));let fe=L.source,k=p.get(fe);k===void 0&&(k={},p.set(fe,k));let W=(function(X){let Y=[];return Y.push(X.wrapS),Y.push(X.wrapT),Y.push(X.wrapR||0),Y.push(X.magFilter),Y.push(X.minFilter),Y.push(X.anisotropy),Y.push(X.internalFormat),Y.push(X.format),Y.push(X.type),Y.push(X.generateMipmaps),Y.push(X.premultiplyAlpha),Y.push(X.flipY),Y.push(X.unpackAlignment),Y.push(X.colorSpace),Y.join()})(L);if(W!==I.__cacheKey){k[W]===void 0&&(k[W]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),k[W].usedTimes++;let X=k[I.__cacheKey];X!==void 0&&(k[I.__cacheKey].usedTimes--,X.usedTimes===0&&q(L)),I.__cacheKey=W,I.__webglTexture=k[W].texture}return ee}function Ne(I,L,ee){let fe=r.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(fe=r.TEXTURE_2D_ARRAY),L.isData3DTexture&&(fe=r.TEXTURE_3D);let k=ye(I,L),W=L.source;t.bindTexture(fe,I.__webglTexture,r.TEXTURE0+ee);let X=n.get(W);if(W.version!==X.__version||k===!0){t.activeTexture(r.TEXTURE0+ee);let Y=Nt.getPrimaries(Nt.workingColorSpace),K=L.colorSpace===gi?null:Nt.getPrimaries(L.colorSpace),ue=L.colorSpace===gi||Y===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ce=(function(We){return!o&&(We.wrapS!==Ii||We.wrapT!==Ii||We.minFilter!==Sn&&We.minFilter!==On)})(L)&&m(L.image)===!1,w=x(L.image,ce,!1,i.maxTextureSize);w=Le(L,w);let de=m(w)||o,J=s.convert(L.format,L.colorSpace),Q,_e=s.convert(L.type),we=_(L.internalFormat,J,_e,L.colorSpace,L.isVideoTexture);re(fe,L,de);let Ce=L.mipmaps,Fe=o&&L.isVideoTexture!==!0&&we!==yd,He=X.__version===void 0||k===!0,Ge=D(L,w,de);if(L.isDepthTexture)we=r.DEPTH_COMPONENT,o?we=L.type===qi?r.DEPTH_COMPONENT32F:L.type===ji?r.DEPTH_COMPONENT24:L.type===gr?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:L.type===qi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),L.format===vr&&we===r.DEPTH_COMPONENT&&L.type!==Qc&&L.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),L.type=ji,_e=s.convert(L.type)),L.format===rs&&we===r.DEPTH_COMPONENT&&(we=r.DEPTH_STENCIL,L.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),L.type=gr,_e=s.convert(L.type))),He&&(Fe?t.texStorage2D(r.TEXTURE_2D,1,we,w.width,w.height):t.texImage2D(r.TEXTURE_2D,0,we,w.width,w.height,0,J,_e,null));else if(L.isDataTexture)if(Ce.length>0&&de){Fe&&He&&t.texStorage2D(r.TEXTURE_2D,Ge,we,Ce[0].width,Ce[0].height);for(let We=0,et=Ce.length;We<et;We++)Q=Ce[We],Fe?t.texSubImage2D(r.TEXTURE_2D,We,0,0,Q.width,Q.height,J,_e,Q.data):t.texImage2D(r.TEXTURE_2D,We,we,Q.width,Q.height,0,J,_e,Q.data);L.generateMipmaps=!1}else Fe?(He&&t.texStorage2D(r.TEXTURE_2D,Ge,we,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,J,_e,w.data)):t.texImage2D(r.TEXTURE_2D,0,we,w.width,w.height,0,J,_e,w.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Fe&&He&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ge,we,Ce[0].width,Ce[0].height,w.depth);for(let We=0,et=Ce.length;We<et;We++)Q=Ce[We],L.format!==mi?J!==null?Fe?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,We,0,0,0,Q.width,Q.height,w.depth,J,Q.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,We,we,Q.width,Q.height,w.depth,0,Q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?t.texSubImage3D(r.TEXTURE_2D_ARRAY,We,0,0,0,Q.width,Q.height,w.depth,J,_e,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,We,we,Q.width,Q.height,w.depth,0,J,_e,Q.data)}else{Fe&&He&&t.texStorage2D(r.TEXTURE_2D,Ge,we,Ce[0].width,Ce[0].height);for(let We=0,et=Ce.length;We<et;We++)Q=Ce[We],L.format!==mi?J!==null?Fe?t.compressedTexSubImage2D(r.TEXTURE_2D,We,0,0,Q.width,Q.height,J,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,We,we,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?t.texSubImage2D(r.TEXTURE_2D,We,0,0,Q.width,Q.height,J,_e,Q.data):t.texImage2D(r.TEXTURE_2D,We,we,Q.width,Q.height,0,J,_e,Q.data)}else if(L.isDataArrayTexture)Fe?(He&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ge,we,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,J,_e,w.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,we,w.width,w.height,w.depth,0,J,_e,w.data);else if(L.isData3DTexture)Fe?(He&&t.texStorage3D(r.TEXTURE_3D,Ge,we,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,J,_e,w.data)):t.texImage3D(r.TEXTURE_3D,0,we,w.width,w.height,w.depth,0,J,_e,w.data);else if(L.isFramebufferTexture){if(He)if(Fe)t.texStorage2D(r.TEXTURE_2D,Ge,we,w.width,w.height);else{let We=w.width,et=w.height;for(let zt=0;zt<Ge;zt++)t.texImage2D(r.TEXTURE_2D,zt,we,We,et,0,J,_e,null),We>>=1,et>>=1}}else if(Ce.length>0&&de){Fe&&He&&t.texStorage2D(r.TEXTURE_2D,Ge,we,Ce[0].width,Ce[0].height);for(let We=0,et=Ce.length;We<et;We++)Q=Ce[We],Fe?t.texSubImage2D(r.TEXTURE_2D,We,0,0,J,_e,Q):t.texImage2D(r.TEXTURE_2D,We,we,J,_e,Q);L.generateMipmaps=!1}else Fe?(He&&t.texStorage2D(r.TEXTURE_2D,Ge,we,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,J,_e,w)):t.texImage2D(r.TEXTURE_2D,0,we,J,_e,w);b(L,de)&&y(fe),X.__version=W.version,L.onUpdate&&L.onUpdate(L)}I.__version=L.version}function me(I,L,ee,fe,k,W){let X=s.convert(ee.format,ee.colorSpace),Y=s.convert(ee.type),K=_(ee.internalFormat,X,Y,ee.colorSpace);if(!n.get(L).__hasExternalTextures){let ue=Math.max(1,L.width>>W),ce=Math.max(1,L.height>>W);k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?t.texImage3D(k,W,K,ue,ce,L.depth,0,X,Y,null):t.texImage2D(k,W,K,ue,ce,0,X,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),se(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,k,n.get(ee).__webglTexture,0,Z(L)):(k===r.TEXTURE_2D||k>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,fe,k,n.get(ee).__webglTexture,W),t.bindFramebuffer(r.FRAMEBUFFER,null)}function pe(I,L,ee){if(r.bindRenderbuffer(r.RENDERBUFFER,I),L.depthBuffer&&!L.stencilBuffer){let fe=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(ee||se(L)){let k=L.depthTexture;k&&k.isDepthTexture&&(k.type===qi?fe=r.DEPTH_COMPONENT32F:k.type===ji&&(fe=r.DEPTH_COMPONENT24));let W=Z(L);se(L)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,W,fe,L.width,L.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,W,fe,L.width,L.height)}else r.renderbufferStorage(r.RENDERBUFFER,fe,L.width,L.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,I)}else if(L.depthBuffer&&L.stencilBuffer){let fe=Z(L);ee&&se(L)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,fe,r.DEPTH24_STENCIL8,L.width,L.height):se(L)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,fe,r.DEPTH24_STENCIL8,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,I)}else{let fe=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let k=0;k<fe.length;k++){let W=fe[k],X=s.convert(W.format,W.colorSpace),Y=s.convert(W.type),K=_(W.internalFormat,X,Y,W.colorSpace),ue=Z(L);ee&&se(L)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,K,L.width,L.height):se(L)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue,K,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,K,L.width,L.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(I){let L=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!L.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");(function(fe,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,fe),!k.depthTexture||!k.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(k.depthTexture).__webglTexture&&k.depthTexture.image.width===k.width&&k.depthTexture.image.height===k.height||(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),$(k.depthTexture,0);let W=n.get(k.depthTexture).__webglTexture,X=Z(k);if(k.depthTexture.format===vr)se(k)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,W,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,W,0);else{if(k.depthTexture.format!==rs)throw new Error("Unknown depthTexture format");se(k)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,W,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,W,0)}})(L.__webglFramebuffer,I)}else if(ee){L.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)t.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer[fe]),L.__webglDepthbuffer[fe]=r.createRenderbuffer(),pe(L.__webglDepthbuffer[fe],I,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer=r.createRenderbuffer(),pe(L.__webglDepthbuffer,I,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(I){return Math.min(i.maxSamples,I.samples)}function se(I){let L=n.get(I);return o&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Le(I,L){let ee=I.colorSpace,fe=I.format,k=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===$l||ee!==Ui&&ee!==gi&&(Nt.getTransfer(ee)===Ft?o===!1?e.has("EXT_sRGB")===!0&&fe===mi?(I.format=$l,I.minFilter=On,I.generateMipmaps=!1):L=go.sRGBToLinear(L):fe===mi&&k===mr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),L}this.allocateTextureUnit=function(){let I=V;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),V+=1,I},this.resetTextureUnits=function(){V=0},this.setTexture2D=$,this.setTexture2DArray=function(I,L){let ee=n.get(I);I.version>0&&ee.__version!==I.version?Ne(ee,I,L):t.bindTexture(r.TEXTURE_2D_ARRAY,ee.__webglTexture,r.TEXTURE0+L)},this.setTexture3D=function(I,L){let ee=n.get(I);I.version>0&&ee.__version!==I.version?Ne(ee,I,L):t.bindTexture(r.TEXTURE_3D,ee.__webglTexture,r.TEXTURE0+L)},this.setTextureCube=function(I,L){let ee=n.get(I);I.version>0&&ee.__version!==I.version?(function(fe,k,W){if(k.image.length!==6)return;let X=ye(fe,k),Y=k.source;t.bindTexture(r.TEXTURE_CUBE_MAP,fe.__webglTexture,r.TEXTURE0+W);let K=n.get(Y);if(Y.version!==K.__version||X===!0){t.activeTexture(r.TEXTURE0+W);let ue=Nt.getPrimaries(Nt.workingColorSpace),ce=k.colorSpace===gi?null:Nt.getPrimaries(k.colorSpace),w=k.colorSpace===gi||ue===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,k.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,k.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let de=k.isCompressedTexture||k.image[0].isCompressedTexture,J=k.image[0]&&k.image[0].isDataTexture,Q=[];for(let Ze=0;Ze<6;Ze++)Q[Ze]=de||J?J?k.image[Ze].image:k.image[Ze]:x(k.image[Ze],!1,!0,i.maxCubemapSize),Q[Ze]=Le(k,Q[Ze]);let _e=Q[0],we=m(_e)||o,Ce=s.convert(k.format,k.colorSpace),Fe=s.convert(k.type),He=_(k.internalFormat,Ce,Fe,k.colorSpace),Ge=o&&k.isVideoTexture!==!0,We=K.__version===void 0||X===!0,et,zt=D(k,_e,we);if(re(r.TEXTURE_CUBE_MAP,k,we),de){Ge&&We&&t.texStorage2D(r.TEXTURE_CUBE_MAP,zt,He,_e.width,_e.height);for(let Ze=0;Ze<6;Ze++){et=Q[Ze].mipmaps;for(let Et=0;Et<et.length;Et++){let mt=et[Et];k.format!==mi?Ce!==null?Ge?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et,0,0,mt.width,mt.height,Ce,mt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et,He,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et,0,0,mt.width,mt.height,Ce,Fe,mt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et,He,mt.width,mt.height,0,Ce,Fe,mt.data)}}}else{et=k.mipmaps,Ge&&We&&(et.length>0&&zt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,zt,He,Q[0].width,Q[0].height));for(let Ze=0;Ze<6;Ze++)if(J){Ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Q[Ze].width,Q[Ze].height,Ce,Fe,Q[Ze].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,He,Q[Ze].width,Q[Ze].height,0,Ce,Fe,Q[Ze].data);for(let Et=0;Et<et.length;Et++){let mt=et[Et].image[Ze].image;Ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et+1,0,0,mt.width,mt.height,Ce,Fe,mt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et+1,He,mt.width,mt.height,0,Ce,Fe,mt.data)}}else{Ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Ce,Fe,Q[Ze]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,He,Ce,Fe,Q[Ze]);for(let Et=0;Et<et.length;Et++){let mt=et[Et];Ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et+1,0,0,Ce,Fe,mt.image[Ze]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Et+1,He,Ce,Fe,mt.image[Ze])}}}b(k,we)&&y(r.TEXTURE_CUBE_MAP),K.__version=Y.version,k.onUpdate&&k.onUpdate(k)}fe.__version=k.version})(ee,I,L):t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture,r.TEXTURE0+L)},this.rebindTextures=function(I,L,ee){let fe=n.get(I);L!==void 0&&me(fe.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ee!==void 0&&ge(I)},this.setupRenderTarget=function(I){let L=I.texture,ee=n.get(I),fe=n.get(L);I.addEventListener("dispose",O),I.isWebGLMultipleRenderTargets!==!0&&(fe.__webglTexture===void 0&&(fe.__webglTexture=r.createTexture()),fe.__version=L.version,a.memory.textures++);let k=I.isWebGLCubeRenderTarget===!0,W=I.isWebGLMultipleRenderTargets===!0,X=m(I)||o;if(k){ee.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(o&&L.mipmaps&&L.mipmaps.length>0){ee.__webglFramebuffer[Y]=[];for(let K=0;K<L.mipmaps.length;K++)ee.__webglFramebuffer[Y][K]=r.createFramebuffer()}else ee.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(o&&L.mipmaps&&L.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Y=0;Y<L.mipmaps.length;Y++)ee.__webglFramebuffer[Y]=r.createFramebuffer()}else ee.__webglFramebuffer=r.createFramebuffer();if(W)if(i.drawBuffers){let Y=I.texture;for(let K=0,ue=Y.length;K<ue;K++){let ce=n.get(Y[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&I.samples>0&&se(I)===!1){let Y=W?L:[L];ee.__webglMultisampledFramebuffer=r.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let K=0;K<Y.length;K++){let ue=Y[K];ee.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ee.__webglColorRenderbuffer[K]);let ce=s.convert(ue.format,ue.colorSpace),w=s.convert(ue.type),de=_(ue.internalFormat,ce,w,ue.colorSpace,I.isXRRenderTarget===!0),J=Z(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,de,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,ee.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=r.createRenderbuffer(),pe(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(k){t.bindTexture(r.TEXTURE_CUBE_MAP,fe.__webglTexture),re(r.TEXTURE_CUBE_MAP,L,X);for(let Y=0;Y<6;Y++)if(o&&L.mipmaps&&L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)me(ee.__webglFramebuffer[Y][K],I,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else me(ee.__webglFramebuffer[Y],I,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(L,X)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){let Y=I.texture;for(let K=0,ue=Y.length;K<ue;K++){let ce=Y[K],w=n.get(ce);t.bindTexture(r.TEXTURE_2D,w.__webglTexture),re(r.TEXTURE_2D,ce,X),me(ee.__webglFramebuffer,I,ce,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,0),b(ce,X)&&y(r.TEXTURE_2D)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(o?Y=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Y,fe.__webglTexture),re(Y,L,X),o&&L.mipmaps&&L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)me(ee.__webglFramebuffer[K],I,L,r.COLOR_ATTACHMENT0,Y,K);else me(ee.__webglFramebuffer,I,L,r.COLOR_ATTACHMENT0,Y,0);b(L,X)&&y(Y),t.unbindTexture()}I.depthBuffer&&ge(I)},this.updateRenderTargetMipmap=function(I){let L=m(I)||o,ee=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let fe=0,k=ee.length;fe<k;fe++){let W=ee[fe];if(b(W,L)){let X=I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Y=n.get(W).__webglTexture;t.bindTexture(X,Y),y(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(I){if(o&&I.samples>0&&se(I)===!1){let L=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],ee=I.width,fe=I.height,k=r.COLOR_BUFFER_BIT,W=[],X=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=n.get(I),K=I.isWebGLMultipleRenderTargets===!0;if(K)for(let ue=0;ue<L.length;ue++)t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let ue=0;ue<L.length;ue++){W.push(r.COLOR_ATTACHMENT0+ue),I.depthBuffer&&W.push(X);let ce=Y.__ignoreDepthValues!==void 0&&Y.__ignoreDepthValues;if(ce===!1&&(I.depthBuffer&&(k|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&(k|=r.STENCIL_BUFFER_BIT)),K&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Y.__webglColorRenderbuffer[ue]),ce===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[X]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[X])),K){let w=n.get(L[ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,w,0)}r.blitFramebuffer(0,0,ee,fe,0,0,ee,fe,k,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,W)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<L.length;ue++){t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,Y.__webglColorRenderbuffer[ue]);let ce=n.get(L[ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,ce,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se}function Xf(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=Nt.getTransfer(s);if(i===mr)return r.UNSIGNED_BYTE;if(i===pd)return r.UNSIGNED_SHORT_4_4_4_4;if(i===fd)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Qc)return r.UNSIGNED_SHORT;if(i===dd)return r.INT;if(i===ji)return r.UNSIGNED_INT;if(i===qi)return r.FLOAT;if(i===ii)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===mi)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===vr)return r.DEPTH_COMPONENT;if(i===rs)return r.DEPTH_STENCIL;if(i===$l)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===md)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===gd)return r.RG_INTEGER;if(i===vd)return r.RGBA_INTEGER;if(i===hl||i===ul||i===dl||i===pl)if(o===Ft){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===hl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===hl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Rh||i===Ch||i===Ph||i===Lh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Rh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ch)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ph)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===yd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Ih||i===Uh){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Ih)return o===Ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Uh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===Dh||i===Nh||i===Oh||i===Bh||i===Fh||i===zh||i===Hh||i===Gh||i===kh||i===Vh||i===Wh||i===Xh||i===jh||i===qh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===Dh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qh)return o===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===fl||i===Yh||i===Zh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===fl)return o===Ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Jh||i===Kh||i===Qh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===fl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Jh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===gr?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var fc=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),b=this._getHandJoint(c,x);m!==null&&(b.matrix.fromArray(m.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=m.radius),b.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&p>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mc=class extends Qi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,v=null,x=t.getContextAttributes(),m=null,b=null,y=[],_=[],D=new Me,N=null,R=new un;R.layers.enable(1),R.viewport=new Ut;let O=new un;O.layers.enable(2),O.viewport=new Ut;let q=[R,O],V=new fc;V.layers.enable(1),V.layers.enable(2);let $=null,le=null;function H(Z){let se=_.indexOf(Z.inputSource);if(se===-1)return;let Le=y[se];Le!==void 0&&(Le.update(Z.inputSource,Z.frame,c||a),Le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ne(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",re);for(let Z=0;Z<y.length;Z++){let se=_[Z];se!==null&&(_[Z]=null,y[Z].disconnect(se))}$=null,le=null,e.setRenderTarget(m),f=null,p=null,d=null,i=null,b=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function re(Z){for(let se=0;se<Z.removed.length;se++){let Le=Z.removed[se],I=_.indexOf(Le);I>=0&&(_[I]=null,y[I].disconnect(Le))}for(let se=0;se<Z.added.length;se++){let Le=Z.added[se],I=_.indexOf(Le);if(I===-1){for(let ee=0;ee<y.length;ee++){if(ee>=_.length){_.push(Le),I=ee;break}if(_[ee]===null){_[ee]=Le,I=ee;break}}if(I===-1)break}let L=y[I];L&&L.connect(Le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=y[Z];return se===void 0&&(se=new Zs,y[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=y[Z];return se===void 0&&(se=new Zs,y[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=y[Z];return se===void 0&&(se=new Zs,y[Z]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(D),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let se={antialias:i.renderState.layers!==void 0||x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:mi,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let se=null,Le=null,I=null;x.depth&&(I=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=x.stencil?rs:vr,Le=x.stencil?gr:ji);let L={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:s};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(L),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new En(p.textureWidth,p.textureHeight,{format:mi,type:mr,depthTexture:new Eo(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0}),e.properties.get(b).__ignoreDepthValues=p.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let ye=new P,Ne=new P;function me(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;V.near=O.near=R.near=Z.near,V.far=O.far=R.far=Z.far,$===V.near&&le===V.far||(i.updateRenderState({depthNear:V.near,depthFar:V.far}),$=V.near,le=V.far);let se=Z.parent,Le=V.cameras;me(V,se);for(let I=0;I<Le.length;I++)me(Le[I],se);Le.length===2?(function(I,L,ee){ye.setFromMatrixPosition(L.matrixWorld),Ne.setFromMatrixPosition(ee.matrixWorld);let fe=ye.distanceTo(Ne),k=L.projectionMatrix.elements,W=ee.projectionMatrix.elements,X=k[14]/(k[10]-1),Y=k[14]/(k[10]+1),K=(k[9]+1)/k[5],ue=(k[9]-1)/k[5],ce=(k[8]-1)/k[0],w=(W[8]+1)/W[0],de=X*ce,J=X*w,Q=fe/(-ce+w),_e=Q*-ce;L.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(_e),I.translateZ(Q),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let we=X+Q,Ce=Y+Q,Fe=de-_e,He=J+(fe-_e),Ge=K*Y/Ce*we,We=ue*Y/Ce*we;I.projectionMatrix.makePerspective(Fe,He,Ge,We,we,Ce),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()})(V,R,O):V.projectionMatrix.copy(R.projectionMatrix),(function(I,L,ee){ee===null?I.matrix.copy(L.matrixWorld):(I.matrix.copy(ee.matrixWorld),I.matrix.invert(),I.matrix.multiply(L.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=2*as*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)})(Z,V,se)},this.getCamera=function(){return V},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)};let pe=null,ge=new Sd;ge.setAnimationLoop((function(Z,se){if(h=se.getViewerPose(c||a),v=se,h!==null){let Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let I=!1;Le.length!==V.cameras.length&&(V.cameras.length=0,I=!0);for(let L=0;L<Le.length;L++){let ee=Le[L],fe=null;if(f!==null)fe=f.getViewport(ee);else{let W=d.getViewSubImage(p,ee);fe=W.viewport,L===0&&(e.setRenderTargetTextures(b,W.colorTexture,p.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(b))}let k=q[L];k===void 0&&(k=new un,k.layers.enable(L),k.viewport=new Ut,q[L]=k),k.matrix.fromArray(ee.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(ee.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(fe.x,fe.y,fe.width,fe.height),L===0&&(V.matrix.copy(k.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),I===!0&&V.cameras.push(k)}}for(let Le=0;Le<y.length;Le++){let I=_[Le],L=y[Le];I!==null&&L!==void 0&&L.update(I,se,c||a)}pe&&pe(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),v=null})),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}};function qf(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===vn&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===vn&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,bd(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===vn&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Yf(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,p,f,v){let x=d.value,m=p+"_"+f;if(v[m]===void 0)return v[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let b=v[m];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return v[m]=x,!0}else if(b.equals(x)===!1)return b.copy(x),!0}return!1}function c(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=a.indexOf(p.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(d,p){let f=p.program;n.uniformBlockBinding(d,f)},update:function(d,p){let f=i[d.id];f===void 0&&((function(m){let b=m.uniforms,y=0,_=16;for(let N=0,R=b.length;N<R;N++){let O=Array.isArray(b[N])?b[N]:[b[N]];for(let q=0,V=O.length;q<V;q++){let $=O[q],le=Array.isArray($.value)?$.value:[$.value];for(let H=0,ne=le.length;H<ne;H++){let re=c(le[H]),ye=y%_;ye!==0&&_-ye<re.boundary&&(y+=_-ye),$.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=re.storage}}}let D=y%_;D>0&&(y+=_-D),m.__size=y,m.__cache={}})(d),f=(function(m){let b=(function(){for(let N=0;N<o;N++)if(a.indexOf(N)===-1)return a.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=b;let y=r.createBuffer(),_=m.__size,D=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,D),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,y),y})(d),i[d.id]=f,d.addEventListener("dispose",h));let v=p.program;n.updateUBOMapping(d,v);let x=e.render.frame;s[d.id]!==x&&((function(m){let b=i[m.id],y=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let D=0,N=y.length;D<N;D++){let R=Array.isArray(y[D])?y[D]:[y[D]];for(let O=0,q=R.length;O<q;O++){let V=R[O];if(l(V,D,O,_)===!0){let $=V.__offset,le=Array.isArray(V.value)?V.value:[V.value],H=0;for(let ne=0;ne<le.length;ne++){let re=le[ne],ye=c(re);typeof re=="number"||typeof re=="boolean"?(V.__data[0]=re,r.bufferSubData(r.UNIFORM_BUFFER,$+H,V.__data)):re.isMatrix3?(V.__data[0]=re.elements[0],V.__data[1]=re.elements[1],V.__data[2]=re.elements[2],V.__data[3]=0,V.__data[4]=re.elements[3],V.__data[5]=re.elements[4],V.__data[6]=re.elements[5],V.__data[7]=0,V.__data[8]=re.elements[6],V.__data[9]=re.elements[7],V.__data[10]=re.elements[8],V.__data[11]=0):(re.toArray(V.__data,H),H+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,$,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var ta=class{constructor(e={}){let{canvas:t=ip(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:a;let f=new Uint32Array(4),v=new Int32Array(4),x=null,m=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=Zi,this.toneMappingExposure=1;let _=this,D=!1,N=0,R=0,O=null,q=-1,V=null,$=new Ut,le=new Ut,H=null,ne=new qe(0),re=0,ye=t.width,Ne=t.height,me=1,pe=null,ge=null,Z=new Ut(0,0,ye,Ne),se=new Ut(0,0,ye,Ne),Le=!1,I=new cs,L=!1,ee=!1,fe=null,k=new yt,W=new Me,X=new P,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function K(){return O===null?me:1}let ue,ce,w,de,J,Q,_e,we,Ce,Fe,He,Ge,We,et,zt,Ze,Et,mt,Sr,ci,xi,Tn,dn,ke,he=n;function tr(F,ae){for(let oe=0;oe<F.length;oe++){let Ee=F[oe],ve=t.getContext(Ee,ae);if(ve!==null)return ve}return null}try{let F={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",pa,!1),t.addEventListener("webglcontextrestored",Ts,!1),t.addEventListener("webglcontextcreationerror",cn,!1),he===null){let ae=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ae.shift(),he=tr(ae,F),he===null)throw tr(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&he instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),he.getShaderPrecisionFormat===void 0&&(he.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function Pn(){ue=new Rp(he),ce=new Ep(he,ue,e),ue.init(ce),Tn=new Xf(he,ue,ce),w=new Vf(he,ue,ce),de=new Lp(he),J=new Df,Q=new Wf(he,ue,w,J,ce,Tn,de),_e=new wp(_),we=new Ap(_),Ce=new xp(he,ce),dn=new bp(he,ue,Ce,ce),Fe=new Cp(he,Ce,de,dn),He=new Np(he,Fe,Ce,de),Sr=new Dp(he,ce,Q),Ze=new Tp(J),Ge=new Uf(_,_e,we,ue,ce,dn,Ze),We=new qf(_,J),et=new Of,zt=new Gf(ue,ce),mt=new Mp(_,_e,we,w,He,p,l),Et=new kf(_,He,ce),ke=new Yf(he,de,ce,w),ci=new Sp(he,ue,de,ce),xi=new Pp(he,ue,de,ce),de.programs=Ge.programs,_.capabilities=ce,_.extensions=ue,_.properties=J,_.renderLists=et,_.shadowMap=Et,_.state=w,_.info=de}Pn();let sn=new mc(_,he);function pa(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ts(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let F=de.autoReset,ae=Et.enabled,oe=Et.autoUpdate,Ee=Et.needsUpdate,ve=Et.type;Pn(),de.autoReset=F,Et.enabled=ae,Et.autoUpdate=oe,Et.needsUpdate=Ee,Et.type=ve}function cn(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Er(F){let ae=F.target;ae.removeEventListener("dispose",Er),(function(oe){(function(Ee){let ve=J.get(Ee).programs;ve!==void 0&&(ve.forEach((function(ze){Ge.releaseProgram(ze)})),Ee.isShaderMaterial&&Ge.releaseShaderCache(Ee))})(oe),J.remove(oe)})(ae)}function fa(F,ae,oe){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=vn,F.needsUpdate=!0,Tr(F,ae,oe),F.side=Ki,F.needsUpdate=!0,Tr(F,ae,oe),F.side=2):Tr(F,ae,oe)}this.xr=sn,this.getContext=function(){return he},this.getContextAttributes=function(){return he.getContextAttributes()},this.forceContextLoss=function(){let F=ue.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ue.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(F){F!==void 0&&(me=F,this.setSize(ye,Ne,!1))},this.getSize=function(F){return F.set(ye,Ne)},this.setSize=function(F,ae,oe=!0){sn.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ye=F,Ne=ae,t.width=Math.floor(F*me),t.height=Math.floor(ae*me),oe===!0&&(t.style.width=F+"px",t.style.height=ae+"px"),this.setViewport(0,0,F,ae))},this.getDrawingBufferSize=function(F){return F.set(ye*me,Ne*me).floor()},this.setDrawingBufferSize=function(F,ae,oe){ye=F,Ne=ae,me=oe,t.width=Math.floor(F*oe),t.height=Math.floor(ae*oe),this.setViewport(0,0,F,ae)},this.getCurrentViewport=function(F){return F.copy($)},this.getViewport=function(F){return F.copy(Z)},this.setViewport=function(F,ae,oe,Ee){F.isVector4?Z.set(F.x,F.y,F.z,F.w):Z.set(F,ae,oe,Ee),w.viewport($.copy(Z).multiplyScalar(me).floor())},this.getScissor=function(F){return F.copy(se)},this.setScissor=function(F,ae,oe,Ee){F.isVector4?se.set(F.x,F.y,F.z,F.w):se.set(F,ae,oe,Ee),w.scissor(le.copy(se).multiplyScalar(me).floor())},this.getScissorTest=function(){return Le},this.setScissorTest=function(F){w.setScissorTest(Le=F)},this.setOpaqueSort=function(F){pe=F},this.setTransparentSort=function(F){ge=F},this.getClearColor=function(F){return F.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(F=!0,ae=!0,oe=!0){let Ee=0;if(F){let ve=!1;if(O!==null){let ze=O.texture.format;ve=ze===vd||ze===gd||ze===md}if(ve){let ze=O.texture.type,tt=ze===mr||ze===ji||ze===Qc||ze===gr||ze===pd||ze===fd,it=mt.getClearColor(),ht=mt.getClearAlpha(),gt=it.r,ut=it.g,Mt=it.b;tt?(f[0]=gt,f[1]=ut,f[2]=Mt,f[3]=ht,he.clearBufferuiv(he.COLOR,0,f)):(v[0]=gt,v[1]=ut,v[2]=Mt,v[3]=ht,he.clearBufferiv(he.COLOR,0,v))}else Ee|=he.COLOR_BUFFER_BIT}ae&&(Ee|=he.DEPTH_BUFFER_BIT),oe&&(Ee|=he.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pa,!1),t.removeEventListener("webglcontextrestored",Ts,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),et.dispose(),zt.dispose(),J.dispose(),_e.dispose(),we.dispose(),He.dispose(),dn.dispose(),ke.dispose(),Ge.dispose(),sn.dispose(),sn.removeEventListener("sessionstart",ma),sn.removeEventListener("sessionend",ga),fe&&(fe.dispose(),fe=null),Hn.stop()},this.renderBufferDirect=function(F,ae,oe,Ee,ve,ze){ae===null&&(ae=Y);let tt=ve.isMesh&&ve.matrixWorld.determinant()<0,it=(function(Xt,_n,fn,dt,wt){_n.isScene!==!0&&(_n=Y),Q.resetTextureUnits();let Ni=_n.fog,ws=dt.isMeshStandardMaterial?_n.environment:null,Ln=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ui,an=(dt.isMeshStandardMaterial?we:_e).get(dt.envMap||ws),xa=dt.vertexColors===!0&&!!fn.attributes.color&&fn.attributes.color.itemSize===4,Oi=!!fn.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),As=!!fn.morphAttributes.position,Ma=!!fn.morphAttributes.normal,kn=!!fn.morphAttributes.color,wr=Zi;dt.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(wr=_.toneMapping));let ir=fn.morphAttributes.position||fn.morphAttributes.normal||fn.morphAttributes.color,ba=ir!==void 0?ir.length:0,At=J.get(dt),Ko=m.state.lights;if(L===!0&&(ee===!0||Xt!==V)){let xn=Xt===V&&dt.id===q;Ze.setState(dt,Xt,xn)}let wn=!1;dt.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ko.state.version||At.outputColorSpace!==Ln||wt.isBatchedMesh&&At.batching===!1?wn=!0:wt.isBatchedMesh||At.batching!==!0?wt.isInstancedMesh&&At.instancing===!1?wn=!0:wt.isInstancedMesh||At.instancing!==!0?wt.isSkinnedMesh&&At.skinning===!1?wn=!0:wt.isSkinnedMesh||At.skinning!==!0?wt.isInstancedMesh&&At.instancingColor===!0&&wt.instanceColor===null||wt.isInstancedMesh&&At.instancingColor===!1&&wt.instanceColor!==null||At.envMap!==an||dt.fog===!0&&At.fog!==Ni?wn=!0:At.numClippingPlanes===void 0||At.numClippingPlanes===Ze.numPlanes&&At.numIntersection===Ze.numIntersection?(At.vertexAlphas!==xa||At.vertexTangents!==Oi||At.morphTargets!==As||At.morphNormals!==Ma||At.morphColors!==kn||At.toneMapping!==wr||ce.isWebGL2===!0&&At.morphTargetsCount!==ba)&&(wn=!0):wn=!0:wn=!0:wn=!0:wn=!0:(wn=!0,At.__version=dt.version);let Vn=At.currentProgram;wn===!0&&(Vn=Tr(dt,_n,wt));let Bi=!1,Jn=!1,Rs=!1,Kt=Vn.getUniforms(),Kn=At.uniforms;if(w.useProgram(Vn.program)&&(Bi=!0,Jn=!0,Rs=!0),dt.id!==q&&(q=dt.id,Jn=!0),Bi||V!==Xt){Kt.setValue(he,"projectionMatrix",Xt.projectionMatrix),Kt.setValue(he,"viewMatrix",Xt.matrixWorldInverse);let xn=Kt.map.cameraPosition;xn!==void 0&&xn.setValue(he,X.setFromMatrixPosition(Xt.matrixWorld)),ce.logarithmicDepthBuffer&&Kt.setValue(he,"logDepthBufFC",2/(Math.log(Xt.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Kt.setValue(he,"isOrthographic",Xt.isOrthographicCamera===!0),V!==Xt&&(V=Xt,Jn=!0,Rs=!0)}if(wt.isSkinnedMesh){Kt.setOptional(he,wt,"bindMatrix"),Kt.setOptional(he,wt,"bindMatrixInverse");let xn=wt.skeleton;xn&&(ce.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Kt.setValue(he,"boneTexture",xn.boneTexture,Q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}wt.isBatchedMesh&&(Kt.setOptional(he,wt,"batchingTexture"),Kt.setValue(he,"batchingTexture",wt._matricesTexture,Q));let Fi=fn.morphAttributes;(Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0&&ce.isWebGL2===!0)&&Sr.update(wt,fn,Vn),(Jn||At.receiveShadow!==wt.receiveShadow)&&(At.receiveShadow=wt.receiveShadow,Kt.setValue(he,"receiveShadow",wt.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Kn.envMap.value=an,Kn.flipEnvMap.value=an.isCubeTexture&&an.isRenderTargetTexture===!1?-1:1),Jn&&(Kt.setValue(he,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&(In=Rs,(An=Kn).ambientLightColor.needsUpdate=In,An.lightProbe.needsUpdate=In,An.directionalLights.needsUpdate=In,An.directionalLightShadows.needsUpdate=In,An.pointLights.needsUpdate=In,An.pointLightShadows.needsUpdate=In,An.spotLights.needsUpdate=In,An.spotLightShadows.needsUpdate=In,An.rectAreaLights.needsUpdate=In,An.hemisphereLights.needsUpdate=In),Ni&&dt.fog===!0&&We.refreshFogUniforms(Kn,Ni),We.refreshMaterialUniforms(Kn,dt,me,Ne,fe),es.upload(he,ya(At),Kn,Q));var An,In;if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(es.upload(he,ya(At),Kn,Q),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Kt.setValue(he,"center",wt.center),Kt.setValue(he,"modelViewMatrix",wt.modelViewMatrix),Kt.setValue(he,"normalMatrix",wt.normalMatrix),Kt.setValue(he,"modelMatrix",wt.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let xn=dt.uniformsGroups;for(let Cs=0,di=xn.length;Cs<di;Cs++)if(ce.isWebGL2){let rr=xn[Cs];ke.update(rr,Vn),ke.bind(rr,Vn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Vn})(F,ae,oe,Ee,ve);w.setMaterial(Ee,tt);let ht=oe.index,gt=1;if(Ee.wireframe===!0){if(ht=Fe.getWireframeAttribute(oe),ht===void 0)return;gt=2}let ut=oe.drawRange,Mt=oe.attributes.position,Ot=ut.start*gt,Gn=(ut.start+ut.count)*gt;ze!==null&&(Ot=Math.max(Ot,ze.start*gt),Gn=Math.min(Gn,(ze.start+ze.count)*gt)),ht!==null?(Ot=Math.max(Ot,0),Gn=Math.min(Gn,ht.count)):Mt!=null&&(Ot=Math.max(Ot,0),Gn=Math.min(Gn,Mt.count));let ui=Gn-Ot;if(ui<0||ui===1/0)return;let Mi;dn.setup(ve,Ee,it,oe,ht);let Bt=ci;if(ht!==null&&(Mi=Ce.get(ht),Bt=xi,Bt.setIndex(Mi)),ve.isMesh)Ee.wireframe===!0?(w.setLineWidth(Ee.wireframeLinewidth*K()),Bt.setMode(he.LINES)):Bt.setMode(he.TRIANGLES);else if(ve.isLine){let Xt=Ee.linewidth;Xt===void 0&&(Xt=1),w.setLineWidth(Xt*K()),ve.isLineSegments?Bt.setMode(he.LINES):ve.isLineLoop?Bt.setMode(he.LINE_LOOP):Bt.setMode(he.LINE_STRIP)}else ve.isPoints?Bt.setMode(he.POINTS):ve.isSprite&&Bt.setMode(he.TRIANGLES);if(ve.isBatchedMesh)Bt.renderMultiDraw(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount);else if(ve.isInstancedMesh)Bt.renderInstances(Ot,ui,ve.count);else if(oe.isInstancedBufferGeometry){let Xt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,_n=Math.min(oe.instanceCount,Xt);Bt.renderInstances(Ot,ui,_n)}else Bt.render(Ot,ui)},this.compile=function(F,ae,oe=null){oe===null&&(oe=F),m=zt.get(oe),m.init(),y.push(m),oe.traverseVisible((function(ve){ve.isLight&&ve.layers.test(ae.layers)&&(m.pushLight(ve),ve.castShadow&&m.pushShadow(ve))})),F!==oe&&F.traverseVisible((function(ve){ve.isLight&&ve.layers.test(ae.layers)&&(m.pushLight(ve),ve.castShadow&&m.pushShadow(ve))})),m.setupLights(_._useLegacyLights);let Ee=new Set;return F.traverse((function(ve){let ze=ve.material;if(ze)if(Array.isArray(ze))for(let tt=0;tt<ze.length;tt++){let it=ze[tt];fa(it,oe,ve),Ee.add(it)}else fa(ze,oe,ve),Ee.add(ze)})),y.pop(),m=null,Ee},this.compileAsync=function(F,ae,oe=null){let Ee=this.compile(F,ae,oe);return new Promise((ve=>{function ze(){Ee.forEach((function(tt){J.get(tt).currentProgram.isReady()&&Ee.delete(tt)})),Ee.size!==0?setTimeout(ze,10):ve(F)}ue.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)}))};let hi=null;function ma(){Hn.stop()}function ga(){Hn.start()}let Hn=new Sd;function va(F,ae,oe,Ee){if(F.visible===!1)return;if(F.layers.test(ae.layers)){if(F.isGroup)oe=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ae);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||I.intersectsSprite(F)){Ee&&X.setFromMatrixPosition(F.matrixWorld).applyMatrix4(k);let ze=He.update(F),tt=F.material;tt.visible&&x.push(F,ze,tt,oe,X.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||I.intersectsObject(F))){let ze=He.update(F),tt=F.material;if(Ee&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),X.copy(F.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),X.copy(ze.boundingSphere.center)),X.applyMatrix4(F.matrixWorld).applyMatrix4(k)),Array.isArray(tt)){let it=ze.groups;for(let ht=0,gt=it.length;ht<gt;ht++){let ut=it[ht],Mt=tt[ut.materialIndex];Mt&&Mt.visible&&x.push(F,ze,Mt,oe,X.z,ut)}}else tt.visible&&x.push(F,ze,tt,oe,X.z,null)}}let ve=F.children;for(let ze=0,tt=ve.length;ze<tt;ze++)va(ve[ze],ae,oe,Ee)}function nr(F,ae,oe,Ee){let ve=F.opaque,ze=F.transmissive,tt=F.transparent;m.setupLightsView(oe),L===!0&&Ze.setGlobalState(_.clippingPlanes,oe),ze.length>0&&(function(it,ht,gt,ut){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;let Ot=ce.isWebGL2;fe===null&&(fe=new En(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")?ii:mr,minFilter:is,samples:Ot?4:0})),_.getDrawingBufferSize(W),Ot?fe.setSize(W.x,W.y):fe.setSize(fo(W.x),fo(W.y));let Gn=_.getRenderTarget();_.setRenderTarget(fe),_.getClearColor(ne),re=_.getClearAlpha(),re<1&&_.setClearColor(16777215,.5),_.clear();let ui=_.toneMapping;_.toneMapping=Zi,Zn(it,gt,ut),Q.updateMultisampleRenderTarget(fe),Q.updateRenderTargetMipmap(fe);let Mi=!1;for(let Bt=0,Xt=ht.length;Bt<Xt;Bt++){let _n=ht[Bt],fn=_n.object,dt=_n.geometry,wt=_n.material,Ni=_n.group;if(wt.side===2&&fn.layers.test(ut.layers)){let ws=wt.side;wt.side=vn,wt.needsUpdate=!0,pn(fn,gt,ut,dt,wt,Ni),wt.side=ws,wt.needsUpdate=!0,Mi=!0}}Mi===!0&&(Q.updateMultisampleRenderTarget(fe),Q.updateRenderTargetMipmap(fe)),_.setRenderTarget(Gn),_.setClearColor(ne,re),_.toneMapping=ui})(ve,ze,ae,oe),Ee&&w.viewport($.copy(Ee)),ve.length>0&&Zn(ve,ae,oe),ze.length>0&&Zn(ze,ae,oe),tt.length>0&&Zn(tt,ae,oe),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Zn(F,ae,oe){let Ee=ae.isScene===!0?ae.overrideMaterial:null;for(let ve=0,ze=F.length;ve<ze;ve++){let tt=F[ve],it=tt.object,ht=tt.geometry,gt=Ee===null?tt.material:Ee,ut=tt.group;it.layers.test(oe.layers)&&pn(it,ae,oe,ht,gt,ut)}}function pn(F,ae,oe,Ee,ve,ze){F.onBeforeRender(_,ae,oe,Ee,ve,ze),F.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ve.onBeforeRender(_,ae,oe,Ee,F,ze),ve.transparent===!0&&ve.side===2&&ve.forceSinglePass===!1?(ve.side=vn,ve.needsUpdate=!0,_.renderBufferDirect(oe,ae,Ee,ve,F,ze),ve.side=Ki,ve.needsUpdate=!0,_.renderBufferDirect(oe,ae,Ee,ve,F,ze),ve.side=2):_.renderBufferDirect(oe,ae,Ee,ve,F,ze),F.onAfterRender(_,ae,oe,Ee,ve,ze)}function Tr(F,ae,oe){ae.isScene!==!0&&(ae=Y);let Ee=J.get(F),ve=m.state.lights,ze=m.state.shadowsArray,tt=ve.state.version,it=Ge.getParameters(F,ve.state,ze,ae,oe),ht=Ge.getProgramCacheKey(it),gt=Ee.programs;Ee.environment=F.isMeshStandardMaterial?ae.environment:null,Ee.fog=ae.fog,Ee.envMap=(F.isMeshStandardMaterial?we:_e).get(F.envMap||Ee.environment),gt===void 0&&(F.addEventListener("dispose",Er),gt=new Map,Ee.programs=gt);let ut=gt.get(ht);if(ut!==void 0){if(Ee.currentProgram===ut&&Ee.lightsStateVersion===tt)return _a(F,it),ut}else it.uniforms=Ge.getUniforms(F),F.onBuild(oe,it,_),F.onBeforeCompile(it,_),ut=Ge.acquireProgram(it,ht),gt.set(ht,ut),Ee.uniforms=it.uniforms;let Mt=Ee.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(Mt.clippingPlanes=Ze.uniform),_a(F,it),Ee.needsLights=(function(Ot){return Ot.isMeshLambertMaterial||Ot.isMeshToonMaterial||Ot.isMeshPhongMaterial||Ot.isMeshStandardMaterial||Ot.isShadowMaterial||Ot.isShaderMaterial&&Ot.lights===!0})(F),Ee.lightsStateVersion=tt,Ee.needsLights&&(Mt.ambientLightColor.value=ve.state.ambient,Mt.lightProbe.value=ve.state.probe,Mt.directionalLights.value=ve.state.directional,Mt.directionalLightShadows.value=ve.state.directionalShadow,Mt.spotLights.value=ve.state.spot,Mt.spotLightShadows.value=ve.state.spotShadow,Mt.rectAreaLights.value=ve.state.rectArea,Mt.ltc_1.value=ve.state.rectAreaLTC1,Mt.ltc_2.value=ve.state.rectAreaLTC2,Mt.pointLights.value=ve.state.point,Mt.pointLightShadows.value=ve.state.pointShadow,Mt.hemisphereLights.value=ve.state.hemi,Mt.directionalShadowMap.value=ve.state.directionalShadowMap,Mt.directionalShadowMatrix.value=ve.state.directionalShadowMatrix,Mt.spotShadowMap.value=ve.state.spotShadowMap,Mt.spotLightMatrix.value=ve.state.spotLightMatrix,Mt.spotLightMap.value=ve.state.spotLightMap,Mt.pointShadowMap.value=ve.state.pointShadowMap,Mt.pointShadowMatrix.value=ve.state.pointShadowMatrix),Ee.currentProgram=ut,Ee.uniformsList=null,ut}function ya(F){if(F.uniformsList===null){let ae=F.currentProgram.getUniforms();F.uniformsList=es.seqWithValue(ae.seq,F.uniforms)}return F.uniformsList}function _a(F,ae){let oe=J.get(F);oe.outputColorSpace=ae.outputColorSpace,oe.batching=ae.batching,oe.instancing=ae.instancing,oe.instancingColor=ae.instancingColor,oe.skinning=ae.skinning,oe.morphTargets=ae.morphTargets,oe.morphNormals=ae.morphNormals,oe.morphColors=ae.morphColors,oe.morphTargetsCount=ae.morphTargetsCount,oe.numClippingPlanes=ae.numClippingPlanes,oe.numIntersection=ae.numClipIntersection,oe.vertexAlphas=ae.vertexAlphas,oe.vertexTangents=ae.vertexTangents,oe.toneMapping=ae.toneMapping}Hn.setAnimationLoop((function(F){hi&&hi(F)})),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(F){hi=F,sn.setAnimationLoop(F),F===null?Hn.stop():Hn.start()},sn.addEventListener("sessionstart",ma),sn.addEventListener("sessionend",ga),this.render=function(F,ae){if(ae!==void 0&&ae.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(D===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(ae),ae=sn.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,ae,O),m=zt.get(F,y.length),m.init(),y.push(m),k.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),I.setFromProjectionMatrix(k),ee=this.localClippingEnabled,L=Ze.init(this.clippingPlanes,ee),x=et.get(F,b.length),x.init(),b.push(x),va(F,ae,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(pe,ge),this.info.render.frame++,L===!0&&Ze.beginShadows();let oe=m.state.shadowsArray;if(Et.render(oe,F,ae),L===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(x,F),m.setupLights(_._useLegacyLights),ae.isArrayCamera){let Ee=ae.cameras;for(let ve=0,ze=Ee.length;ve<ze;ve++){let tt=Ee[ve];nr(x,F,tt,tt.viewport)}}else nr(x,F,ae);O!==null&&(Q.updateMultisampleRenderTarget(O),Q.updateRenderTargetMipmap(O)),F.isScene===!0&&F.onAfterRender(_,F,ae),dn.resetDefaultState(),q=-1,V=null,y.pop(),m=y.length>0?y[y.length-1]:null,b.pop(),x=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(F,ae,oe){J.get(F.texture).__webglTexture=ae,J.get(F.depthTexture).__webglTexture=oe;let Ee=J.get(F);Ee.__hasExternalTextures=!0,Ee.__hasExternalTextures&&(Ee.__autoAllocateDepthBuffer=oe===void 0,Ee.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,ae){let oe=J.get(F);oe.__webglFramebuffer=ae,oe.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(F,ae=0,oe=0){O=F,N=ae,R=oe;let Ee=!0,ve=null,ze=!1,tt=!1;if(F){let it=J.get(F);it.__useDefaultFramebuffer!==void 0?(w.bindFramebuffer(he.FRAMEBUFFER,null),Ee=!1):it.__webglFramebuffer===void 0?Q.setupRenderTarget(F):it.__hasExternalTextures&&Q.rebindTextures(F,J.get(F.texture).__webglTexture,J.get(F.depthTexture).__webglTexture);let ht=F.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(tt=!0);let gt=J.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(ve=Array.isArray(gt[ae])?gt[ae][oe]:gt[ae],ze=!0):ve=ce.isWebGL2&&F.samples>0&&Q.useMultisampledRTT(F)===!1?J.get(F).__webglMultisampledFramebuffer:Array.isArray(gt)?gt[oe]:gt,$.copy(F.viewport),le.copy(F.scissor),H=F.scissorTest}else $.copy(Z).multiplyScalar(me).floor(),le.copy(se).multiplyScalar(me).floor(),H=Le;if(w.bindFramebuffer(he.FRAMEBUFFER,ve)&&ce.drawBuffers&&Ee&&w.drawBuffers(F,ve),w.viewport($),w.scissor(le),w.setScissorTest(H),ze){let it=J.get(F.texture);he.framebufferTexture2D(he.FRAMEBUFFER,he.COLOR_ATTACHMENT0,he.TEXTURE_CUBE_MAP_POSITIVE_X+ae,it.__webglTexture,oe)}else if(tt){let it=J.get(F.texture),ht=ae||0;he.framebufferTextureLayer(he.FRAMEBUFFER,he.COLOR_ATTACHMENT0,it.__webglTexture,oe||0,ht)}q=-1},this.readRenderTargetPixels=function(F,ae,oe,Ee,ve,ze,tt){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=J.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&tt!==void 0&&(it=it[tt]),it){w.bindFramebuffer(he.FRAMEBUFFER,it);try{let ht=F.texture,gt=ht.format,ut=ht.type;if(gt!==mi&&Tn.convert(gt)!==he.getParameter(he.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Mt=ut===ii&&(ue.has("EXT_color_buffer_half_float")||ce.isWebGL2&&ue.has("EXT_color_buffer_float"));if(!(ut===mr||Tn.convert(ut)===he.getParameter(he.IMPLEMENTATION_COLOR_READ_TYPE)||ut===qi&&(ce.isWebGL2||ue.has("OES_texture_float")||ue.has("WEBGL_color_buffer_float"))||Mt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ae>=0&&ae<=F.width-Ee&&oe>=0&&oe<=F.height-ve&&he.readPixels(ae,oe,Ee,ve,Tn.convert(gt),Tn.convert(ut),ze)}finally{let ht=O!==null?J.get(O).__webglFramebuffer:null;w.bindFramebuffer(he.FRAMEBUFFER,ht)}}},this.copyFramebufferToTexture=function(F,ae,oe=0){let Ee=Math.pow(2,-oe),ve=Math.floor(ae.image.width*Ee),ze=Math.floor(ae.image.height*Ee);Q.setTexture2D(ae,0),he.copyTexSubImage2D(he.TEXTURE_2D,oe,0,0,F.x,F.y,ve,ze),w.unbindTexture()},this.copyTextureToTexture=function(F,ae,oe,Ee=0){let ve=ae.image.width,ze=ae.image.height,tt=Tn.convert(oe.format),it=Tn.convert(oe.type);Q.setTexture2D(oe,0),he.pixelStorei(he.UNPACK_FLIP_Y_WEBGL,oe.flipY),he.pixelStorei(he.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),he.pixelStorei(he.UNPACK_ALIGNMENT,oe.unpackAlignment),ae.isDataTexture?he.texSubImage2D(he.TEXTURE_2D,Ee,F.x,F.y,ve,ze,tt,it,ae.image.data):ae.isCompressedTexture?he.compressedTexSubImage2D(he.TEXTURE_2D,Ee,F.x,F.y,ae.mipmaps[0].width,ae.mipmaps[0].height,tt,ae.mipmaps[0].data):he.texSubImage2D(he.TEXTURE_2D,Ee,F.x,F.y,tt,it,ae.image),Ee===0&&oe.generateMipmaps&&he.generateMipmap(he.TEXTURE_2D),w.unbindTexture()},this.copyTextureToTexture3D=function(F,ae,oe,Ee,ve=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ze=F.max.x-F.min.x+1,tt=F.max.y-F.min.y+1,it=F.max.z-F.min.z+1,ht=Tn.convert(Ee.format),gt=Tn.convert(Ee.type),ut;if(Ee.isData3DTexture)Q.setTexture3D(Ee,0),ut=he.TEXTURE_3D;else{if(!Ee.isDataArrayTexture&&!Ee.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Q.setTexture2DArray(Ee,0),ut=he.TEXTURE_2D_ARRAY}he.pixelStorei(he.UNPACK_FLIP_Y_WEBGL,Ee.flipY),he.pixelStorei(he.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ee.premultiplyAlpha),he.pixelStorei(he.UNPACK_ALIGNMENT,Ee.unpackAlignment);let Mt=he.getParameter(he.UNPACK_ROW_LENGTH),Ot=he.getParameter(he.UNPACK_IMAGE_HEIGHT),Gn=he.getParameter(he.UNPACK_SKIP_PIXELS),ui=he.getParameter(he.UNPACK_SKIP_ROWS),Mi=he.getParameter(he.UNPACK_SKIP_IMAGES),Bt=oe.isCompressedTexture?oe.mipmaps[ve]:oe.image;he.pixelStorei(he.UNPACK_ROW_LENGTH,Bt.width),he.pixelStorei(he.UNPACK_IMAGE_HEIGHT,Bt.height),he.pixelStorei(he.UNPACK_SKIP_PIXELS,F.min.x),he.pixelStorei(he.UNPACK_SKIP_ROWS,F.min.y),he.pixelStorei(he.UNPACK_SKIP_IMAGES,F.min.z),oe.isDataTexture||oe.isData3DTexture?he.texSubImage3D(ut,ve,ae.x,ae.y,ae.z,ze,tt,it,ht,gt,Bt.data):oe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),he.compressedTexSubImage3D(ut,ve,ae.x,ae.y,ae.z,ze,tt,it,ht,Bt.data)):he.texSubImage3D(ut,ve,ae.x,ae.y,ae.z,ze,tt,it,ht,gt,Bt),he.pixelStorei(he.UNPACK_ROW_LENGTH,Mt),he.pixelStorei(he.UNPACK_IMAGE_HEIGHT,Ot),he.pixelStorei(he.UNPACK_SKIP_PIXELS,Gn),he.pixelStorei(he.UNPACK_SKIP_ROWS,ui),he.pixelStorei(he.UNPACK_SKIP_IMAGES,Mi),ve===0&&Ee.generateMipmaps&&he.generateMipmap(ut),w.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?Q.setTextureCube(F,0):F.isData3DTexture?Q.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Q.setTexture2DArray(F,0):Q.setTexture2D(F,0),w.unbindTexture()},this.resetState=function(){N=0,R=0,O=null,w.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===$c?"display-p3":"srgb",t.unpackColorSpace=Nt.workingColorSpace===Go?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?yr:_d}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===yr?Gt:Ui}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},gc=class extends ta{};gc.prototype.isWebGL1Renderer=!0;var To=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ds=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new P,wo=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vt=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,Gs=new P,qr=new P,Yr=new P,Zr=new Me,ks=new Me,Cd=new yt,qa=new P,Vs=new P,Ya=new P,Gu=new Me,Fl=new Me,ku=new Me,qt=class extends jt{constructor(e=new Vt){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vc(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new wo(n,3,0,!1)),jr.setAttribute("uv",new wo(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Cd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Za(qa.set(-.5,-.5,0),Yr,a,qr,i,s),Za(Vs.set(.5,-.5,0),Yr,a,qr,i,s),Za(Ya.set(.5,.5,0),Yr,a,qr,i,s),Gu.set(0,0),Fl.set(1,0),ku.set(1,1);let o=e.ray.intersectTriangle(qa,Vs,Ya,!1,Gs);if(o===null&&(Za(Vs.set(-.5,.5,0),Yr,a,qr,i,s),Fl.set(0,1),o=e.ray.intersectTriangle(qa,Ya,Vs,!1,Gs),o===null))return;let l=e.ray.origin.distanceTo(Gs);l<e.near||l>e.far||t.push({distance:l,point:Gs.clone(),uv:Yi.getInterpolation(Gs,qa,Vs,Ya,Gu,Fl,ku,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Za(r,e,t,n,i,s){Zr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ks.x=s*Zr.x-i*Zr.y,ks.y=i*Zr.x+s*Zr.y):ks.copy(Zr),r.copy(e),r.x+=ks.x,r.y+=ks.y,r.applyMatrix4(Cd)}var Lm=new P,Im=new P;var Um=new P,Dm=new Ut,Nm=new Ut,Om=new P,Bm=new yt,Fm=new P,zm=new si,Hm=new yt,Gm=new os;var km=new yt,Vm=new yt;var Ao=class extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new yt,Vu=new yt,Ja=[],Wu=new ri,Zf=new yt,Ws=new st,Xs=new si,na=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Wu.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Xs.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Jr),Vu.multiplyMatrices(n,Jr),Ws.matrixWorld=Vu,Ws.raycast(e,Ja);for(let a=0,o=Ja.length;a<o;a++){let l=Ja[a];l.instanceId=s,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Wm=new yt,Xm=new yt,jm=new yt,qm=new yt,Ym=new cs,Zm=new ri,Jm=new si,Km=new P,Qm=new yc,$m=new st;var ps=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xu=new P,ju=new P,qu=new yt,zl=new os,Ka=new si,ia=class extends jt{constructor(e=new xt,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Xu.fromBufferAttribute(t,i-1),ju.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xu.distanceTo(ju);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=s,e.ray.intersectsSphere(Ka)===!1)return;qu.copy(i).invert(),zl.copy(e.ray).applyMatrix4(qu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,h=new P,d=new P,p=new P,f=this.isLineSegments?2:1,v=n.index,x=n.attributes.position;if(v!==null)for(let m=Math.max(0,a.start),b=Math.min(v.count,a.start+a.count)-1;m<b;m+=f){let y=v.getX(m),_=v.getX(m+1);if(c.fromBufferAttribute(x,y),h.fromBufferAttribute(x,_),zl.distanceSqToSegment(c,h,p,d)>l)continue;p.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(p);D<e.near||D>e.far||t.push({distance:D,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),b=Math.min(x.count,a.start+a.count)-1;m<b;m+=f){if(c.fromBufferAttribute(x,m),h.fromBufferAttribute(x,m+1),zl.distanceSqToSegment(c,h,p,d)>l)continue;p.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(p);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},Yu=new P,Zu=new P,Ro=class extends ia{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Yu.fromBufferAttribute(t,i),Zu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cn=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ju=new yt,_c=new os,Qa=new si,$a=new P,zn=class extends jt{constructor(e=new xt,t=new Cn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=s,e.ray.intersectsSphere(Qa)===!1)return;Ju.copy(i).invert(),_c.copy(e.ray).applyMatrix4(Ju);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);d<p;d++){let f=c.getX(d);$a.fromBufferAttribute(h,f),Ku($a,f,l,i,e,t,this)}else for(let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);d<p;d++)$a.fromBufferAttribute(h,d),Ku($a,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Ku(r,e,t,n,i,s,a){let o=_c.distanceSqToPoint(r);if(o<t){let l=new P;_c.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var _r=class extends Rn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Me:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],s=[],a=[],o=new P,l=new yt;for(let f=0;f<=e;f++){let v=f/e;i[f]=this.getTangentAt(v,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ln(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ln(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(i[v],f*v)),a[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ra=class extends Yn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Me,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xc=class extends ra{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,f*=h,i(a,o,p,f)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var eo=new P,Hl=new th,Gl=new th,kl=new th,xr=class extends Yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(eo.subVectors(i[0],i[1]).add(i[0]),o=eo);let d=i[c%s],p=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(eo.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(l),f);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),Hl.initNonuniformCatmullRom(o.x,d.x,p.x,l.x,v,x,m),Gl.initNonuniformCatmullRom(o.y,d.y,p.y,l.y,v,x,m),kl.initNonuniformCatmullRom(o.z,d.z,p.z,l.z,v,x,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(o.x,d.x,p.x,l.x,this.tension),Gl.initCatmullRom(o.y,d.y,p.y,l.y,this.tension),kl.initCatmullRom(o.z,d.z,p.z,l.z,this.tension));return n.set(Hl.calc(h),Gl.calc(h),kl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qu(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Js(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Ks(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Co=class extends Yn{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,i.x,s.x,a.x,o.x),Ks(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends Yn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,i.x,s.x,a.x,o.x),Ks(e,i.y,s.y,a.y,o.y),Ks(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Yn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Yn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Js(e,i.x,s.x,a.x),Js(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Js(e,i.x,s.x,a.x),Js(e,i.y,s.y,a.y),Js(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Qu(o,l.x,c.x,h.x,d.x),Qu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:xr,CubicBezierCurve:Co,CubicBezierCurve3:Mc,EllipseCurve:ra,LineCurve:Po,LineCurve3:bc,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Io,SplineCurve:Uo}),Sc=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Do[i.type]().fromJSON(i))}return this}},sa=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Lo(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Co(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new ra(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},No=class r extends xt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ln(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new P,p=new Me,f=new P,v=new P,x=new P,m=0,b=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,f.x=1*b,f.y=-m,f.z=0*b,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,f.x=1*b,f.y=-m,f.z=0*b,v.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(v)}for(let y=0;y<=t;y++){let _=n+y*h*i,D=Math.sin(_),N=Math.cos(_);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*D,d.y=e[R].y,d.z=e[R].x*N,a.push(d.x,d.y,d.z),p.x=y/t,p.y=R/(e.length-1),o.push(p.x,p.y);let O=l[3*R+0]*D,q=l[3*R+1],V=l[3*R+0]*N;c.push(O,q,V)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let D=_+y*e.length,N=D,R=D+e.length,O=D+e.length+1,q=D+1;s.push(N,R,q),s.push(O,q,R)}this.setIndex(s),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ec=class r extends No{constructor(e=1,t=1,n=4,i=8){let s=new sa;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Tc=class r extends xt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oo=class r extends xt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],p=[],f=[],v=0,x=[],m=n/2,b=0;function y(_){let D=v,N=new Me,R=new P,O=0,q=_===!0?e:t,V=_===!0?1:-1;for(let le=1;le<=i;le++)d.push(0,m*V,0),p.push(0,V,0),f.push(.5,.5),v++;let $=v;for(let le=0;le<=i;le++){let H=le/i*l+o,ne=Math.cos(H),re=Math.sin(H);R.x=q*re,R.y=m*V,R.z=q*ne,d.push(R.x,R.y,R.z),p.push(0,V,0),N.x=.5*ne+.5,N.y=.5*re*V+.5,f.push(N.x,N.y),v++}for(let le=0;le<i;le++){let H=D+le,ne=$+le;_===!0?h.push(ne,ne+1,H):h.push(ne+1,ne,H),O+=3}c.addGroup(b,O,_===!0?1:2),b+=O}(function(){let _=new P,D=new P,N=0,R=(t-e)/n;for(let O=0;O<=s;O++){let q=[],V=O/s,$=V*(t-e)+e;for(let le=0;le<=i;le++){let H=le/i,ne=H*l+o,re=Math.sin(ne),ye=Math.cos(ne);D.x=$*re,D.y=-V*n+m,D.z=$*ye,d.push(D.x,D.y,D.z),_.set(re,R,ye).normalize(),p.push(_.x,_.y,_.z),f.push(H,1-V),q.push(v++)}x.push(q)}for(let O=0;O<i;O++)for(let q=0;q<s;q++){let V=x[q][O],$=x[q+1][O],le=x[q+1][O+1],H=x[q][O+1];h.push(V,$,H),h.push($,le,H),N+=6}c.addGroup(b,N,0),b+=N})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wc=class r extends Oo{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class r extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,f,v,x){let m=x+1,b=[];for(let y=0;y<=m;y++){b[y]=[];let _=p.clone().lerp(v,y/m),D=f.clone().lerp(v,y/m),N=m-y;for(let R=0;R<=N;R++)b[y][R]=R===0&&y===m?_:_.clone().lerp(D,R/N)}for(let y=0;y<m;y++)for(let _=0;_<2*(m-y)-1;_++){let D=Math.floor(_/2);_%2==0?(l(b[y][D+1]),l(b[y+1][D]),l(b[y][D])):(l(b[y][D+1]),l(b[y+1][D+1]),l(b[y+1][D]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,f){let v=3*p;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function h(p,f,v,x){x<0&&p.x===1&&(a[f]=p.x-1),v.x===0&&v.z===0&&(a[f]=x/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let f=new P,v=new P,x=new P;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],v),c(t[m+2],x),o(f,v,x,p)})(i),(function(p){let f=new P;for(let v=0;v<s.length;v+=3)f.x=s[v+0],f.y=s[v+1],f.z=s[v+2],f.normalize().multiplyScalar(p),s[v+0]=f.x,s[v+1]=f.y,s[v+2]=f.z})(n),(function(){let p=new P;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];let x=d(p)/2/Math.PI+.5,m=(f=p,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(x,1-m)}var f;(function(){let v=new P,x=new P,m=new P,b=new P,y=new Me,_=new Me,D=new Me;for(let N=0,R=0;N<s.length;N+=9,R+=6){v.set(s[N+0],s[N+1],s[N+2]),x.set(s[N+3],s[N+4],s[N+5]),m.set(s[N+6],s[N+7],s[N+8]),y.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),D.set(a[R+4],a[R+5]),b.copy(v).add(x).add(m).divideScalar(3);let O=d(b);h(y,R+0,v,O),h(_,R+2,x,O),h(D,R+4,m,O)}})(),(function(){for(let v=0;v<a.length;v+=6){let x=a[v+0],m=a[v+2],b=a[v+4],y=Math.max(x,m,b),_=Math.min(x,m,b);y>.9&&_<.1&&(x<.2&&(a[v+0]+=1),m<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ac=class r extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},to=new P,no=new P,Vl=new P,io=new Yi,Rc=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Qr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),p={},f=[];for(let v=0;v<l;v+=3){a?(c[0]=a.getX(v),c[1]=a.getX(v+1),c[2]=a.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:x,b:m,c:b}=io;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),b.fromBufferAttribute(o,c[2]),io.getNormal(Vl),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let _=(y+1)%3,D=d[y],N=d[_],R=io[h[y]],O=io[h[_]],q=`${D}_${N}`,V=`${N}_${D}`;V in p&&p[V]?(Vl.dot(p[V].normal)<=s&&(f.push(R.x,R.y,R.z),f.push(O.x,O.y,O.z)),p[V]=null):q in p||(p[q]={index0:c[y],index1:c[_],normal:Vl.clone()})}}for(let v in p)if(p[v]){let{index0:x,index1:m}=p[v];to.fromBufferAttribute(o,x),no.fromBufferAttribute(o,m),f.push(to.x,to.y,to.z),f.push(no.x,no.y,no.z)}this.setAttribute("position",new Ke(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bo=class extends sa{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new sa().fromJSON(i))}return this}},Jf=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=$u(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,p,f;if(n&&(s=(function(v,x,m,b){let y=[],_,D,N,R,O;for(_=0,D=x.length;_<D;_++)N=x[_]*b,R=_<D-1?x[_+1]*b:v.length,O=$u(v,N,R,b,!1),O===O.next&&(O.steiner=!0),y.push(rm(O));for(y.sort(tm),_=0;_<y.length;_++)m=nm(y[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let v=t;v<i;v+=t)d=r[v],p=r[v+1],d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return aa(s,a,t,o,l,f,0),a};function $u(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let p=l,f=c-h;p<c;p+=h)d+=(o[f]-o[p])*(o[p+1]+o[f+1]),f=p;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=ed(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=ed(s,r[s],r[s+1],a);return a&&Vo(a,a.next)&&(la(a),a=a.next),a}function br(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Vo(n,n.next)&&kt(n.prev,n,n.next)!==0)n=n.next;else{if(la(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function aa(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,p,f){let v=h;do v.z===0&&(v.z=Cc(v.x,v.y,d,p,f)),v.prevZ=v.prev,v.nextZ=v.next,v=v.next;while(v!==h);v.prevZ.nextZ=null,v.prevZ=null,(function(x){let m,b,y,_,D,N,R,O,q=1;do{for(b=x,x=null,D=null,N=0;b;){for(N++,y=b,R=0,m=0;m<q&&(R++,y=y.nextZ,y);m++);for(O=q;R>0||O>0&&y;)R!==0&&(O===0||!y||b.z<=y.z)?(_=b,b=b.nextZ,R--):(_=y,y=y.nextZ,O--),D?D.nextZ=_:x=_,_.prevZ=D,D=_;b=y}D.nextZ=null,q*=2}while(N>1)})(v)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Qf(r,n,i,s):Kf(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),la(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?aa(r=$f(br(r),e,t),e,t,n,i,s,2):a===2&&em(r,e,t,n,i,s):aa(br(r),e,t,n,i,s,1);break}}function Kf(r){let e=r.prev,t=r,n=r.next;if(kt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,p=i>s?i>a?i:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=p&&v.y>=d&&v.y<=f&&Kr(i,o,s,l,a,c,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Qf(r,e,t,n){let i=r.prev,s=r,a=r.next;if(kt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,p=a.y,f=o<l?o<c?o:c:l<c?l:c,v=h<d?h<p?h:p:d<p?d:p,x=o>l?o>c?o:c:l>c?l:c,m=h>d?h>p?h:p:d>p?d:p,b=Cc(f,v,e,t,n),y=Cc(x,m,e,t,n),_=r.prevZ,D=r.nextZ;for(;_&&_.z>=b&&D&&D.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=v&&_.y<=m&&_!==i&&_!==a&&Kr(o,h,l,d,c,p,_.x,_.y)&&kt(_.prev,_,_.next)>=0||(_=_.prevZ,D.x>=f&&D.x<=x&&D.y>=v&&D.y<=m&&D!==i&&D!==a&&Kr(o,h,l,d,c,p,D.x,D.y)&&kt(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;_&&_.z>=b;){if(_.x>=f&&_.x<=x&&_.y>=v&&_.y<=m&&_!==i&&_!==a&&Kr(o,h,l,d,c,p,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;D&&D.z<=y;){if(D.x>=f&&D.x<=x&&D.y>=v&&D.y<=m&&D!==i&&D!==a&&Kr(o,h,l,d,c,p,D.x,D.y)&&kt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function $f(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Vo(i,s)&&Pd(i,n,n.next,s)&&oa(i,s)&&oa(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),la(n),la(n.next),n=r=s),n=n.next}while(n!==r);return br(n)}function em(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sm(a,o)){let l=Ld(a,o);return a=br(a,a.next),l=br(l,l.next),aa(a,e,t,n,i,s,0),void aa(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function tm(r,e){return r.x-e.x}function nm(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,p=a.x,f=a.y,v,x=1/0;o=a;do c>=o.x&&o.x>=p&&c!==o.x&&Kr(h<f?c:l,h,p,f,h<f?l:c,h,o.x,o.y)&&(v=Math.abs(h-o.y)/(c-o.x),oa(o,i)&&(v<x||v===x&&(o.x>a.x||o.x===a.x&&im(a,o)))&&(a=o,x=v)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Ld(t,r);return br(n,n.next),br(t,t.next)}function im(r,e){return kt(r.prev,r,e.prev)<0&&kt(e.next,r,r.next)<0}function Cc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function rm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Kr(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function sm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Pd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(oa(r,e)&&oa(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(kt(r.prev,r,e.prev)||kt(r,e.prev,e))||Vo(r,e)&&kt(r.prev,r,r.next)>0&&kt(e.prev,e,e.next)>0)}function kt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Vo(r,e){return r.x===e.x&&r.y===e.y}function Pd(r,e,t,n){let i=so(kt(r,e,t)),s=so(kt(r,e,n)),a=so(kt(t,n,r)),o=so(kt(t,n,e));return i!==s&&a!==o||!(i!==0||!ro(r,t,e))||!(s!==0||!ro(r,n,e))||!(a!==0||!ro(t,r,n))||!(o!==0||!ro(t,e,n))}function ro(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function so(r){return r>0?1:r<0?-1:0}function oa(r,e){return kt(r.prev,r,r.next)<0?kt(r,e,r.next)>=0&&kt(r,r.prev,e)>=0:kt(r,e,r.prev)<0||kt(r,r.next,e)<0}function Ld(r,e){let t=new Pc(r.i,r.x,r.y),n=new Pc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ed(r,e,t,n){let i=new Pc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function la(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Pc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ji=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];td(e),nd(n,e);let a=e.length;t.forEach(td);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,nd(n,t[l]);let o=Jf(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function td(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function nd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Lc=class r extends xt{constructor(e=new Bo([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:am,_,D,N,R,O,q=!1;b&&(_=b.getSpacedPoints(h),q=!0,p=!1,D=b.computeFrenetFrames(h,!1),N=new P,R=new P,O=new P),p||(m=0,f=0,v=0,x=0);let V=o.extractPoints(c),$=V.shape,le=V.holes;if(!Ji.isClockWise($)){$=$.reverse();for(let X=0,Y=le.length;X<Y;X++){let K=le[X];Ji.isClockWise(K)&&(le[X]=K.reverse())}}let H=Ji.triangulateShape($,le),ne=$;for(let X=0,Y=le.length;X<Y;X++){let K=le[X];$=$.concat(K)}function re(X,Y,K){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(Y,K)}let ye=$.length,Ne=H.length;function me(X,Y,K){let ue,ce,w,de=X.x-Y.x,J=X.y-Y.y,Q=K.x-X.x,_e=K.y-X.y,we=de*de+J*J,Ce=de*_e-J*Q;if(Math.abs(Ce)>Number.EPSILON){let Fe=Math.sqrt(we),He=Math.sqrt(Q*Q+_e*_e),Ge=Y.x-J/Fe,We=Y.y+de/Fe,et=((K.x-_e/He-Ge)*_e-(K.y+Q/He-We)*Q)/(de*_e-J*Q);ue=Ge+de*et-X.x,ce=We+J*et-X.y;let zt=ue*ue+ce*ce;if(zt<=2)return new Me(ue,ce);w=Math.sqrt(zt/2)}else{let Fe=!1;de>Number.EPSILON?Q>Number.EPSILON&&(Fe=!0):de<-Number.EPSILON?Q<-Number.EPSILON&&(Fe=!0):Math.sign(J)===Math.sign(_e)&&(Fe=!0),Fe?(ue=-J,ce=de,w=Math.sqrt(we)):(ue=de,ce=J,w=Math.sqrt(we/2))}return new Me(ue/w,ce/w)}let pe=[];for(let X=0,Y=ne.length,K=Y-1,ue=X+1;X<Y;X++,K++,ue++)K===Y&&(K=0),ue===Y&&(ue=0),pe[X]=me(ne[X],ne[K],ne[ue]);let ge=[],Z,se=pe.concat();for(let X=0,Y=le.length;X<Y;X++){let K=le[X];Z=[];for(let ue=0,ce=K.length,w=ce-1,de=ue+1;ue<ce;ue++,w++,de++)w===ce&&(w=0),de===ce&&(de=0),Z[ue]=me(K[ue],K[w],K[de]);ge.push(Z),se=se.concat(Z)}for(let X=0;X<m;X++){let Y=X/m,K=f*Math.cos(Y*Math.PI/2),ue=v*Math.sin(Y*Math.PI/2)+x;for(let ce=0,w=ne.length;ce<w;ce++){let de=re(ne[ce],pe[ce],ue);L(de.x,de.y,-K)}for(let ce=0,w=le.length;ce<w;ce++){let de=le[ce];Z=ge[ce];for(let J=0,Q=de.length;J<Q;J++){let _e=re(de[J],Z[J],ue);L(_e.x,_e.y,-K)}}}let Le=v+x;for(let X=0;X<ye;X++){let Y=p?re($[X],se[X],Le):$[X];q?(R.copy(D.normals[0]).multiplyScalar(Y.x),N.copy(D.binormals[0]).multiplyScalar(Y.y),O.copy(_[0]).add(R).add(N),L(O.x,O.y,O.z)):L(Y.x,Y.y,0)}for(let X=1;X<=h;X++)for(let Y=0;Y<ye;Y++){let K=p?re($[Y],se[Y],Le):$[Y];q?(R.copy(D.normals[X]).multiplyScalar(K.x),N.copy(D.binormals[X]).multiplyScalar(K.y),O.copy(_[X]).add(R).add(N),L(O.x,O.y,O.z)):L(K.x,K.y,d/h*X)}for(let X=m-1;X>=0;X--){let Y=X/m,K=f*Math.cos(Y*Math.PI/2),ue=v*Math.sin(Y*Math.PI/2)+x;for(let ce=0,w=ne.length;ce<w;ce++){let de=re(ne[ce],pe[ce],ue);L(de.x,de.y,d+K)}for(let ce=0,w=le.length;ce<w;ce++){let de=le[ce];Z=ge[ce];for(let J=0,Q=de.length;J<Q;J++){let _e=re(de[J],Z[J],ue);q?L(_e.x,_e.y+_[h-1].y,_[h-1].x+K):L(_e.x,_e.y,d+K)}}}function I(X,Y){let K=X.length;for(;--K>=0;){let ue=K,ce=K-1;ce<0&&(ce=X.length-1);for(let w=0,de=h+2*m;w<de;w++){let J=ye*w,Q=ye*(w+1);fe(Y+ue+J,Y+ce+J,Y+ce+Q,Y+ue+Q)}}}function L(X,Y,K){l.push(X),l.push(Y),l.push(K)}function ee(X,Y,K){k(X),k(Y),k(K);let ue=i.length/3,ce=y.generateTopUV(n,i,ue-3,ue-2,ue-1);W(ce[0]),W(ce[1]),W(ce[2])}function fe(X,Y,K,ue){k(X),k(Y),k(ue),k(Y),k(K),k(ue);let ce=i.length/3,w=y.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);W(w[0]),W(w[1]),W(w[3]),W(w[1]),W(w[2]),W(w[3])}function k(X){i.push(l[3*X+0]),i.push(l[3*X+1]),i.push(l[3*X+2])}function W(X){s.push(X.x),s.push(X.y)}(function(){let X=i.length/3;if(p){let Y=0,K=ye*Y;for(let ue=0;ue<Ne;ue++){let ce=H[ue];ee(ce[2]+K,ce[1]+K,ce[0]+K)}Y=h+2*m,K=ye*Y;for(let ue=0;ue<Ne;ue++){let ce=H[ue];ee(ce[0]+K,ce[1]+K,ce[2]+K)}}else{for(let Y=0;Y<Ne;Y++){let K=H[Y];ee(K[2],K[1],K[0])}for(let Y=0;Y<Ne;Y++){let K=H[Y];ee(K[0]+ye*h,K[1]+ye*h,K[2]+ye*h)}}n.addGroup(X,i.length/3-X,0)})(),(function(){let X=i.length/3,Y=0;I(ne,Y),Y+=ne.length;for(let K=0,ue=le.length;K<ue;K++){let ce=le[K];I(ce,Y),Y+=ce.length}n.addGroup(X,i.length/3-X,1)})()}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Do[i.type]().fromJSON(i)),new r(n,e.options)}},am={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new Me(s,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],p=e[3*i],f=e[3*i+1],v=e[3*i+2],x=e[3*s],m=e[3*s+1],b=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(p,1-v),new Me(x,1-b)]:[new Me(o,1-l),new Me(h,1-d),new Me(f,1-v),new Me(m,1-b)]}},ca=class r extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ic=class r extends Mr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fs=class r extends xt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,p=(t-e)/(i=Math.max(1,i)),f=new P,v=new Me;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let b=s+m/n*a;f.x=d*Math.cos(b),f.y=d*Math.sin(b),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/t+1)/2,v.y=(f.y/t+1)/2,h.push(v.x,v.y)}d+=p}for(let x=0;x<i;x++){let m=x*(n+1);for(let b=0;b<n;b++){let y=b+m,_=y,D=y+n+1,N=y+n+2,R=y+1;o.push(_,D,R),o.push(D,N,R)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Uc=class r extends xt{constructor(e=new Bo([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,p=h.extractPoints(t),f=p.shape,v=p.holes;Ji.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,b=v.length;m<b;m++){let y=v[m];Ji.isClockWise(y)===!0&&(v[m]=y.reverse())}let x=Ji.triangulateShape(f,v);for(let m=0,b=v.length;m<b;m++){let y=v[m];f=f.concat(y)}for(let m=0,b=f.length;m<b;m++){let y=f[m];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,b=x.length;m<b;m++){let y=x[m],_=y[0]+d,D=y[1]+d,N=y[2]+d;n.push(_,D,N),l+=3}}this.setIndex(n),this.setAttribute("position",new Ke(i,3)),this.setAttribute("normal",new Ke(s,3)),this.setAttribute("uv",new Ke(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Dc=class r extends xt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,p=new P,f=[],v=[],x=[],m=[];for(let b=0;b<=n;b++){let y=[],_=b/n,D=0;b===0&&a===0?D=.5/t:b===n&&l===Math.PI&&(D=-.5/t);for(let N=0;N<=t;N++){let R=N/t;d.x=-e*Math.cos(i+R*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(i+R*s)*Math.sin(a+_*o),v.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(R+D,1-_),y.push(c++)}h.push(y)}for(let b=0;b<n;b++)for(let y=0;y<t;y++){let _=h[b][y+1],D=h[b][y],N=h[b+1][y],R=h[b+1][y+1];(b!==0||a>0)&&f.push(_,D,R),(b!==n-1||l<Math.PI)&&f.push(D,N,R)}this.setIndex(f),this.setAttribute("position",new Ke(v,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Nc=class r extends Mr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Oc=class r extends xt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new P,d=new P,p=new P;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){let x=v/i*s,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(v/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){let x=(i+1)*f+v-1,m=(i+1)*(f-1)+v-1,b=(i+1)*(f-1)+v,y=(i+1)*f+v;a.push(x,m,y),a.push(m,b,y)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bc=class r extends xt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new P,p=new P,f=new P,v=new P,x=new P,m=new P,b=new P;for(let _=0;_<=n;++_){let D=_/n*s*Math.PI*2;y(D,s,a,e,f),y(D+.01,s,a,e,v),m.subVectors(v,f),b.addVectors(v,f),x.crossVectors(m,b),b.crossVectors(x,m),x.normalize(),b.normalize();for(let N=0;N<=i;++N){let R=N/i*Math.PI*2,O=-t*Math.cos(R),q=t*Math.sin(R);d.x=f.x+(O*b.x+q*x.x),d.y=f.y+(O*b.y+q*x.y),d.z=f.z+(O*b.z+q*x.z),l.push(d.x,d.y,d.z),p.subVectors(d,f).normalize(),c.push(p.x,p.y,p.z),h.push(_/n),h.push(N/i)}}for(let _=1;_<=n;_++)for(let D=1;D<=i;D++){let N=(i+1)*(_-1)+(D-1),R=(i+1)*_+(D-1),O=(i+1)*_+D,q=(i+1)*(_-1)+D;o.push(N,R,q),o.push(R,O,q)}function y(_,D,N,R,O){let q=Math.cos(_),V=Math.sin(_),$=N/D*_,le=Math.cos($);O.x=R*(2+le)*.5*q,O.y=R*(2+le)*V*.5,O.z=R*Math.sin($)*.5}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ms=class r extends xt{constructor(e=new Io(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Me,h=new P,d=[],p=[],f=[],v=[];function x(m){h=e.getPointAt(m/t,h);let b=a.normals[m],y=a.binormals[m];for(let _=0;_<=i;_++){let D=_/i*Math.PI*2,N=Math.sin(D),R=-Math.cos(D);l.x=R*b.x+N*y.x,l.y=R*b.y+N*y.y,l.z=R*b.z+N*y.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)x(m);x(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let b=0;b<=i;b++)c.x=m/t,c.y=b/i,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let b=1;b<=i;b++){let y=(i+1)*(m-1)+(b-1),_=(i+1)*m+(b-1),D=(i+1)*m+b,N=(i+1)*(m-1)+b;v.push(y,_,N),v.push(_,D,N)}})()})(),this.setIndex(v),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fc=class extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,s=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],p=d.start;for(let f=p,v=p+d.count;f<v;f+=3)for(let x=0;x<3;x++){let m=o.getX(f+x),b=o.getX(f+(x+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,b),id(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),id(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function id(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var eg=Object.freeze({__proto__:null,BoxGeometry:Fn,CapsuleGeometry:Ec,CircleGeometry:Tc,ConeGeometry:wc,CylinderGeometry:Oo,DodecahedronGeometry:Ac,EdgesGeometry:Rc,ExtrudeGeometry:Lc,IcosahedronGeometry:ca,LatheGeometry:No,OctahedronGeometry:Ic,PlaneGeometry:qn,PolyhedronGeometry:Mr,RingGeometry:fs,ShapeGeometry:Uc,SphereGeometry:Dc,TetrahedronGeometry:Nc,TorusGeometry:Oc,TorusKnotGeometry:Bc,TubeGeometry:ms,WireframeGeometry:Fc});var Di=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ao(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function om(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var gs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:s=e,o=2*t-n;break;case tu:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,l=2*n-t;break;case tu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,v=(n-t)/(i-t),x=v*v,m=x*v,b=-p*m+2*p*x-p*v,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*v+1,_=(-1-f)*m+(1.5+f)*x+.5*v,D=f*m-f*x;for(let N=0;N!==o;++N)s[N]=b*a[h+N]+y*a[c+N]+_*a[l+N]+D*a[d+N];return s}},Hc=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*d+a[l+p]*h;return s}},Gc=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&om(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ml,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){let v=t[h+f];if(v!==t[d+f]||v!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=lo;var pr=class extends ni{};pr.prototype.ValueTypeName="bool",pr.prototype.ValueBufferType=Array,pr.prototype.DefaultInterpolation=oo,pr.prototype.InterpolantFactoryMethodLinear=void 0,pr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ni{};kc.prototype.ValueTypeName="color";var Vc=class extends ni{};Vc.prototype.ValueTypeName="number";var Wc=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qs=class extends ni{InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion",Qs.prototype.DefaultInterpolation=lo,Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends ni{};fr.prototype.ValueTypeName="string",fr.prototype.ValueBufferType=Array,fr.prototype.DefaultInterpolation=oo,fr.prototype.InterpolantFactoryMethodLinear=void 0,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ni{};Xc.prototype.ValueTypeName="vector";var jc=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],v=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}},lm=new jc,qc=class{constructor(e){this.manager=e!==void 0?e:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var Wl=new yt,rd=new P,sd=new P,ha=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sd),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yc=class extends ha{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*as*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ua=class extends vs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ad=new yt,js=new P,Xl=new P,Zc=class extends ha{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),js.setFromMatrixPosition(e.matrixWorld),n.position.copy(js),Xl.copy(n.position),Xl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xl),n.updateMatrixWorld(),i.makeTranslation(-js.x,-js.y,-js.z),ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}},$i=class extends vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jc=class extends ha{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zo=class extends vs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var tg=new yt,ng=new yt,ig=new yt;var ys=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=od();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function od(){return(typeof performance>"u"?Date:performance).now()}var rg=new P,sg=new Bn,ag=new P,og=new P;var lg=new P,cg=new Bn,hg=new P,ug=new P;var nh="\\[\\]\\.:\\/",cm=new RegExp("["+nh+"]","g"),jl="[^"+nh+"]",hm="[^"+nh.replace("\\.","")+"]",um=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",jl)+/(WCOD+)?/.source.replace("WCOD",hm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl)+"$"),dm=["material","materials","bones","map"],Ht=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(e){let t=um.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);dm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=class{constructor(r,e,t){let n=t||Ht.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray],Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dg=new Float32Array(1);var pg=new Me;var fg=new P,mg=new P;var gg=new P;var vg=new P,yg=new yt,_g=new yt;var xg=new P,Mg=new qe,bg=new qe;var Sg=new P,Eg=new P,Tg=new P;var wg=new P,Ag=new ea;var Rg=new ri;var Cg=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var yn=null,Wo=["// Christmas Eve","const tree = new Pine();","","const light = gift.open();","await light.spiral();","","const dust = light.scatter();","const redRose = light.bloom();","","await rose.desire();","await tree.grow();"],Qe={codeEnd:4.9,lidOpen:.62,lidEnd:.96,flash:.78,flashEnd:1.12,climbStart:1.02,climbEnd:2.95,bloomStart:2.92,bloomEnd:3.55,roseIn:3.04,roseFull:3.62,roseOut:4.72,cloudFull:5.32,fillStart:5.22,fillEnd:6.82,fadeStart:7.85,fadeEnd:8.5,total:8.58},Wt=Math.PI*2,er=(r,e,t)=>r<e?e:r>t?t:r,Lt=(r,e,t)=>{let n=er((t-r)/(e-r),0,1);return n*n*(3-2*n)},fm=r=>1-Math.pow(1-r,3);function Id(r,e,t,n,i,s){s=Math.min(s,n/2,i/2),r.beginPath(),r.moveTo(e+s,t),r.arcTo(e+n,t,e+n,t+i,s),r.arcTo(e+n,t+i,e,t+i,s),r.arcTo(e,t+i,e,t,s),r.arcTo(e,t,e+n,t,s),r.closePath()}function mm(){let e=document.createElement("canvas");e.width=400,e.height=400;let t=e.getContext("2d"),n=400/2,i=400*.47;t.translate(n,n);let s=[{k:5,r0:.2,r1:1,w:.46,rot:.1,c0:[96,4,22],c1:[186,16,44],c2:[228,36,70],rim:"rgba(255,120,150,0.80)"},{k:5,r0:.18,r1:.82,w:.48,rot:.73,c0:[112,6,28],c1:[206,24,54],c2:[242,48,82],rim:"rgba(255,136,164,0.86)"},{k:5,r0:.14,r1:.64,w:.5,rot:.35,c0:[128,8,32],c1:[224,34,66],c2:[250,62,96],rim:"rgba(255,150,176,0.90)"},{k:4,r0:.1,r1:.47,w:.56,rot:.95,c0:[144,10,36],c1:[238,44,76],c2:[255,82,112],rim:"rgba(255,166,188,0.93)"},{k:4,r0:.06,r1:.31,w:.62,rot:.3,c0:[158,12,40],c1:[246,58,90],c2:[255,102,130],rim:"rgba(255,182,200,0.95)"},{k:3,r0:.02,r1:.18,w:.72,rot:.8,c0:[140,8,32],c1:[240,52,84],c2:[255,110,138],rim:"rgba(110,6,26,0.88)"}];for(let a=0;a<s.length;a++){let o=s[a],l=o.r0*i,c=o.r1*i,h=o.w*c,d=o.k;t.fillStyle="rgba(50,2,12,"+(.36+a*.05)+")",t.beginPath(),t.arc(0,0,c*.995,0,Wt),t.fill();for(let p=0;p<d;p++){t.save(),t.rotate(o.rot+p*Wt/d),t.beginPath(),t.moveTo(0,-l),t.bezierCurveTo(h*.95,-l-(c-l)*.1,h*1.1,-c+(c-l)*.34,0,-c),t.bezierCurveTo(-h*1.1,-c+(c-l)*.34,-h*.95,-l-(c-l)*.1,0,-l),t.closePath();let f=t.createLinearGradient(0,-l,0,-c);f.addColorStop(0,"rgb("+o.c0.join(",")+")"),f.addColorStop(.55,"rgb("+o.c1.join(",")+")"),f.addColorStop(1,"rgb("+o.c2.join(",")+")"),t.fillStyle=f,t.fill(),t.lineWidth=i*.016,t.strokeStyle=o.rim,t.stroke(),t.beginPath(),t.moveTo(-h*.55,-c*.78),t.quadraticCurveTo(-h*.36,-c*.62,-h*.1,-c*.6),t.lineWidth=i*.018,t.strokeStyle="rgba(255,200,210,0.30)",t.stroke(),t.restore()}}t.fillStyle="#8e0a22",t.beginPath(),t.arc(0,0,i*.085,0,Wt),t.fill(),t.strokeStyle="rgba(255,150,172,0.9)",t.lineWidth=i*.014,t.beginPath();for(let a=0;a<=40;a++){let o=a/40,l=o*Wt*1.35,c=i*(.012+.065*o),h=Math.cos(l)*c,d=Math.sin(l)*c;a===0?t.moveTo(h,d):t.lineTo(h,d)}return t.stroke(),{cv:e,SZ:400,R:i,c:n}}function gm(r,e){let{cv:t,SZ:n,R:i,c:s}=r,o=t.getContext("2d").getImageData(0,0,n,n).data,l=[],c=6;for(let d=0;d<n;d+=c)for(let p=0;p<n;p+=c){let f=(d*n+p)*4;if(o[f+3]<200)continue;let v=o[f],x=o[f+1],m=o[f+2];v+x+m<90||l.push({x:(p+Math.random()*c-s)/i,y:(d+Math.random()*c-s)/i,col:[v,x,m]})}for(let d=l.length-1;d>0;d--){let p=Math.floor(Math.random()*(d+1)),f=l[d];l[d]=l[p],l[p]=f}let h=[];for(let d=0;d<e;d++){let p=l[d%l.length];h.push({x:p.x,y:p.y,col:p.col})}return h}function vm(){let r=Math.random();return r<.52?[255,236,224]:r<.78?[255,197,224]:r<.92?[255,216,170]:[184,216,255]}function ym(r,e,t){let n=Math.min(e,t),i=(.3*Math.pow(1-r,.88)+.022)*n,s=Math.PI+r*Wt*2.55;return[e*.5+Math.cos(s)*i,t*(.815-.675*r)]}function ih(r,e,t,n,i,s){let a=Lt(0,.09,r),[o,l]=ym(r,e,t),c=n,h=i-s*.56;return[c+(o-c)*a,h+(l-h)*a]}function _m(r,e,t,n,i){let s=i?11:12.5,a=i?15:18,o=13,l=11,c=20,h=1-Lt(5,5.55,e);if(h<=0)return;let d=Math.min(330,t*.44),p=c+Wo.length*a+l*2;r.globalAlpha=h,r.fillStyle="rgba(6,11,20,0.72)",Id(r,22,22,d,p,9),r.fill(),r.strokeStyle="rgba(150,190,235,0.16)",r.lineWidth=1,r.stroke(),r.textAlign="left",r.textBaseline="top",r.font="700 "+(s+1)+"px Consolas,Menlo,monospace",r.fillStyle="#e7c98e",r.fillText("noel.js",22+o,22+l),r.font=s+"px Consolas,Menlo,monospace";let f=Wo.reduce((b,y)=>b+y.length,0),x=Math.floor(Lt(0,Qe.codeEnd,e)*f),m=null;for(let b=0;b<Wo.length;b++){let y=Wo[b],_=y.slice(0,Math.max(0,Math.min(y.length,x)));x-=y.length,_&&(r.fillStyle=y.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",r.fillText(_,22+o,22+l+c+b*a)),x<0&&!m&&(m={x:22+o+(_?r.measureText(_).width:0),y:22+l+c+b*a}),x===0&&!m&&(m={x:22+o+(_?r.measureText(_).width:0),y:22+l+c+b*a})}m&&Math.floor(e*2.2)%2===0&&(r.fillStyle="#e8f4ff",r.fillText("|",m.x,m.y)),r.globalAlpha=1}function xm(r,e,t,n,i,s,a){let o=Lt(Qe.lidOpen,Qe.lidEnd,e),l=.92+.08*Lt(0,.32,e),c=.45+.55*Lt(.28,.72,e),h=s*.2,d=t-i/2,p=n-s/2,f=r.createRadialGradient(t,n-s*.05,0,t,n-s*.05,i*2.1);f.addColorStop(0,"rgba(255,150,200,"+.42*c+")"),f.addColorStop(.45,"rgba(255,110,175,"+.16*c+")"),f.addColorStop(1,"rgba(255,110,175,0)"),r.fillStyle=f,r.beginPath(),r.arc(t,n-s*.05,i*2.1,0,Wt),r.fill();let v=r.createLinearGradient(t-i*2.2,0,t+i*2.2,0);v.addColorStop(0,"rgba(255,140,190,0)"),v.addColorStop(.5,"rgba(255,205,228,"+.62*c+")"),v.addColorStop(1,"rgba(255,140,190,0)"),r.fillStyle=v,r.fillRect(t-i*2.2,n-s*.42,i*4.4,Math.max(1.4,s*.022)),r.save(),r.translate(t,n),r.scale(l,l),r.translate(-t,-n);let x=r.createLinearGradient(d,p,d,p+s);x.addColorStop(0,"#ff9fc4"),x.addColorStop(.55,"#e96e9c"),x.addColorStop(1,"#c44e7c"),r.fillStyle=x,Id(r,d,p,i*.86,s,5),r.fill(),r.fillStyle="#b8436f",r.beginPath(),r.moveTo(d+i*.86,p),r.lineTo(d+i,p-i*.1),r.lineTo(d+i,p+s-i*.1),r.lineTo(d+i*.86,p+s),r.closePath(),r.fill();let m=r.createLinearGradient(d,0,d+i,0);if(m.addColorStop(0,"#ffd9e8"),m.addColorStop(.5,"#fff0f6"),m.addColorStop(1,"#ffd0e2"),r.fillStyle=m,r.fillRect(t-i*.055,p,i*.11,s),o>.02){let _=r.createRadialGradient(t,p,0,t,p,i*.9);_.addColorStop(0,"rgba(255,244,250,"+.9*o+")"),_.addColorStop(.45,"rgba(255,170,210,"+.5*o+")"),_.addColorStop(1,"rgba(255,140,190,0)"),r.fillStyle=_,r.beginPath(),r.arc(t,p,i*.9,0,Wt),r.fill()}r.save(),r.translate(d+i*.14,p-i*.1),r.rotate(-o*1.15);let b=r.createLinearGradient(0,-i*.16,0,i*.08);b.addColorStop(0,"#ffc6dc"),b.addColorStop(1,"#f08db4"),r.fillStyle=b,r.beginPath(),r.moveTo(-i*.14,i*.1),r.lineTo(0,0),r.lineTo(i*.86,0),r.lineTo(i*.72,i*.1),r.closePath(),r.fill(),r.fillStyle=m,r.fillRect(i*.3,0,i*.11,i*.1);let y=-i*.015;r.strokeStyle="#ffe3ee",r.lineWidth=Math.max(2,i*.045),r.fillStyle="rgba(255,214,232,0.92)",r.beginPath(),r.ellipse(i*.26,y,i*.13,i*.075,-.5,0,Wt),r.fill(),r.stroke(),r.beginPath(),r.ellipse(i*.46,y,i*.13,i*.075,.5,0,Wt),r.fill(),r.stroke(),r.fillStyle="#fff3f8",r.beginPath(),r.arc(i*.36,y,i*.045,0,Wt),r.fill(),r.restore(),r.restore()}function Mm(r,e,t,n,i,s,a,o,l,c){if(e<=0||l<=.01)return;let h=Math.max(18,Math.floor(150*e)),d=[];for(let x=0;x<=h;x++){let m=e*x/h;d.push(ih(m,n,i,s,a,o))}let p=c?.78:1,f=(x,m)=>{r.lineWidth=x*p,r.strokeStyle=m,r.beginPath();for(let b=0;b<d.length;b++)b===0?r.moveTo(d[b][0],d[b][1]):r.lineTo(d[b][0],d[b][1]);r.stroke()};r.lineCap="round",r.lineJoin="round",f(7,"rgba(255,130,185,"+.1*l+")"),f(2.6,"rgba(255,170,210,"+.42*l+")"),f(1,"rgba(255,236,246,"+.85*l+")");let v=Math.floor((c?70:140)*e);for(let x=0;x<v;x++){let m=(x+.5)/v*e,[b,y]=ih(m,n,i,s,a,o),_=x*2.17,D=.45+.55*Math.sin(t*4.2+_),N=Math.sin(_*3.1)*Math.min(n,i)*.022,R=(.8+1.7*(.5+.5*Math.sin(_)))*p;r.globalAlpha=er(l*D,0,1)*.85,r.fillStyle=x%3===0?"#ffd0e6":"#fff1f7",r.fillRect(b+N,y+Math.cos(_*1.7)*6,R,R)}r.globalAlpha=1}function bm(r,e,t,n,i,s){if(i<=.01)return;let a=s?.75:1,o=30*a,l=r.createRadialGradient(e,t,0,e,t,o);l.addColorStop(0,"rgba(255,255,255,"+.98*i+")"),l.addColorStop(.22,"rgba(255,224,240,"+.92*i+")"),l.addColorStop(.55,"rgba(255,150,200,"+.36*i+")"),l.addColorStop(1,"rgba(255,130,190,0)"),r.fillStyle=l,r.beginPath(),r.arc(e,t,o,0,Wt),r.fill(),r.globalAlpha=i*(.55+.2*Math.sin(n*9)),r.fillStyle="#ffe6f2",r.fillRect(e-o*1.5,t-.7*a,o*3,1.4*a),r.fillRect(e-.7*a,t-o*1.1,1.4*a,o*2.2),r.globalAlpha=1}function Sm(r,e,t,n,i,s){if(e<Qe.bloomStart||e>Qe.bloomEnd+.25)return;let a=s?.8:1,o=er((e-Qe.bloomStart)/(Qe.bloomEnd-Qe.bloomStart),0,1),l=Math.sin(er((e-Qe.bloomStart)/.34,0,1)*Math.PI);if(l>.01){let c=r.createRadialGradient(t,n,0,t,n,i*.22*a);c.addColorStop(0,"rgba(255,255,255,"+.72*l+")"),c.addColorStop(.32,"rgba(255,190,222,"+.26*l+")"),c.addColorStop(1,"rgba(255,140,190,0)"),r.fillStyle=c,r.beginPath(),r.arc(t,n,i*.22*a,0,Wt),r.fill()}for(let c=0;c<3;c++){let h=er(o*1.25-c*.17,0,1);if(h<=.01)continue;let d=i*(.035+.25*h)*a,p=d*.27;r.strokeStyle="rgba(255,178,214,"+(1-h)*.72+")",r.lineWidth=(2.2-c*.4)*a,r.beginPath(),r.ellipse(t,n,d,p,0,0,Wt),r.stroke()}}function Em(r,e,t,n,i){let s=Lt(Qe.roseIn,Qe.roseFull,e)*(1-Lt(Qe.roseOut,Qe.cloudFull,e));if(s<=.01)return;let a=r.createRadialGradient(t,n,0,t,n,i*2.1);a.addColorStop(0,"rgba(255,70,105,"+.3*s+")"),a.addColorStop(.5,"rgba(230,36,74,"+.14*s+")"),a.addColorStop(1,"rgba(200,20,60,0)"),r.fillStyle=a,r.beginPath(),r.arc(t,n,i*2.1,0,Wt),r.fill()}function Tm(r,e,t,n,i){let s=Lt(4.85,5.2,e)*(1-Lt(5.5,6.25,e));if(s<=.01)return;r.save(),r.translate(t*.5,n*.8),r.scale(1,.27);let a=i*.37,o=r.createRadialGradient(0,0,0,0,0,a);o.addColorStop(0,"rgba(255,205,228,"+.5*s+")"),o.addColorStop(.5,"rgba(255,140,190,"+.26*s+")"),o.addColorStop(1,"rgba(255,130,185,0)"),r.fillStyle=o,r.beginPath(),r.arc(0,0,a,0,Wt),r.fill(),r.restore()}function wm(r,e,t,n,i){let s=Lt(5.05,5.35,e)*(1-Lt(5.75,6.55,e))*.34;if(s<=.01)return;let a=t*.5,o=n*.145,l=n*.835,c=i*.29;r.lineWidth=1;for(let h=1;h<=12;h++){let d=h/12,p=o+(l-o)*d,f=c*d;r.strokeStyle="rgba(255,172,212,"+s*(.35+.65*d)+")",r.beginPath(),r.ellipse(a,p,f,f*.16,0,0,Wt),r.stroke()}}function Am(r,e,t,n,i){if(n<=.001)return;let s=(i?18:26)*(.55+.45*n),a=r.createRadialGradient(e,t,0,e,t,s*2.6);a.addColorStop(0,"rgba(255,246,214,"+.5*n+")"),a.addColorStop(.35,"rgba(255,214,150,"+.2*n+")"),a.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=a,r.beginPath(),r.arc(e,t,s*2.6,0,Wt),r.fill();let o=(c,h,d)=>{r.beginPath();for(let p=0;p<c*2;p++){let f=-Math.PI/2+p*Math.PI/c,v=p%2===0?h:d,x=e+Math.cos(f)*v,m=t+Math.sin(f)*v;p===0?r.moveTo(x,m):r.lineTo(x,m)}r.closePath()};r.fillStyle="rgba(255,228,170,"+.82*n+")",r.save(),r.translate(e,t),r.rotate(Math.PI/4),r.translate(-e,-t),o(4,s*.7,s*.12),r.fill(),r.restore();let l=r.createRadialGradient(e,t,0,e,t,s);l.addColorStop(0,"rgba(255,255,250,"+n+")"),l.addColorStop(.45,"rgba(255,238,190,"+n+")"),l.addColorStop(1,"rgba(255,206,130,"+.9*n+")"),r.fillStyle=l,o(4,s*1.16,s*.16),r.fill(),r.fillStyle="rgba(255,255,255,"+n+")",r.beginPath(),r.arc(e,t,s*.13,0,Wt),r.fill()}function Ud(r){if(yn||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=!!(r&&r.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",background:"#020309",cursor:"pointer",overflow:"hidden"});let n=document.createElement("canvas");Object.assign(n.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),t.appendChild(n),document.body.appendChild(t);let i=n.getContext("2d"),s=Math.min(window.devicePixelRatio||1,2),a=()=>{n.width=Math.max(1,Math.floor(window.innerWidth*s)),n.height=Math.max(1,Math.floor(window.innerHeight*s))};a(),window.addEventListener("resize",a);let o=e?1250:2300,l=Math.min(o,e?760:1380),c=mm(),h=gm(c,l),d=[];for(let f=0;f<o;f++){let v=Math.sqrt(Math.random()),x=Math.random()*Wt,m=f%6===0;d.push({t:v,angle:x,rim:m,rFrac:v*(m?.92+.09*Math.random():Math.sqrt(Math.random())*.9),color:vm(),size:(e?1.25:1.5)+Math.random()*(e?1.8:2.3),tw:Math.random()*Wt,twSpeed:2.2+Math.random()*2,cloudAngle:Math.random()*Wt,cloudR:Math.sqrt(Math.random()),cloudSpin:(Math.random()-.5)*1.8,burstAngle:Math.random()*Wt,burstDist:.14+.86*Math.random(),burstSpin:(Math.random()-.5)*2.6,rose:f<l?h[f]:null})}let p=[];for(let f=0;f<64;f++)p.push({x:Math.random(),y:Math.random()*.72,r:Math.random()*1.1+.3,a:Math.random()*.45+.06});yn={active:!0,start:performance.now(),stage:t,canvas:n,ctx:i,dpr:s,isMobile:e,parts:d,bgStars:p,roseTex:c,onFinish:r&&r.onFinish||null,resize:a},t.addEventListener("pointerdown",()=>Dd(),{once:!0}),rh()}function rh(){if(!yn||!yn.active)return;let r=(performance.now()-yn.start)/1e3,{ctx:e,dpr:t,isMobile:n,parts:i,bgStars:s}=yn,a=window.innerWidth,o=window.innerHeight,l=Math.min(a,o);e.setTransform(t,0,0,t,0,0);let c=e.createLinearGradient(0,0,0,o);c.addColorStop(0,"#050812"),c.addColorStop(1,"#02030a"),e.fillStyle=c,e.fillRect(0,0,a,o);let h=a*.5,d=o*.63,p=l*.155,f=p*.74,v=a*.5,x=o*.145,b=o*.835-x,y=l*.29,_=a*.5,D=o*.15,N=a*.5,R=o*.215,O=l*.148,q=a*.5,V=o*.8,$=l*.33,le=l*.085;_m(e,r,a,o,n),e.globalCompositeOperation="lighter";for(let Z=0;Z<s.length;Z++){let se=s[Z];e.globalAlpha=se.a*(.7+.3*Math.sin(r*1.8+se.x*11)),e.fillStyle="#9fb8d8",e.fillRect(se.x*a,se.y*o,se.r,se.r)}e.globalAlpha=1;let H=1-Lt(2.72,3.28,r);H>.01&&(e.save(),e.globalAlpha=H,xm(e,r,h,d,p,f,n),e.restore());let ne=er((r-Qe.climbStart)/(Qe.climbEnd-Qe.climbStart),0,1),re=r<Qe.climbStart?0:ne*ne*(3-2*ne),ye=1-.86*Lt(3,3.38,r)*(1-Lt(4.78,5.24,r)),Ne=r<Qe.climbStart?0:(1-.58*Lt(6,7.35,r))*ye;if(Mm(e,re,r,a,o,h,d,f,Ne,n),r>=Qe.flash-.06&&r<=Qe.flashEnd){let Z=Math.sin(er((r-Qe.flash)/.34,0,1)*Math.PI),se=d-f*.52,Le=e.createRadialGradient(h,se,0,h,se,p*1.5);Le.addColorStop(0,"rgba(255,255,255,"+.95*Z+")"),Le.addColorStop(.35,"rgba(255,200,228,"+.6*Z+")"),Le.addColorStop(1,"rgba(255,150,200,0)"),e.fillStyle=Le,e.beginPath(),e.arc(h,se,p*1.5,0,Wt),e.fill()}let me=0;if(r>=.9&&r<=Qe.climbEnd+.12){me=Math.min(Lt(.88,1,r),1-Lt(Qe.climbEnd-.02,Qe.climbEnd+.12,r));let[Z,se]=ih(re,a,o,h,d,f);bm(e,Z,se,r,me,n)}Sm(e,r,_,D,l,n),Em(e,r,N,R,O);let pe=Lt(Qe.roseIn,Qe.roseFull,r)*(1-Lt(Qe.roseOut,Qe.roseOut+.42,r));if(pe>.01){let Z=2*O/.94;e.save(),e.translate(N,R),e.rotate((r-Qe.roseIn)*.16),e.globalAlpha=.36*pe*(.9+.1*Math.sin(r*5.2)),e.drawImage(yn.roseTex.cv,-Z/2,-Z/2,Z,Z),e.restore(),e.globalAlpha=1}if(Tm(e,r,a,o,l),wm(e,r,a,o,l),r>=Qe.bloomStart){let Z=r>=Qe.cloudFull,se=r>=Qe.fillStart,Le=Lt(Qe.roseIn,Qe.roseFull,r),I=(r-Qe.roseIn)*.16,L=1+.025*Math.sin(r*2.9),ee=Math.cos(I),fe=Math.sin(I);for(let k=0;k<i.length;k++){let W=i[k],X=q+Math.cos(W.cloudAngle+W.cloudSpin*r)*$*W.cloudR,Y=V+Math.sin(W.cloudAngle+W.cloudSpin*r)*le*W.cloudR,K,ue,ce,w=W.color[0],de=W.color[1],J=W.color[2];if(W.rose){let _e=(W.rose.x*ee-W.rose.y*fe)*O*L,we=(W.rose.x*fe+W.rose.y*ee)*O*L,Ce=N+_e,Fe=R+we;if(r<=Qe.roseOut){K=Ce,ue=Fe;let He=Lt(Qe.bloomStart,Qe.roseIn,r);K=_+(K-_)*He,ue=D+(ue-D)*He,ce=He*(.86+.22*Math.min(1,Le)*(.5+.5*Math.sin(r*4+W.tw))),w=W.rose.col[0],de=W.rose.col[1],J=W.rose.col[2]}else{let He=Lt(Qe.roseOut,Qe.cloudFull,r),Ge=X-Ce,We=Y-Fe,et=Math.hypot(Ge,We)||1,zt=Math.sin(He*Math.PI)*l*.05;K=Ce+Ge*He-We/et*zt,ue=Fe+We*He+Ge/et*zt,ce=1;let Ze=Lt(Qe.roseOut,Qe.roseOut+.55,r);w=W.rose.col[0]+(W.color[0]-W.rose.col[0])*Ze,de=W.rose.col[1]+(W.color[1]-W.rose.col[1])*Ze,J=W.rose.col[2]+(W.color[2]-W.rose.col[2])*Ze}}else{let _e=fm(er((r-Qe.bloomStart)/1.15,0,1)),we=W.burstAngle+W.burstSpin*r,Ce=_+Math.cos(we)*W.burstDist*l*.3*_e,Fe=D+Math.sin(we)*W.burstDist*l*.22*_e-Lt(Qe.bloomStart,4.4,r)*l*.055,He=Lt(Qe.roseOut,Qe.cloudFull,r);K=Ce+(X-Ce)*He,ue=Fe+(Y-Fe)*He,ce=(1-Lt(3.4,4.42,r))*.85+He*.55;let Ge=255,We=150+26*W.burstDist,et=192+28*W.burstDist;w=Ge+(W.color[0]-Ge)*He,de=We+(W.color[1]-We)*He,J=et+(W.color[2]-et)*He}if(se){let _e=Qe.fillStart+(1-W.t)*.55,we=Lt(_e,Qe.fillEnd,r);if(we>0){let Ce=v+Math.cos(W.angle)*y*W.rFrac,Fe=x+W.t*b,He=Math.sin(we*Math.PI),Ge=W.angle+r*1.25;K+=(Ce-K)*we+Math.cos(Ge)*y*.07*He,ue+=(Fe-ue)*we-l*.035*He,ce=Math.max(ce,we),we>.82&&(ce*=.82+.18*Math.sin(r*W.twSpeed+W.tw))}}if(ce<=.012)continue;ce>1&&(ce=1);let Q=W.size*(n?.86:1)*(W.rose&&!Z?1.18:1);W.rim&&!W.rose&&(Q*=1.12),e.globalAlpha=ce,e.fillStyle="rgb("+(w|0)+","+(de|0)+","+(J|0)+")",e.fillRect(K-Q/2,ue-Q/2,Q,Q)}e.globalAlpha=1}Am(e,v,x-12,Lt(6.55,7.25,r),n),e.globalCompositeOperation="source-over";let ge=1-Lt(Qe.fadeStart,Qe.fadeEnd,r);yn.stage.style.opacity=String(ge>0?ge:0),r>=Qe.total&&Dd()}function Dd(){if(!yn||!yn.active)return;yn.active=!1;let r=yn.stage;r&&(r.style.transition="opacity .45s ease",r.style.opacity="0",r.style.pointerEvents="none",setTimeout(()=>{try{r.remove()}catch{}},480)),yn.resize&&window.removeEventListener("resize",yn.resize);let e=yn.onFinish;if(yn.onFinish=null,e)try{e()}catch{}}var Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rm=new hs(-1,1,1,-1,0,1),sh=class extends xt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},Cm=new sh,bs=class{constructor(e){this._mesh=new st(Cm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var jo=class extends li{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xs.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var da=class extends li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},qo=class extends li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jo(Xo),this.copyPass.material.blending=cd,this.clock=new ys}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}da!==void 0&&(a instanceof da?n=!0:a instanceof qo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zo=class extends li{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Nd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ss=class r extends li{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new En(s,a,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let p=new En(s,a,{type:ii});p.texture.name="UnrealBloomPass.h"+d,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new En(s,a,{type:ii});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=Nd;this.highPassUniforms=xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Me(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xo;this.copyUniforms=xs.clone(h.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ft,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qe,this.oldClearAlpha=1,this.basic=new Jt,this.fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ss.BlurDirectionX=new Me(1,0);Ss.BlurDirectionY=new Me(0,1);var Jo=class extends ds{constructor(e=null){super();let t=new Fn;t.deleteAttribute("uv");let n=new Di({side:vn}),i=new Di,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new $i(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new st(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new st(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new st(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new st(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new st(t,i);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let p=new st(t,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);let f=new st(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let v=new st(t,Es(50));v.position.set(-16.116,14.37,8.208),v.scale.set(.1,2.428,2.739),this.add(v);let x=new st(t,Es(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new st(t,Es(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let b=new st(t,Es(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);let y=new st(t,Es(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new st(t,Es(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Es(r){let e=new Jt;return e.color.setScalar(r),e}if(!window.__TREE_APP_BOOTED__){let c=function(){return n?Promise.resolve(null):new Promise(u=>{let M=indexedDB.open(t,1);M.onupgradeneeded=S=>{let E=S.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},M.onsuccess=S=>{l=S.target.result,u(l)},M.onerror=()=>u(null)})},h=function(u){if(!l)return null;let M=l.transaction("photos","readwrite"),S=Date.now()+Math.random().toString();return M.objectStore("photos").add({id:S,data:u}),S},d=function(){return n?Promise.resolve(n.photos||[]):l?new Promise(u=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=M=>u(M.target.result)}):Promise.resolve([])},p=function(u){l&&l.transaction("photos","readwrite").objectStore("photos").delete(u)},f=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},v=function(u){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:u})},x=function(){return n&&n.music?Promise.resolve(m(n.music)):l?new Promise(u=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=M=>u(M.target.result?M.target.result.data:null)}):Promise.resolve(null)},m=function(u){for(var M=u.split(","),S=M[0].match(/:(.*?);/)[1],E=atob(M[1]),C=E.length,g=new Uint8Array(C);C--;)g[C]=E.charCodeAt(C);return new Blob([g],{type:S})},he=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=nt?14e3:6e4,document.getElementById("slider-tree").value=i.particles.count,document.getElementById("slider-dust").value=i.particles.dustCount,document.getElementById("slider-snow-count").value=i.snow.count,document.getElementById("slider-snow-size").value=i.snow.sizeBase;let u=document.getElementById("input-line2");if(u.tagName==="INPUT"){let g=document.createElement("textarea");g.id="input-line2",g.className="input-glass",g.placeholder="第二行文字，可输入多行",g.setAttribute("oninput","updateTextConfig()"),u.replaceWith(g)}let M=document.getElementById("font-select");if(!M.querySelector('option[value="cyber"]')){let g=document.createElement("option");g.value="cyber",g.textContent="赛博浪漫",M.appendChild(g)}if(!document.getElementById("cyber-code")){let g=document.createElement("div");g.id="cyber-code",g.setAttribute("aria-hidden","true"),g.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(g)}let S=Ts();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=S.line1,document.getElementById("display-line2").innerText=S.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let C=document.querySelector("#mb-grab span");C&&(C.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",g=>{tr(g.target.files),g.target.value=""}),nt||(s.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},tr=function(u){Array.from(u||[]).forEach(M=>{if(!M.type.startsWith("image/"))return;let S=new FileReader;S.onload=E=>{let C=h(E.target.result);dt(E.target.result,C)},S.readAsDataURL(M)})},Pn=function(){let u=document.getElementById("photo-panel-list");if(!u)return;let M=R.filter(S=>S.type==="PHOTO");document.getElementById("photo-panel-count").textContent=M.length+" 张",u.innerHTML="",M.forEach((S,E)=>{let C=document.createElement("button");C.className="photo-list-button"+(s.focusTarget===S.mesh?" active":"");let g=document.createElement("img");g.alt="",g.src=S.source||S.roundTexture?.image?.toDataURL()||"";let A=document.createElement("span");A.textContent="回忆 "+String(E+1).padStart(2,"0"),C.append(g,A),C.addEventListener("click",()=>focusPhotoById(S.photoId)),u.appendChild(C)})},pa=function(){let u=document.getElementById("title-container"),M=!1,S=0,E=0,C=A=>{let T=u.getBoundingClientRect();M=!0,S=A.clientX-T.left,E=A.clientY-T.top,u.style.transform="none",u.style.right="auto",u.style.left=T.left+"px",u.style.top=T.top+"px"},g=A=>{if(!M)return;let T=window.innerWidth,U=window.innerHeight;u.style.left=Math.max(-30,Math.min(T-60,Math.round(A.clientX-S)))+"px",u.style.top=Math.max(0,Math.min(U-70,Math.round(A.clientY-E)))+"px"};u.addEventListener("pointerdown",A=>{try{u.setPointerCapture(A.pointerId)}catch{}C(A)}),u.addEventListener("pointermove",g),["pointerup","pointercancel","pointerleave"].forEach(A=>u.addEventListener(A,()=>{M=!1}))},Ts=function(){return{line1:"Merry Christmas",line2:nt?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},cn=function(u,M,S){let E=en.clamp((S-u)/(M-u),0,1);return E*E*(3-2*E)},Er=function(u){K.forEach(M=>{let S=M.userData.introKind==="core"?M.geometry.index?.count||M.geometry.attributes.position.count:M.userData.count;if(!S)return;let E=Math.floor(S*u);M.geometry.setDrawRange(0,M.userData.introKind==="core"?Math.floor(E/3)*3:E)})},fa=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(ke.active=!0,ke.start=performance.now(),ke.tree=0,ke.ribbon=0,ke.heart=0,ke.ground=0,ke.dust=0,ke.photos=0,ke.codeTyped=-1,ke.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(u=>({element:u,html:u.innerHTML,text:u.textContent})),ke.codeTotal=ke.codeLines.reduce((u,M)=>u+M.text.length,0),ke.line1=document.getElementById("display-line1").innerText,ke.line2=document.getElementById("display-line2").innerText,ke.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Er(0))},hi=function(){ke.active&&(ke.active=!1,ke.tree=1,ke.ribbon=1,ke.heart=1,ke.ground=1,ke.dust=1,ke.photos=1,ke.codeLines.forEach(u=>{u.element.innerHTML=u.html}),document.getElementById("display-line1").innerText=ke.line1,document.getElementById("display-line2").innerText=ke.line2,document.getElementById("display-line2").style.opacity=ke.line2Opacity,J?.userData.lidGroup&&(J.userData.lidGroup.position.y=0),J?.userData.light&&(J.userData.light.intensity=.6),Er(1))},ma=function(){if(!ke.active)return;let u=(performance.now()-ke.start)/1e3;if(u>=10){hi();return}ke.tree=cn(2.2,7,u),ke.ribbon=cn(.6,3.8,u),ke.heart=cn(6.7,7.7,u),ke.ground=cn(2.6,4.4,u),ke.dust=cn(3.8,7.8,u),ke.photos=cn(4.8,6.5,u);let M=Math.floor(cn(0,6.4,u)*ke.codeTotal);if(M!==ke.codeTyped){ke.codeTyped=M;let S=M,E=-1;ke.codeLines.forEach((g,A)=>{let T=Math.max(0,Math.min(g.text.length,S));g.element.textContent=g.text.slice(0,T),S-=T,T<g.text.length&&E<0&&(E=A)}),E<0&&(E=ke.codeLines.length-1);let C=ke.codeLines[E];if(C){let g=document.createElement("span");g.className="code-cursor",g.textContent=C.element.textContent,C.element.replaceChildren(g)}}document.getElementById("display-line1").textContent=ke.line1.slice(0,Math.floor(cn(7,8.7,u)*ke.line1.length)),document.getElementById("display-line2").textContent=ke.line2.slice(0,Math.floor(cn(8.1,9.8,u)*ke.line2.length)),J?.userData.lidGroup&&(J.userData.lidGroup.position.y=.65*cn(.2,1.1,u)*(1-cn(3.8,5.4,u))),J?.userData.light&&(J.userData.light.intensity=.6+4*cn(.4,1.4,u)*(1-cn(4.5,7,u))),Er(ke.ribbon)},ga=function(){let u=JSON.parse(localStorage.getItem("v16_text_config")),M=Ts(),S=u&&u.line1==="把回忆，"&&u.line2==="藏进一树星光。"&&(u.fontKey||"style1")==="style1"||u&&u.line1==="Merry Christmas"&&typeof u.line2=="string"&&(u.line2.includes("折成一棵粉色的树")||u.line2.includes("极光与星海")||u.line2.includes("发光的树"));u&&!S?(document.getElementById("input-line1").value=u.line1||"",document.getElementById("input-line2").value=u.line2||"",document.getElementById("font-select").value=u.fontKey||"cyber",document.getElementById("slider-fontsize").value=u.size||100,document.getElementById("color-picker").value=u.color||"#ffd5ea",Hn(u.fontKey,u.line1,u.line2,u.size,u.color)):(S&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=M.line1,document.getElementById("input-line2").value=M.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",Hn("cyber",M.line1,M.line2,100,"#e8f3ff"))},Hn=function(u,M,S,E,C){let g=o[u]||o.style1,A=document.getElementById("display-line1"),T=document.getElementById("display-line2"),U=document.getElementById("title-container"),G=Number(E)||100;if(U.classList.toggle("cyber-copy",u==="cyber"),A.innerText=M,T.innerText=S,A.style.color=C,T.style.color=C,A.style.textTransform=g.transform,T.style.textTransform=g.transform,u==="cyber"){U.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",A.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",A.style.fontSize=(nt?.37:.52)*G+"px",T.style.fontSize=(nt?.17:.185)*G+"px",A.style.letterSpacing="1px",T.style.letterSpacing=nt?"2px":"3px",A.style.lineHeight="1.15",T.style.lineHeight=nt?"1.55":"1.75",A.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop=nt?"8px":"20px",T.style.opacity=".88",A.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",T.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}U.style.fontFamily=g.font,A.style.fontFamily="inherit",T.style.fontFamily="inherit",A.style.letterSpacing=g.spacing,T.style.letterSpacing=g.spacing,A.style.textShadow=g.shadow,T.style.textShadow=g.shadow,A.style.lineHeight="1.45",T.style.lineHeight="1.45",A.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop="2px",T.style.opacity="1";let z=nt?.34:.48;A.style.fontSize=z*G+"px",T.style.fontSize=z*G+"px"},va=function(){if(!(Ce||!W.src))try{we||(we=new(window.AudioContext||window.webkitAudioContext));let u=we.createMediaElementSource(W);Ce=we.createAnalyser(),Ce.fftSize=256,Ce.smoothingTimeConstant=.78,u.connect(Ce),Ce.connect(we.destination),Fe=new Uint8Array(Ce.frequencyBinCount)}catch(u){console.warn("audio analyser unavailable",u),Ce=null}},nr=function(){va(),we&&we.state==="suspended"&&we.resume()},Zn=function(u){document.getElementById("play-btn").innerText=u?"⏸":"⏯"},pn=function(){let u=document.getElementById("gesture-hint");if(!u)return;let S={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[s.mode]||s.mode,E=typeof nt<"u"&&nt,C=window.__treeDebug&&window.__treeDebug.gestureState,g={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},A={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},T;if(s.gestureNotice&&performance.now()<s.gestureNoticeUntil)T=" · "+s.gestureNotice;else if(s.gestureLock){let z=C&&C.holdCandidate&&C.holdCandidate!==C.lockedMode&&C.holdMs>60?C.holdCandidate:null;if(z){let B=Math.min(99,Math.round(C.holdMs/Tt.switchHoldMs*100)),te=Math.max(0,(Tt.switchHoldMs-C.holdMs)/1e3);T=E?" · 🔒 保持"+g[z]+" "+B+"% → "+A[z]:" · 🔒 保持「"+g[z]+"」"+B+"%（再保持 "+te.toFixed(1)+" 秒 → "+A[z]+"）"}else{let B=s.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":s.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":s.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";T=E?s.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":s.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":s.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+S+B+" / 保持另一个手势约 1 秒直接切换"}}else s.mode==="FOCUS"?T=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":s.mode==="GALAXY"?T=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":s.mode==="SCATTER"?T=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":s.mode==="HEART"?T=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":T=E?" · 可做手势选择":" · 未锁定，可做手势选择";let U=typeof Ma=="function"?Ma():"",G="状态: "+S+T+U;u.innerText!==G&&(u.innerText=G)},Tr=function(){let u=document.getElementById("canvas-container");b=new ds;let M=document.createElement("canvas");M.width=768,M.height=768;let S=M.getContext("2d"),E=S.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),S.fillStyle=E,S.fillRect(0,0,768,768);let C=oe(17170);for(let A=0;A<8200;A++){let T=C()*768,U=C()*768,G=.012+C()*.024;S.fillStyle=C()<.54?`rgba(214,238,226,${G})`:`rgba(8,30,27,${G})`,S.fillRect(T,U,1+C()*1.6,1+C()*1.6)}let g=new _r(M);g.colorSpace=Gt,b.background=g,b.fog=new To(1982779,.00125),y=new un(42,window.innerWidth/window.innerHeight,.1,1e3),y.position.set(0,nt?1:2,nt?68:48),_=new ta({antialias:!nt,alpha:!1,powerPreference:"high-performance"}),_.setSize(window.innerWidth,window.innerHeight),_.setPixelRatio(Math.min(window.devicePixelRatio,nt?1.25:1.5)),_.toneMapping=Kc,_.toneMappingExposure=1.06,u.appendChild(_.domElement),N=new Zt,N.position.set(0,nt?-2.2:2.35,0),b.add(N)},ya=function(){let u=new us(_);b.environment=u.fromScene(new Jo,.04).texture},_a=function(){b.add(new zo(16773338,.88));let u=new $i(16763257,2.2,26);u.position.set(0,4,7),N.add(u);let M=new ua(16770227,720);M.position.set(26,36,42),M.angle=.52,M.penumbra=.55,b.add(M);let S=new ua(10999237,380);S.position.set(-28,16,22),b.add(S);let E=new Fo(16773595,.82);E.position.set(0,0,50),b.add(E)},F=function(){let u=new Zo(b,y),M=new Ss(new Me(window.innerWidth,window.innerHeight),1.5,.4,.85);M.threshold=.66,M.strength=nt?.46:.6,M.radius=.58,D=new Yo(_),D.addPass(u),D.addPass(M)},ae=function(){let u=(ct,hn=!1)=>{let tn=new _r(ct);return tn.colorSpace=Gt,tn.needsUpdate=!0,hn&&(tn.wrapS=tn.wrapT=$s),tn},M=document.createElement("canvas");M.width=128,M.height=128;let S=M.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,128,128),S.fillStyle="#880000",S.beginPath();for(let ct=-128;ct<256;ct+=32)S.moveTo(ct,0),S.lineTo(ct+32,128),S.lineTo(ct+16,128),S.lineTo(ct-16,0);S.fill(),re=u(M,!0),re.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let C=E.getContext("2d"),g=C.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.15,"rgba(255,246,220,.68)"),g.addColorStop(.42,"rgba(255,205,125,.18)"),g.addColorStop(1,"rgba(255,177,82,0)"),C.fillStyle=g,C.fillRect(0,0,256,256),ye=u(E);let A=document.createElement("canvas");A.width=128,A.height=128;let T=A.getContext("2d"),U=T.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"rgba(255,255,255,1)"),U.addColorStop(.12,"rgba(255,247,226,.95)"),U.addColorStop(.34,"rgba(255,216,140,.30)"),U.addColorStop(1,"rgba(255,188,94,0)"),T.fillStyle=U,T.fillRect(0,0,128,128),Ne=u(A);let G=(ct,hn,tn,Un,Si,Ei,Us)=>{ct.beginPath();for(let Hi=0;Hi<10;Hi++){let Rr=-Math.PI/2+Hi*Math.PI/5,Cr=Hi%2===0?Un:Si,Ds=hn+Math.cos(Rr)*Cr,Ns=tn+Math.sin(Rr)*Cr;Hi===0?ct.moveTo(Ds,Ns):ct.lineTo(Ds,Ns)}ct.closePath(),ct.fillStyle=Ei,Us&&(ct.strokeStyle=Us,ct.lineWidth=Math.max(2,Un*.045),ct.stroke()),ct.fill()},z=document.createElement("canvas");z.width=256,z.height=256;let B=z.getContext("2d");B.drawImage(E,32,32,192,192),B.save(),B.shadowColor="#ffd47c",B.shadowBlur=26,G(B,128,128,78,32,"#fff1bd","#ffd37a"),B.restore(),G(B,128,128,43,18,"#ffffff",null),me=u(z);let te=document.createElement("canvas");te.width=512,te.height=512;let j=te.getContext("2d"),ie=j.createRadialGradient(256,256,0,256,256,256);ie.addColorStop(0,"rgba(255,249,224,.96)"),ie.addColorStop(.17,"rgba(255,214,120,.52)"),ie.addColorStop(.48,"rgba(255,170,60,.13)"),ie.addColorStop(1,"rgba(255,150,40,0)"),j.fillStyle=ie,j.fillRect(0,0,512,512),j.save(),j.shadowColor="#ffce5a",j.shadowBlur=42;let Se=j.createRadialGradient(256,248,6,256,256,175);Se.addColorStop(0,"#fffbe8"),Se.addColorStop(.42,"#ffedaa"),Se.addColorStop(.74,"#f4c348"),Se.addColorStop(1,"#d3931d"),G(j,256,256,176,61,Se,"#ffe9a0"),j.restore(),j.save(),j.shadowColor="#fff6d0",j.shadowBlur=16,G(j,256,256,92,34,"rgba(255,250,226,.92)",null),j.restore(),ge=u(te);let be=document.createElement("canvas");be.width=512,be.height=128;let Te=be.getContext("2d"),Pe=Te.createLinearGradient(0,0,512,0);Pe.addColorStop(0,"rgba(255,196,96,0)"),Pe.addColorStop(.28,"rgba(255,211,126,.14)"),Pe.addColorStop(.465,"rgba(255,239,197,.86)"),Pe.addColorStop(.5,"rgba(255,255,255,1)"),Pe.addColorStop(.535,"rgba(255,239,197,.86)"),Pe.addColorStop(.72,"rgba(255,211,126,.14)"),Pe.addColorStop(1,"rgba(255,196,96,0)"),Te.fillStyle=Pe,Te.fillRect(0,58,512,12);let Be=Te.createLinearGradient(0,0,0,128);Be.addColorStop(0,"rgba(0,0,0,0)"),Be.addColorStop(.43,"rgba(0,0,0,.16)"),Be.addColorStop(.5,"rgba(0,0,0,1)"),Be.addColorStop(.57,"rgba(0,0,0,.16)"),Be.addColorStop(1,"rgba(0,0,0,0)"),Te.globalCompositeOperation="destination-in",Te.fillStyle=Be,Te.fillRect(0,0,512,128),Z=u(be);let Je=document.createElement("canvas");Je.width=256,Je.height=256;let Ue=Je.getContext("2d"),Xe=(ct,hn,tn)=>{Ue.save(),Ue.translate(128,128),Ue.strokeStyle=ct,Ue.lineWidth=hn,Ue.lineCap="round",Ue.shadowColor="#cfe9df",Ue.shadowBlur=tn;for(let Un=0;Un<6;Un++)Ue.save(),Ue.rotate(Un*Math.PI/3),Ue.beginPath(),Ue.moveTo(0,-106),Ue.lineTo(0,106),Ue.moveTo(0,-68),Ue.lineTo(-22,-88),Ue.moveTo(0,-68),Ue.lineTo(22,-88),Ue.moveTo(0,-40),Ue.lineTo(-17,-56),Ue.moveTo(0,-40),Ue.lineTo(17,-56),Ue.stroke(),Ue.restore();Ue.restore()};Xe("#b9dfd1",12,16),Xe("#ffffff",6,8),Ue.fillStyle="#ffffff",Ue.beginPath(),Ue.arc(128,128,11,0,Math.PI*2),Ue.fill(),se=u(Je);let xe=document.createElement("canvas");xe.width=256,xe.height=256;let Re=xe.getContext("2d");Re.save(),Re.shadowColor="#ffd77d",Re.shadowBlur=20;let Ve=Re.createLinearGradient(66,75,190,210);Ve.addColorStop(0,"#fff3bd"),Ve.addColorStop(.38,"#e9b954"),Ve.addColorStop(.72,"#c7892d"),Ve.addColorStop(1,"#ffe29a"),Re.strokeStyle="#ffe4a0",Re.lineWidth=13,Re.beginPath(),Re.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Re.stroke(),Re.fillStyle=Ve,Re.beginPath(),Re.moveTo(102,92),Re.bezierCurveTo(89,110,90,143,74,173),Re.quadraticCurveTo(60,185,52,185),Re.quadraticCurveTo(128,203,204,185),Re.quadraticCurveTo(196,185,182,173),Re.bezierCurveTo(166,143,167,110,154,92),Re.quadraticCurveTo(128,75,102,92),Re.closePath(),Re.fill(),Re.strokeStyle="rgba(255,244,197,.72)",Re.lineWidth=5,Re.beginPath(),Re.moveTo(88,170),Re.quadraticCurveTo(128,184,168,170),Re.stroke(),Re.restore(),Re.fillStyle="#f3bf5b",Re.beginPath(),Re.arc(128,199,13,0,Math.PI*2),Re.fill(),Le=u(xe);let lt=document.createElement("canvas");lt.width=256,lt.height=256;let Oe=lt.getContext("2d");Oe.save(),Oe.shadowColor="rgba(255,228,176,.82)",Oe.shadowBlur=20;let ot=Oe.createLinearGradient(70,45,190,225);ot.addColorStop(0,"#fffdf5"),ot.addColorStop(.38,"#fff2d6"),ot.addColorStop(.72,"#e2c285"),ot.addColorStop(1,"#a9864e"),Oe.fillStyle=ot,Oe.beginPath(),Oe.moveTo(128,26),Oe.bezierCurveTo(154,70,198,112,193,164),Oe.bezierCurveTo(188,214,159,232,128,232),Oe.bezierCurveTo(97,232,68,214,63,164),Oe.bezierCurveTo(58,112,102,70,128,26),Oe.closePath(),Oe.fill(),Oe.restore(),Oe.fillStyle="rgba(255,255,255,.48)",Oe.beginPath(),Oe.moveTo(128,43),Oe.lineTo(151,112),Oe.lineTo(128,194),Oe.lineTo(108,112),Oe.closePath(),Oe.fill(),Oe.fillStyle="rgba(255,255,255,.22)",Oe.beginPath(),Oe.moveTo(75,151),Oe.lineTo(108,112),Oe.lineTo(128,194),Oe.lineTo(83,197),Oe.closePath(),Oe.fill(),Oe.fillStyle="rgba(86,61,28,.16)",Oe.beginPath(),Oe.moveTo(181,151),Oe.lineTo(151,112),Oe.lineTo(128,194),Oe.lineTo(173,197),Oe.closePath(),Oe.fill(),Oe.strokeStyle="rgba(255,255,255,.78)",Oe.lineWidth=5,Oe.beginPath(),Oe.moveTo(128,31),Oe.bezierCurveTo(154,72,194,114,190,164),Oe.stroke(),I=u(lt);let Rt=document.createElement("canvas");Rt.width=256,Rt.height=256;let je=Rt.getContext("2d");je.save(),je.shadowColor="rgba(255,255,255,.65)",je.shadowBlur=14;let It=je.createRadialGradient(102,92,10,128,132,102);It.addColorStop(0,"#ffffff"),It.addColorStop(.28,"#f2f2f2"),It.addColorStop(.62,"#b9b9b9"),It.addColorStop(1,"#6e6e6e"),je.fillStyle=It,je.beginPath(),je.arc(128,136,94,0,Math.PI*2),je.fill(),je.restore(),je.fillStyle="rgba(255,255,255,.85)",je.beginPath(),je.ellipse(98,98,26,16,-.6,0,Math.PI*2),je.fill(),je.fillStyle="rgba(255,255,255,.3)",je.beginPath(),je.ellipse(158,178,20,11,-.5,0,Math.PI*2),je.fill(),je.fillStyle="#d8d8d8",je.fillRect(116,30,24,16),je.strokeStyle="#a8a8a8",je.lineWidth=3,je.strokeRect(116,30,24,16),je.strokeStyle="#e8e8e8",je.lineWidth=5,je.beginPath(),je.arc(128,26,10,Math.PI,Math.PI*2),je.stroke(),L=u(Rt);let Ct=document.createElement("canvas");Ct.width=256,Ct.height=256;let bt=Ct.getContext("2d");bt.save(),bt.translate(148,128),bt.shadowColor="rgba(255,220,220,.55)",bt.shadowBlur=10,bt.strokeStyle="#fdfdfd",bt.lineWidth=32,bt.lineCap="round",bt.beginPath(),bt.moveTo(0,96),bt.lineTo(0,-52),bt.arc(-44,-52,44,0,Math.PI,!0),bt.stroke(),bt.strokeStyle="#d92b1f",bt.lineWidth=32,bt.setLineDash([24,20]),bt.beginPath(),bt.moveTo(0,96),bt.lineTo(0,-52),bt.arc(-44,-52,44,0,Math.PI,!0),bt.stroke(),bt.restore(),ee=u(Ct);let $e=document.createElement("canvas");$e.width=128,$e.height=128;let Ae=$e.getContext("2d");Ae.fillStyle="#ffffff",Ae.strokeStyle="#b8b8b8",Ae.lineWidth=3,Ae.beginPath(),Ae.moveTo(64,58),Ae.bezierCurveTo(30,26,10,40,18,64),Ae.bezierCurveTo(22,82,44,84,64,62),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(64,58),Ae.bezierCurveTo(98,26,118,40,110,64),Ae.bezierCurveTo(106,82,84,84,64,62),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(58,66),Ae.lineTo(44,104),Ae.lineTo(56,100),Ae.lineTo(62,74),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(70,66),Ae.lineTo(84,104),Ae.lineTo(72,100),Ae.lineTo(66,74),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.arc(64,60,10,0,Math.PI*2),Ae.fillStyle="#f4f4f4",Ae.fill(),Ae.stroke(),pe=u($e);let at=document.createElement("canvas");at.width=512,at.height=256;let Ie=at.getContext("2d");Ie.clearRect(0,0,512,256);let Ye=oe(17171);Ie.lineCap="round",Ie.lineJoin="round",Ie.strokeStyle="#263b2b",Ie.lineWidth=7,Ie.beginPath(),Ie.moveTo(7,130),Ie.bezierCurveTo(150,116,340,142,503,127),Ie.stroke(),Ie.strokeStyle="#61734a",Ie.lineWidth=2,Ie.beginPath(),Ie.moveTo(10,126),Ie.bezierCurveTo(154,112,340,137,500,123),Ie.stroke();let Pt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let ct=.03;ct<1;ct+=.032){let hn=20+ct*455,tn=130+Math.sin(ct*4.1)*12,Un=(22+Math.pow(Math.sin(Math.PI*Math.min(1,ct*1.02)),.68)*88)*(.76+Ye()*.28);for(let Si of[-1,1]){if(Ye()<.14)continue;let Ei=Un*(.62+Ye()*.38),Us=hn+Ei*(.36+Ye()*.24),Hi=tn+Si*Ei*(.68+Ye()*.2);Ie.strokeStyle=Ye()<.5?"#314a31":"#4a5d39",Ie.lineWidth=2.1+Ye()*1.3,Ie.beginPath(),Ie.moveTo(hn,tn),Ie.quadraticCurveTo(hn+Ei*.24,tn+Si*Ei*.35,Us,Hi),Ie.stroke();for(let Rr=0;Rr<11;Rr++){let Cr=Rr/10,Ds=hn+(Us-hn)*Cr,Ns=tn+(Hi-tn)*Cr+Si*Math.sin(Cr*Math.PI)*5;for(let ll=0;ll<2;ll++){let Th=(ll?.5:-.5)+(Ye()-.5)*.36,wh=7+Ye()*15;Ie.strokeStyle=Pt[Math.min(Pt.length-1,Math.floor(Ye()*Pt.length))],Ie.globalAlpha=.72+Ye()*.25,Ie.lineWidth=1.1+Ye()*1.85,Ie.beginPath(),Ie.moveTo(Ds,Ns),Ie.lineTo(Ds+Math.cos(Th)*wh+(Ye()-.5)*3,Ns+Math.sin(Th)*wh+Si*2.5),Ie.stroke()}}Ie.globalAlpha=1}}for(let ct=0;ct<720;ct++){let hn=10+Ye()*496,tn=Math.sin(Math.PI*Math.min(1,hn/512))*.68+.28,Un=130+(Ye()-.5)*170*tn,Si=-Math.PI*.5+(Ye()-.5)*2.75,Ei=10+Ye()*20;Ie.strokeStyle=Pt[Math.floor(Ye()*Pt.length)],Ie.globalAlpha=.42+Ye()*.42,Ie.lineWidth=1.2+Ye()*2.1,Ie.beginPath(),Ie.moveTo(hn,Un),Ie.lineTo(hn+Math.cos(Si)*Ei,Un+Math.sin(Si)*Ei),Ie.stroke()}Ie.globalAlpha=1,fe=u(at);let rt=document.createElement("canvas");rt.width=512,rt.height=96;let vt=rt.getContext("2d"),Yt=vt.createLinearGradient(0,0,0,96);Yt.addColorStop(0,"#d9ccb0"),Yt.addColorStop(.14,"#f7efdc"),Yt.addColorStop(.5,"#f3ead5"),Yt.addColorStop(.86,"#f7efdc"),Yt.addColorStop(1,"#d2c3a6"),vt.fillStyle=Yt,vt.fillRect(0,0,512,96);for(let ct=16;ct<82;ct+=5)vt.fillStyle=ct%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",vt.fillRect(0,ct,512,1);vt.fillStyle="#b82e28",vt.fillRect(0,0,512,13),vt.fillRect(0,83,512,13),vt.fillStyle="#8d1f1d",vt.fillRect(0,0,512,3),vt.fillRect(0,93,512,3),vt.fillStyle="#d7aa58",vt.fillRect(0,15,512,3),vt.fillRect(0,78,512,3),vt.fillStyle="rgba(255,255,255,.28)",vt.fillRect(0,22,512,2);for(let ct=32;ct<512;ct+=64)vt.fillStyle="rgba(115,89,56,.15)",vt.fillRect(ct,20,1,56),vt.fillStyle="rgba(255,255,255,.2)",vt.fillRect(ct+2,20,1,56);k=u(rt,!0)},oe=function(u){let M=u>>>0;return()=>(M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296)},Ee=function(){return new $t({transparent:!0,depthWrite:!1,blending:ft,side:ai,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},ve=function({z:u,baseY:M,width:S,maxPeak:E,seed:C,bottomColor:g,midColor:A,topColor:T,opacity:U}){let G=oe(C),z=nt?88:148,B=S/(z-1),te=-S/2,j=[];for(let $e of[-1,1])for(let Ae=0;Ae<6;Ae++){let at=$e*S*(.075+G()*.39),Ie=Ae===0?1:Ae===1?.82:.36+G()*.34;j.push({x:at,h:E*Ie*(.76+G()*.25),w:E*(Ae<2?1.55+G()*.55:.88+G()*.5)})}j.push({x:-S*.035,h:E*.23,w:E*1.25},{x:S*.07,h:E*.19,w:E*1.05});let ie=[];for(let $e=0;$e<z;$e++){let Ae=te+$e*B,at=Math.abs(Ae)/(S*.5),Ie=E*(.065+.045*Math.min(1,at));for(let Ye of j){let Pt=Ye.h*Math.max(0,1-Math.abs(Ae-Ye.x)/Ye.w);Pt>Ie&&(Ie=Pt)}Ie*=.93+.055*Math.sin(Ae*1.17+C*.13)+.035*Math.sin(Ae*2.83+C*.07),Ie+=Math.abs(Math.sin(Ae*1.62+C))*E*.032*(.22+at),$e%3===0&&(Ie*=1.04+G()*.055),ie.push(Math.max(E*.025,Ie))}let Se=[0,.3,.62,.86,1],be=[],Te=[],Pe=[],Be=new qe,Je=new qe(g),Ue=new qe(A),Xe=new qe(T);for(let $e=0;$e<z;$e++){let Ae=te+$e*B,at=ie[$e],Ie=en.clamp((at/E-.18)/.58,0,1);for(let Ye=0;Ye<Se.length;Ye++){let Pt=Se[Ye],rt=Ye===3?Math.sin(Ae*2.1+C)*.22:Math.sin(Ae*1.13+C*.7+Ye)*.1;be.push(Ae+Math.sin(Ae*1.7+Ye)*.18,M+at*Pt+rt,u),Ye===0?Be.copy(Je):Ye===1?Be.copy(Je).lerp(Ue,.5):Ye===2?Be.copy(Ue).lerp(Xe,.18):Be.copy(Ue).lerp(Xe,.5+Ie*.38),Be.offsetHSL(0,0,(G()-.5)*.035),Te.push(Be.r,Be.g,Be.b)}}for(let $e=0;$e<z-1;$e++)for(let Ae=0;Ae<Se.length-1;Ae++){let at=$e*5+Ae,Ie=($e+1)*5+Ae,Ye=$e*5+Ae+1,Pt=($e+1)*5+Ae+1;($e+Ae)%2===0?Pe.push(at,Ie,Ye,Ie,Pt,Ye):Pe.push(at,Ie,Pt,at,Pt,Ye)}let xe=new xt;xe.setAttribute("position",new Ke(be,3)),xe.setAttribute("color",new Ke(Te,3)),xe.setIndex(Pe);let Re=xe.toNonIndexed();xe.dispose();let Ve=Re.attributes.color;for(let $e=0;$e<Ve.count;$e+=3){let Ae=.85+G()*.22;for(let at=0;at<3;at++){let Ie=($e+at)*3;Ve.array[Ie]*=Ae,Ve.array[Ie+1]*=Ae,Ve.array[Ie+2]*=Math.min(1.25,Ae*1.04)}}Ve.needsUpdate=!0;let lt=new st(Re,new Jt({vertexColors:!0,transparent:U<1,opacity:U,depthWrite:!0,toneMapped:!1,fog:!1,side:ai})),Oe=new Zt;Oe.add(lt);let ot=nt?90:210,Rt=new Float32Array(ot*3),je=new Float32Array(ot*3),It=new qe;for(let $e=0;$e<ot;$e++){let Ae=Math.floor(G()*(z-1)),at=.28+G()*.72,Ie=ie[Ae]*at,Ye=te+Ae*B+(G()-.5)*B;Rt[$e*3]=Ye,Rt[$e*3+1]=M+Ie+.25,Rt[$e*3+2]=u+.55+G()*.3,It.set(G()<.34?15398143:10274047).multiplyScalar(.58+G()*.34),je[$e*3]=It.r,je[$e*3+1]=It.g,je[$e*3+2]=It.b}let Ct=new xt;Ct.setAttribute("position",new _t(Rt,3)),Ct.setAttribute("color",new _t(je,3));let bt=new zn(Ct,new Cn({map:Ne,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Oe.add(bt),Oe},ze=function(){return new $t({depthWrite:!0,toneMapped:!1,side:ai,uniforms:{uTime:{value:0},uRippleA:{value:new Ut(0,0,9,0)},uRippleB:{value:new Ut(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},tt=function(){let u=new Zt;u.name="ReferenceWinterScene",b.add(u);let M=nt?-16:-13.65,S=Ee(),E=new st(new qn(nt?270:235,96),S);E.position.set(0,nt?26:25,-121),E.renderOrder=-8,u.add(E);let C=nt?720:1750,g=new Float32Array(C*3),A=new Float32Array(C*3),T=new qe,U=oe(771877);for(let Xe=0;Xe<C;Xe++){g[Xe*3]=(U()-.5)*240,g[Xe*3+1]=M+12+Math.pow(U(),.72)*78,g[Xe*3+2]=-112+U()*4;let xe=U();T.set(xe<.5?14477823:xe<.78?16777215:xe<.92?10469618:16770736),T.multiplyScalar(.42+U()*.55),A[Xe*3]=T.r,A[Xe*3+1]=T.g,A[Xe*3+2]=T.b}let G=new xt;G.setAttribute("position",new _t(g,3)),G.setAttribute("color",new _t(A,3));let z=new zn(G,new Cn({map:Ne,size:nt?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));z.renderOrder=-7,u.add(z);let B=ve({z:-126,baseY:M,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});u.add(B);let te=ve({z:-109,baseY:M,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});u.add(te);let j=ve({z:-89,baseY:M,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});u.add(j);let ie=new qt(new Vt({map:ye,color:3102096,transparent:!0,opacity:.22,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));ie.scale.set(300,7,1),ie.position.set(0,M+3.2,-104),ie.renderOrder=-5,u.add(ie);let Se=ze(),be=new st(new qn(320,210),Se);be.rotation.x=-Math.PI/2,be.position.set(0,M,-35),be.renderOrder=-2,u.add(be);let Te=new qt(new Vt({map:ye,color:4157365,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Te.scale.set(190,8,1),Te.position.set(0,M+2.2,-112),u.add(Te);let Pe=new Zt;Pe.visible=!1,u.add(Pe);let Be=new qt(new Vt({map:ye,color:7913471,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Be.scale.set(10,10,1),Pe.add(Be);let Je=new qt(new Vt({map:ge,color:16777215,transparent:!0,opacity:1,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Je.scale.set(4.2,4.2,1),Je.renderOrder=4,Pe.add(Je);let Ue=[];for(let Xe=0;Xe<8;Xe++){let xe=new qt(new Vt({map:Xe<2?me:ye,color:Xe<2?16770222:8043007,transparent:!0,opacity:0,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));xe.renderOrder=3,Pe.add(xe),Ue.push(xe)}return{group:u,baseY:M,auroraMaterial:S,lakeMaterial:Se,fallingStar:Pe,fallStarCore:Je,fallStarGlow:Be,fallTrail:Ue,rippleA:Se.uniforms.uRippleA.value,rippleB:Se.uniforms.uRippleB.value,lastImpactCycle:-1}},it=function(u,M){let S=_e;if(!S)return;S.auroraMaterial.uniforms.uTime.value=u,S.lakeMaterial.uniforms.uTime.value=u,S.rippleA.z<6.5&&(S.rippleA.z+=M),S.rippleB.z<6.5&&(S.rippleB.z+=M);let E=14,C=(u-.8)/E,g=Math.floor(C),A=C-g,T=.15,U=3.65,G=g>=0&&A>=T&&A<=U+.08;if(S.fallingStar.visible=G,G){let z=en.clamp((A-T)/(U-T),0,1),B=Math.pow(z,1.55),te=g%2===0?-1:1,j=te*2.8,ie=S.baseY+43,Se=-76,be=te*(nt?10.5:14),Te=S.baseY+.25,Pe=-22,Be=(Xe,xe,Re)=>{let Ve=Math.pow(xe,1.55);Xe.position.set(en.lerp(j,be,Ve),en.lerp(ie,Te,Ve*Ve),en.lerp(Se,Pe,Ve));let lt=Math.sin(Math.min(1,xe*1.15)*Math.PI);Xe.visible=Xe===S.fallStarCore||Xe===S.fallStarGlow?Xe!==S.fallStarGlow||xe<.99:xe>.015},Je=B;S.fallStarCore.position.set(en.lerp(j,be,Je),en.lerp(ie,Te,Je*Je),en.lerp(Se,Pe,Je)),S.fallStarGlow.position.copy(S.fallStarCore.position);let Ue=en.smoothstep(z,.76,1);S.fallStarCore.scale.setScalar(4.2*(1-.34*z)),S.fallStarCore.material.opacity=1-Ue*.65,S.fallStarGlow.scale.setScalar(10-2.5*z),S.fallStarGlow.material.opacity=.6*(1-Ue*.5),S.fallTrail.forEach((Xe,xe)=>{let Re=Math.max(0,B-xe*.028);Be(Xe,Re,xe);let Ve=Math.pow(Re,1.55);Xe.position.set(en.lerp(j,be,Ve),en.lerp(ie,Te,Ve*Ve),en.lerp(Se,Pe,Ve)),Xe.scale.setScalar((xe<2?2.2:4.2)-xe*.38),Xe.material.opacity=Math.max(0,.55-xe*.062)*(1-Ue*.55)})}if(g>=0&&A>=U&&S.lastImpactCycle!==g){S.lastImpactCycle=g;let z=g%2===0?-1:1,B=z*(nt?10.5:14),te=-22;g%2===0?S.rippleA.set(B,te,0,1):S.rippleB.set(B,te,0,1)}},ht=function(){let u=new Zt;u.name="WinterMemoriesBackground",b.add(u);let M=oe(20261222),S=[],E=[],C=(j,ie,Se,be,Te,Pe,Be)=>{let Je=new qt(new Vt({map:ye,color:j,transparent:!0,opacity:be,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Je.scale.set(ie,Se,1),Je.position.set(Te,Pe,Be),Je.renderOrder=-7,u.add(Je)};C(16762485,34,9,.24,0,-10.8,-22),C(15266527,20,8,.12,0,2,-58),C(16767128,14,5,.16,-14,-7,-28),C(16767128,12,4.5,.14,15,-6.5,-27);let g=nt?34:82;for(let j=0;j<g;j++){let ie=M(),Se=ie<.62,be=ie>=.62&&ie<.83,Te=ie>=.83&&ie<.94,Pe=Se?M()<.48?16758878:16765057:be?16772294:Te?13625565:16777215,Be=new qt(new Vt({map:ye,color:Pe,transparent:!0,opacity:.05+M()*.12,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Je=(M()-.5)*82,Ue=-16+M()*46,Xe=-68+M()*46,xe=1.1+Math.pow(M(),2.25)*6.4;Be.position.set(Je,Ue,Xe),Be.scale.set(xe,xe,1),Be.renderOrder=-6,u.add(Be),S.push({sprite:Be,baseX:Je,baseY:Ue,baseOpacity:Be.material.opacity,phase:M()*Math.PI*2,speed:.11+M()*.22,drift:.3+M()*.9,rise:.05+M()*.12})}let A=nt?70:220,T=new Float32Array(A*3),U=new Float32Array(A*3),G=new qe;for(let j=0;j<A;j++){T[j*3]=(M()-.5)*118,T[j*3+1]=-16+M()*48,T[j*3+2]=-76+M()*55;let ie=M();G.set(ie<.38?16777215:ie<.68?16772552:ie<.86?13757151:16761975).multiplyScalar(.58+M()*.38),U[j*3]=G.r,U[j*3+1]=G.g,U[j*3+2]=G.b}let z=new xt;z.setAttribute("position",new _t(T,3)),z.setAttribute("color",new _t(U,3));let B=new zn(z,new Cn({map:Ne,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));B.renderOrder=-6,u.add(B);let te=nt?20:58;for(let j=0;j<te;j++){let ie=M()<.18,Se=ie?.72+M()*.52:.26+M()*.56,be=new qt(new Vt({map:se,color:M()<.24?14216932:16777215,transparent:!0,opacity:ie?.25+M()*.24:.18+M()*.3,blending:_s,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Te=(M()-.5)*92,Pe=-16+M()*44,Be=-56+M()*45;be.position.set(Te,Pe,Be),be.scale.set(Se,Se,1),be.material.rotation=(M()-.5)*.9,be.renderOrder=-5,u.add(be),E.push({sprite:be,baseX:Te,phase:M()*Math.PI*2,vy:.45+M()*1.05,sway:.22+M()*.65,rot:(M()-.5)*.25,baseOpacity:be.material.opacity})}_e={group:u,bokeh:S,snowflakes:E,dots:B}},gt=function(u,M){let S=_e;!S||!S.bokeh||(S.bokeh.forEach((E,C)=>{E.sprite.position.x=E.baseX+Math.sin(u*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(u*E.speed*.63+E.phase*1.7)*.42+E.rise*((u*.12+C*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(u*(.7+E.speed)+E.phase*2.1))}),S.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*M,E.sprite.position.x=E.baseX+Math.sin(u*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*M,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(u*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},ut=function(){if(q&&(b.remove(q),q.geometry.dispose(),q.material.dispose(),q=null,$=[]),i.snow.count<=0)return;let u=new ca(i.snow.sizeBase,0),M=new Jt({color:14216703,transparent:!0,opacity:.72,blending:ft,depthWrite:!1,toneMapped:!1});q=new na(u,M,i.snow.count),q.instanceMatrix.setUsage(oi);for(let S=0;S<i.snow.count;S++){V.position.set((Math.random()-.5)*i.snow.range,Math.random()*i.snow.range,(Math.random()-.5)*i.snow.range),V.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*i.snow.sizeVar;V.scale.set(E,E,E),V.updateMatrix(),q.setMatrixAt(S,V.matrix),$.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}b.add(q)},Ot=function(u,M){let S=new qn(1,1),E=new Jt({map:Ne,transparent:!0,opacity:M?.58:.76,depthWrite:!1,blending:ft,side:ai,toneMapped:!1}),C=new na(S,E,u);C.instanceMatrix.setUsage(oi),C.frustumCulled=!1;let g={mesh:C,particles:[],isDust:M,baseOpacity:E.opacity};Y.push(g),N.add(C);let A=new qe;for(let T=0;T<u;T++){let U=new jt,G=new Mt(U,M?"DUST":"SPARK",M);G.batch=g,G.instanceIndex=T;let z=M?.024+Math.random()*.065:G.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;U.scale.setScalar(z),G.baseScale=z,U.position.copy(M?G.posScatter:G.posTree),U.quaternion.copy(y.quaternion),U.updateMatrix(),C.setMatrixAt(T,U.matrix);let B=Math.random();M?A.set(B<.36?16770489:B<.61?14151395:B<.85?16777215:16762746):G.isRim?A.set(B<.3?16765820:B<.52?16770989:B<.72?16759904:B<.89?16774358:16751697):A.set(B<.17?1523503:B<.35?2119228:B<.53?2844743:B<.69?3700561:B<.82?4950364:B<.9?6919787:B<.96?14728310:16767377),A.multiplyScalar(M?.78:G.isRim?1.08:1),C.setColorAt(T,A),g.particles.push(G),R.push(G)}C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0)},Gn=function(){let u=i.particles.treeHeight,M=i.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((B,te)=>{let j=[];for(let Ve=0;Ve<=280;Ve++){let lt=Ve/280,Oe=lt*Math.PI*2*B.turns+B.phase,ot=Math.max(.1,M*Math.pow(1-lt,.87)*B.scale);j.push(new P(Math.cos(Oe)*ot,-u/2+.62+lt*(u-1.08)+Math.sin(Oe*1.9+B.phase)*B.wave,Math.sin(Oe)*ot))}let ie=new xr(j),Se=new Jt({color:B.core,transparent:!0,opacity:B.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),be=new st(new ms(ie,380,B.width,6,!1),Se);be.userData.baseOpacity=B.coreOpacity,be.userData.introKind="core",N.add(be),K.push(be);let Te=nt?Math.floor(B.dust*.42):B.dust,Pe=new Float32Array(Te*3),Be=new Float32Array(Te*3),Je=new qe,Ue=new P;for(let Ve=0;Ve<Te;Ve++){let lt=Ve/(Te-1);ie.getPoint(en.clamp(lt+(Math.random()-.5)*.002,0,1),Ue);let Oe=te===0?.13:.1;Ue.x+=(Math.random()-.5)*Oe,Ue.y+=(Math.random()-.5)*Oe*.8,Ue.z+=(Math.random()-.5)*Oe,Pe.set([Ue.x,Ue.y,Ue.z],Ve*3);let ot=Math.random();Je.set(B.colors[ot<.52?0:ot<.84?1:2]).multiplyScalar(ot<.84?1.08:1.2),Be.set([Je.r,Je.g,Je.b],Ve*3)}let Xe=new xt;Xe.setAttribute("position",new _t(Pe,3)),Xe.setAttribute("color",new _t(Be,3));let xe=new Cn({map:Ne,size:B.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Re=new zn(Xe,xe);Re.userData.baseOpacity=.7,Re.userData.introKind="dust",Re.userData.count=Te,N.add(Re),K.push(Re)}),de=new Zt,de.position.set(0,u/2+1.45,0);let E=(B,te,j,ie,Se,be=0,Te=0)=>{let Pe=new qt(new Vt({map:B,color:te,transparent:!0,opacity:Se,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:be}));return Pe.scale.set(j,ie,1),Pe.position.z=Te,Pe.renderOrder=9,de.add(Pe),Pe},C=E(ye,10471679,11.5,11.5,.66,0,-.15),g=E(ge,16777215,5.3,5.3,1,0,.12),A=E(Z,15004415,34,6.8,.98,0,.18);E(Z,13033727,21,4.6,.88,Math.PI/2,.16),E(Z,11128063,13,3.4,.46,.72,.1),E(Z,11128063,12,3.2,.4,-.72,.1),de.userData={halo:C,star:g,flareH:A};let T=new $i(13624319,3.1,12);de.add(T),N.add(de);let U=oe(17120),G=[8378111,16747716,10466559,16765578];for(let B=1;B<=8;B++){let te=B/8,j=-u/2+3.8+te*(u-4.5),ie=4-te*1.1,Se=M*Math.pow(1-te,.86)+.18,be=B>=7?6:B>=4?8:9,Te=B*.73;for(let Pe=0;Pe<be;Pe++){let Be=Pe/be*Math.PI*2+Te+(U()-.5)*.32,Je=.88+.11*Math.sin(Be*6+B*1.7)+.065*Math.sin(Be*11-te),Ue=Se*Je*.95+.2,Xe=j-ie*(.55+.11*Math.sin(Be*3+B)),xe=U(),Re,Ve=16777215,lt,Oe=.97,ot=!1;xe<.3?(Re=Le,lt=1.42):xe<.56?(Re=se,Ve=15923455,lt=1.78,Oe=.96):xe<.78?(Re=me,Ve=16769696,lt=1.26,Oe=.98,ot=!0):xe<.94?(Re=I,Ve=G[Math.floor(U()*G.length)],lt=1.2,Oe=.96):(Re=me,Ve=16777215,lt=.72,Oe=.9,ot=!0),lt*=.9+U()*.24;let Rt=new Vt({map:Re,color:Ve,transparent:!0,opacity:Oe,blending:ot?ft:_s,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(U()-.5)*.22}),je=new qt(Rt);je.position.set(Math.cos(Be)*Ue,Xe,Math.sin(Be)*Ue),je.scale.set(lt,lt,1),je.renderOrder=3,je.userData={baseOpacity:Oe,baseY:Xe,phase:U()*Math.PI*2,baseRotation:Rt.rotation,spin:(U()-.5)*.08},N.add(je),ce.push(je)}}let z=nt?7:11;for(let B=0;B<z;B++){let te=[16777215,12574975,16770216][B%3],j=new qt(new Vt({map:me,color:te,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),ie=(B+.5)/z;j.userData={radius:(M*Math.pow(1-ie,.86)+.18)*(1.14+Math.random()*.3),height:-u/2+3.4+ie*(u-4.2),speed:(.3+Math.random()*.32)*(B%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},j.renderOrder=4,N.add(j),w.push(j)}createGiftAndGround(u)},ui=function(u){let M=-u/2-1.3;for(let[G,z,B,te]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let j=new Jt({color:te,transparent:!0,opacity:B,blending:ft,depthWrite:!1,side:ai,toneMapped:!1,fog:!1}),ie=new st(new fs(G,G+z,128),j);ie.rotation.x=-Math.PI/2,ie.position.y=M,ie.userData.baseOpacity=B,N.add(ie),ue.push(ie)}let S=(G,z,B,te,j,ie,Se)=>{let be=new qt(new Vt({map:ye,color:G,transparent:!0,opacity:te,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));be.scale.set(z,B,1),be.position.set(j,ie,Se),be.userData.baseOpacity=te,N.add(be),ue.push(be)};S(9419007,21,3.2,.32,0,M+.12,-.5),S(16769704,9,1.35,.26,.4,M+.18,.4);let E=nt?560:1650,C=new Float32Array(E*3),g=new Float32Array(E*3),A=new qe;for(let G=0;G<E;G++){let z=G%5,B=1.6+Math.pow(Math.random(),.72)*14.5,te=z/5*Math.PI*2+B*.57+(Math.random()-.5)*.62;C[G*3]=Math.cos(te)*B,C[G*3+1]=M+(Math.random()-.5)*.34+Math.sin(B*1.4)*.12,C[G*3+2]=Math.sin(te)*B;let j=Math.random();A.set(j<.48?11128063:j<.74?16777215:j<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),g[G*3]=A.r,g[G*3+1]=A.g,g[G*3+2]=A.b}let T=new xt;T.setAttribute("position",new _t(C,3)),T.setAttribute("color",new _t(g,3));let U=new zn(T,new Cn({map:Ne,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));U.userData.baseOpacity=.8,U.userData.spin=.15,N.add(U),ue.push(U),J=null},Mi=function(){let u=i.particles.treeHeight,M=i.particles.treeRadius,S=new Jt({map:fe,color:9739917,transparent:!0,alphaTest:.12,side:ai,depthWrite:!0,toneMapped:!1,fog:!1}),E=oe(17177);for(let xe=0;xe<=8;xe++){let Re=xe/8,Ve=-u/2+3.8+Re*(u-4.5),lt=4-Re*1.1,Oe=M*Math.pow(1-Re,.86)+.18,ot=xe===8?10:xe<2?18:16;for(let Rt=0;Rt<ot;Rt++){let je=Rt/ot*Math.PI*2+xe*.57+(E()-.5)*.22,It=.86+.12*Math.sin(je*6+xe*1.7)+.06*Math.sin(je*11-Re),Ct=Oe*It*(.92+E()*.12)+.34,bt=Math.max(2.15,Ct*(.48+E()*.07)),$e=new qn(Ct,bt);$e.translate(Ct/2,0,0);let Ae=new st($e,S);Ae.rotation.order="YXZ",Ae.rotation.y=-je;let at=-.075-E()*.075-(1-Re)*.03;Ae.rotation.z=at,Ae.position.set(0,Ve-lt*(.3+E()*.07),0),Ae.renderOrder=-2,Ae.userData={bough:!0,baseOpacity:.95,baseTilt:at,phase:E()*Math.PI*2},N.add(Ae),K.push(Ae)}}let C=[],g=4.6,A=.66;for(let xe=0;xe<=420;xe++){let Re=xe/420,Ve=Re*Math.PI*2*g+A,lt=Math.max(.42,M*Math.pow(1-Re,.87)*.82+.34);C.push(new P(Math.cos(Ve)*lt,-u/2+1.25+Re*(u-3.42)+Math.sin(Ve*1.85+A)*.16,Math.sin(Ve)*lt))}let T=new xr(C),U=460,G=new Float32Array((U+1)*6),z=new Float32Array((U+1)*4),B=[],te=.64;for(let xe=0;xe<=U;xe++){let Re=xe/U,Ve=T.getPoint(Re),lt=T.getTangent(Re).normalize(),Oe=new P(Ve.x,0,Ve.z).normalize(),ot=new P().crossVectors(lt,Oe);ot.lengthSq()<1e-5?ot.set(0,1,0):ot.normalize(),ot.y<0&&ot.negate();let Rt=Ve.clone().addScaledVector(Oe,.27),je=Rt.clone().addScaledVector(ot,te*.5),It=Rt.clone().addScaledVector(ot,-te*.5);if(G.set([je.x,je.y,je.z,It.x,It.y,It.z],xe*6),z.set([Re*6.2,0,Re*6.2,1],xe*4),xe<U){let Ct=xe*2;B.push(Ct,Ct+1,Ct+2,Ct+1,Ct+3,Ct+2)}}let j=new xt;j.setAttribute("position",new _t(G,3)),j.setAttribute("uv",new _t(z,2)),j.setIndex(B),j.computeVertexNormals();let ie=new st(j,new Jt({map:k,color:12103320,transparent:!0,opacity:.99,side:ai,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:_s}));ie.renderOrder=1,ie.userData={baseOpacity:.99,introKind:"core"},N.add(ie),K.push(ie),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((xe,Re)=>{let Ve=[];for(let Ie=0;Ie<=280;Ie++){let Ye=Ie/280,Pt=Ye*Math.PI*2*xe.turns+xe.phase,rt=Math.max(.12,M*Math.pow(1-Ye,.87)*xe.scale+.25);Ve.push(new P(Math.cos(Pt)*rt,-u/2+.62+Ye*(u-1.08)+Math.sin(Pt*1.9+xe.phase)*xe.wave,Math.sin(Pt)*rt))}let lt=new xr(Ve),Oe=new Jt({color:xe.core,transparent:!0,opacity:xe.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),ot=new st(new ms(lt,380,xe.width,6,!1),Oe);ot.userData.baseOpacity=xe.coreOpacity,ot.userData.introKind="core",N.add(ot),K.push(ot);let Rt=nt?Math.floor(xe.dust*.42):xe.dust,je=new Float32Array(Rt*3),It=new Float32Array(Rt*3),Ct=new qe,bt=new P;for(let Ie=0;Ie<Rt;Ie++){let Ye=Ie/(Rt-1);lt.getPoint(en.clamp(Ye+(Math.random()-.5)*.002,0,1),bt);let Pt=Re===0?.095:.08;bt.x+=(Math.random()-.5)*Pt,bt.y+=(Math.random()-.5)*Pt*.8,bt.z+=(Math.random()-.5)*Pt,je.set([bt.x,bt.y,bt.z],Ie*3);let rt=Math.random();Ct.set(xe.colors[Math.floor(rt*xe.colors.length)]).multiplyScalar(.92+Math.random()*.24),It.set([Ct.r,Ct.g,Ct.b],Ie*3)}let $e=new xt;$e.setAttribute("position",new _t(je,3)),$e.setAttribute("color",new _t(It,3));let Ae=new Cn({map:Ne,size:xe.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),at=new zn($e,Ae);at.userData.baseOpacity=.64,at.userData.introKind="dust",at.userData.count=Rt,N.add(at),K.push(at)}),de=new Zt,de.position.set(0,u/2+1.45,0);let be=(xe,Re,Ve,lt,Oe,ot=0,Rt=0)=>{let je=new qt(new Vt({map:xe,color:Re,transparent:!0,opacity:Oe,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:ot}));return je.scale.set(Ve,lt,1),je.position.z=Rt,je.renderOrder=9,de.add(je),je},Te=be(ye,16762484,7.2,7.2,.25,0,-.15),Pe=be(ge,13021563,4.5,4.5,1,0,.12),Be=be(Z,16767377,11.2,2.5,.28,0,.18);be(Z,16762997,7.6,2,.2,Math.PI/2,.16),be(Z,16766086,5.4,1.55,.12,.72,.1),be(Z,16766086,5,1.45,.1,-.72,.1),de.userData={halo:Te,star:Pe,flareH:Be};let Je=new $i(16761966,2.2,13);de.add(Je),N.add(de);let Ue=oe(17120);for(let xe=1;xe<=8;xe++){let Re=xe/8,Ve=-u/2+3.8+Re*(u-4.5),lt=4-Re*1.1,Oe=M*Math.pow(1-Re,.86)+.18,ot=xe>=7?8:xe>=4?9:10,Rt=xe*.73;for(let je=0;je<ot;je++){let It=je/ot*Math.PI*2+Rt+(Ue()-.5)*.32,Ct=.88+.11*Math.sin(It*6+xe*1.7)+.065*Math.sin(It*11-Re),bt=Oe*Ct+.4,$e=Ve-lt*(.49+.11*Math.sin(It*3+xe)),Ae=Ue(),at,Ie=16777215,Ye,Pt=.97,rt=!1;Ae<.25?(at=L,Ie=13185577,Ye=1.34):Ae<.47?(at=L,Ie=15053895,Ye=1.26):Ae<.55?(at=L,Ie=15783316,Ye=1.22):Ae<.6?(at=L,Ie=2058312,Ye=1.2):Ae<.74?(at=ee,Ye=1.48):Ae<.83?(at=Le,Ye=1.58):Ae<.92?(at=me,Ie=16765562,Ye=1.42,Pt=.98,rt=!0):Ae<.98?(at=I,Ie=16770738,Ye=1.54,Pt=.97):(at=se,Ie=16774365,Ye=1.75,Pt=.92),Ye*=1.02+Ue()*.24;let vt=new Vt({map:at,color:Ie,transparent:!0,opacity:Pt,blending:rt?ft:_s,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ue()-.5)*.22}),Yt=new qt(vt);Yt.position.set(Math.cos(It)*bt,$e,Math.sin(It)*bt),Yt.scale.set(Ye,Ye,1),Yt.renderOrder=3,Yt.userData={baseOpacity:Pt,baseY:$e,phase:Ue()*Math.PI*2,baseRotation:vt.rotation,spin:(Ue()-.5)*.08},N.add(Yt),ce.push(Yt)}}let Xe=nt?8:13;for(let xe=0;xe<Xe;xe++){let Re=[16768928,16773063,16777215][xe%3],Ve=new qt(new Vt({map:me,color:Re,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),lt=(xe+.5)/Xe;Ve.userData={radius:(M*Math.pow(1-lt,.86)+.18)*(1.04+Math.random()*.24),height:-u/2+3.4+lt*(u-4.2),speed:(.26+Math.random()*.28)*(xe%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},Ve.renderOrder=4,N.add(Ve),w.push(Ve)}Bt(u)},Bt=function(u){let M=-u/2-.55;for(let[z,B,te,j]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let ie=new Jt({color:j,transparent:!0,opacity:te,blending:ft,depthWrite:!1,side:ai,toneMapped:!1,fog:!1}),Se=new st(new fs(z,z+B,128),ie);Se.rotation.x=-Math.PI/2,Se.position.y=M,Se.userData.baseOpacity=te,N.add(Se),ue.push(Se)}let S=(z,B,te,j,ie,Se,be)=>{let Te=new qt(new Vt({map:ye,color:z,transparent:!0,opacity:j,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));Te.scale.set(B,te,1),Te.position.set(ie,Se,be),Te.userData.baseOpacity=j,N.add(Te),ue.push(Te)};S(16762228,25,4.6,.32,0,M+.15,-.8),S(16772559,11,2,.2,.2,M+.2,.3);let E=nt?480:1350,C=new Float32Array(E*3),g=new Float32Array(E*3),A=new qe;for(let z=0;z<E;z++){let B=z%5,te=1.6+Math.pow(Math.random(),.72)*13.5,j=B/5*Math.PI*2+te*.57+(Math.random()-.5)*.62;C[z*3]=Math.cos(j)*te,C[z*3+1]=M+(Math.random()-.5)*.34+Math.sin(te*1.4)*.12,C[z*3+2]=Math.sin(j)*te;let ie=Math.random();A.set(ie<.52?16769704:ie<.76?16774364:ie<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),g[z*3]=A.r,g[z*3+1]=A.g,g[z*3+2]=A.b}let T=new xt;T.setAttribute("position",new _t(C,3)),T.setAttribute("color",new _t(g,3));let U=new zn(T,new Cn({map:Ne,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));U.userData.baseOpacity=.58,U.userData.spin=.11,N.add(U),ue.push(U),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(z=>{let B=new Zt,te=M+z.s/2-.05,j=new Di({color:z.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),ie=new st(new Fn(z.s,z.s,z.s),j);B.add(ie);let Se=new Di({color:new qe(z.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),be=z.s*.155;B.add(new st(new Fn(be,z.s+.025,z.s+.025),Se)),B.add(new st(new Fn(z.s+.025,z.s+.025,be),Se));let Te=new st(new Fn(z.s+.03,z.s*.12,z.s+.03),new Di({color:new qe(z.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));Te.position.y=z.s*.44,B.add(Te);let Pe=new qt(new Vt({map:pe,color:new qe(z.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Pe.scale.set(z.s*.72,z.s*.72,1),Pe.position.y=z.s/2+z.s*.18,B.add(Pe),B.position.set(z.x,te,z.z),B.rotation.y=z.r,B.userData.baseOpacity=1,N.add(B),ue.push(B)}),J=null},Xt=function(){Ot(i.particles.count,!1),Mi(),O.parent!==N&&N.add(O)},_n=function(){Ot(i.particles.dustCount,!0)},fn=function(){let u=(g,A,T,U,G,z)=>{let B=oe(z);for(let te=0;te<U;te++){let j=B()*A,ie=B()*T,Se=3+Math.pow(B(),1.8)*Math.min(A,T)*.085,be=g.createRadialGradient(j,ie,0,j,ie,Se);be.addColorStop(0,G[Math.floor(B()*G.length)]),be.addColorStop(.34,G[Math.floor(B()*G.length)]),be.addColorStop(1,"rgba(255,255,255,0)"),g.globalAlpha=.17+B()*.48,g.fillStyle=be,g.beginPath(),g.arc(j,ie,Se,0,Math.PI*2),g.fill()}g.globalAlpha=1},M=(g,A,T,U,G)=>{let z=oe(G);for(let B=0;B<U;B++){let te=z()*A,j=z()*T,ie=.8+z()*3.4;g.fillStyle=`rgba(255,255,255,${.28+z()*.6})`,g.beginPath(),g.arc(te,j,ie,0,Math.PI*2),g.fill()}},S=(g,A,T,U,G)=>{g.fillStyle=G;for(let z=0;z<4;z++){let B=T-U*(z/4),te=U*(.46-z*.065);g.beginPath(),g.moveTo(A,B-U*.32),g.lineTo(A-te*.46,B+te*.23),g.lineTo(A+te*.46,B+te*.23),g.closePath(),g.fill()}g.fillStyle="#3a3028",g.fillRect(A-3,T-2,6,U*.15)},E=(g,A,T,U,G,z)=>{let B=116*U,te=62*U;g.fillStyle=G,g.fillRect(A-B/2,T-te,B,te),g.fillStyle="#4d2d24",g.beginPath(),g.moveTo(A-B*.58,T-te),g.lineTo(A,T-te-48*U),g.lineTo(A+B*.58,T-te),g.closePath(),g.fill(),g.fillStyle="rgba(250,252,251,.94)",g.beginPath(),g.moveTo(A-B*.59,T-te+3),g.lineTo(A,T-te-50*U),g.lineTo(A+B*.59,T-te+3),g.lineTo(A+B*.44,T-te-4),g.lineTo(A,T-te-34*U),g.lineTo(A-B*.44,T-te-4),g.closePath(),g.fill(),g.fillStyle=z,g.fillRect(A-9*U,T-te+8*U,18*U,te-8*U),g.fillRect(A-B*.42,T-te*.56,B*.84,8*U)},C=(g,A)=>{let T=document.createElement("canvas");T.width=512,T.height=384;let U=T.getContext("2d");A(U,512,384);let G=U.createRadialGradient(256,180,70,256,192,350);G.addColorStop(.5,"rgba(0,0,0,0)"),G.addColorStop(1,"rgba(8,18,16,.42)"),U.fillStyle=G,U.fillRect(0,0,512,384);let z=oe(Number(g.slice(-2))||1);for(let B=0;B<1300;B++)U.fillStyle=z()<.5?`rgba(255,255,255,${.018+z()*.035})`:`rgba(0,0,0,${.018+z()*.03})`,U.fillRect(z()*512,z()*384,1+z()*1.3,1+z()*1.3);dt(T.toDataURL("image/jpeg",.92),g)};C("memory-01",(g,A,T)=>{let U=g.createLinearGradient(0,0,0,T);U.addColorStop(0,"#29395f"),U.addColorStop(.46,"#805c65"),U.addColorStop(.65,"#e3aa7d"),U.addColorStop(1,"#e9e7df"),g.fillStyle=U,g.fillRect(0,0,A,T),g.fillStyle="#3a4055",g.beginPath(),g.moveTo(0,250),g.lineTo(85,168),g.lineTo(150,222),g.lineTo(242,146),g.lineTo(326,232),g.lineTo(414,174),g.lineTo(512,250),g.lineTo(512,310),g.lineTo(0,310),g.fill(),g.fillStyle="rgba(255,245,228,.76)",g.beginPath(),g.moveTo(242,146),g.lineTo(270,186),g.lineTo(244,199),g.lineTo(218,182),g.closePath(),g.fill(),g.beginPath(),g.moveTo(85,168),g.lineTo(112,199),g.lineTo(85,211),g.lineTo(60,194),g.closePath(),g.fill(),U=g.createLinearGradient(0,255,0,384),U.addColorStop(0,"#dce5e4"),U.addColorStop(1,"#f8f7f2"),g.fillStyle=U,g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(130,268,250,286),g.quadraticCurveTo(388,250,512,288),g.lineTo(512,384),g.lineTo(0,384),g.fill(),E(g,305,295,.68,"#6c3d2d","#d5a54d"),g.fillStyle="#ffd77f",g.fillRect(274,256,14,18),g.fillRect(324,256,14,18),S(g,64,308,126,"#263d34"),S(g,116,304,92,"#30483d"),S(g,446,305,116,"#273d35"),u(g,A,T,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),M(g,A,T,44,12)}),C("memory-02",(g,A,T)=>{let U=g.createLinearGradient(0,0,0,T);U.addColorStop(0,"#6f6045"),U.addColorStop(.5,"#c99a5e"),U.addColorStop(.72,"#e8c995"),U.addColorStop(1,"#f3e8d4"),g.fillStyle=U,g.fillRect(0,0,A,T),u(g,A,T,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let G=oe(22);for(let z=0;z<11;z++){let B=20+z*46+G()*18,te=6+G()*8;g.fillStyle="rgba(241,226,198,.88)",g.fillRect(B,86+G()*25,te,238);for(let j=0;j<5;j++)g.fillStyle="rgba(58,48,40,.46)",g.fillRect(B-2,110+G()*190,te+4,5+G()*6)}U=g.createLinearGradient(0,285,0,384),U.addColorStop(0,"rgba(246,235,213,.85)"),U.addColorStop(1,"#fbf7ed"),g.fillStyle=U,g.fillRect(0,300,A,84),M(g,A,T,36,23)}),C("memory-03",(g,A,T)=>{let U=g.createRadialGradient(252,170,16,252,180,285);U.addColorStop(0,"#315d4a"),U.addColorStop(.52,"#17382f"),U.addColorStop(1,"#081b19"),g.fillStyle=U,g.fillRect(0,0,A,T),g.strokeStyle="#1f4d36",g.lineCap="round";for(let G=0;G<20;G++)g.lineWidth=3+G*7%8,g.beginPath(),g.moveTo(G<10?-10:522,G<10?30+G*28:360-G*24),g.quadraticCurveTo(G%2?420:90,90+G%5*32,140+G*29%260,160+G*17%150),g.stroke();u(g,A,T,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),U=g.createRadialGradient(226,152,10,262,184,110),U.addColorStop(0,"#ffab91"),U.addColorStop(.26,"#e24332"),U.addColorStop(.72,"#a91f20"),U.addColorStop(1,"#5e1118"),g.fillStyle=U,g.beginPath(),g.arc(256,188,92,0,Math.PI*2),g.fill(),g.fillStyle="rgba(255,255,255,.38)",g.beginPath(),g.ellipse(222,149,29,15,-.55,0,Math.PI*2),g.fill(),g.fillStyle="#d8a64d",g.fillRect(237,82,38,24),g.fillStyle="#f4d58c",g.fillRect(244,76,24,8),M(g,A,T,28,32)}),C("memory-04",(g,A,T)=>{let U=g.createLinearGradient(0,0,0,T);U.addColorStop(0,"#ab3d31"),U.addColorStop(.5,"#7e2023"),U.addColorStop(1,"#2c0b10"),g.fillStyle=U,g.fillRect(0,0,A,T),u(g,A,T,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),g.save(),g.translate(256,214),g.rotate(-.07),g.fillStyle="#c9342b",g.fillRect(-124,-86,248,172),g.fillStyle="#e54a35",g.fillRect(-124,-86,248,18),g.fillStyle="#f3e4c5",g.fillRect(-18,-88,36,176),g.fillRect(-126,-10,252,34),g.fillStyle="#d9ad58",g.fillRect(-8,-88,5,176),g.fillRect(-126,-3,252,5),g.strokeStyle="#f3e4c5",g.lineWidth=18,g.lineCap="round",g.beginPath(),g.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),g.stroke(),g.beginPath(),g.ellipse(38,-103,31,22,.38,0,Math.PI*2),g.stroke(),g.restore(),M(g,A,T,18,42)}),C("memory-05",(g,A,T)=>{let U=g.createLinearGradient(0,0,0,T);U.addColorStop(0,"#6d8390"),U.addColorStop(.56,"#b8c8ca"),U.addColorStop(1,"#f2f3ef"),g.fillStyle=U,g.fillRect(0,0,A,T),g.fillStyle="#eef2ef",g.beginPath(),g.moveTo(0,256),g.quadraticCurveTo(130,232,260,254),g.quadraticCurveTo(384,224,512,252),g.lineTo(512,384),g.lineTo(0,384),g.fill(),S(g,58,278,138,"#2a443b"),S(g,112,280,102,"#355045"),S(g,462,278,134,"#2c443d"),S(g,410,282,92,"#3c554b"),E(g,260,278,1,"#744938","#a8362d"),g.fillStyle="#ffd982",g.fillRect(220,234,24,25),g.fillRect(284,234,24,25),g.fillStyle="#f5efe0",g.fillRect(246,252,28,26),M(g,A,T,92,51)}),C("memory-06",(g,A,T)=>{let U=g.createLinearGradient(0,0,0,T);U.addColorStop(0,"#334962"),U.addColorStop(.45,"#b98167"),U.addColorStop(.68,"#edc391"),U.addColorStop(1,"#f0e9da"),g.fillStyle=U,g.fillRect(0,0,A,T),g.fillStyle="#364255",g.beginPath(),g.moveTo(0,238),g.lineTo(112,170),g.lineTo(208,226),g.lineTo(318,154),g.lineTo(400,222),g.lineTo(512,180),g.lineTo(512,296),g.lineTo(0,296),g.fill(),g.fillStyle="rgba(248,245,236,.84)",g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(120,260,260,286),g.quadraticCurveTo(400,260,512,290),g.lineTo(512,384),g.lineTo(0,384),g.fill(),E(g,142,306,1.08,"#a53c2d","#f1dec0"),g.fillStyle="#ffd884",g.fillRect(98,266,25,23),g.fillRect(164,266,25,23);for(let G=292;G<500;G+=38)g.fillStyle="#6f5543",g.fillRect(G,280,5,60),g.fillRect(G,290,38,5);S(g,458,312,120,"#293e37"),u(g,A,T,12,["rgba(255,221,153,.7)"],61),M(g,A,T,30,62)}),C("memory-07",(g,A,T)=>{let U=g.createRadialGradient(256,180,20,256,190,290);U.addColorStop(0,"#2d5b45"),U.addColorStop(.65,"#14372e"),U.addColorStop(1,"#061715"),g.fillStyle=U,g.fillRect(0,0,A,T),u(g,A,T,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let G=oe(72);for(let z=0;z<22;z++)g.save(),g.translate(40+G()*432,50+G()*280),g.rotate(G()*Math.PI*2),g.fillStyle=z%3?"#235b3d":"#37744d",g.beginPath(),g.ellipse(0,0,34+G()*16,11+G()*7,0,0,Math.PI*2),g.fill(),g.strokeStyle="rgba(170,203,156,.34)",g.lineWidth=2,g.beginPath(),g.moveTo(-24,0),g.lineTo(24,0),g.stroke(),g.restore();for(let z=0;z<36;z++){let B=48+G()*416,te=55+G()*270,j=7+G()*9,ie=g.createRadialGradient(B-3,te-4,1,B,te,j);ie.addColorStop(0,"#ff9c82"),ie.addColorStop(.35,"#d93932"),ie.addColorStop(1,"#76171d"),g.fillStyle=ie,g.beginPath(),g.arc(B,te,j,0,Math.PI*2),g.fill()}M(g,A,T,42,73)}),C("memory-08",(g,A,T)=>{let U=g.createLinearGradient(0,0,0,T);U.addColorStop(0,"#1f4840"),U.addColorStop(.55,"#163a35"),U.addColorStop(1,"#0c2524"),g.fillStyle=U,g.fillRect(0,0,A,T),u(g,A,T,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),g.fillStyle="rgba(13,41,34,.8)";for(let z=0;z<6;z++){let B=250+z*21;g.beginPath(),g.moveTo(256,B-225),g.lineTo(256-(38+z*27),B),g.lineTo(256+(38+z*27),B),g.closePath(),g.fill()}let G=oe(82);for(let z=0;z<48;z++){let B=256+(G()-.5)*(90+G()*90),te=100+G()*210,j=2+G()*7,ie=g.createRadialGradient(B,te,0,B,te,j);ie.addColorStop(0,"rgba(255,250,220,.95)"),ie.addColorStop(.35,"rgba(255,211,115,.62)"),ie.addColorStop(1,"rgba(255,180,80,0)"),g.fillStyle=ie,g.beginPath(),g.arc(B,te,j,0,Math.PI*2),g.fill()}M(g,A,T,34,83)})},dt=function(u,M){let S=new Image;S.decoding="async",S.onload=()=>{try{let C=S.naturalWidth||S.width||1,g=S.naturalHeight||S.height||1,A=Math.min(1,1024/Math.max(C,g)),T=Math.max(2,Math.round(C*A)),U=Math.max(2,Math.round(g*A)),G=document.createElement("canvas");G.width=T,G.height=U;let z=G.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});z.imageSmoothingEnabled=!0,z.imageSmoothingQuality="high",z.fillStyle="#000",z.fillRect(0,0,T,U),z.drawImage(S,0,0,T,U);let B=new _r(G);B.colorSpace=Gt,B.magFilter=On,B.minFilter=is,B.generateMipmaps=!0,B.anisotropy=Math.min(8,_&&_.capabilities?_.capabilities.getMaxAnisotropy():1),B.needsUpdate=!0,Ni(B,M,{width:T,height:U},u)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let C=new Rn(S);C.colorSpace=Gt,C.needsUpdate=!0,Ni(C,M,S,u)}},S.onerror=()=>console.warn("photo decode failed",M),S.src=u},wt=function(u){let M=document.createElement("canvas");M.width=384,M.height=384;let S=M.getContext("2d"),E=u.naturalWidth||u.width,C=u.naturalHeight||u.height,g=Math.min(E,C),A=(E-g)/2,T=(C-g)/2;S.beginPath(),S.arc(192,192,190,0,Math.PI*2),S.clip(),S.drawImage(u,A,T,g,g,0,0,384,384);let U=new _r(M);return U.colorSpace=Gt,U.anisotropy=Math.min(8,_.capabilities.getMaxAnisotropy()),U},Ni=function(u,M,S,E){let C=S.width/S.height,g=4.9,A=4.9;C>1?A=g/C:g=A*C;let T=new Zt,U=new Zt,G=new Zt,z=(te,j,ie,Se,be,Te)=>{let Pe=new Zt,Be=te+ie*2,Je=j+ie+Se,Ue=new st(new qn(Be,Je),new Jt({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ue.position.set(.055,-.06,-.03),Pe.add(Ue);let Xe=new st(new qn(Be,Je),new Jt({color:12827819,toneMapped:!1,side:ai}));Pe.add(Xe);let xe=new st(new qn(te,j),new Jt({map:u,color:14209733,toneMapped:!1,side:ai}));xe.position.set(0,(Se-ie)/2,.02),Pe.add(xe);let Re=new qt(new Vt({map:ye,color:be,transparent:!0,opacity:Te,blending:ft,depthWrite:!1}));return Re.scale.set(Be*2.3,Je*2.3,1),Re.position.z=-.12,Pe.add(Re),Pe};U.add(z(g*.78,A*.78,g*.045,A*.2,16770749,.05)),G.add(z(g,A,g*.075,A*.22,16769966,.07)),G.visible=!1,T.add(U,G),T.userData={circle:U,focus:G,tilt:(Math.random()-.5)*.17},T.scale.setScalar(.9),O.add(T);let B=new Mt(T,"PHOTO",!1);B.photoId=M,B.texture=u,B.source=E,T.position.copy(B.posTree),R.push(B),Pn()},ws=function(){Y.forEach(u=>{N.remove(u.mesh),u.mesh.geometry.dispose(),u.mesh.material.dispose()}),Y=[],K.forEach(u=>{N.remove(u),u.geometry.dispose(),u.material.dispose()}),K=[],ue.forEach(u=>{N.remove(u),u.traverse?u.traverse(M=>{M.geometry?.dispose(),M.material?.dispose()}):(u.geometry?.dispose(),u.material?.dispose())}),ue=[],ce.forEach(u=>{N.remove(u),u.material?.dispose()}),ce=[],w.forEach(u=>{N.remove(u),u.material?.dispose()}),w=[],de&&(N.remove(de),de.traverse(u=>{u.material&&u.material.dispose()}),de=null),J&&(N.remove(J),J.traverse(u=>{u.geometry?.dispose(),u.material?.dispose()}),J=null),R=R.filter(u=>u.type==="PHOTO")},Ma=function(){if(Ln==="live"){if(an==="loading")return" · "+(Jn||"手势模型加载中…");if(an==="error")return" · 手势模型加载失败：点『重试』"}switch(Ln){case"live":return s.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},kn=function(u,M){Ln=u,window.CAM_STATE=u;let S=document.getElementById("cam-status");if(S){S.classList.toggle("active",u==="live");let A=u==="live"?"#00ff00":u==="requesting"?"#ffcc00":"#ff3333";S.style.background=A,S.style.boxShadow="0 0 6px "+A}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},C=document.getElementById("cam-msg");if(C){let A=M?(E[u]||u)+" · "+M:E[u]||u;an==="loading"?A+=" · "+(Jn||"模型加载中"):an==="error"?A+=" · 手势模型失败":an==="ready"&&u==="live"&&(A+=" · 手势就绪"),C.innerText=A}let g=document.getElementById("cam-retry");g&&g.classList.toggle("show",u!=="live"&&u!=="requesting"||an==="error"),pn(),wr()},wr=function(){let u=document.getElementById("gesture-start");if(!u)return;let M=Ln!=="live"||an==="error"||an==="idle";u.classList.toggle("show",M),Ln!=="live"?u.innerText="✋ 开启手势识别":an==="error"&&(u.innerText="⟳ 重试手势模型")},Kt=function(){try{return JSON.parse(localStorage.getItem(ba)||"null")||{}}catch{return{}}},Kn=function(u){try{localStorage.setItem(ba,JSON.stringify(Object.assign(Kt(),u)))}catch{}},Fi=function(u,M,S){let E=S&&S[M],C=E?u.findIndex(g=>g.key===E):-1;return C<=0?u.slice():[u[C],...u.slice(0,C),...u.slice(C+1)]},An=function(u,M,S){let E=null,C=new Promise((g,A)=>{E=setTimeout(()=>A(new Error((S||"操作")+"超时")),M)});return Promise.race([u,C]).finally(()=>{E&&clearTimeout(E)})},di=function(u){Jn=u||"",an==="loading"&&(kn(Ln,""),pn())},rr=function(u,M){an=u,xa=M||"",window.MODEL_STATE=u,kn(Ln,"")},Od=function(){let u=document.getElementById("webcam-canvas"),M=u.getContext("2d",{willReadFrequently:!0});function S(){ne.readyState>=2&&M.drawImage(ne,0,0,u.width,u.height),requestAnimationFrame(S)}S()},lh=function(u,M,S){let E=u.x-M.x,C=u.y-M.y,g=(u.z||0)-(M.z||0),A=S.x-M.x,T=S.y-M.y,U=(S.z||0)-(M.z||0),G=Math.hypot(E,C,g)||1e-6,z=Math.hypot(A,T,U)||1e-6,B=(E*A+C*T+g*U)/(G*z);return Math.acos(Math.max(-1,Math.min(1,B)))*180/Math.PI},Fd=function(u){if(typeof u=="string")return u;let M=Array.isArray(u)?u[0]:u;return String(M&&(M.name||M.categoryName||M.label||M.displayName)||"")},il=function(u,M,S){if(!u||u.length<21)return M!=null&&(tl[M]=null),null;let E=(rt,vt)=>Math.hypot(rt.x-vt.x,rt.y-vt.y,(rt.z||0)-(vt.z||0)),C=E(u[0],u[9]),g=E(u[5],u[17]),A=Math.max(C,g*.9,1e-4),T=Bd.map(rt=>{let vt=lh(u[rt.tip],u[rt.pip],u[rt.mcp]),Yt=E(u[rt.tip],u[rt.mcp])/A,ct=E(u[rt.tip],u[0])/Math.max(E(u[rt.pip],u[0]),1e-4),hn=nl((vt-60)/105),tn=nl((Yt-.4)/.85),Un=nl((ct-.95)/.55);return .5*hn+.3*tn+.2*Un}),U=T;if(M!=null){let rt=tl[M];rt&&(U=T.map((vt,Yt)=>rt[Yt]*.4+vt*.6)),tl[M]=U}let G=U.reduce((rt,vt)=>rt+vt,0)/U.length,z=U.filter(rt=>rt<Tt.foldedFinger).length,B=U.filter(rt=>rt>Tt.openFinger).length,te=E(u[4],u[8])/A,j=lh(u[4],u[3],u[2]),ie=E(u[4],u[5])/A,Se=Math.min(E(u[4],u[7]),E(u[8],u[3]),E(u[4],u[8]))/A,be=[4,8,12,16,20],Te=0,Pe=0,Be=0;for(let rt of be)Te+=u[rt].x,Pe+=u[rt].y,Be+=u[rt].z||0;Te/=5,Pe/=5,Be/=5;let Je=0,Ue=0,Xe=0;for(let rt=0;rt<5;rt++){let vt=u[be[rt]];Je+=Math.hypot(vt.x-Te,vt.y-Pe,(vt.z||0)-Be),Ue+=E(vt,u[0]);for(let Yt=rt+1;Yt<5;Yt++)Xe=Math.max(Xe,E(vt,u[be[Yt]]))}let xe=Je/5/A,Re=Ue/5/A,Ve=Xe/A,lt=xe<=Tt.fivePinchMaxSpread&&Ve<=Tt.fivePinchMaxPair&&Re>=Tt.fivePinchMinReach,Oe=u[5].x-u[0].x,ot=u[5].y-u[0].y,Rt=u[17].x-u[0].x,je=u[17].y-u[0].y,It=(Oe*je-ot*Rt)/Math.max(1e-6,Math.hypot(Oe,ot)*Math.hypot(Rt,je)),Ct=Fd(S),bt=Ct==="Right"&&It>Tt.palmFacingMin||Ct==="Left"&&It<-Tt.palmFacingMin,$e=!lt&&U[0]>.5&&U[1]<.68&&U[2]<.25&&U[3]<.3&&Se<.72&&te<.95,Ae=U.filter(rt=>rt>.78).length,at=j>Tt.thumbUpMinAngle&&ie>Tt.thumbUpMinReach,Ie=z>=3&&Ae===0&&U[0]<Tt.fistIndexMax&&!$e&&!lt&&!at&&Re<Tt.fistMaxReach,Ye=Ie&&z>=4&&G<.3,Pt=B>=3&&G>Tt.openAverage;return{fist:Ie,fistStrong:Ye,fivePinch:lt,thumbUp:at,open:Pt,palmFacing:bt,palmSin:It,handedness:Ct,tipSpread:xe,tipReach:Re,tipMaxPair:Ve,pinch:te<Tt.pinchStartRatio,fingerHeart:$e,pinchRatio:te,tipNear:Se,thumbAngle:j,thumbReach:ie,extension:U,extensions:U,curls:U,average:G}},ch=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Ls=function(u){u.fistFrames=0,u.openFrames=0,u.pinchFrames=0,u.pinchReleaseFrames=0,u.pinchLatched=!1,u.heartFrames=0,u.galaxyFrames=0,u.lostFrames=0,u.holdCandidate=null,u.holdMs=0,u.lastT=0},hh=function(u){if(!u||!u.extension)return!1;let M=u.extension;return M[0]>Tt.fistIndexMax&&M[1]<Qn.otherFolded&&M[2]<Qn.otherFolded&&M[3]<Qn.otherFolded&&u.pinchRatio>Qn.notPinching},uh=function(u,M){return s.mode!=="GALAXY"||s.dragging?!1:[u,M].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Tt.pinchEndRatio).length===1},rl=function(){let u=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[u(),u()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},zd=function(u){let M=rl();u.slots=M.slots,u.lastTrigger=-1e9,u.lastDirection=null,u.movingSlot=-1,u.poseActive=!1},Hd=function(u){return(u[0].x+u[5].x+u[9].x+u[13].x+u[17].x)/5},Gd=function(u){return(u[0].y+u[5].y+u[9].y+u[13].y+u[17].y)/5},sl=function(u,M){return!!u&&!!M&&M.length>=21&&!!u.open&&!!u.palmFacing&&!u.fivePinch&&!(typeof u.pinchRatio=="number"&&u.pinchRatio<Tt.pinchEndRatio)},dh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},ph=function(u){u.active=!1,u.lastX=[null,null],u.lastY=[null,null],u.driver=-1,u.cands=[],u.moved=!1,u.lastMoveAt=-1e9},fh=function(u,M,S,E,C,g){let A=!!M!=!!S,T=[];if(s.mode==="GALAXY"&&!s.dragging&&A&&(sl(M,E)&&T.push(0),sl(S,C)&&T.push(1)),!T.length)return ph(u),!1;let U=[null,null],G=[null,null];for(let Pe of T){let Be=Pe===0?E:C;U[Pe]=Hd(Be),G[Pe]=Gd(Be)}if(!(u.active&&u.cands.length===T.length&&u.cands.every((Pe,Be)=>Pe===T[Be])))return u.active=!0,u.cands=T.slice(),u.lastX=U.slice(),u.lastY=G.slice(),u.driver=T.length===1?T[0]:-1,u.moved=!1,!1;let B=T[0],te=U[B]-u.lastX[B],j=G[B]-u.lastY[B];if(u.moved=!1,Math.hypot(te,j)<pi.startDelta)return!1;if(Math.abs(te)>pi.maxStep||Math.abs(j)>pi.maxStep)return u.lastX=U.slice(),u.lastY=G.slice(),u.driver=-1,!1;u.lastX=U.slice(),u.lastY=G.slice(),u.driver=B;let ie=Number.isFinite(s.camX)?s.camX:0,Se=Number.isFinite(s.camY)?s.camY:0,be=Math.max(-pi.maxOffset,Math.min(pi.maxOffset,ie+te*pi.gain)),Te=Math.max(-pi.maxOffset,Math.min(pi.maxOffset,Se+j*pi.gain));return s.camX=be,s.camY=Te,u.moved=be!==ie||Te!==Se,u.moved&&(u.lastMoveAt=typeof g=="number"?g:performance.now()),u.moved},mh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},al=function(u){u.active=!1,u.spread=null,u.zone="",u.moved=!1,u.lastMoveAt=-1e9},gh=function(u,M,S,E,C,g,A){let T=!!M!=!!S,U=T?M||S:null,G=T?M?E:C:null;if(!((s.mode==="SCATTER"||s.mode==="HEART")&&!s.dragging&&T&&!!U&&!!G&&G.length>=21))return al(u),!1;if(U.fist||U.fingerHeart)return u.active=!1,u.spread=null,u.zone="",u.moved=!1,!1;let B=typeof U.tipSpread=="number"&&Number.isFinite(U.tipSpread)?U.tipSpread:null;if(B==null)return al(u),!1;let te=zi.smooth;u.spread=u.spread==null?B:u.spread*(1-te)+B*te;let j=zi.openSpread-zi.pinchSpread,ie=(u.spread-zi.pinchSpread)/j;ie=Math.max(0,Math.min(1,ie)),ie=ie*ie*(3-2*ie);let Se=zi.maxZ+(zi.minZ-zi.maxZ)*ie,be=Number.isFinite(s.camZ)?s.camZ:Number.isFinite(g)?g:48;return u.zone=ie<.35?"out":ie>.65?"in":"mid",u.moved=Math.abs(Se-be)>.3,u.active=u.zone!=="in"||u.moved||Number.isFinite(g)&&Math.abs(Se-g)>.8,s.camZ=Se,u.moved&&(u.lastMoveAt=typeof A=="number"?A:performance.now()),u.moved},vh=function(u,M,S,E,C,g){let A=typeof g=="number"?g:performance.now(),T=s.mode==="FOCUS"||s.mode==="GALAXY",U=!!M!=!!S,G=!(typeof R<"u"&&Array.isArray(R))||R.some(te=>te.type==="PHOTO"),z=T&&U&&!s.dragging&&G,B=null;u.movingSlot=-1,u.poseActive=!1;for(let te=0;te<2;te++){let j=u.slots[te],ie=te===0?M:S,Se=te===0?E:C;if(!(z&&!!ie&&!!Se&&Se.length>=21&&hh(ie))){j.missed++,j.moved=!1,j.missed>=2&&(j.active=!1,j.triggered=!1,j.anchorT=0,j.lastSeen=0,j.lastDx=0);continue}j.missed=0,u.poseActive=!0;let Te=1-Se[8].x,Pe=Se[8].y;if(j.triggered){j.lastSeen=A;continue}if(!j.active){j.active=!0,j.anchorX=Te,j.anchorY=Pe,j.anchorT=A,j.lastSeen=A,j.moved=!1,j.lastDx=0;continue}if(A-j.lastSeen>Qn.gapResetMs){j.anchorX=Te,j.anchorY=Pe,j.anchorT=A,j.lastSeen=A,j.moved=!1,j.lastDx=0;continue}j.lastSeen=A;let Be=Te-j.anchorX,Je=Pe-j.anchorY,Ue=A-j.anchorT;if(Ue>Qn.maxDurationMs||Math.abs(j.lastDx)>.03&&j.lastDx*Be<0){j.anchorX=Te,j.anchorY=Pe,j.anchorT=A,j.moved=!1,j.lastDx=0;continue}if(j.lastDx=Be,Math.abs(Be)>=Qn.startDistance&&Math.abs(Be)>=Math.abs(Je)*1.25&&(j.moved=!0),!!j.moved&&(u.movingSlot=te,Math.abs(Be)>=Qn.triggerDistance&&Math.abs(Be)>=Math.abs(Je)*Qn.horizontalRatio)){j.triggered=!0,j.moved=!1,j.lastDx=0;let Xe=Be<0?"NEXT":"PREV";A-u.lastTrigger>=Qn.cooldownMs&&(u.lastTrigger=A,u.lastDirection=Xe,B={direction:Xe,slot:te,dx:Be,dy:Je,dt:Ue});break}}return B},ol=function(u,M,S,E){let C=typeof E=="number"?E:performance.now(),g=u.lastT?Math.min(90,Math.max(0,C-u.lastT)):33;if(u.lastT=C,!M&&!S)return u.lostFrames++,u.lostFrames<Tt.lostFrames?(u.lockedMode&&u.holdMs>0&&(u.holdMs=Math.max(0,u.holdMs-g*.3),u.holdMs===0&&(u.holdCandidate=null)),null):(Ls(u),u.lockedMode=s.gestureLock||u.lockedMode,"HANDS_LOST");u.lostFrames=0;let A=!!(M&&M.fivePinch||S&&S.fivePinch),T=!!(M&&M.fist&&!M.fivePinch&&M.average<.4||S&&S.fist&&!S.fivePinch&&S.average<.4),U=!T&&!!(M&&M.fingerHeart||S&&S.fingerHeart),G=!!(M&&S&&M.open&&S.open),z=!!(M&&M.open||S&&S.open),B=!!M!=!!S&&!!(M&&M.open&&M.palmFacing||S&&S.open&&S.palmFacing),te=[M&&M.pinchRatio,S&&S.pinchRatio].filter(Te=>typeof Te=="number"),j=te.some(Te=>Te<Tt.pinchStartRatio),ie=te.some(Te=>Te<Tt.pinchEndRatio),Se=(u.pinchLatched?ie:j)&&!T&&!U&&!A;if(u.pinchLatched){if(Se)u.pinchReleaseFrames=0;else if(u.pinchReleaseFrames++,u.pinchReleaseFrames>=Tt.pinchReleaseFrames)return u.pinchLatched=!1,u.pinchFrames=0,u.pinchReleaseFrames=0,u.holdCandidate=null,u.holdMs=0,"PINCH_END"}if(Se&&!u.pinchLatched){if(u.pinchFrames++,u.pinchFrames>=Tt.pinchFrames)return u.pinchLatched=!0,u.pinchFrames=0,u.pinchReleaseFrames=0,u.holdCandidate=null,u.holdMs=0,"PINCH_START"}else Se||(u.pinchFrames=0);if(u.lockedMode){let Te=null;if(T?Te="TREE":G?Te="GALAXY":U?Te="HEART":z&&s.mode!=="HEART"&&!(s.mode==="GALAXY"&&B)&&(Te="SCATTER"),Se||u.pinchLatched||!T&&A||!Te||Te===u.lockedMode)return u.holdMs=Math.max(0,u.holdMs-g*1.8),u.holdMs===0&&(u.holdCandidate=null),null;if(u.holdCandidate!==Te&&(u.holdCandidate=Te,u.holdMs=0),u.holdMs=Math.min(Tt.switchHoldMs,u.holdMs+g),u.holdMs>=Tt.switchHoldMs){let Pe=Te;return u.lockedMode=Pe,s.gestureLock=Pe,u.holdCandidate=null,u.holdMs=0,s.gestureNotice="已切换到“"+(kd[Pe]||Pe)+"”",s.gestureNoticeUntil=performance.now()+1600,Pe}return null}if(Se||u.pinchLatched)return null;if(A&&!T)return u.fistFrames=Math.max(0,u.fistFrames-1),u.openFrames=0,u.heartFrames=0,u.galaxyFrames=0,null;let be=Te=>(u.lockedMode=Te,s.gestureLock=Te,u.holdCandidate=null,u.holdMs=0,s.gestureNotice="",s.gestureNoticeUntil=0,Te);if(T)return u.fistFrames=Math.min(Tt.fistFrames+1,u.fistFrames+1),u.openFrames=0,u.heartFrames=0,u.galaxyFrames=0,u.fistFrames>=Tt.fistFrames?be("TREE"):null;if(u.fistFrames=Math.max(0,u.fistFrames-1),U)return u.heartFrames++,u.openFrames=0,u.galaxyFrames=0,u.heartFrames>=Tt.heartFrames?(u.pinchLatched=!1,be("HEART")):null;if(u.heartFrames=0,G)return u.galaxyFrames++,u.openFrames=0,u.galaxyFrames>=Tt.galaxyFrames?be("GALAXY"):null;if(u.galaxyFrames=0,z&&s.mode==="HEART")return u.openFrames=0,null;if(z&&!(s.mode==="GALAXY"&&B)){if(u.openFrames++,u.openFrames>=Tt.openFrames)return u.pinchLatched=!1,be("SCATTER")}else u.openFrames=0;return null},_h=function(u,M){return yh.set(1-2*u.x,1-2*u.y,.5).unproject(y).sub(y.position).normalize(),M.copy(y.position).addScaledVector(yh,Xn.depth)},Wd=function(u,M,S){let E,C,g;return u===2?(E=S?1:0,C=S?.86:0,g=S?.55:0):u===1?(E=S?1:.86,C=S?.72:.68,g=S?.3:.42):(E=S?.48:.42,C=S?.72:.66,g=S?1:.98),[E*M,C*M,g*M]},Xd=function(){if(Xn.group)return;let u=new Zt;for(let T of Vd){let U=new xt;U.setAttribute("position",new _t(new Float32Array(Xn.max*3),3).setUsage(oi)),U.setAttribute("color",new _t(new Float32Array(Xn.max*3),3).setUsage(oi)),U.setDrawRange(0,0);let G=new ia(U,new ps({vertexColors:!0,transparent:!0,opacity:.55,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new zn(U,new Cn({size:.3,map:ye,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));G.frustumCulled=z.frustumCulled=!1,G.renderOrder=901,z.renderOrder=901;let B=new qt(new Vt({map:ye,color:12181247,transparent:!0,opacity:.8,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));B.renderOrder=902,B.visible=!1,u.add(G,z,B),Xn.traces.push({tip:T,geo:U,line:G,dots:z,halo:B,pts:[]})}let M=new xt;M.setAttribute("position",new _t(new Float32Array(bi.length*6),3).setUsage(oi)),M.setAttribute("color",new _t(new Float32Array(bi.length*6),3).setUsage(oi));let S=new Ro(M,new ps({vertexColors:!0,transparent:!0,opacity:.3,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));S.frustumCulled=!1,S.renderOrder=901,S.visible=!1,u.add(S);let E=new xt;E.setAttribute("position",new _t(new Float32Array(bi.length*Is*3),3).setUsage(oi)),E.setAttribute("color",new _t(new Float32Array(bi.length*Is*3),3).setUsage(oi));let C=new zn(E,new Cn({size:.12,map:ye,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));C.frustumCulled=!1,C.renderOrder=902,C.visible=!1,u.add(C);let g=new xt;g.setAttribute("position",new _t(new Float32Array(63),3).setUsage(oi)),g.setAttribute("color",new _t(new Float32Array(63),3).setUsage(oi));let A=new zn(g,new Cn({size:.24,map:ye,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));A.frustumCulled=!1,A.renderOrder=902,A.visible=!1,u.add(A),b.add(u),Xn.group=u,Xn.bones=S,Xn.beads=C,Xn.joints=A,window.LIGHT_PAINT=Xn},xh=function(u,M){let S=Xn;if(!S.group)return;if(!u){S.lastSeen=0;return}let E=performance.now();S.lastSeen=E,S.fingerHeart=!!(M&&M.fingerHeart),M&&M.extension&&(S.ext=M.extension);let C=Math.hypot((u[5].x-u[17].x)*2,(u[5].y-u[17].y)*2);S.palm=Math.max(.5,C*S.depth*Math.tan(y.fov*Math.PI/360));let g=S.joints.geometry.attributes.position.array;for(let A=0;A<21;A++)_h(u[A],sr),g[A*3]=sr.x,g[A*3+1]=sr.y,g[A*3+2]=sr.z;S.joints.geometry.attributes.position.needsUpdate=!0;for(let A of S.traces){_h(u[A.tip],sr);let T=A.pts[A.pts.length-1];(!T||T.p.distanceToSquared(sr)>.004)&&(A.pts.push({p:sr.clone(),t:E}),A.pts.length>S.max&&A.pts.shift())}},jd=function(){let u=Xn;if(!u.group)return;let M=performance.now(),S=M-u.lastSeen<160,E=u.life*1e3;for(let z of u.traces){for(;z.pts.length&&M-z.pts[0].t>E;)z.pts.shift();let B=z.pts.length,te=z.geo.attributes.position.array,j=z.geo.attributes.color.array;for(let Se=0;Se<B;Se++){let be=z.pts[Se],Te=Math.pow(Math.max(0,1-(M-be.t)/E),1.6);te[Se*3]=be.p.x,te[Se*3+1]=be.p.y,te[Se*3+2]=be.p.z,j[Se*3]=.52*Te,j[Se*3+1]=.76*Te,j[Se*3+2]=Te}z.geo.setDrawRange(0,B),z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0,z.dots.material.size=Math.max(.04,u.palm*.07);let ie=z.pts[B-1];if(z.halo.visible=S&&!!ie,ie){z.halo.position.copy(ie.p);let Se=u.palm*.26;z.halo.scale.set(Se,Se,1)}}if(u.bones.visible=u.beads.visible=u.joints.visible=S,!S)return;let C=u.joints.geometry.attributes.position.array,g=u.bones.geometry.attributes.position.array,A=u.bones.geometry.attributes.color.array,T=u.beads.geometry.attributes.position.array,U=u.beads.geometry.attributes.color.array;for(let z=0;z<bi.length;z++){let B=bi[z][0],te=bi[z][1],j=bi[z][2],ie=bi[z][3],Se=C[B*3],be=C[B*3+1],Te=C[B*3+2],Pe=C[te*3],Be=C[te*3+1],Je=C[te*3+2],Ue=ie>=0?.25+.75*Math.min(1,Math.max(0,u.ext[ie]||0)):u.fingerHeart?1:.55,Xe=Wd(j,Ue,u.fingerHeart);g[z*6]=Se,g[z*6+1]=be,g[z*6+2]=Te,g[z*6+3]=Pe,g[z*6+4]=Be,g[z*6+5]=Je;for(let xe=0;xe<2;xe++)A[z*6+xe*3]=Xe[0],A[z*6+xe*3+1]=Xe[1],A[z*6+xe*3+2]=Xe[2];for(let xe=1;xe<=Is;xe++){let Re=xe/(Is+1),Ve=(z*Is+(xe-1))*3;T[Ve]=Se+(Pe-Se)*Re,T[Ve+1]=be+(Be-be)*Re,T[Ve+2]=Te+(Je-Te)*Re,U[Ve]=Xe[0],U[Ve+1]=Xe[1],U[Ve+2]=Xe[2]}}u.bones.geometry.attributes.position.needsUpdate=!0,u.bones.geometry.attributes.color.needsUpdate=!0,u.beads.geometry.attributes.position.needsUpdate=!0,u.beads.geometry.attributes.color.needsUpdate=!0;let G=u.joints.geometry.attributes.color.array;for(let z=0;z<21;z++){let B=z===4||z===8||z===12||z===16||z===20?1:.7;G[z*3]=B,G[z*3+1]=(u.fingerHeart?.74:.5)*B,G[z*3+2]=(u.fingerHeart?.36:.66)*B}u.joints.geometry.attributes.color.needsUpdate=!0,u.joints.material.size=Math.max(.05,u.palm*(u.fingerHeart?.1:.09)),u.beads.material.size=Math.max(.03,u.palm*.055)},Mh=function(){let u=null,M=1/0,S=s.hand.detected?s.hand.sx:0,E=s.hand.detected?s.hand.sy:0;return R.filter(C=>C.type==="PHOTO").forEach(C=>{C.mesh.updateMatrixWorld();let g=new P;C.mesh.getWorldPosition(g);let A=g.project(y),T=Math.hypot(A.x-S,A.y+E);A.z>-1&&A.z<1&&T<M&&(M=T,u=C.mesh)}),u},qd=function(){if(s.dragging||s.mode!=="GALAXY")return!1;let u=Mh();return u?(s.focusTarget===u&&(s.focusTarget=null),s.dragging=!0,s.dragMesh=u,s.dragStart=performance.now(),s.dragStartX=s.hand.sx,s.dragStartY=s.hand.sy,s.dragMoved=0,!0):!1},ar=function(u){if(!s.dragging)return;s.dragging=!1;let M=s.dragMesh;s.dragMesh=null;let E=performance.now()-s.dragStart<450||s.dragMoved<.12;u&&M&&E?(setMode("FOCUS"),s.focusType=0,s.focusTarget=M,Pn(),pn()):M&&s.mode==="FOCUS"&&setMode("SCATTER")},bh=function(u,M){let S=document.getElementById("gesture-badge");if(!S)return;let E="未检测到手",C=Ar.movingSlot>=0,g=Ar.poseActive,A=u&&u.fingerHeart||M&&M.fingerHeart,T=s.mode==="GALAXY"&&Sa.active&&performance.now()-Sa.lastMoveAt<260,U=s.mode==="GALAXY"&&!!u!=!!M&&!!(u&&u.open&&u.palmFacing||M&&M.open&&M.palmFacing),G=s.mode==="SCATTER"||s.mode==="HEART"?Ea.zone:"";if(C?E="☝ 左右滑动换照片":(s.mode==="FOCUS"||s.mode==="GALAXY")&&g&&(!A||s.mode==="FOCUS")?E="☝ 食指左右滑":T?E="✋ 手心上下左右移画面":U?E="✋ 掌心朝镜头 · 上下左右移画面":G==="out"?E="🤏 五指捏合 · 缩小":G==="in"?E="🖐 五指张开 · 放大":G==="mid"?E="🤏 五指开合缩放":u&&u.fist||M&&M.fist?E="握拳":u&&M&&u.open&&M.open?E="双手张开":A?E="比心 🫰":u&&u.pinchRatio<Tt.pinchStartRatio||M&&M.pinchRatio<Tt.pinchStartRatio?E="捏合":u&&u.open||M&&M.open?E="张手":(u||M)&&(E="手掌"),s.gestureLock&&E!=="未检测到手"){let z=Wn,B="";z&&z.holdCandidate&&z.holdCandidate!==z.lockedMode&&z.holdMs>60&&(B=" "+Math.min(99,Math.round(z.holdMs/Tt.switchHoldMs*100))+"%"),E="🔒 "+E+B}S.innerText!==E&&(S.innerText=E),S.classList.toggle("show",an==="ready")},Sh=function(u){let M=u.landmarks&&u.landmarks[0],S=u.landmarks&&u.landmarks[1],E=il(M,0,u.handednesses&&u.handednesses[0]),C=il(S,1,u.handednesses&&u.handednesses[1]),g=performance.now();fh(Sa,E,C,M,S,g),gh(Ea,E,C,M,S,y.position.z,g);let A=vh(Ar,E,C,M,S,g);if(bh(E,C),A&&(A.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(s.gestureNotice=A.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",s.gestureNoticeUntil=performance.now()+1500,Ls(Wn),pn()),!E&&!C){ol(Wn,null,null)==="HANDS_LOST"&&(s.hand.detected=!1,s.hand2.detected=!1,s.hand2.span=0,s.hand2.pinchSpan=0,s.hand.smoothInit=!1,ar(!1),xh(null));return}s.hand.detected=!0,s.hand2.detected=!!(E&&C);let T=s.dragging?Tt.pinchEndRatio:Tt.pinchStartRatio,U=E&&E.pinchRatio<T?M:C&&C.pinchRatio<T?S:null,G=U||M||S,z=U?U===M?E:C:E||C,B=U?{x:(G[4].x+G[8].x)/2,y:(G[4].y+G[8].y)/2}:G[9];if(s.hand.x=(B.x-.5)*2,s.hand.y=(B.y-.5)*2,s.hand.smoothInit||(s.hand.sx=s.hand.x,s.hand.sy=s.hand.y,s.hand.smoothInit=!0),s.hand.sx+=(s.hand.x-s.hand.sx)*.35,s.hand.sy+=(s.hand.y-s.hand.sy)*.35,s.mode==="HEART"&&!s.dragging&&xi.set(s.hand.sx*10,-s.hand.sy*6,0),s.dragging){let ie=s.hand.sx-s.dragStartX,Se=s.hand.sy-s.dragStartY;s.dragMoved=Math.max(s.dragMoved,Math.hypot(ie,Se))}let te=s.mode==="FOCUS"&&Ar.poseActive||s.mode==="GALAXY"&&(Ar.movingSlot>=0||!!(A&&A.direction));if(te){let ie=Wn.lockedMode||s.gestureLock;Ls(Wn),Wn.lockedMode=ie}let j=te?null:ol(Wn,E,C);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),j||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,C?[+C.average.toFixed(2),C.fist?1:0,C.open?1:0,C.fingerHeart?1:0]:null,Wn.fistFrames,Wn.openFrames,Math.round(Wn.holdMs),Wn.lostFrames,s.mode,s.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),j==="HANDS_LOST"?ar(!1):j==="TREE"?(ar(!1),s.mode!=="TREE"&&setMode("TREE",!0),s.lastSwitch=g,pn()):j==="SCATTER"?(ar(!1),s.mode!=="SCATTER"&&setMode("SCATTER",!0),s.lastSwitch=g,pn()):j==="HEART"?(ar(!1),s.mode!=="HEART"&&setMode("HEART",!0),s.lastSwitch=g,pn()):j==="GALAXY"?(ar(!1),s.mode!=="GALAXY"&&setMode("GALAXY",!0),s.lastSwitch=g,pn()):j==="PINCH_START"?uh(E,C)&&qd():j==="PINCH_END"&&s.dragging&&ar(!0),E&&C&&(s.mode==="GALAXY"||s.mode==="HEART")){let ie=Math.abs(M[0].x-S[0].x),Se=E.pinchRatio<.58,be=C.pinchRatio<.58,Te=s.mode==="HEART"&&nt?20:16,Pe=s.mode==="HEART"?nt?88:90:nt?88:80;if(Se&&be){s.hand2.span=0;let Be={x:(M[4].x+M[8].x)/2,y:(M[4].y+M[8].y)/2},Je={x:(S[4].x+S[8].x)/2,y:(S[4].y+S[8].y)/2},Ue=Math.hypot(Be.x-Je.x,Be.y-Je.y);s.hand2.pinchSpan>0&&(s.camZ=Math.max(Te,Math.min(Pe,(s.camZ!=null?s.camZ:y.position.z)-(Ue-s.hand2.pinchSpan)*60))),s.hand2.pinchSpan=Ue}else if(s.mode==="GALAXY"&&E.open&&C.open){if(s.hand2.pinchSpan=0,s.hand2.span>0){let Be=ie-s.hand2.span;s.camZ=Math.max(Te,Math.min(Pe,(s.camZ!=null?s.camZ:y.position.z)-Be*52))}s.hand2.span=ie}else s.hand2.pinchSpan=0,s.hand2.span=0}else s.hand2.span=0,s.hand2.pinchSpan=0;xh(G,z)},Eh=function(){requestAnimationFrame(Eh);let u=Math.min(le.getDelta(),.05),M=le.getElapsedTime();if(ma(),rh(),gt(M,u),Ce&&X){Ce.getByteFrequencyData(Fe);let T=0;for(let G=2;G<14;G++)T+=Fe[G];let U=Math.min(1,T/12/150);He+=(U-He)*Math.min(1,u*6)}else He+=(0-He)*Math.min(1,u*2.5);if(q&&s.mode==="TREE"){q.visible=!0;for(let T=0;T<i.snow.count;T++){q.getMatrixAt(T,V.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);let U=$[T];V.position.y-=U.vy*i.snow.speed*u,V.position.x+=Math.sin(M*.5+T)*2.5*u,V.position.z+=Math.cos(M*.3+T)*1.5*u,V.rotation.x+=U.rx*u,V.rotation.y+=U.ry*u,V.rotation.z+=U.rz*u,V.position.y<-25&&(V.position.y=40,V.position.x=(Math.random()-.5)*i.snow.range,V.position.z=(Math.random()-.5)*i.snow.range),V.updateMatrix(),q.setMatrixAt(T,V.matrix)}q.instanceMatrix.needsUpdate=!0}else q&&(q.visible=!1);if(a.x!==0||a.y!==0){let T=i.interaction.rotationSpeed*2;s.rotation.x+=a.x*T*u,s.rotation.y+=a.y*T*u}else if(s.mode==="SCATTER"&&s.hand.detected&&!s.dragging&&!Ea.active){let U=i.interaction.rotationSpeed;s.hand.x>.3?s.rotation.y-=U*u*(s.hand.x-.3):s.hand.x<-.3&&(s.rotation.y-=U*u*(s.hand.x+.3)),s.hand.y<-.3?s.rotation.x+=U*u*(-s.hand.y-.3):s.hand.y>.3&&(s.rotation.x-=U*u*(s.hand.y-.3))}else s.mode==="TREE"?(s.rotation.y+=.3*u,s.rotation.x+=(0-s.rotation.x)*2*u):s.mode==="GALAXY"?s.rotation.y+=.06*u:s.rotation.y+=.1*u;s.mode==="HEART"&&ci.lerp(xi,1-Math.exp(-4*u));let S=s.mode==="TREE"?"tree":s.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==S&&(window.__particleBlendMode=S,Y.forEach(T=>{if(T.isDust)return;let U=T.mesh.material,G=S!=="glow";U.blending=G?_s:ft,U.opacity=G?T.baseOpacity*(S==="heart"?.9:.96):T.baseOpacity,U.needsUpdate=!0}));let E=nt?68:48,C=E;s.mode==="GALAXY"&&(C=E*.62),s.camZ!=null&&(C=s.camZ),y.position.z+=(C-y.position.z)*(1-Math.exp(-2.4*u));let g=Number.isFinite(s.camX)?s.camX:0;y.position.x+=(g-y.position.x)*(1-Math.exp(-3.2*u));let A=(nt?1:2)+(Number.isFinite(s.camY)?s.camY:0);y.position.y+=(A-y.position.y)*(1-Math.exp(-3.2*u)),N.rotation.y=s.rotation.y,N.rotation.x=s.rotation.x,N.updateMatrixWorld(!0),y.updateMatrixWorld(),N.getWorldQuaternion(We).invert(),Ge.copy(We).multiply(y.quaternion),Q=en.lerp(Q,s.mode==="TREE"?1:0,1-Math.exp(-5*u)),K.forEach(T=>{T.visible=Q>.01,T.material.opacity=T.userData.baseOpacity*Q*(1+He*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(M*1.45+T.userData.phase)*.01+He*(.022*Math.sin(M*3.1+T.userData.phase)+.01))}),ue.forEach(T=>{T.visible=Q>.01&&ke.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*Q*ke.ground),T.userData.spin&&(T.rotation.y=M*T.userData.spin)}),de&&(de.visible=Q>.01&&ke.heart>.01,de.scale.setScalar(Q*ke.heart*(1+.05*Math.sin(M*2.2)))),ce.forEach(T=>{let U=T.userData,G=Q>.01&&ke.heart>.01;T.visible=G,G&&(T.material.opacity=U.baseOpacity*Q*ke.heart*(.92+.08*Math.sin(M*1.8+U.phase)),T.position.y=U.baseY+Math.sin(M*1.15+U.phase)*.07,T.material.rotation=U.baseRotation+Math.sin(M*.75+U.phase)*.045)}),w.forEach(T=>{let U=T.userData,G=Q>.01&&ke.heart>.01;if(T.visible=G,!G)return;let z=M*U.speed+U.phase;T.position.set(Math.cos(z)*U.radius,U.height+Math.sin(M*.9+U.tw)*.32,Math.sin(z)*U.radius);let B=.78+.22*Math.sin(M*2.6+U.tw)+He*.3;T.scale.set(U.baseScale*B,U.baseScale*B,1),T.material.opacity=.9*Q*ke.heart*(.72+.28*Math.sin(M*3.1+U.tw*2))}),J&&(J.visible=Q>.01,J.scale.setScalar(1.05*Q)),R.forEach(T=>T.update(u,s.mode,s.focusTarget)),Y.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0,T.mesh.material.opacity=T.baseOpacity*(T.isDust?ke.dust:1)*(s.mode==="TREE"&&!T.isDust?1.06:s.mode==="HEART"&&!T.isDust?.9:1)}),jd(),D.render()};window.__TREE_APP_BOOTED__=!0;let r=null,e=null,t="GrandTreeDB_v17_Clean",n=null,i={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},s={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},a={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,b,y,_,D,N,R=[],O=new Zt,q,V=new jt,$=[],le=new ys,H,ne,re,ye,Ne,me,pe,ge,Z,se,Le,I,L,ee,fe,k,W=new Audio;W.loop=!0;let X=!1,Y=[],K=[],ue=[],ce=[],w=[],de,J,Q=1,_e=null,we=null,Ce=null,Fe=null,He=0,Ge=new Bn,We=new Bn,et=new P,zt=new P,Ze=new P,Et=new P,mt=new P,Sr=new P,ci=new P,xi=new P,Tn=new P,dn=new P,ke={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88};window.focusPhotoById=u=>{let M=R.find(S=>S.type==="PHOTO"&&String(S.photoId)===String(u));return M?(setMode("FOCUS"),s.focusType=0,s.focusTarget=M.mesh,Pn(),pn(),!0):!1},window.focusNextPhoto=()=>{let u=R.filter(S=>S.type==="PHOTO");if(!u.length)return!1;let M=u.findIndex(S=>S.mesh===s.focusTarget);return focusPhotoById(u[(M+1)%u.length].photoId)},window.focusPrevPhoto=()=>{let u=R.filter(E=>E.type==="PHOTO");if(!u.length)return!1;let M=u.findIndex(E=>E.mesh===s.focusTarget),S=M<0?u.length-1:(M-1+u.length)%u.length;return focusPhotoById(u[S].photoId)};async function sn(){n&&(document.body.classList.add("exported-mode"),i=n.config,setTimeout(()=>Hn(n.text.fontKey,n.text.line1,n.text.line2,n.text.size,n.text.color),100)),he(),Tr(),ya(),_a(),ae(),ht(),Xd(),Xt(),_n(),ut(),fn(),F(),setupEvents(),Eh(),Ud({isMobile:nt,onFinish:hi});let u=document.getElementById("loader");u&&(u.style.opacity=0,setTimeout(()=>u.remove(),500));try{await c(),n||ga();let M=await d();M?.length>0&&(O.clear(),R=R.filter(E=>E.type!=="PHOTO"),M.forEach(E=>dt(E.data,E.id)));let S=await x();S&&(W.src=URL.createObjectURL(S),n&&document.body.addEventListener("click",()=>{X||toggleMusicPlay()},{once:!0}),Zn(!1))}catch(M){console.warn(M)}nt?wr():setTimeout(()=>{Ln==="idle"&&$o()},700),pa(),setMode("TREE"),fa()}window.toggleUI=()=>{s.uiVisible=!s.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!s.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!s.uiVisible),document.getElementById("toggle-ui-btn").textContent=s.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",s.uiVisible)},window.toggleCameraDisplay=()=>{s.cameraVisible=!s.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!s.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=hi,window.updateTextConfig=()=>{let u=document.getElementById("font-select").value,M=document.getElementById("input-line1").value,S=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,C=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:u,line1:M,line2:S,size:E,color:C})),Hn(u,M,S,E,C)},window.toggleMusicPlay=()=>{if(!W.src)return alert("请先上传音乐");X?(W.pause(),X=!1):(nr(),W.play(),X=!0),Zn(X)},window.replayMusic=()=>{W.src&&(nr(),W.currentTime=0,W.play(),X=!0,Zn(!0))},window.updateVolume=u=>{W.volume=u/100},window.updateRotationSpeed=u=>{i.interaction.rotationSpeed=parseFloat(u)},window.setMode=function(u,M=!1){if(ke.active&&hi(),!M){s.gestureLock=null,s.gestureNotice="",s.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,Ls(E))}let S=s.mode;s.mode=u,s.focusTarget=null,s.camX=0,s.camY=0,s.camZ=null,s.hand2.span=0,s.hand2.pinchSpan=0,s.dragging=!1,s.dragMesh=null,u==="HEART"&&(ci.set(0,0,0),xi.set(0,0,0),S!=="HEART"&&(s.rotation.x=0,s.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",u==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",u==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",u==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",u==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",u==="FOCUS"),Pn(),pn()},window.triggerPhotoGrab=()=>{ke.active&&hi(),s.focusType=Math.floor(Math.random()*4);let u=Mh();return u?(setMode("FOCUS"),s.focusTarget=u,Pn(),!0):!1},window.startRotate=u=>{u==="up"&&(a.x=-1),u==="down"&&(a.x=1),u==="left"&&(a.y=-1),u==="right"&&(a.y=1)},window.stopRotate=()=>{a={x:0,y:0}},window.resetRotation=()=>{s.rotation={x:0,y:0},s.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight),D.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",u=>{let M=u.target.files;M.length&&Array.from(M).forEach(S=>{let E=new FileReader;E.onload=C=>{let g=C.target.result,A=h(g);dt(g,A)},E.readAsDataURL(S)})}),document.getElementById("music-input").addEventListener("change",u=>{let M=u.target.files[0];M&&(v(M),W.src=URL.createObjectURL(M),nr(),W.play().then(()=>{X=!0,Zn(!0)}).catch(console.error))}),window.addEventListener("keydown",u=>{if(u.target.tagName==="INPUT"||u.target.tagName==="TEXTAREA"||u.target.tagName==="SELECT")return;let M=u.key.toLowerCase(),S=u.code;M==="h"&&window.toggleUI(),S==="Space"&&(u.preventDefault(),setMode("TREE")),M==="z"&&setMode("SCATTER"),M==="x"&&triggerPhotoGrab(),M==="c"&&setMode("HEART"),M==="v"&&setMode("GALAXY"),S==="ArrowUp"&&(a.x=-1),S==="ArrowDown"&&(a.x=1),S==="ArrowLeft"&&(a.y=-1),S==="ArrowRight"&&(a.y=1)}),window.addEventListener("keyup",u=>{let M=u.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(M)&&(a={x:0,y:0})})},window.updateSnowSettings=()=>{i.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),i.snow.count=parseInt(document.getElementById("slider-snow-count").value),ut()},window.updateSnowSpeed=u=>{i.snow.speed=parseFloat(u)};class Mt{constructor(M,S,E=!1){this.mesh=M,this.type=S,this.isDust=E,this.posTree=new P,this.posScatter=new P,this.posHeart=new P,this.posGalaxy=new P,this.baseScale=M.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let C=S==="PHOTO"?.3:2;this.spinSpeed=new P((Math.random()-.5)*C,(Math.random()-.5)*C,(Math.random()-.5)*C),this.calcPos()}calcPos(){let M=i.particles.treeHeight;if(this.type==="PHOTO"){let E=R.filter(T=>T.type==="PHOTO").length,C=.12+E%8*.108,g=E*2.399+.58,A=i.particles.treeRadius*Math.pow(1-C,.82)+.95;this.posTree.set(Math.cos(g)*A,(C-.5)*M,Math.sin(g)*A)}else{let C=Array.from({length:9},(Ue,Xe)=>Math.pow(.12+.88*(1-Xe/8),1.3)),g=C.reduce((Ue,Xe)=>Ue+Xe,0),A=this.seed*g,T=0;for(;T<8&&(A-=C[T])>0;)T++;let U=T/8,G=-M/2+3.8+U*(M-4.5),z=4-U*1.1,B=Math.random()<.36;this.isRim=B;let te=Math.random()*Math.PI*2,j=i.particles.treeRadius*Math.pow(1-U,.86)+.18,ie=.86+.13*Math.sin(te*6+T*1.7)+.075*Math.sin(te*11-T),Se=Math.random()<.62,be=B?.88+Math.random()*.16:Se?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,Te=j*be*ie,Pe=(Math.sin(te*6+T*1.7)*.3+Math.sin(te*11-T)*.13)*be,Be=B?Math.abs(Math.sin(te*6+T*1.7))*z*.14:0,Je=B?G-z*(.94+Math.random()*.13)+Pe-Be:G-z*be*(.82+Math.random()*.18)+Pe+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(te)*Te,Je,Math.sin(te)*Te),!B&&Math.random()<.24){let Ue=Math.pow(Math.random(),1.35),Xe=Math.random()*Math.PI*2,xe=i.particles.treeRadius*Math.pow(1-Ue,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Xe)*xe,-M/2+Ue*M,Math.sin(Xe)*xe)}}let S=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(S)*E,Math.sin(S)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,C=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(C)*Math.cos(S),E*Math.sin(C)*Math.sin(S),E*Math.cos(C))}if(this.type==="PHOTO"){let C=R.filter(A=>A.type==="PHOTO").length*2.4+.6,g=i.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(C)*g,Math.sin(C*1.3)*3.2+1.6,Math.sin(C)*g)}else{let E=i.particles.treeHeight/3.35,C=(j,ie,Se)=>{let be=j*j+2.25*Se*Se+ie*ie-1;return be*be*be-j*j*ie*ie*ie-.1125*Se*Se*ie*ie*ie},g=0,A=0,T=0,U=0;do g=Math.random()*2-1,A=Math.random()*2-1,T=Math.random()*2-1,U=g*g+A*A+T*T;while(U>1||U<1e-6);let G=1/Math.sqrt(U);g*=G,A*=G,T*=G;let z=.02,B=2;for(let j=0;j<16;j++){let ie=(z+B)*.5;C(g*ie,A*ie,T*ie)<=0?z=ie:B=ie}let te=z*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(g*te*E,A*te*E+2.2,T*te*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let C=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*C,(Math.random()-.5)*24,Math.sin(E)*C*.6-8)}else if(this.type==="PHOTO"){let C=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*C,(Math.random()-.5)*15,Math.sin(E)*C*.72-4)}else{let C=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*C,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*C*.8-6)}}}update(M,S,E){let C=s.dragMesh===this.mesh,g=!C&&S==="FOCUS"&&this.mesh===E,A=1,T=this.posTree;if(this.isDust?T=S==="GALAXY"?this.posGalaxy:this.posScatter:C?(Ze.set(s.hand.sx,-s.hand.sy,.5).unproject(y).sub(y.position).normalize(),Et.copy(y.position).addScaledVector(Ze,nt?16:21),T=N.worldToLocal(Et)):S==="HEART"?T=Tn.copy(this.posHeart).add(ci):S==="GALAXY"?T=this.posGalaxy:(S==="SCATTER"||S==="FOCUS"&&!g)&&(T=this.posScatter),g&&(et.set(0,.4,-13.5),y.localToWorld(et),T=N.worldToLocal(et)),S==="TREE"&&!ke.active&&!this.isDust&&this.type!=="PHOTO"&&!C){let z=i.particles.treeHeight,B=en.clamp((this.posTree.y+z/2)/z,0,1),te=le.elapsedTime,j=(.05+He*.5)*(.25+B*.75);dn.set(this.posTree.x+Math.sin(te*2.1+this.twinkle*4+B*3)*j,this.posTree.y+Math.sin(te*1.6+this.twinkle*2.6)*j*.35,this.posTree.z+Math.cos(te*1.7+this.twinkle*3+B*2.2)*j*.7),T=dn}if(ke.active&&S==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let z=i.particles.treeHeight,B=en.clamp((this.posTree.y+z/2)/z,0,1),te=-z/2-.95;A=cn(B,B+.12,ke.tree*1.12),zt.set(this.posTree.x*A,te+(this.posTree.y-te)*A,this.posTree.z*A),T=zt}if(this.type==="PHOTO"&&!C&&!g&&(S==="SCATTER"||S==="GALAXY"||S==="HEART")){let z=le.elapsedTime,B=S==="GALAXY"?1.6:1;mt.set(Math.sin(z*.4*B+this.twinkle*3)*.95*B,Math.cos(z*.33*B+this.twinkle*2)*.75*B,Math.sin(z*.29*B+this.twinkle)*.6*B),T=Sr.copy(T).add(mt)}let U=1-Math.exp(-(g?8:C?11:4.2)*M);this.mesh.position.lerp(T,U);let G=this.baseScale;this.isDust?G=this.baseScale*(.78+.3*Math.sin(le.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!g,this.mesh.userData.focus.visible=g,this.mesh.lookAt(y.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(g?.3:1)),g?(G=nt?1.42:1.95,this.mesh.rotateZ(Math.sin(le.elapsedTime*.7)*.012)):C?(G=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(le.elapsedTime*1.6)*.05)):S==="SCATTER"?G=this.baseScale*1.28:S==="GALAXY"?G=this.baseScale*1.18:S==="HEART"?G=this.baseScale*1.06:S==="FOCUS"?G=this.baseScale*.62:G=this.baseScale*(1+.035*Math.sin(le.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(Ge),G=this.baseScale*(.86+.22*Math.sin(le.elapsedTime*3+this.twinkle)),S==="TREE"&&(G*=1+He*.22*Math.sin(le.elapsedTime*3.2+this.twinkle*2)),S==="FOCUS"?G*=.6:S==="GALAXY"&&(G*=1.15)),ke.active&&S==="TREE"&&(this.type==="PHOTO"?G*=ke.photos:this.isDust||(G*=A)),this.mesh.scale.setScalar(en.lerp(this.mesh.scale.x,G,1-Math.exp(-7*M))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{ws(),i.particles.count=parseInt(document.getElementById("slider-tree").value),i.particles.dustCount=parseInt(document.getElementById("slider-dust").value),Xt(),_n(),ut()};let Ln="idle",an="idle",xa="",Oi=null,As=!1;async function ir(){if(As)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return kn("no-device"),!1;As=!0;try{Oi&&(Oi.getTracks().forEach(S=>{try{S.stop()}catch{}}),Oi=null),kn("requesting");let u=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Oi=u,ne=document.getElementById("webcam-video"),ne.srcObject=u,await ne.play().catch(()=>{}),Od();let M=u.getVideoTracks()[0];return M&&M.addEventListener("ended",()=>kn("ended")),kn("live"),!0}catch(u){let M=u&&u.name||"";return M==="NotAllowedError"||M==="SecurityError"||M==="PermissionDeniedError"?kn("denied","在地址栏摄像头图标里允许"):M==="NotReadableError"||M==="TrackStartError"||M==="AbortError"?(kn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{Ln==="busy"&&ir()},4e3)):M==="NotFoundError"||M==="DevicesNotFoundError"||M==="OverconstrainedError"?kn("no-device"):kn("error",M||String(u)),console.warn("camera unavailable",u),!1}finally{As=!1}}let ba="grand_tree_gesture_loader_v177",At=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],Ko=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],wn=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Vn=null,Bi=null,Jn="",Rs=0;async function In(u,M,S){let E=new AbortController,C=null,g=()=>{C&&clearTimeout(C),C=setTimeout(()=>E.abort(),M||8e3)};g();try{let A=await fetch(u,{cache:"force-cache",signal:E.signal});if(!A.ok)throw new Error("HTTP "+A.status);if(A.body&&A.body.getReader){let U=A.body.getReader(),G=[],z=0,B=Number(A.headers.get("content-length"))||7819105,te=S?"（"+S+"）":"",j=-1;for(;;){g();let be=await U.read();if(be.done)break;G.push(be.value),z+=be.value.length;let Te=Math.min(99,Math.round(z/B*100));Rs=Te,(Te===99||Te-j>=3)&&(j=Te,di("下载手部模型"+te+" "+Te+"%"))}if(z<1e6)throw new Error("模型文件不完整");let ie=new Uint8Array(z),Se=0;for(let be of G)ie.set(be,Se),Se+=be.length;return ie}let T=new Uint8Array(await A.arrayBuffer());if(T.length<1e6)throw new Error("模型文件不完整");return T}catch(A){throw A&&A.name==="AbortError"?new Error("下载超时"+(S?"（"+S+"）":"")):A}finally{C&&clearTimeout(C)}}async function xn(u,M){let S=new AbortController,E=null,C=()=>{E&&clearTimeout(E),E=setTimeout(()=>S.abort(),7e3)};C();try{let g=await fetch(u,{cache:"force-cache",signal:S.signal});if(!g.ok)return!1;let A=g.body&&g.body.getReader?g.body.getReader():null;if(!A)return!0;let T=Number(g.headers.get("content-length"))||0,U=0,G=-1;for(;;){C();let z=await A.read();if(z.done)break;if(U+=z.value.length,M&&T>0){let B=Math.min(99,Math.round(U/T*100));(B-G>=2||B===99)&&(G=B,M(B))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function Cs(u,M){try{let E=await r.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([xn(u.base+"/vision_"+E+".js"),xn(u.base+"/vision_"+E+".wasm",M)])}catch{}}async function Qo(){if(H)return H;if(Bi)return Bi;rr("loading"),Bi=(async()=>{let u=null,M=Kt();if(!e){let C=!1;for(let g of Fi(At,"bundle",M))try{di("加载识别组件（"+g.label+"）");let A=await An(import(g.url),15e3,"识别组件加载");if(!A.FilesetResolver||!A.HandLandmarker)throw new Error("识别组件内容异常");r=A.FilesetResolver,e=A.HandLandmarker,Kn({bundle:g.key}),C=!0;break}catch(A){u=A,console.warn("vision bundle failed:",g.key,A)}if(!C)throw u||new Error("识别组件加载失败")}if(!Vn){let C=Fi(Ko,"model",M),g=Fi(wn,"wasm",M),A=!1,T=!1,U=0,G=Cs(g[0],B=>{U=B,A&&B<99&&di("预载识别引擎（"+g[0].label+"） "+B+"%")}).then(()=>{T=!0}),z=null;for(let B of C)try{if(di("下载手部模型（"+B.label+"）"),z=await In(B.url,8e3,B.label),z){Kn({model:B.key});break}}catch(te){u=te,console.warn("hand model source failed:",B.key,te)}if(!z)throw G.catch(()=>{}),u||new Error("手部模型下载失败");A=!0,!T&&U<99&&di("预载识别引擎（"+g[0].label+"） "+U+"%"),await G,Vn=z}di("启动识别引擎");let S=C=>({baseOptions:{modelAssetBuffer:Vn.slice(),delegate:C},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=Fi(wn,"wasm",Kt());for(let C of E)try{di("启动 GPU 识别引擎（"+C.label+"）");let g=await r.forVisionTasks(C.base);if(C.bust){let T="?v="+C.bust;g.wasmLoaderPath+=T,g.wasmBinaryPath+=T}let A=null;try{A=await An(e.createFromOptions(g,S("GPU")),9e3,"GPU 识别引擎")}catch(T){console.warn("GPU delegate failed/timeout, retry CPU:",C.key,T),di("切换 CPU 识别引擎（"+C.label+"）"),A=await An(e.createFromOptions(g,S("CPU")),12e3,"CPU 识别引擎")}return H=A,Kn({wasm:C.key}),rr("ready"),Jn="",H}catch(g){u=g,console.warn("hand model load failed on:",C.key,g)}throw rr("error",String(u&&u.message||u||"unknown")),u||new Error("hand model failed")})();try{return await Bi}finally{Bi=null,Jn="",pn()}}async function $o(){if(!(!await ir()&&Ln!=="live"))try{await Qo(),Ps()}catch(M){console.warn("hand model failed",M)}}(function(){let M=document.getElementById("cam-retry");M&&M.addEventListener("click",async()=>{if(Ln!=="live"&&await ir(),!H)try{await Qo(),Ps()}catch{}})})(),(function(){let M=document.getElementById("gesture-start");M&&M.addEventListener("click",async()=>{M.innerText="正在开启…";try{await $o()}catch(S){console.warn(S)}wr()})})(),window.addEventListener("pagehide",()=>{Oi&&Oi.getTracks().forEach(u=>{try{u.stop()}catch{}})});let ah=-1,oh=0,el=0;async function Ps(){if(Ps.running)return;Ps.running=!0;function u(){if(ne&&H&&ne.readyState>=2&&ne.currentTime!==ah){let M=performance.now();if(M-oh>=(nt?66:33)){oh=M,ah=ne.currentTime;try{let S=H.detectForVideo(ne,M);el=0,Sh(S),pn(),document.getElementById("cam-status").classList.toggle("active",S.landmarks.length>0)}catch{++el>=8&&(el=0,H=null,rr("error","detect"))}}}requestAnimationFrame(u)}u()}let Tt=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),Bd=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],tl=[null,null],nl=u=>u<0?0:u>1?1:u,Qn=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Ar=rl(),pi=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),Sa=dh(),zi=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),Ea=mh(),kd={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Wn=ch();window.__treeDebug={analyzeHand:il,processGestures:Sh,advanceGesture:ol,createGestureState:ch,resetGestureState:Ls,refreshHint:pn,updateGestureBadge:bh,GESTURE_TUNING:Tt,PHOTO_SWIPE_TUNING:Qn,GALAXY_PAN_TUNING:pi,SCATTER_PINCH_ZOOM_TUNING:zi,STATE:s,getMusicBeat:()=>He,gestureState:Wn,photoSwipeState:Ar,galaxyPanState:Sa,scatterPinchZoomState:Ea,createPhotoSwipeState:rl,resetPhotoSwipeState:zd,updatePhotoSwipe:vh,createGalaxyPanState:dh,resetGalaxyPanState:ph,updateGalaxyPan:fh,isGalaxyPanHand:sl,createScatterPinchZoomState:mh,resetScatterPinchZoomState:al,updateScatterPinchZoom:gh,isIndexOnlySwipePose:hh,canPinchGrabPhoto:uh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:xi,HandLandmarker:e,FilesetResolver:r,loadHandModel:Qo,startCamera:ir,initMediaPipe:$o,predictWebcam:Ps,get modelState(){return an},get modelError(){return xa},get modelBytes(){return Vn},get cameraX(){return y?y.position.x:null},get cameraY(){return y?y.position.y:null},get cameraZ(){return y?y.position.z:null}};let Xn={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},bi=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Is=4,Vd=[4,8,12,16,20],yh=new P,sr=new P;window.setupEvents=()=>{window.addEventListener("resize",()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight),D.setSize(window.innerWidth,window.innerHeight)});let u=M=>{if(s.mode!=="GALAXY"&&s.mode!=="HEART")return!1;let S=s.camZ!=null?s.camZ:y.position.z,E=s.mode==="HEART"&&nt?20:16;return s.camZ=Math.max(E,Math.min(nt?88:90,S+M)),!0};window.addEventListener("wheel",M=>{s.mode!=="GALAXY"&&s.mode!=="HEART"||M.target&&M.target.closest&&M.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(M.preventDefault(),u(M.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{ke.active&&hi()},{capture:!0}),document.getElementById("file-input").addEventListener("change",M=>{tr(M.target.files),M.target.value=""}),document.getElementById("music-input").addEventListener("change",M=>{let S=M.target.files[0];S&&(v(S),W.src=URL.createObjectURL(S),nr(),W.play().then(()=>{X=!0,Zn(!0)}).catch(console.error))}),window.addEventListener("keydown",M=>{if(M.target.tagName==="INPUT"||M.target.tagName==="TEXTAREA"||M.target.tagName==="SELECT")return;let S=M.code,E=M.key.toLowerCase();E==="h"&&window.toggleUI(),S==="Space"&&(M.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&u(-5),(E==="-"||E==="_")&&u(5),S==="ArrowUp"&&(a.x=-1),S==="ArrowDown"&&(a.x=1),S==="ArrowLeft"&&(a.y=-1),S==="ArrowRight"&&(a.y=1)}),window.addEventListener("keyup",M=>{let S=M.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S)&&(a={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let u=document.getElementById("photo-grid");u.innerHTML="";let M=await d();!M||M.length===0?u.innerHTML='<div style="color:#888;">暂无照片</div>':M.forEach(S=>{let E=document.createElement("div");E.className="photo-item";let C=document.createElement("img");C.className="photo-thumb",C.src=S.data;let g=document.createElement("div");g.className="delete-x",g.innerText="X",g.onclick=A=>{A.stopPropagation(),confirmDelete(S.id,E)},E.appendChild(C),E.appendChild(g),u.appendChild(E)})},window.confirmDelete=(u,M)=>{p(u),M.remove();let S=R.find(E=>E.photoId===u);S&&(s.focusTarget===S.mesh&&setMode("TREE"),O.remove(S.mesh),R.splice(R.indexOf(S),1),Pn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),R.filter(u=>u.type==="PHOTO").forEach(u=>O.remove(u.mesh)),R=R.filter(u=>u.type!=="PHOTO"),setMode("TREE"),Pn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let nt=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=nt,nt){i.particles.count=9e3,i.particles.dustCount=1e3,i.snow.count=0;let u=(E,C,g)=>{let A=document.getElementById(E);A&&(g&&(A.max=g),A.value=C)};u("slider-tree",9e3,14e3),u("slider-dust",1e3,3e3),u("slider-snow-count",0,1500);let M=document.getElementById("left-sidebar"),S=document.querySelector(".bottom-left-panel");M&&S&&(M.appendChild(S),M.classList.remove("panel-hidden"),S.classList.remove("panel-hidden")),window.__sheet=function(E){let C=document.getElementById("left-sidebar");if(!C)return;C.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",C.style.transform=E?"none":"translateY(calc(100% + 130px))",C.style.opacity=E?"1":"0",C.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,s.uiVisible=!!E;let g=document.getElementById("mb-settings");g&&(g.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let u=document.documentElement,M=u.requestFullscreen||u.webkitRequestFullscreen,S=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(S)try{S.call(document)}catch{}}else{if(!M){window.toggleUI();return}try{let C=M.call(u);C&&C.catch&&C.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let M=document.getElementById("canvas-container");if(M){M.style.touchAction="none";let C=new Map,g=0;M.addEventListener("pointerdown",T=>{C.set(T.pointerId,{x:T.clientX,y:T.clientY});try{M.setPointerCapture(T.pointerId)}catch{}}),M.addEventListener("pointermove",T=>{let U=C.get(T.pointerId);if(!U)return;let G=T.clientX-U.x,z=T.clientY-U.y;if(U.x=T.clientX,U.y=T.clientY,C.size===1)s.rotation.y+=G*.006,s.rotation.x=Math.max(-1,Math.min(1,s.rotation.x+z*.004)),a={x:0,y:0};else if(C.size===2){let B=[...C.values()],te=Math.hypot(B[0].x-B[1].x,B[0].y-B[1].y);if(g&&y){let j=s.mode==="HEART"?20:26;y.position.z=Math.max(j,Math.min(88,y.position.z-(te-g)*.22)),s.camZ=y.position.z}g=te}},{passive:!0});let A=T=>{C.delete(T.pointerId),C.size<2&&(g=0)};["pointerup","pointercancel","pointerleave"].forEach(T=>M.addEventListener(T,A))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(C=>{let g=(C.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!g)return;let A=g[1];C.onmousedown=null,C.onmouseup=null,C.onmouseleave=null,C.addEventListener("pointerdown",T=>{T.preventDefault(),window.startRotate(A)}),["pointerup","pointercancel","pointerleave"].forEach(T=>C.addEventListener(T,()=>window.stopRotate()))});let S=(C,g)=>{let A=document.getElementById(C);A&&A.addEventListener("click",g)};S("mb-tree",()=>window.setMode("TREE")),S("mb-scatter",()=>window.setMode("SCATTER")),S("mb-heart",()=>window.setMode("HEART")),S("mb-galaxy",()=>window.setMode("GALAXY")),S("mb-grab",()=>window.triggerPhotoGrab()),S("mb-cam",()=>window.toggleCameraDisplay()),S("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{W&&W.src&&W.play().then(()=>{X=!0,Zn(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),sn()}})();
