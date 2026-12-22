/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var ed=1,Bd=2,wn=3,qn=0,pi=1,tn=2;var td=0,fs=1,pt=2;var or=100;var Gl=204,kl=205;var id=0,Fd=1,zd=2,Xn=0,Hd=1,Xc=2,Gd=3,kd=4,Vd=5,Wd=6;var nd=300,Jr=301,Kr=302,Vl=303,Wl=304,No=306,Ys=1e3,Rn=1001,Xl=1002,yi=1003,_h=1004;var nl=1005;var Li=1006,Xd=1007;var Qr=1008;var hr=1009;var jc=1012,rd=1013,kn=1014,Vn=1015,Qi=1016,sd=1017,ad=1018,ur=1020;var hn=1023;var dr=1026,$r=1027;var od=1029;var ld=1031,cd=1033,rl=33776,sl=33777,al=33778,ol=33779,xh=35840,Mh=35841,bh=35842,Sh=35843,hd=36196,Eh=37492,Th=37496,wh=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Lh=37813,Ih=37814,Uh=37815,Dh=37816,Nh=37817,Oh=37818,Bh=37819,Fh=37820,zh=37821,ll=36492,Hh=36494,Gh=36495;var kh=36284,Vh=36285,Wh=36286;var io=2300,no=2301,cl=2302,Xh=2400,jh=2401,qh=2402;var ud=3e3,pr=3001;var un="",Ft="srgb",Cn="srgb-linear",qc="display-p3",Oo="display-p3-linear",ro="linear",Ot="srgb",so="rec709",ao="p3";var Tr=7680;var jl=35044,nn=35048;var Yh="300 es",ql=1035,es=2e3,oo=2001,Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,qr=Math.PI/180,ts=180/Math.PI;function pn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ui[255&s]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[255&e]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[63&t|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[255&i]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ri(s,e,t){return Math.max(e,Math.min(t,s))}function Yl(s,e){return(s%e+e)%e}function ks(s,e,t){return(1-t)*s+t*e}function Zl(s){return(s&s-1)==0&&s!==0}function lo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function It(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Kt={DEG2RAD:qr,RAD2DEG:ts,generateUUID:pn,clamp:ri,euclideanModulo:Yl,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:ks,damp:function(s,e,t,i){return ks(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs(Yl(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Zh=s);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*qr},radToDeg:function(s){return s*ts},isPowerOfTwo:Zl,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:lo,setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),y=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*p,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*p,o*c);break;case"ZXZ":s.set(l*p,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*y,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*y,o*c);break;case"ZYZ":s.set(l*y,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:It,denormalize:dn},xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ri(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class s{constructor(e,t,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],f=i[5],y=i[8],M=n[0],m=n[3],b=n[6],v=n[1],_=n[4],D=n[7],N=n[2],P=n[5],B=n[8];return r[0]=a*M+o*v+l*N,r[3]=a*m+o*_+l*P,r[6]=a*b+o*D+l*B,r[1]=c*M+h*v+p*N,r[4]=c*m+h*_+p*P,r[7]=c*b+h*D+p*B,r[2]=d*M+f*v+y*N,r[5]=d*m+f*_+y*P,r[8]=d*b+f*D+y*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,f=c*r-a*l,y=t*p+i*d+n*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return e[0]=p*M,e[1]=(n*c-h*i)*M,e[2]=(o*i-n*a)*M,e[3]=d*M,e[4]=(h*t-n*l)*M,e[5]=(n*r-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new bt;function dd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jd(){let s=co("canvas");return s.style.display="block",s}var Jh={};function Vs(s){s in Jh||(Jh[s]=!0,console.warn(s))}var Kh=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qh=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xa={[Cn]:{transfer:ro,primaries:so,toReference:s=>s,fromReference:s=>s},[Ft]:{transfer:Ot,primaries:so,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Oo]:{transfer:ro,primaries:ao,toReference:s=>s.applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Kh)},[qc]:{transfer:Ot,primaries:ao,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Kh).convertLinearToSRGB()}},qd=new Set([Cn,Oo]),Ut={enabled:!0,_workingColorSpace:Cn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!qd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let i=xa[e].toReference;return(0,xa[t].fromReference)(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return xa[s].primaries},getTransfer:function(s){return s===un?ro:xa[s].transfer}};function Yr(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function ul(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var wr,ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wr===void 0&&(wr=co("canvas")),wr.width=e.width,wr.height=e.height;let i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*Yr(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Yr(t[i]/255)):t[i]=Yr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=pn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(dl(n[a].image)):r.push(dl(n[a]))}else r=dl(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function dl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ho.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,Si=class s extends Yn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=pn(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===pr?Ft:un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ft?pr:ud}set encoding(e){Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===pr?Ft:un}};Si.DEFAULT_IMAGE=null,Si.DEFAULT_MAPPING=nd,Si.DEFAULT_ANISOTROPY=1;var Lt=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],y=l[9],M=l[2],m=l[6],b=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-M)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+M)<.1&&Math.abs(y+m)<.1&&Math.abs(c+f+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,D=(f+1)/2,N=(b+1)/2,P=(h+d)/4,B=(p+M)/4,j=(y+m)/4;return _>D&&_>N?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=P/i,r=B/i):D>N?D<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(D),i=P/n,r=j/n):N<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(N),i=B/r,n=j/r),this.set(i,n,r,t),this}let v=Math.sqrt((m-y)*(m-y)+(p-M)*(p-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-y)/v,this.y=(p-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Yn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(Vs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===pr?Ft:un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Si(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},po=class extends Si{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=yi,this.minFilter=yi,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kl=class extends Si{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=yi,this.minFilter=yi,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],p=i[n+3],d=r[a+0],f=r[a+1],y=r[a+2],M=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=y,void(e[t+3]=M);if(p!==M||l!==d||c!==f||h!==y){let m=1-o,b=l*d+c*f+h*y+p*M,v=b>=0?1:-1,_=1-b*b;if(_>Number.EPSILON){let N=Math.sqrt(_),P=Math.atan2(N,b*v);m=Math.sin(m*P)/N,o=Math.sin(o*P)/N}let D=o*v;if(l=l*m+d*D,c=c*m+f*D,h=h*m+y*D,p=p*m+M*D,m===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=N,c*=N,h*=N,p*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],p=r[a],d=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*p+l*f-c*d,e[t+1]=l*y+h*d+c*p-o*f,e[t+2]=c*y+h*f+o*d-l*p,e[t+3]=h*y-o*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),p=o(r/2),d=l(i/2),f=l(n/2),y=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*f*y,this._y=c*f*p-d*h*y,this._z=c*h*y+d*f*p,this._w=c*h*p-d*f*y;break;case"YXZ":this._x=d*h*p+c*f*y,this._y=c*f*p-d*h*y,this._z=c*h*y-d*f*p,this._w=c*h*p+d*f*y;break;case"ZXY":this._x=d*h*p-c*f*y,this._y=c*f*p+d*h*y,this._z=c*h*y+d*f*p,this._w=c*h*p-d*f*y;break;case"ZYX":this._x=d*h*p-c*f*y,this._y=c*f*p+d*h*y,this._z=c*h*y-d*f*p,this._w=c*h*p+d*f*y;break;case"YZX":this._x=d*h*p+c*f*y,this._y=c*f*p+d*h*y,this._z=c*h*y-d*f*p,this._w=c*h*p-d*f*y;break;case"XZY":this._x=d*h*p-c*f*y,this._y=c*f*p-d*h*y,this._z=c*h*y+d*f*p,this._w=c*h*p+d*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ri(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*p+this._w*d,this._x=i*p+this._x*d,this._y=n*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(r),i*Math.cos(r),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=n+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ri(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new C,$h=new Ii,$i=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),ba.subVectors(this.max,Ls),Ar.subVectors(e.a,Ls),Rr.subVectors(e.b,Ls),Cr.subVectors(e.c,Ls),Bn.subVectors(Rr,Ar),Fn.subVectors(Cr,Rr),ir.subVectors(Ar,Cr);let t=[0,-Bn.z,Bn.y,0,-Fn.z,Fn.y,0,-ir.z,ir.y,Bn.z,0,-Bn.x,Fn.z,0,-Fn.x,ir.z,0,-ir.x,-Bn.y,Bn.x,0,-Fn.y,Fn.x,0,-ir.y,ir.x,0];return!!fl(t,Ar,Rr,Cr,ba)&&(t=[1,0,0,0,1,0,0,0,1],!!fl(t,Ar,Rr,Cr,ba)&&(Sa.crossVectors(Bn,Fn),t=[Sa.x,Sa.y,Sa.z],fl(t,Ar,Rr,Cr,ba)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new C,new C,new C,new C,new C,new C,new C,new C],Yi=new C,Ma=new $i,Ar=new C,Rr=new C,Cr=new C,Bn=new C,Fn=new C,ir=new C,Ls=new C,ba=new C,Sa=new C,nr=new C;function fl(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){nr.fromArray(s,r);let o=n.x*Math.abs(nr.x)+n.y*Math.abs(nr.y)+n.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=i.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jd=new $i,Is=new C,ml=new C,en=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Is,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(ml)),this.expandByPoint(Is.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new C,gl=new C,Ea=new C,zn=new C,vl=new C,Ta=new C,yl=new C,is=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){gl.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(gl);let r=.5*e.distanceTo(t),a=-this.direction.dot(Ea),o=zn.dot(this.direction),l=-zn.dot(Ea),c=zn.lengthSq(),h=Math.abs(1-a*a),p,d,f,y;if(h>0)if(p=a*l-o,d=a*o-l,y=r*h,p>=0)if(d>=-y)if(d<=y){let M=1/h;p*=M,d*=M,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d<=-y?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=y?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(gl).addScaledVector(Ea,d),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let i=bn.dot(this.direction),n=bn.dot(bn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,i,n,r){vl.subVectors(t,e),Ta.subVectors(i,e),yl.crossVectors(vl,Ta);let a,o=this.direction.dot(yl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}zn.subVectors(this.origin,e);let l=a*this.direction.dot(Ta.crossVectors(zn,Ta));if(l<0)return null;let c=a*this.direction.dot(vl.cross(zn));if(c<0||l+c>o)return null;let h=-a*zn.dot(yl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class s{constructor(e,t,i,n,r,a,o,l,c,h,p,d,f,y,M,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,p,d,f,y,M,m)}set(e,t,i,n,r,a,o,l,c,h,p,d,f,y,M,m){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=n,b[1]=r,b[5]=a,b[9]=o,b[13]=l,b[2]=c,b[6]=h,b[10]=p,b[14]=d,b[3]=f,b[7]=y,b[11]=M,b[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*p,y=o*h,M=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+y*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=y+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,y=c*h,M=c*p;t[0]=d+M*o,t[4]=y*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,y=c*h,M=c*p;t[0]=d-M*o,t[4]=-a*p,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*p,y=o*h,M=o*p;t[0]=l*h,t[4]=y*c-f,t[8]=d*c+M,t[1]=l*p,t[5]=M*c+d,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,y=o*l,M=o*c;t[0]=l*h,t[4]=M-d*p,t[8]=y*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+y,t[10]=d-M*p}else if(e.order==="XZY"){let d=a*l,f=a*c,y=o*l,M=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+M,t[5]=a*h,t[9]=f*p-y,t[2]=y*p-f,t[6]=o*h,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Qd)}lookAt(e,t,i){let n=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Hn.crossVectors(i,Ci),Hn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Hn.crossVectors(i,Ci)),Hn.normalize(),wa.crossVectors(Ci,Hn),n[0]=Hn.x,n[4]=wa.x,n[8]=Ci.x,n[1]=Hn.y,n[5]=wa.y,n[9]=Ci.y,n[2]=Hn.z,n[6]=wa.z,n[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],f=i[13],y=i[2],M=i[6],m=i[10],b=i[14],v=i[3],_=i[7],D=i[11],N=i[15],P=n[0],B=n[4],j=n[8],k=n[12],Z=n[1],le=n[5],G=n[9],ie=n[13],se=n[2],ye=n[6],Ne=n[10],ge=n[14],ce=n[3],ve=n[7],ee=n[11],he=n[15];return r[0]=a*P+o*Z+l*se+c*ce,r[4]=a*B+o*le+l*ye+c*ve,r[8]=a*j+o*G+l*Ne+c*ee,r[12]=a*k+o*ie+l*ge+c*he,r[1]=h*P+p*Z+d*se+f*ce,r[5]=h*B+p*le+d*ye+f*ve,r[9]=h*j+p*G+d*Ne+f*ee,r[13]=h*k+p*ie+d*ge+f*he,r[2]=y*P+M*Z+m*se+b*ce,r[6]=y*B+M*le+m*ye+b*ve,r[10]=y*j+M*G+m*Ne+b*ee,r[14]=y*k+M*ie+m*ge+b*he,r[3]=v*P+_*Z+D*se+N*ce,r[7]=v*B+_*le+D*ye+N*ve,r[11]=v*j+_*G+D*Ne+N*ee,r[15]=v*k+_*ie+D*ge+N*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],f=e[14];return e[3]*(+r*l*p-n*c*p-r*o*d+i*c*d+n*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+r*a*d-n*a*f+n*c*h-r*l*h)+e[11]*(+t*c*p-t*o*f-r*a*p+i*a*f+r*o*h-i*c*h)+e[15]*(-n*o*h-t*l*p+t*o*d+n*a*p-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],f=e[11],y=e[12],M=e[13],m=e[14],b=e[15],v=p*m*c-M*d*c+M*l*f-o*m*f-p*l*b+o*d*b,_=y*d*c-h*m*c-y*l*f+a*m*f+h*l*b-a*d*b,D=h*M*c-y*p*c+y*o*f-a*M*f-h*o*b+a*p*b,N=y*p*l-h*M*l-y*o*d+a*M*d+h*o*m-a*p*m,P=t*v+i*_+n*D+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=v*B,e[1]=(M*d*r-p*m*r-M*n*f+i*m*f+p*n*b-i*d*b)*B,e[2]=(o*m*r-M*l*r+M*n*c-i*m*c-o*n*b+i*l*b)*B,e[3]=(p*l*r-o*d*r-p*n*c+i*d*c+o*n*f-i*l*f)*B,e[4]=_*B,e[5]=(h*m*r-y*d*r+y*n*f-t*m*f-h*n*b+t*d*b)*B,e[6]=(y*l*r-a*m*r-y*n*c+t*m*c+a*n*b-t*l*b)*B,e[7]=(a*d*r-h*l*r+h*n*c-t*d*c-a*n*f+t*l*f)*B,e[8]=D*B,e[9]=(y*p*r-h*M*r-y*i*f+t*M*f+h*i*b-t*p*b)*B,e[10]=(a*M*r-y*o*r+y*i*c-t*M*c-a*i*b+t*o*b)*B,e[11]=(h*o*r-a*p*r-h*i*c+t*p*c+a*i*f-t*o*f)*B,e[12]=N*B,e[13]=(h*M*n-y*p*n+y*i*d-t*M*d-h*i*m+t*p*m)*B,e[14]=(y*o*n-a*M*n-y*i*l+t*M*l+a*i*m-t*o*m)*B,e[15]=(a*p*n-h*o*n+h*i*l-t*p*l-a*i*d+t*o*d)*B,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,f=r*h,y=r*p,M=a*h,m=a*p,b=o*p,v=l*c,_=l*h,D=l*p,N=i.x,P=i.y,B=i.z;return n[0]=(1-(M+b))*N,n[1]=(f+D)*N,n[2]=(y-_)*N,n[3]=0,n[4]=(f-D)*P,n[5]=(1-(d+b))*P,n[6]=(m+v)*P,n[7]=0,n[8]=(y+_)*B,n[9]=(m-v)*B,n[10]=(1-(d+M))*B,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Pr.set(n[0],n[1],n[2]).length(),a=Pr.set(n[4],n[5],n[6]).length(),o=Pr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Zi.copy(this);let l=1/r,c=1/a,h=1/o;return Zi.elements[0]*=l,Zi.elements[1]*=l,Zi.elements[2]*=l,Zi.elements[4]*=c,Zi.elements[5]*=c,Zi.elements[6]*=c,Zi.elements[8]*=h,Zi.elements[9]*=h,Zi.elements[10]*=h,t.setFromRotationMatrix(Zi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(i-n),p=(t+e)/(t-e),d=(i+n)/(i-n),f,y;if(o===es)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else{if(o!==oo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),y=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),p=1/(a-r),d=(t+e)*c,f=(i+n)*h,y,M;if(o===es)y=(a+r)*p,M=-2*p;else{if(o!==oo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);y=r*p,M=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new C,Zi=new vt,Kd=new C(0,0,0),Qd=new C(1,1,1),Hn=new C,wa=new C,Ci=new C,eu=new vt,tu=new Ii,fo=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],p=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ri(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ri(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ri(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ri(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fo.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},$d=0,iu=new C,Lr=new Ii,Sn=new vt,Aa=new C,Us=new C,ep=new C,tp=new Ii,nu=new C(1,0,0),ru=new C(0,1,0),su=new C(0,0,1),ip={type:"added"},np={type:"removed"},kt=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new fo,i=new Ii,n=new C(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new vt},normalMatrix:{value:new bt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Aa.copy(e):Aa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Us,Aa,this.up):Sn.lookAt(Aa,Us,this.up),this.quaternion.setFromRotationMatrix(Sn),n&&(Sn.extractRotation(n.matrixWorld),Lr.setFromRotationMatrix(Sn),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ip)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(np)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let r=t[i];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++){let o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};kt.DEFAULT_UP=new C(0,1,0),kt.DEFAULT_MATRIX_AUTO_UPDATE=!0,kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ji=new C,En=new C,_l=new C,Tn=new C,Ir=new C,Ur=new C,au=new C,xl=new C,Ml=new C,bl=new C,Ra=!1,Wn=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ji.subVectors(e,t),n.cross(Ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ji.subVectors(n,t),En.subVectors(i,t),_l.subVectors(e,t);let a=Ji.dot(Ji),o=Ji.dot(En),l=Ji.dot(_l),c=En.dot(En),h=En.dot(_l),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-o*h)*d,y=(a*h-o*l)*d;return r.set(1-f-y,y,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Tn)!==null&&Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getUV(e,t,i,n,r,a,o,l){return Ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ra=!0),this.getInterpolation(e,t,i,n,r,a,o,l)}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static isFrontFacing(e,t,i,n){return Ji.subVectors(i,t),En.subVectors(e,t),Ji.cross(En).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),En.subVectors(this.a,this.b),.5*Ji.cross(En).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,r){return Ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ra=!0),s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Ir.subVectors(n,i),Ur.subVectors(r,i),xl.subVectors(e,i);let l=Ir.dot(xl),c=Ur.dot(xl);if(l<=0&&c<=0)return t.copy(i);Ml.subVectors(e,n);let h=Ir.dot(Ml),p=Ur.dot(Ml);if(h>=0&&p<=h)return t.copy(n);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ir,a);bl.subVectors(e,r);let f=Ir.dot(bl),y=Ur.dot(bl);if(y>=0&&f<=y)return t.copy(r);let M=f*c-l*y;if(M<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Ur,o);let m=h*y-f*p;if(m<=0&&p-h>=0&&f-y>=0)return au.subVectors(r,n),o=(p-h)/(p-h+(f-y)),t.copy(n).addScaledVector(au,o);let b=1/(m+M+d);return a=M*b,o=d*b,t.copy(i).addScaledVector(Ir,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Sl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ut.workingColorSpace){if(e=Yl(e,1),t=ri(t,0,1),i=ri(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sl(a,r,e+1/3),this.g=Sl(a,r,e),this.b=Sl(a,r,e-1/3)}return Ut.toWorkingColorSpace(this,n),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=ul(e.r),this.g=ul(e.g),this.b=ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ut.fromWorkingColorSpace(di.copy(this),e),65536*Math.round(ri(255*di.r,0,255))+256*Math.round(ri(255*di.g,0,255))+Math.round(ri(255*di.b,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(di.copy(this),t);let i=di.r,n=di.g,r=di.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(n-r)/p+(n<r?6:0);break;case n:l=(r-i)/p+2;break;case r:l=(i-n)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=Ft){Ut.fromWorkingColorSpace(di.copy(this),e);let t=di.r,i=di.g,n=di.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Ca);let i=ks(Gn.h,Ca.h,t),n=ks(Gn.s,Ca.s,t),r=ks(Gn.l,Ca.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Xe;Xe.NAMES=pd;var rp=0,fn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=1,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=kl,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==kl&&(i.blendDst=this.blendDst),this.blendEquation!==or&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sm=sp();function sp(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var Zt=new C,Pa=new xe,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var go=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vo=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var ap=0,Gi=new vt,El=new kt,Dr=new C,Pi=new $i,Ds=new $i,ni=new C,_t=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?vo:go)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,i){return Gi.makeTranslation(e,t,i),this.applyMatrix4(Gi),this}scale(e,t,i){return Gi.makeScale(e,t,i),this.applyMatrix4(Gi),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(Pi.min,Ds.min),Pi.expandByPoint(ni),ni.addVectors(Pi.max,Ds.max),Pi.expandByPoint(ni)):(Pi.expandByPoint(Ds.min),Pi.expandByPoint(Ds.max))}Pi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),ni.add(Dr)),n=Math.max(n,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,r=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let Z=0;Z<o;Z++)c[Z]=new C,h[Z]=new C;let p=new C,d=new C,f=new C,y=new xe,M=new xe,m=new xe,b=new C,v=new C;function _(Z,le,G){p.fromArray(n,3*Z),d.fromArray(n,3*le),f.fromArray(n,3*G),y.fromArray(a,2*Z),M.fromArray(a,2*le),m.fromArray(a,2*G),d.sub(p),f.sub(p),M.sub(y),m.sub(y);let ie=1/(M.x*m.y-m.x*M.y);isFinite(ie)&&(b.copy(d).multiplyScalar(m.y).addScaledVector(f,-M.y).multiplyScalar(ie),v.copy(f).multiplyScalar(M.x).addScaledVector(d,-m.x).multiplyScalar(ie),c[Z].add(b),c[le].add(b),c[G].add(b),h[Z].add(v),h[le].add(v),h[G].add(v))}let D=this.groups;D.length===0&&(D=[{start:0,count:i.length}]);for(let Z=0,le=D.length;Z<le;++Z){let G=D[Z],ie=G.start;for(let se=ie,ye=ie+G.count;se<ye;se+=3)_(i[se+0],i[se+1],i[se+2])}let N=new C,P=new C,B=new C,j=new C;function k(Z){B.fromArray(r,3*Z),j.copy(B);let le=c[Z];N.copy(le),N.sub(B.multiplyScalar(B.dot(le))).normalize(),P.crossVectors(j,le);let G=P.dot(h[Z])<0?-1:1;l[4*Z]=N.x,l[4*Z+1]=N.y,l[4*Z+2]=N.z,l[4*Z+3]=G}for(let Z=0,le=D.length;Z<le;++Z){let G=D[Z],ie=G.start;for(let se=ie,ye=ie+G.count;se<ye;se+=3)k(i[se+0]),k(i[se+1]),k(i[se+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,p=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let y=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,y),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(n,r),h.cross(p),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(n,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),f=0,y=0;for(let M=0,m=l.length;M<m;M++){f=o.isInterleavedBufferAttribute?l[M]*o.data.stride+o.offset:l[M]*h;for(let b=0;b<h;b++)d[y++]=c[f++]}return new yt(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new vt,rr=new is,La=new en,lu=new C,Nr=new C,Or=new C,Br=new C,Tl=new C,Ia=new C,Ua=new xe,Da=new xe,Na=new xe,cu=new C,hu=new C,uu=new C,Oa=new C,Ba=new C,nt=class extends kt{constructor(e=new _t,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Tl.fromBufferAttribute(p,e),a?Ia.addScaledVector(Tl,h):Ia.addScaledVector(Tl.sub(t),h))}t.add(Ia)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),rr.copy(e.ray).recast(e.near),La.containsPoint(rr.origin)===!1&&(rr.intersectSphere(La,lu)===null||rr.origin.distanceToSquared(lu)>(e.far-e.near)**2))return;ou.copy(r).invert(),rr.copy(e.ray).applyMatrix4(ou),i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,rr)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,M=d.length;y<M;y++){let m=d[y],b=a[m.materialIndex];for(let v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));v<_;v+=3)n=Fa(this,b,e,i,c,h,p,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let y=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);y<M;y+=3)n=Fa(this,a,e,i,c,h,p,o.getX(y),o.getX(y+1),o.getX(y+2)),n&&(n.faceIndex=Math.floor(y/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let y=0,M=d.length;y<M;y++){let m=d[y],b=a[m.materialIndex];for(let v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));v<_;v+=3)n=Fa(this,b,e,i,c,h,p,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let y=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);y<M;y+=3)n=Fa(this,a,e,i,c,h,p,y,y+1,y+2),n&&(n.faceIndex=Math.floor(y/3),t.push(n))}};function Fa(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,Nr),s.getVertexPosition(l,Or),s.getVertexPosition(c,Br);let h=(function(p,d,f,y,M,m,b,v){let _;if(_=d.side===pi?y.intersectTriangle(b,m,M,!0,v):y.intersectTriangle(M,m,b,d.side===qn,v),_===null)return null;Ba.copy(v),Ba.applyMatrix4(p.matrixWorld);let D=f.ray.origin.distanceTo(Ba);return D<f.near||D>f.far?null:{distance:D,point:Ba.clone(),object:p}})(s,e,t,i,Nr,Or,Br,Oa);if(h){n&&(Ua.fromBufferAttribute(n,o),Da.fromBufferAttribute(n,l),Na.fromBufferAttribute(n,c),h.uv=Wn.getInterpolation(Oa,Nr,Or,Br,Ua,Da,Na,new xe)),r&&(Ua.fromBufferAttribute(r,o),Da.fromBufferAttribute(r,l),Na.fromBufferAttribute(r,c),h.uv1=Wn.getInterpolation(Oa,Nr,Or,Br,Ua,Da,Na,new xe),h.uv2=h.uv1),a&&(cu.fromBufferAttribute(a,o),hu.fromBufferAttribute(a,l),uu.fromBufferAttribute(a,c),h.normal=Wn.getInterpolation(Oa,Nr,Or,Br,cu,hu,uu,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new C,materialIndex:0};Wn.getNormal(Nr,Or,Br,p.normal),h.face=p}return h}var Ui=class s extends _t{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,f=0;function y(M,m,b,v,_,D,N,P,B,j,k){let Z=D/B,le=N/j,G=D/2,ie=N/2,se=P/2,ye=B+1,Ne=j+1,ge=0,ce=0,ve=new C;for(let ee=0;ee<Ne;ee++){let he=ee*le-ie;for(let Oe=0;Oe<ye;Oe++){let U=Oe*Z-G;ve[M]=U*v,ve[m]=he*_,ve[b]=se,c.push(ve.x,ve.y,ve.z),ve[M]=0,ve[m]=0,ve[b]=P>0?1:-1,h.push(ve.x,ve.y,ve.z),p.push(Oe/B),p.push(1-ee/j),ge+=1}}for(let ee=0;ee<j;ee++)for(let he=0;he<B;he++){let Oe=d+he+ye*ee,U=d+he+ye*(ee+1),L=d+(he+1)+ye*(ee+1),J=d+(he+1)+ye*ee;l.push(Oe,U,J),l.push(U,L,J),ce+=6}o.addGroup(f,ce,k),f+=ce,d+=ge}y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,n,a,2),y("x","z","y",1,-1,e,i,-t,n,a,3),y("x","y","z",1,-1,e,t,i,n,r,4),y("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ns(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function vi(s){let e={};for(let t=0;t<s.length;t++){let i=ns(s[t]);for(let n in i)e[n]=i[n]}return e}function fd(s){return s.getRenderTarget()===null?s.outputColorSpace:Ut.workingColorSpace}var ms={clone:ns,merge:vi},Jt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zs=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=es}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=class extends Zs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ts*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*qr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ts*Math.atan(Math.tan(.5*qr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*qr*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Ql=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new oi(Fr,1,e,t);n.layers=this.layers,this.add(n);let r=new oi(Fr,1,e,t);r.layers=this.layers,this.add(r);let a=new oi(Fr,1,e,t);a.layers=this.layers,this.add(a);let o=new oi(Fr,1,e,t);o.layers=this.layers,this.add(o);let l=new oi(Fr,1,e,t);l.layers=this.layers,this.add(l);let c=new oi(Fr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===es)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==oo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},yo=class extends Si{constructor(e,t,i,n,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Jr,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(Vs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===pr?Ft:un),this.texture=new yo(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ui(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:0});r.uniforms.tEquirect.value=t;let a=new nt(n,r),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=Li),new Ql(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},wl=new C,op=new C,lp=new bt,An=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=wl.subVectors(i,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lp.getNormalMatrix(e),n=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new en,za=new C,rs=class{constructor(e=new An,t=new An,i=new An,n=new An,r=new An,a=new An){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],p=n[6],d=n[7],f=n[8],y=n[9],M=n[10],m=n[11],b=n[12],v=n[13],_=n[14],D=n[15];if(i[0].setComponents(l-r,d-c,m-f,D-b).normalize(),i[1].setComponents(l+r,d+c,m+f,D+b).normalize(),i[2].setComponents(l+a,d+h,m+y,D+v).normalize(),i[3].setComponents(l-a,d-h,m-y,D-v).normalize(),i[4].setComponents(l-o,d-p,m-M,D-_).normalize(),t===es)i[5].setComponents(l+o,d+p,m+M,D+_).normalize();else{if(t!==oo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,M,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(za.x=n.normal.x>0?e.max.x:e.min.x,za.y=n.normal.y>0?e.max.y:e.min.y,za.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function md(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cp(s,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=i.get(n);r&&(s.deleteBuffer(r.buffer),i.delete(n))},update:function(n,r){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=s.createBuffer(),f;if(s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=s.HALF_FLOAT}else f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);f=s.UNSIGNED_BYTE}return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(n,r));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,d=l.updateRanges;if(s.bindBuffer(c,o),p.count===-1&&d.length===0&&s.bufferSubData(c,0,h),d.length!==0){for(let f=0,y=d.length;f<y;f++){let M=d[f];t?s.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count):s.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h.subarray(M.start,M.start+M.count))}l.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):s.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(a.buffer,n,r),a.version=n.version}}}}var ki=class s extends _t{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,p=e/o,d=t/l,f=[],y=[],M=[],m=[];for(let b=0;b<h;b++){let v=b*d-a;for(let _=0;_<c;_++){let D=_*p-r;y.push(D,-v,0),M.push(0,0,1),m.push(_/o),m.push(1-b/l)}}for(let b=0;b<l;b++)for(let v=0;v<o;v++){let _=v+c*b,D=v+c*(b+1),N=v+1+c*(b+1),P=v+1+c*b;f.push(_,D,P),f.push(D,N,P)}this.setIndex(f),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},dt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ie={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},cn={basic:{uniforms:vi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:vi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:vi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:vi([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:vi([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:vi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:vi([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:vi([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:vi([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:vi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:vi([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:vi([Ie.common,Ie.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:vi([Ie.lights,Ie.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};cn.physical={uniforms:vi([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ha={r:0,b:0,g:0};function hp(s,e,t,i,n,r,a){let o=new Xe(0),l,c,h=r===!0?0:1,p=null,d=0,f=null;function y(M,m){M.getRGB(Ha,fd(s)),i.buffers.color.setClear(Ha.r,Ha.g,Ha.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(M,m=1){o.set(M),h=m,y(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,y(o,h)},render:function(M,m){let b=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?y(o,h):v&&v.isColor&&(y(v,1),b=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===No)?(c===void 0&&(c=new nt(new Ui(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ns(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(v.colorSpace)!==Ot,p===v&&d===v.version&&f===s.toneMapping||(c.material.needsUpdate=!0,p=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new ki(2,2),new Jt({name:"BackgroundMaterial",uniforms:ns(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&d===v.version&&f===s.toneMapping||(l.material.needsUpdate=!0,p=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}}}function up(s,e,t,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=f(null),c=l,h=!1;function p(N){return i.isWebGL2?s.bindVertexArray(N):r.bindVertexArrayOES(N)}function d(N){return i.isWebGL2?s.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function f(N){let P=[],B=[],j=[];for(let k=0;k<n;k++)P[k]=0,B[k]=0,j[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:j,object:N,attributes:{},index:null}}function y(){let N=c.newAttributes;for(let P=0,B=N.length;P<B;P++)N[P]=0}function M(N){m(N,0)}function m(N,P){let B=c.newAttributes,j=c.enabledAttributes,k=c.attributeDivisors;B[N]=1,j[N]===0&&(s.enableVertexAttribArray(N),j[N]=1),k[N]!==P&&((i.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,P),k[N]=P)}function b(){let N=c.newAttributes,P=c.enabledAttributes;for(let B=0,j=P.length;B<j;B++)P[B]!==N[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function v(N,P,B,j,k,Z,le){le===!0?s.vertexAttribIPointer(N,P,B,k,Z):s.vertexAttribPointer(N,P,B,j,k,Z)}function _(){D(),h=!0,c!==l&&(c=l,p(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(N,P,B,j,k){let Z=!1;if(a){let le=(function(G,ie,se){let ye=se.wireframe===!0,Ne=o[G.id];Ne===void 0&&(Ne={},o[G.id]=Ne);let ge=Ne[ie.id];ge===void 0&&(ge={},Ne[ie.id]=ge);let ce=ge[ye];return ce===void 0&&(ce=f(i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),ge[ye]=ce),ce})(j,B,P);c!==le&&(c=le,p(c.object)),Z=(function(G,ie,se,ye){let Ne=c.attributes,ge=ie.attributes,ce=0,ve=se.getAttributes();for(let ee in ve)if(ve[ee].location>=0){let he=Ne[ee],Oe=ge[ee];if(Oe===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(Oe=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(Oe=G.instanceColor)),he===void 0||he.attribute!==Oe||Oe&&he.data!==Oe.data)return!0;ce++}return c.attributesNum!==ce||c.index!==ye})(N,j,B,k),Z&&(function(G,ie,se,ye){let Ne={},ge=ie.attributes,ce=0,ve=se.getAttributes();for(let ee in ve)if(ve[ee].location>=0){let he=ge[ee];he===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(he=G.instanceColor));let Oe={};Oe.attribute=he,he&&he.data&&(Oe.data=he.data),Ne[ee]=Oe,ce++}c.attributes=Ne,c.attributesNum=ce,c.index=ye})(N,j,B,k)}else{let le=P.wireframe===!0;c.geometry===j.id&&c.program===B.id&&c.wireframe===le||(c.geometry=j.id,c.program=B.id,c.wireframe=le,Z=!0)}k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,(function(le,G,ie,se){if(i.isWebGL2===!1&&(le.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ye=se.attributes,Ne=ie.getAttributes(),ge=G.defaultAttributeValues;for(let ce in Ne){let ve=Ne[ce];if(ve.location>=0){let ee=ye[ce];if(ee===void 0&&(ce==="instanceMatrix"&&le.instanceMatrix&&(ee=le.instanceMatrix),ce==="instanceColor"&&le.instanceColor&&(ee=le.instanceColor)),ee!==void 0){let he=ee.normalized,Oe=ee.itemSize,U=t.get(ee);if(U===void 0)continue;let L=U.buffer,J=U.type,ue=U.bytesPerElement,V=i.isWebGL2===!0&&(J===s.INT||J===s.UNSIGNED_INT||ee.gpuType===rd);if(ee.isInterleavedBufferAttribute){let te=ee.data,W=te.stride,q=ee.offset;if(te.isInstancedInterleavedBuffer){for(let K=0;K<ve.locationSize;K++)m(ve.location+K,te.meshPerAttribute);le.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let K=0;K<ve.locationSize;K++)M(ve.location+K);s.bindBuffer(s.ARRAY_BUFFER,L);for(let K=0;K<ve.locationSize;K++)v(ve.location+K,Oe/ve.locationSize,J,he,W*ue,(q+Oe/ve.locationSize*K)*ue,V)}else{if(ee.isInstancedBufferAttribute){for(let te=0;te<ve.locationSize;te++)m(ve.location+te,ee.meshPerAttribute);le.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let te=0;te<ve.locationSize;te++)M(ve.location+te);s.bindBuffer(s.ARRAY_BUFFER,L);for(let te=0;te<ve.locationSize;te++)v(ve.location+te,Oe/ve.locationSize,J,he,Oe*ue,Oe/ve.locationSize*te*ue,V)}}else if(ge!==void 0){let he=ge[ce];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(ve.location,he);break;case 3:s.vertexAttrib3fv(ve.location,he);break;case 4:s.vertexAttrib4fv(ve.location,he);break;default:s.vertexAttrib1fv(ve.location,he)}}}}b()})(N,P,B,j),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))},reset:_,resetDefaultState:D,dispose:function(){_();for(let N in o){let P=o[N];for(let B in P){let j=P[B];for(let k in j)d(j[k].object),delete j[k];delete P[B]}delete o[N]}},releaseStatesOfGeometry:function(N){if(o[N.id]===void 0)return;let P=o[N.id];for(let B in P){let j=P[B];for(let k in j)d(j[k].object),delete j[k];delete P[B]}delete o[N.id]},releaseStatesOfProgram:function(N){for(let P in o){let B=o[P];if(B[N.id]===void 0)continue;let j=B[N.id];for(let k in j)d(j[k].object),delete j[k];delete B[N.id]}},initAttributes:y,enableAttribute:M,disableUnusedAttributes:b}}function dp(s,e,t,i){let n=i.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){s.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=s,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](r,a,o,l),t.update(o,r,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(r,a,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,r,1)}}}function pp(s,e,t){let i;function n(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=r||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,_=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:f,maxAttributes:y,maxVertexUniforms:M,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:v&&_,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function fp(s){let e=this,t=null,i=0,n=!1,r=!1,a=new An,o=new bt,l={value:null,needsUpdate:!1};function c(h,p,d,f){let y=h!==null?h.length:0,M=null;if(y!==0){if(M=l.value,f!==!0||M===null){let m=d+4*y,b=p.matrixWorldInverse;o.getNormalMatrix(b),(M===null||M.length<m)&&(M=new Float32Array(m));for(let v=0,_=d;v!==y;++v,_+=4)a.copy(h[v]).applyMatrix4(b,o),a.normal.toArray(M,_),M[_+3]=a.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,M}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||n;return n=p,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,d){let f=h.clippingPlanes,y=h.clipIntersection,M=h.clipShadows,m=s.get(h);if(!n||f===null||f.length===0||r&&!M)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let b=r?0:i,v=4*b,_=m.clippingState||null;l.value=_,_=c(f,p,v,d);for(let D=0;D!==v;++D)_[D]=t[D];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}}}function mp(s){let e=new WeakMap;function t(n,r){return r===Vl?n.mapping=Jr:r===Wl&&(n.mapping=Kr),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Vl||r===Wl){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new $l(a.height/2);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var ss=class extends Zs{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=[.125,.215,.35,.446,.526,.582],Ns=20,Al=new ss,pu=new Xe,Rl=null,Cl=0,Pl=0,ar=(1+Math.sqrt(5))/2,zr=1/ar,fu=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,ar,zr),new C(0,ar,-zr),new C(zr,0,ar),new C(-zr,0,ar),new C(ar,zr,0),new C(-ar,zr,0)],as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rl,Cl,Pl),e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:Qi,format:hn,colorSpace:Cn,depthBuffer:!1},n=mu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,p=a-4+1+du.length;for(let d=0;d<p;d++){let f=Math.pow(2,h);l.push(f);let y=1/f;d>a-4?y=du[d-a+4-1]:d===0&&(y=0),c.push(y);let M=1/(f-2),m=-M,b=1+M,v=[m,m,b,m,b,b,m,m,b,b,m,b],_=6,D=6,N=3,P=2,B=1,j=new Float32Array(N*D*_),k=new Float32Array(P*D*_),Z=new Float32Array(B*D*_);for(let G=0;G<_;G++){let ie=G%3*2/3-1,se=G>2?0:-1,ye=[ie,se,0,ie+2/3,se,0,ie+2/3,se+1,0,ie,se,0,ie+2/3,se+1,0,ie,se+1,0];j.set(ye,N*D*G),k.set(v,P*D*G);let Ne=[G,G,G,G,G,G];Z.set(Ne,B*D*G)}let le=new _t;le.setAttribute("position",new yt(j,N)),le.setAttribute("uv",new yt(k,P)),le.setAttribute("faceIndex",new yt(Z,B)),o.push(le),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ns),h=new C(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Al)}_sceneToCubeUV(e,t,i,n){let r=new oi(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(pu),l.toneMapping=Xn,l.autoClear=!1;let p=new qt({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),d=new nt(new Ui,p),f=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,f=!0):(p.color.copy(pu),f=!0);for(let M=0;M<6;M++){let m=M%3;m===0?(r.up.set(0,a[M],0),r.lookAt(o[M],0,0)):m===1?(r.up.set(0,0,a[M]),r.lookAt(0,o[M],0)):(r.up.set(0,a[M],0),r.lookAt(0,0,o[M]));let b=this._cubeSize;Ga(n,m*b,M>2?b:0,b,b),l.setRenderTarget(n),f&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Jr||e.mapping===Kr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Ga(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Al)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=fu[(n-1)%fu.length];this._blur(e,n-1,n,r,a)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new nt(this._lodPlanes[n],c),p=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,y=r/f,M=isFinite(r)?1+Math.floor(3*y):Ns;M>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to 20`);let m=[],b=0;for(let D=0;D<Ns;++D){let N=D/y,P=Math.exp(-N*N/2);m.push(P),D===0?b+=P:D<M&&(b+=2*P)}for(let D=0;D<m.length;D++)m[D]=m[D]/b;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=f,p.mipInt.value=v-i;let _=this._sizeLods[n];Ga(t,3*_*(n>v-4?n-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Al)}};function mu(s,e,t){let i=new _i(s,e,t);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ga(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function gu(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vu(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function gp(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Vl||r===Wl,o=r===Jr||r===Kr;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new as(s)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let d=0;d<p;d++)c[d]!==void 0&&h++;return h===p})(l)){t===null&&(t=new as(s));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function vp(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function yp(s,e,t,i){let n={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let d=c.morphAttributes[p];for(let f=0,y=d.length;f<y;f++)e.remove(d[f])}c.removeEventListener("dispose",a),delete n[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,d=0;if(h!==null){let M=h.array;d=h.version;for(let m=0,b=M.length;m<b;m+=3){let v=M[m+0],_=M[m+1],D=M[m+2];c.push(v,_,_,D,D,v)}}else{if(p===void 0)return;{let M=p.array;d=p.version;for(let m=0,b=M.length/3-1;m<b;m+=3){let v=m+0,_=m+1,D=m+2;c.push(v,_,_,D,D,v)}}}let f=new(dd(c)?vo:go)(c,1);f.version=d;let y=r.get(l);y&&e.remove(y),r.set(l,f)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],s.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let d=h[p];for(let f=0,y=d.length;f<y;f++)e.update(d[f],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function _p(s,e,t,i){let n=i.isWebGL2,r,a,o;this.setMode=function(l){r=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){s.drawElements(r,c,a,l*o),t.update(c,r,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,d;if(n)p=s,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[d](r,c,a,l*o,h),t.update(c,r,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{p.multiDrawElementsWEBGL(r,c,0,a,l,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,r,1)}}}function xp(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Mp(s,e){return s[0]-e[0]}function bp(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Sp(s,e,t){let i={},n=new Float32Array(8),r=new WeakMap,a=new Lt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=d!==void 0?d.length:0,y=r.get(c);if(y===void 0||y.count!==f){let ie=function(){le.dispose(),r.delete(c),c.removeEventListener("dispose",ie)};y!==void 0&&y.texture.dispose();let b=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,D=c.morphAttributes.position||[],N=c.morphAttributes.normal||[],P=c.morphAttributes.color||[],B=0;b===!0&&(B=1),v===!0&&(B=2),_===!0&&(B=3);let j=c.attributes.position.count*B,k=1;j>e.maxTextureSize&&(k=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);let Z=new Float32Array(j*k*4*f),le=new po(Z,j,k,f);le.type=Vn,le.needsUpdate=!0;let G=4*B;for(let se=0;se<f;se++){let ye=D[se],Ne=N[se],ge=P[se],ce=j*k*4*se;for(let ve=0;ve<ye.count;ve++){let ee=ve*G;b===!0&&(a.fromBufferAttribute(ye,ve),Z[ce+ee+0]=a.x,Z[ce+ee+1]=a.y,Z[ce+ee+2]=a.z,Z[ce+ee+3]=0),v===!0&&(a.fromBufferAttribute(Ne,ve),Z[ce+ee+4]=a.x,Z[ce+ee+5]=a.y,Z[ce+ee+6]=a.z,Z[ce+ee+7]=0),_===!0&&(a.fromBufferAttribute(ge,ve),Z[ce+ee+8]=a.x,Z[ce+ee+9]=a.y,Z[ce+ee+10]=a.z,Z[ce+ee+11]=ge.itemSize===4?a.w:1)}}y={count:f,texture:le,size:new xe(j,k)},r.set(c,y),c.addEventListener("dispose",ie)}let M=0;for(let b=0;b<p.length;b++)M+=p[b];let m=c.morphTargetsRelative?1:1-M;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",p),h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let d=p===void 0?0:p.length,f=i[c.id];if(f===void 0||f.length!==d){f=[];for(let v=0;v<d;v++)f[v]=[v,0];i[c.id]=f}for(let v=0;v<d;v++){let _=f[v];_[0]=v,_[1]=p[v]}f.sort(bp);for(let v=0;v<8;v++)v<d&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Mp);let y=c.morphAttributes.position,M=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let _=o[v],D=_[0],N=_[1];D!==Number.MAX_SAFE_INTEGER&&N?(y&&c.getAttribute("morphTarget"+v)!==y[D]&&c.setAttribute("morphTarget"+v,y[D]),M&&c.getAttribute("morphNormal"+v)!==M[D]&&c.setAttribute("morphNormal"+v,M[D]),n[v]=N,m+=N):(y&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),M&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),n[v]=0)}let b=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",b),h.getUniforms().setValue(s,"morphTargetInfluences",n)}}}}function Ep(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var _o=class extends Si{constructor(e,t,i,n,r,a,o,l,c,h){if((h=h!==void 0?h:dr)!==dr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===dr&&(i=kn),i===void 0&&h===$r&&(i=ur),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yi,this.minFilter=l!==void 0?l:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gd=new Si,vd=new _o(1,1);vd.compareFunction=515;var yd=new po,_d=new Kl,xd=new yo,yu=[],_u=[],xu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function gs(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=yu[n];if(r===void 0&&(r=new Float32Array(n),yu[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ei(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Bo(s,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Tp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function wp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),ei(t,e)}}function Ap(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),ei(t,e)}}function Rp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),ei(t,e)}}function Cp(s,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ei(t,e)}else{if($t(t,i))return;bu.set(i),s.uniformMatrix2fv(this.addr,!1,bu),ei(t,i)}}function Pp(s,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ei(t,e)}else{if($t(t,i))return;Mu.set(i),s.uniformMatrix3fv(this.addr,!1,Mu),ei(t,i)}}function Lp(s,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ei(t,e)}else{if($t(t,i))return;xu.set(i),s.uniformMatrix4fv(this.addr,!1,xu),ei(t,i)}}function Ip(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Up(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),ei(t,e)}}function Dp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),ei(t,e)}}function Np(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),ei(t,e)}}function Op(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),ei(t,e)}}function Fp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),ei(t,e)}}function zp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),ei(t,e)}}function Hp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r=this.type===s.SAMPLER_2D_SHADOW?vd:gd;t.setTexture2D(e||r,n)}function Gp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||_d,n)}function kp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||xd,n)}function Vp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||yd,n)}function Wp(s,e){s.uniform1fv(this.addr,e)}function Xp(s,e){let t=gs(e,this.size,2);s.uniform2fv(this.addr,t)}function jp(s,e){let t=gs(e,this.size,3);s.uniform3fv(this.addr,t)}function qp(s,e){let t=gs(e,this.size,4);s.uniform4fv(this.addr,t)}function Yp(s,e){let t=gs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Zp(s,e){let t=gs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jp(s,e){let t=gs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kp(s,e){s.uniform1iv(this.addr,e)}function Qp(s,e){s.uniform2iv(this.addr,e)}function $p(s,e){s.uniform3iv(this.addr,e)}function ef(s,e){s.uniform4iv(this.addr,e)}function tf(s,e){s.uniform1uiv(this.addr,e)}function nf(s,e){s.uniform2uiv(this.addr,e)}function rf(s,e){s.uniform3uiv(this.addr,e)}function sf(s,e){s.uniform4uiv(this.addr,e)}function af(s,e,t){let i=this.cache,n=e.length,r=Bo(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||gd,r[a])}function of(s,e,t){let i=this.cache,n=e.length,r=Bo(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||_d,r[a])}function lf(s,e,t){let i=this.cache,n=e.length,r=Bo(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||xd,r[a])}function cf(s,e,t){let i=this.cache,n=e.length,r=Bo(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||yd,r[a])}var ec=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Tp;case 35664:return wp;case 35665:return Ap;case 35666:return Rp;case 35674:return Cp;case 35675:return Pp;case 35676:return Lp;case 5124:case 35670:return Ip;case 35667:case 35671:return Up;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Op;case 36294:return Bp;case 36295:return Fp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Vp}})(t.type)}},tc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Wp;case 35664:return Xp;case 35665:return jp;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return $p;case 35669:case 35673:return ef;case 5125:return tf;case 36294:return nf;case 36295:return rf;case 36296:return sf;case 35678:case 36198:case 36298:case 36306:case 35682:return af;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return cf}})(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Su(s,e){s.seq.push(e),s.map[e.id]=e}function hf(s,e,t){let i=s.name,n=i.length;for(Ll.lastIndex=0;;){let r=Ll.exec(i),a=Ll.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Su(t,c===void 0?new ec(o,s,e):new tc(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new ic(o),Su(t,h)),t=h}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);hf(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Eu(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var uf=37297,df=0;function Tu(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=p;f<d;f++){let y=f+1;h.push(`${y===l?">":" "} ${y}: ${c[f]}`)}return h.join(`
`)})(s.getShaderSource(e),a)}return n}function pf(s,e){let t=(function(i){let n=Ut.getPrimaries(Ut.workingColorSpace),r=Ut.getPrimaries(i),a;switch(n===r?a="":n===ao&&r===so?a="LinearDisplayP3ToLinearSRGB":n===so&&r===ao&&(a="LinearSRGBToLinearDisplayP3"),i){case Cn:case Oo:return[a,"LinearTransferOETF"];case Ft:case qc:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ff(s,e){let t;switch(e){case Hd:t="Linear";break;case Xc:t="Reinhard";break;case Gd:t="OptimizedCineon";break;case kd:t="ACESFilmic";break;case Wd:t="AgX";break;case Vd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Hr(s){return s!==""}function wu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mf=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(s){return s.replace(mf,vf)}var gf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vf(s,e){let t=dt[e];if(t===void 0){let i=gf.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return nc(t)}var yf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(s){return s.replace(yf,_f)}function _f(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Cu(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xf(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(G){let ie="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===ed?ie="SHADOWMAP_TYPE_PCF":G.shadowMapType===Bd?ie="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===wn&&(ie="SHADOWMAP_TYPE_VSM"),ie})(t),c=(function(G){let ie="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case Jr:case Kr:ie="ENVMAP_TYPE_CUBE";break;case No:ie="ENVMAP_TYPE_CUBE_UV"}return ie})(t),h=(function(G){let ie="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Kr&&(ie="ENVMAP_MODE_REFRACTION"),ie})(t),p=(function(G){let ie="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case id:ie="ENVMAP_BLENDING_MULTIPLY";break;case Fd:ie="ENVMAP_BLENDING_MIX";break;case zd:ie="ENVMAP_BLENDING_ADD"}return ie})(t),d=(function(G){let ie=G.envMapCubeUVHeight;if(ie===null)return null;let se=Math.log2(ie)-2,ye=1/ie;return{texelWidth:1/(3*Math.max(Math.pow(2,se),112)),texelHeight:ye,maxMip:se}})(t),f=t.isWebGL2?"":(function(G){return[G.extensionDerivatives||G.envMapCubeUVHeight||G.bumpMap||G.normalMapTangentSpace||G.clearcoatNormalMap||G.flatShading||G.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(G.extensionFragDepth||G.logarithmicDepthBuffer)&&G.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",G.extensionDrawBuffers&&G.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(G.extensionShaderTextureLOD||G.envMap||G.transmission)&&G.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hr).join(`
`)})(t),y=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Hr).join(`
`)})(t),M=(function(G){let ie=[];for(let se in G){let ye=G[se];ye!==!1&&ie.push("#define "+se+" "+ye)}return ie.join(`
`)})(r),m=n.createProgram(),b,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Hr).join(`
`),b.length>0&&(b+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Hr).join(`
`),v.length>0&&(v+=`
`)):(b=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),v=[f,Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?dt.tonemapping_pars_fragment:"",t.toneMapping!==Xn?ff("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,pf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),a=nc(a),a=wu(a,t),a=Au(a,t),o=nc(o),o=wu(o,t),o=Au(o,t),a=Ru(a),o=Ru(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let D=_+b+a,N=_+v+o,P=Eu(n,n.VERTEX_SHADER,D),B=Eu(n,n.FRAGMENT_SHADER,N);function j(G){if(s.debug.checkShaderErrors){let ie=n.getProgramInfoLog(m).trim(),se=n.getShaderInfoLog(P).trim(),ye=n.getShaderInfoLog(B).trim(),Ne=!0,ge=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(Ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,P,B);else{let ce=Tu(n,P,"vertex"),ve=Tu(n,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+ce+`
`+ve)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):se!==""&&ye!==""||(ge=!1);ge&&(G.diagnostics={runnable:Ne,programLog:ie,vertexShader:{log:se,prefix:b},fragmentShader:{log:ye,prefix:v}})}n.deleteShader(P),n.deleteShader(B),k=new Zr(n,m),Z=(function(ie,se){let ye={},Ne=ie.getProgramParameter(se,ie.ACTIVE_ATTRIBUTES);for(let ge=0;ge<Ne;ge++){let ce=ie.getActiveAttrib(se,ge),ve=ce.name,ee=1;ce.type===ie.FLOAT_MAT2&&(ee=2),ce.type===ie.FLOAT_MAT3&&(ee=3),ce.type===ie.FLOAT_MAT4&&(ee=4),ye[ve]={type:ce.type,location:ie.getAttribLocation(se,ve),locationSize:ee}}return ye})(n,m)}let k,Z;n.attachShader(m,P),n.attachShader(m,B),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return k===void 0&&j(this),k},this.getAttributes=function(){return Z===void 0&&j(this),Z};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=n.getProgramParameter(m,uf)),le},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=df++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=B,this}var Mf=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sc(e),t.set(e,i)),i}},sc=class{constructor(e){this.id=Mf++,this.code=e,this.usedTimes=0}};function bf(s,e,t,i,n,r,a){let o=new mo,l=new rc,c=[],h=n.isWebGL2,p=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,b,v,_,D){let N=_.fog,P=D.geometry,B=m.isMeshStandardMaterial?_.environment:null,j=(m.isMeshStandardMaterial?t:e).get(m.envMap||B),k=j&&j.mapping===No?j.image.height:null,Z=y[m.type];m.precision!==null&&(f=n.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let le=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=le!==void 0?le.length:0,ie,se,ye,Ne,ge=0;if(P.morphAttributes.position!==void 0&&(ge=1),P.morphAttributes.normal!==void 0&&(ge=2),P.morphAttributes.color!==void 0&&(ge=3),Z){let ti=cn[Z];ie=ti.vertexShader,se=ti.fragmentShader}else ie=m.vertexShader,se=m.fragmentShader,l.update(m),ye=l.getVertexShaderID(m),Ne=l.getFragmentShaderID(m);let ce=s.getRenderTarget(),ve=D.isInstancedMesh===!0,ee=D.isBatchedMesh===!0,he=!!m.map,Oe=!!m.matcap,U=!!j,L=!!m.aoMap,J=!!m.lightMap,ue=!!m.bumpMap,V=!!m.normalMap,te=!!m.displacementMap,W=!!m.emissiveMap,q=!!m.metalnessMap,K=!!m.roughnessMap,pe=m.anisotropy>0,fe=m.clearcoat>0,w=m.iridescence>0,de=m.sheen>0,Y=m.transmission>0,Q=pe&&!!m.anisotropyMap,Me=fe&&!!m.clearcoatMap,Ce=fe&&!!m.clearcoatNormalMap,Ue=fe&&!!m.clearcoatRoughnessMap,Ge=w&&!!m.iridescenceMap,Ye=w&&!!m.iridescenceThicknessMap,Ve=de&&!!m.sheenColorMap,je=de&&!!m.sheenRoughnessMap,at=!!m.specularMap,Wt=!!m.specularColorMap,Ze=!!m.specularIntensityMap,St=Y&&!!m.transmissionMap,ft=Y&&!!m.thicknessMap,yr=!!m.gradientMap,sn=!!m.alphaMap,mn=m.alphaTest>0,xi=!!m.alphaHash,li=!!m.extensions,ze=!!P.attributes.uv1,oe=!!P.attributes.uv2,Jn=!!P.attributes.uv3,Ti=Xn;return m.toneMapped&&(ce!==null&&ce.isXRRenderTarget!==!0||(Ti=s.toneMapping)),{isWebGL2:h,shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:ie,fragmentShader:se,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ee,instancing:ve,instancingColor:ve&&D.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Cn,map:he,matcap:Oe,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:k,aoMap:L,lightMap:J,bumpMap:ue,normalMap:V,displacementMap:d&&te,emissiveMap:W,normalMapObjectSpace:V&&m.normalMapType===1,normalMapTangentSpace:V&&m.normalMapType===0,metalnessMap:q,roughnessMap:K,anisotropy:pe,anisotropyMap:Q,clearcoat:fe,clearcoatMap:Me,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ue,iridescence:w,iridescenceMap:Ge,iridescenceThicknessMap:Ye,sheen:de,sheenColorMap:Ve,sheenRoughnessMap:je,specularMap:at,specularColorMap:Wt,specularIntensityMap:Ze,transmission:Y,transmissionMap:St,thicknessMap:ft,gradientMap:yr,opaque:m.transparent===!1&&m.blending===1,alphaMap:sn,alphaTest:mn,alphaHash:xi,combine:m.combine,mapUv:he&&M(m.map.channel),aoMapUv:L&&M(m.aoMap.channel),lightMapUv:J&&M(m.lightMap.channel),bumpMapUv:ue&&M(m.bumpMap.channel),normalMapUv:V&&M(m.normalMap.channel),displacementMapUv:te&&M(m.displacementMap.channel),emissiveMapUv:W&&M(m.emissiveMap.channel),metalnessMapUv:q&&M(m.metalnessMap.channel),roughnessMapUv:K&&M(m.roughnessMap.channel),anisotropyMapUv:Q&&M(m.anisotropyMap.channel),clearcoatMapUv:Me&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:je&&M(m.sheenRoughnessMap.channel),specularMapUv:at&&M(m.specularMap.channel),specularColorMapUv:Wt&&M(m.specularColorMap.channel),specularIntensityMapUv:Ze&&M(m.specularIntensityMap.channel),transmissionMapUv:St&&M(m.transmissionMap.channel),thicknessMapUv:ft&&M(m.thicknessMap.channel),alphaMapUv:sn&&M(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(V||pe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:oe,vertexUv3s:Jn,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(he||sn),fog:!!N,useFog:m.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:D.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ge,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&v.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ti,useLegacyLights:s._useLegacyLights,decodeVideoTexture:he&&m.map.isVideoTexture===!0&&Ut.getTransfer(m.map.colorSpace)===Ot,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===pi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:li&&m.extensions.derivatives===!0,extensionFragDepth:li&&m.extensions.fragDepth===!0,extensionDrawBuffers:li&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:li&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:li&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)b.push(v),b.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(b,m),(function(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(b,m),b.push(s.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()},getUniforms:function(m){let b=y[m.type],v;if(b){let _=cn[b];v=ms.clone(_.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,b){let v;for(let _=0,D=c.length;_<D;_++){let N=c[_];if(N.cacheKey===b){v=N,++v.usedTimes;break}}return v===void 0&&(v=new xf(s,b,m,r),c.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Sf(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function Ef(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Pu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lu(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,l,c,h,p){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:p},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=p),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,p){let d=r(a,o,l,c,h,p);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,p){let d=r(a,o,l,c,h,p);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Ef),i.length>1&&i.sort(o||Pu),n.length>1&&n.sort(o||Pu)}}}function Tf(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new Lu,s.set(e,[n])):t>=i.length?(n=new Lu,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function wf(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Xe};break;case"SpotLight":t={position:new C,direction:new C,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new C,halfWidth:new C,halfHeight:new C}}return s[e.id]=t,t}}}var Af=0;function Rf(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Cf(s,e){let t=new wf,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let r=new C,a=new vt,o=new vt;return{setup:function(l,c){let h=0,p=0,d=0;for(let Z=0;Z<9;Z++)n.probe[Z].set(0,0,0);let f=0,y=0,M=0,m=0,b=0,v=0,_=0,D=0,N=0,P=0,B=0;l.sort(Rf);let j=c===!0?Math.PI:1;for(let Z=0,le=l.length;Z<le;Z++){let G=l[Z],ie=G.color,se=G.intensity,ye=G.distance,Ne=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)h+=ie.r*se*j,p+=ie.g*se*j,d+=ie.b*se*j;else if(G.isLightProbe){for(let ge=0;ge<9;ge++)n.probe[ge].addScaledVector(G.sh.coefficients[ge],se);B++}else if(G.isDirectionalLight){let ge=t.get(G);if(ge.color.copy(G.color).multiplyScalar(G.intensity*j),G.castShadow){let ce=G.shadow,ve=i.get(G);ve.shadowBias=ce.bias,ve.shadowNormalBias=ce.normalBias,ve.shadowRadius=ce.radius,ve.shadowMapSize=ce.mapSize,n.directionalShadow[f]=ve,n.directionalShadowMap[f]=Ne,n.directionalShadowMatrix[f]=G.shadow.matrix,v++}n.directional[f]=ge,f++}else if(G.isSpotLight){let ge=t.get(G);ge.position.setFromMatrixPosition(G.matrixWorld),ge.color.copy(ie).multiplyScalar(se*j),ge.distance=ye,ge.coneCos=Math.cos(G.angle),ge.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ge.decay=G.decay,n.spot[M]=ge;let ce=G.shadow;if(G.map&&(n.spotLightMap[N]=G.map,N++,ce.updateMatrices(G),G.castShadow&&P++),n.spotLightMatrix[M]=ce.matrix,G.castShadow){let ve=i.get(G);ve.shadowBias=ce.bias,ve.shadowNormalBias=ce.normalBias,ve.shadowRadius=ce.radius,ve.shadowMapSize=ce.mapSize,n.spotShadow[M]=ve,n.spotShadowMap[M]=Ne,D++}M++}else if(G.isRectAreaLight){let ge=t.get(G);ge.color.copy(ie).multiplyScalar(se),ge.halfWidth.set(.5*G.width,0,0),ge.halfHeight.set(0,.5*G.height,0),n.rectArea[m]=ge,m++}else if(G.isPointLight){let ge=t.get(G);if(ge.color.copy(G.color).multiplyScalar(G.intensity*j),ge.distance=G.distance,ge.decay=G.decay,G.castShadow){let ce=G.shadow,ve=i.get(G);ve.shadowBias=ce.bias,ve.shadowNormalBias=ce.normalBias,ve.shadowRadius=ce.radius,ve.shadowMapSize=ce.mapSize,ve.shadowCameraNear=ce.camera.near,ve.shadowCameraFar=ce.camera.far,n.pointShadow[y]=ve,n.pointShadowMap[y]=Ne,n.pointShadowMatrix[y]=G.shadow.matrix,_++}n.point[y]=ge,y++}else if(G.isHemisphereLight){let ge=t.get(G);ge.skyColor.copy(G.color).multiplyScalar(se*j),ge.groundColor.copy(G.groundColor).multiplyScalar(se*j),n.hemi[b]=ge,b++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let k=n.hash;k.directionalLength===f&&k.pointLength===y&&k.spotLength===M&&k.rectAreaLength===m&&k.hemiLength===b&&k.numDirectionalShadows===v&&k.numPointShadows===_&&k.numSpotShadows===D&&k.numSpotMaps===N&&k.numLightProbes===B||(n.directional.length=f,n.spot.length=M,n.rectArea.length=m,n.point.length=y,n.hemi.length=b,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=D+N-P,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=B,k.directionalLength=f,k.pointLength=y,k.spotLength=M,k.rectAreaLength=m,k.hemiLength=b,k.numDirectionalShadows=v,k.numPointShadows=_,k.numSpotShadows=D,k.numSpotMaps=N,k.numLightProbes=B,n.version=Af++)},setupView:function(l,c){let h=0,p=0,d=0,f=0,y=0,M=c.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let v=l[m];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(M),h++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(M),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(M),d++}else if(v.isRectAreaLight){let _=n.rectArea[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(M),o.identity(),a.copy(v.matrixWorld),a.premultiply(M),o.extractRotation(a),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(M),p++}else if(v.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(M),y++}}},state:n}}function Iu(s,e){let t=new Cf(s,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(r){t.setup(i,r)},setupLightsView:function(r){t.setupView(i,r)},pushLight:function(r){i.push(r)},pushShadow:function(r){n.push(r)}}}function Pf(s,e){let t=new WeakMap;return{get:function(i,n=0){let r=t.get(i),a;return r===void 0?(a=new Iu(s,e),t.set(i,[a])):n>=r.length?(a=new Iu(s,e),r.push(a)):a=r[n],a},dispose:function(){t=new WeakMap}}}var ac=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lf(s,e,t){let i=new rs,n=new xe,r=new xe,a=new Lt,o=new ac({depthPacking:3201}),l=new oc,c={},h=t.maxTextureSize,p={[qn]:pi,[pi]:qn,2:2},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let y=new _t;y.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new nt(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let b=this.type;function v(P,B){let j=e.update(M);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new _i(n.x,n.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(B,null,j,d,M,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(B,null,j,f,M,null)}function _(P,B,j,k){let Z=null,le=j.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(le!==void 0)Z=le;else if(Z=j.isPointLight===!0?l:o,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let G=Z.uuid,ie=B.uuid,se=c[G];se===void 0&&(se={},c[G]=se);let ye=se[ie];ye===void 0&&(ye=Z.clone(),se[ie]=ye,B.addEventListener("dispose",N)),Z=ye}return Z.visible=B.visible,Z.wireframe=B.wireframe,Z.side=k===wn?B.shadowSide!==null?B.shadowSide:B.side:B.shadowSide!==null?B.shadowSide:p[B.side],Z.alphaMap=B.alphaMap,Z.alphaTest=B.alphaTest,Z.map=B.map,Z.clipShadows=B.clipShadows,Z.clippingPlanes=B.clippingPlanes,Z.clipIntersection=B.clipIntersection,Z.displacementMap=B.displacementMap,Z.displacementScale=B.displacementScale,Z.displacementBias=B.displacementBias,Z.wireframeLinewidth=B.wireframeLinewidth,Z.linewidth=B.linewidth,j.isPointLight===!0&&Z.isMeshDistanceMaterial===!0&&(s.properties.get(Z).light=j),Z}function D(P,B,j,k,Z){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Z===wn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld);let G=e.update(P),ie=P.material;if(Array.isArray(ie)){let se=G.groups;for(let ye=0,Ne=se.length;ye<Ne;ye++){let ge=se[ye],ce=ie[ge.materialIndex];if(ce&&ce.visible){let ve=_(P,ce,k,Z);P.onBeforeShadow(s,P,B,j,G,ve,ge),s.renderBufferDirect(j,null,G,ve,P,ge),P.onAfterShadow(s,P,B,j,G,ve,ge)}}}else if(ie.visible){let se=_(P,ie,k,Z);P.onBeforeShadow(s,P,B,j,G,se,null),s.renderBufferDirect(j,null,G,se,P,null),P.onAfterShadow(s,P,B,j,G,se,null)}}let le=P.children;for(let G=0,ie=le.length;G<ie;G++)D(le[G],B,j,k,Z)}function N(P){P.target.removeEventListener("dispose",N);for(let B in c){let j=c[B],k=P.target.uuid;k in j&&(j[k].dispose(),delete j[k])}}this.render=function(P,B,j){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let k=s.getRenderTarget(),Z=s.getActiveCubeFace(),le=s.getActiveMipmapLevel(),G=s.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ie=b!==wn&&this.type===wn,se=b===wn&&this.type!==wn;for(let ye=0,Ne=P.length;ye<Ne;ye++){let ge=P[ye],ce=ge.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;n.copy(ce.mapSize);let ve=ce.getFrameExtents();if(n.multiply(ve),r.copy(ce.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ve.x),n.x=r.x*ve.x,ce.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ve.y),n.y=r.y*ve.y,ce.mapSize.y=r.y)),ce.map===null||ie===!0||se===!0){let he=this.type!==wn?{minFilter:yi,magFilter:yi}:{};ce.map!==null&&ce.map.dispose(),ce.map=new _i(n.x,n.y,he),ce.map.texture.name=ge.name+".shadowMap",ce.camera.updateProjectionMatrix()}s.setRenderTarget(ce.map),s.clear();let ee=ce.getViewportCount();for(let he=0;he<ee;he++){let Oe=ce.getViewport(he);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),G.viewport(a),ce.updateMatrices(ge,he),i=ce.getFrustum(),D(B,j,ce.camera,ge,this.type)}ce.isPointLightShadow!==!0&&this.type===wn&&v(ce,j),ce.needsUpdate=!1}b=this.type,m.needsUpdate=!1,s.setRenderTarget(k,Z,le)}}function If(s,e,t){let i=t.isWebGL2,n=new function(){let w=!1,de=new Lt,Y=null,Q=new Lt(0,0,0,0);return{setMask:function(Me){Y===Me||w||(s.colorMask(Me,Me,Me,Me),Y=Me)},setLocked:function(Me){w=Me},setClear:function(Me,Ce,Ue,Ge,Ye){Ye===!0&&(Me*=Ge,Ce*=Ge,Ue*=Ge),de.set(Me,Ce,Ue,Ge),Q.equals(de)===!1&&(s.clearColor(Me,Ce,Ue,Ge),Q.copy(de))},reset:function(){w=!1,Y=null,Q.set(-1,0,0,0)}}},r=new function(){let w=!1,de=null,Y=null,Q=null;return{setTest:function(Me){Me?ue(s.DEPTH_TEST):V(s.DEPTH_TEST)},setMask:function(Me){de===Me||w||(s.depthMask(Me),de=Me)},setFunc:function(Me){if(Y!==Me){switch(Me){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}Y=Me}},setLocked:function(Me){w=Me},setClear:function(Me){Q!==Me&&(s.clearDepth(Me),Q=Me)},reset:function(){w=!1,de=null,Y=null,Q=null}}},a=new function(){let w=!1,de=null,Y=null,Q=null,Me=null,Ce=null,Ue=null,Ge=null,Ye=null;return{setTest:function(Ve){w||(Ve?ue(s.STENCIL_TEST):V(s.STENCIL_TEST))},setMask:function(Ve){de===Ve||w||(s.stencilMask(Ve),de=Ve)},setFunc:function(Ve,je,at){Y===Ve&&Q===je&&Me===at||(s.stencilFunc(Ve,je,at),Y=Ve,Q=je,Me=at)},setOp:function(Ve,je,at){Ce===Ve&&Ue===je&&Ge===at||(s.stencilOp(Ve,je,at),Ce=Ve,Ue=je,Ge=at)},setLocked:function(Ve){w=Ve},setClear:function(Ve){Ye!==Ve&&(s.clearStencil(Ve),Ye=Ve)},reset:function(){w=!1,de=null,Y=null,Q=null,Me=null,Ce=null,Ue=null,Ge=null,Ye=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,d=[],f=null,y=!1,M=null,m=null,b=null,v=null,_=null,D=null,N=null,P=new Xe(0,0,0),B=0,j=!1,k=null,Z=null,le=null,G=null,ie=null,se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Ne=0,ge=s.getParameter(s.VERSION);ge.indexOf("WebGL")!==-1?(Ne=parseFloat(/^WebGL (\d)/.exec(ge)[1]),ye=Ne>=1):ge.indexOf("OpenGL ES")!==-1&&(Ne=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),ye=Ne>=2);let ce=null,ve={},ee=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),Oe=new Lt().fromArray(ee),U=new Lt().fromArray(he);function L(w,de,Y,Q){let Me=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(w,Ce),s.texParameteri(w,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(w,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<Y;Ue++)!i||w!==s.TEXTURE_3D&&w!==s.TEXTURE_2D_ARRAY?s.texImage2D(de+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage3D(de,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,Me);return Ce}let J={};function ue(w){c[w]!==!0&&(s.enable(w),c[w]=!0)}function V(w){c[w]!==!1&&(s.disable(w),c[w]=!1)}J[s.TEXTURE_2D]=L(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=L(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(J[s.TEXTURE_2D_ARRAY]=L(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=L(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ue(s.DEPTH_TEST),r.setFunc(3),K(!1),pe(1),ue(s.CULL_FACE),q(0);let te={[or]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(i)te[103]=s.MIN,te[104]=s.MAX;else{let w=e.get("EXT_blend_minmax");w!==null&&(te[103]=w.MIN_EXT,te[104]=w.MAX_EXT)}let W={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Gl]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[kl]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function q(w,de,Y,Q,Me,Ce,Ue,Ge,Ye,Ve){if(w!==0){if(y===!1&&(ue(s.BLEND),y=!0),w===5)Me=Me||de,Ce=Ce||Y,Ue=Ue||Q,de===m&&Me===_||(s.blendEquationSeparate(te[de],te[Me]),m=de,_=Me),Y===b&&Q===v&&Ce===D&&Ue===N||(s.blendFuncSeparate(W[Y],W[Q],W[Ce],W[Ue]),b=Y,v=Q,D=Ce,N=Ue),Ge.equals(P)!==!1&&Ye===B||(s.blendColor(Ge.r,Ge.g,Ge.b,Ye),P.copy(Ge),B=Ye),M=w,j=!1;else if(w!==M||Ve!==j){if(m===or&&_===or||(s.blendEquation(s.FUNC_ADD),m=or,_=or),Ve)switch(w){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}b=null,v=null,D=null,N=null,P.set(0,0,0),B=0,M=w,j=Ve}}else y===!0&&(V(s.BLEND),y=!1)}function K(w){k!==w&&(w?s.frontFace(s.CW):s.frontFace(s.CCW),k=w)}function pe(w){w!==0?(ue(s.CULL_FACE),w!==Z&&(w===1?s.cullFace(s.BACK):w===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):V(s.CULL_FACE),Z=w}function fe(w,de,Y){w?(ue(s.POLYGON_OFFSET_FILL),G===de&&ie===Y||(s.polygonOffset(de,Y),G=de,ie=Y)):V(s.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:a},enable:ue,disable:V,bindFramebuffer:function(w,de){return h[w]!==de&&(s.bindFramebuffer(w,de),h[w]=de,i&&(w===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),w===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de)),!0)},drawBuffers:function(w,de){let Y=d,Q=!1;if(w)if(Y=p.get(de),Y===void 0&&(Y=[],p.set(de,Y)),w.isWebGLMultipleRenderTargets){let Me=w.texture;if(Y.length!==Me.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,Ue=Me.length;Ce<Ue;Ce++)Y[Ce]=s.COLOR_ATTACHMENT0+Ce;Y.length=Me.length,Q=!0}}else Y[0]!==s.COLOR_ATTACHMENT0&&(Y[0]=s.COLOR_ATTACHMENT0,Q=!0);else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&(t.isWebGL2?s.drawBuffers(Y):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))},useProgram:function(w){return f!==w&&(s.useProgram(w),f=w,!0)},setBlending:q,setMaterial:function(w,de){w.side===2?V(s.CULL_FACE):ue(s.CULL_FACE);let Y=w.side===pi;de&&(Y=!Y),K(Y),w.blending===1&&w.transparent===!1?q(0):q(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),n.setMask(w.colorWrite);let Q=w.stencilWrite;a.setTest(Q),Q&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),fe(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):V(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:pe,setLineWidth:function(w){w!==le&&(ye&&s.lineWidth(w),le=w)},setPolygonOffset:fe,setScissorTest:function(w){w?ue(s.SCISSOR_TEST):V(s.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=s.TEXTURE0+se-1),ce!==w&&(s.activeTexture(w),ce=w)},bindTexture:function(w,de,Y){Y===void 0&&(Y=ce===null?s.TEXTURE0+se-1:ce);let Q=ve[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ve[Y]=Q),Q.type===w&&Q.texture===de||(ce!==Y&&(s.activeTexture(Y),ce=Y),s.bindTexture(w,de||J[w]),Q.type=w,Q.texture=de)},unbindTexture:function(){let w=ve[ce];w!==void 0&&w.type!==void 0&&(s.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,de){let Y=l.get(de);Y===void 0&&(Y=new WeakMap,l.set(de,Y));let Q=Y.get(w);Q===void 0&&(Q=s.getUniformBlockIndex(de,w.name),Y.set(w,Q))},uniformBlockBinding:function(w,de){let Y=l.get(de).get(w);o.get(de)!==Y&&(s.uniformBlockBinding(de,Y,w.__bindingPointIndex),o.set(de,Y))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){Oe.equals(w)===!1&&(s.scissor(w.x,w.y,w.z,w.w),Oe.copy(w))},viewport:function(w){U.equals(w)===!1&&(s.viewport(w.x,w.y,w.z,w.w),U.copy(w))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},ce=null,ve={},h={},p=new WeakMap,d=[],f=null,y=!1,M=null,m=null,b=null,v=null,_=null,D=null,N=null,P=new Xe(0,0,0),B=0,j=!1,k=null,Z=null,le=null,G=null,ie=null,Oe.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}}}function Uf(s,e,t,i,n,r,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,L){return f?new OffscreenCanvas(U,L):co("canvas")}function M(U,L,J,ue){let V=1;if((U.width>ue||U.height>ue)&&(V=ue/Math.max(U.width,U.height)),V<1||L===!0){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let te=L?lo:Math.floor,W=te(V*U.width),q=te(V*U.height);p===void 0&&(p=y(W,q));let K=J?y(W,q):p;return K.width=W,K.height=q,K.getContext("2d").drawImage(U,0,0,W,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+W+"x"+q+")."),K}return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),U}return U}function m(U){return Zl(U.width)&&Zl(U.height)}function b(U,L){return U.generateMipmaps&&L&&U.minFilter!==yi&&U.minFilter!==Li}function v(U){s.generateMipmap(U)}function _(U,L,J,ue,V=!1){if(o===!1)return L;if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let te=L;if(L===s.RED&&(J===s.FLOAT&&(te=s.R32F),J===s.HALF_FLOAT&&(te=s.R16F),J===s.UNSIGNED_BYTE&&(te=s.R8)),L===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(te=s.R8UI),J===s.UNSIGNED_SHORT&&(te=s.R16UI),J===s.UNSIGNED_INT&&(te=s.R32UI),J===s.BYTE&&(te=s.R8I),J===s.SHORT&&(te=s.R16I),J===s.INT&&(te=s.R32I)),L===s.RG&&(J===s.FLOAT&&(te=s.RG32F),J===s.HALF_FLOAT&&(te=s.RG16F),J===s.UNSIGNED_BYTE&&(te=s.RG8)),L===s.RGBA){let W=V?ro:Ut.getTransfer(ue);J===s.FLOAT&&(te=s.RGBA32F),J===s.HALF_FLOAT&&(te=s.RGBA16F),J===s.UNSIGNED_BYTE&&(te=W===Ot?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return te!==s.R16F&&te!==s.R32F&&te!==s.RG16F&&te!==s.RG32F&&te!==s.RGBA16F&&te!==s.RGBA32F||e.get("EXT_color_buffer_float"),te}function D(U,L,J){return b(U,J)===!0||U.isFramebufferTexture&&U.minFilter!==yi&&U.minFilter!==Li?Math.log2(Math.max(L.width,L.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?L.mipmaps.length:1}function N(U){return U===yi||U===_h||U===nl?s.NEAREST:s.LINEAR}function P(U){let L=U.target;L.removeEventListener("dispose",P),(function(J){let ue=i.get(J);if(ue.__webglInit===void 0)return;let V=J.source,te=d.get(V);if(te){let W=te[ue.__cacheKey];W.usedTimes--,W.usedTimes===0&&j(J),Object.keys(te).length===0&&d.delete(V)}i.remove(J)})(L),L.isVideoTexture&&h.delete(L)}function B(U){let L=U.target;L.removeEventListener("dispose",B),(function(J){let ue=J.texture,V=i.get(J),te=i.get(ue);if(te.__webglTexture!==void 0&&(s.deleteTexture(te.__webglTexture),a.memory.textures--),J.depthTexture&&J.depthTexture.dispose(),J.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(V.__webglFramebuffer[W]))for(let q=0;q<V.__webglFramebuffer[W].length;q++)s.deleteFramebuffer(V.__webglFramebuffer[W][q]);else s.deleteFramebuffer(V.__webglFramebuffer[W]);V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer[W])}else{if(Array.isArray(V.__webglFramebuffer))for(let W=0;W<V.__webglFramebuffer.length;W++)s.deleteFramebuffer(V.__webglFramebuffer[W]);else s.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&s.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let W=0;W<V.__webglColorRenderbuffer.length;W++)V.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(V.__webglColorRenderbuffer[W]);V.__webglDepthRenderbuffer&&s.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(J.isWebGLMultipleRenderTargets)for(let W=0,q=ue.length;W<q;W++){let K=i.get(ue[W]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(ue[W])}i.remove(ue),i.remove(J)})(L)}function j(U){let L=i.get(U);s.deleteTexture(L.__webglTexture);let J=U.source;delete d.get(J)[L.__cacheKey],a.memory.textures--}let k=0;function Z(U,L){let J=i.get(U);if(U.isVideoTexture&&(function(ue){let V=a.render.frame;h.get(ue)!==V&&(h.set(ue,V),ue.update())})(U),U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){let ue=U.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ue.complete!==!1)return void Ne(J,U,L);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+L)}let le={[Ys]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[Xl]:s.MIRRORED_REPEAT},G={[yi]:s.NEAREST,[_h]:s.NEAREST_MIPMAP_NEAREST,[nl]:s.NEAREST_MIPMAP_LINEAR,[Li]:s.LINEAR,[Xd]:s.LINEAR_MIPMAP_NEAREST,[Qr]:s.LINEAR_MIPMAP_LINEAR},ie={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function se(U,L,J){if(J?(s.texParameteri(U,s.TEXTURE_WRAP_S,le[L.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,le[L.wrapT]),U!==s.TEXTURE_3D&&U!==s.TEXTURE_2D_ARRAY||s.texParameteri(U,s.TEXTURE_WRAP_R,le[L.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,G[L.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,G[L.minFilter])):(s.texParameteri(U,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(U,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),U!==s.TEXTURE_3D&&U!==s.TEXTURE_2D_ARRAY||s.texParameteri(U,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),L.wrapS===Rn&&L.wrapT===Rn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(U,s.TEXTURE_MAG_FILTER,N(L.magFilter)),s.texParameteri(U,s.TEXTURE_MIN_FILTER,N(L.minFilter)),L.minFilter!==yi&&L.minFilter!==Li&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),L.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,ie[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ue=e.get("EXT_texture_filter_anisotropic");if(L.magFilter===yi||L.minFilter!==nl&&L.minFilter!==Qr||L.type===Vn&&e.has("OES_texture_float_linear")===!1||o===!1&&L.type===Qi&&e.has("OES_texture_half_float_linear")===!1)return;(L.anisotropy>1||i.get(L).__currentAnisotropy)&&(s.texParameterf(U,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,n.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy)}}function ye(U,L){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,L.addEventListener("dispose",P));let ue=L.source,V=d.get(ue);V===void 0&&(V={},d.set(ue,V));let te=(function(W){let q=[];return q.push(W.wrapS),q.push(W.wrapT),q.push(W.wrapR||0),q.push(W.magFilter),q.push(W.minFilter),q.push(W.anisotropy),q.push(W.internalFormat),q.push(W.format),q.push(W.type),q.push(W.generateMipmaps),q.push(W.premultiplyAlpha),q.push(W.flipY),q.push(W.unpackAlignment),q.push(W.colorSpace),q.join()})(L);if(te!==U.__cacheKey){V[te]===void 0&&(V[te]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),V[te].usedTimes++;let W=V[U.__cacheKey];W!==void 0&&(V[U.__cacheKey].usedTimes--,W.usedTimes===0&&j(L)),U.__cacheKey=te,U.__webglTexture=V[te].texture}return J}function Ne(U,L,J){let ue=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ue=s.TEXTURE_3D);let V=ye(U,L),te=L.source;t.bindTexture(ue,U.__webglTexture,s.TEXTURE0+J);let W=i.get(te);if(te.version!==W.__version||V===!0){t.activeTexture(s.TEXTURE0+J);let q=Ut.getPrimaries(Ut.workingColorSpace),K=L.colorSpace===un?null:Ut.getPrimaries(L.colorSpace),pe=L.colorSpace===un||q===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let fe=(function(je){return!o&&(je.wrapS!==Rn||je.wrapT!==Rn||je.minFilter!==yi&&je.minFilter!==Li)})(L)&&m(L.image)===!1,w=M(L.image,fe,!1,n.maxTextureSize);w=Oe(L,w);let de=m(w)||o,Y=r.convert(L.format,L.colorSpace),Q,Me=r.convert(L.type),Ce=_(L.internalFormat,Y,Me,L.colorSpace,L.isVideoTexture);se(ue,L,de);let Ue=L.mipmaps,Ge=o&&L.isVideoTexture!==!0&&Ce!==hd,Ye=W.__version===void 0||V===!0,Ve=D(L,w,de);if(L.isDepthTexture)Ce=s.DEPTH_COMPONENT,o?Ce=L.type===Vn?s.DEPTH_COMPONENT32F:L.type===kn?s.DEPTH_COMPONENT24:L.type===ur?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:L.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),L.format===dr&&Ce===s.DEPTH_COMPONENT&&L.type!==jc&&L.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),L.type=kn,Me=r.convert(L.type)),L.format===$r&&Ce===s.DEPTH_COMPONENT&&(Ce=s.DEPTH_STENCIL,L.type!==ur&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),L.type=ur,Me=r.convert(L.type))),Ye&&(Ge?t.texStorage2D(s.TEXTURE_2D,1,Ce,w.width,w.height):t.texImage2D(s.TEXTURE_2D,0,Ce,w.width,w.height,0,Y,Me,null));else if(L.isDataTexture)if(Ue.length>0&&de){Ge&&Ye&&t.texStorage2D(s.TEXTURE_2D,Ve,Ce,Ue[0].width,Ue[0].height);for(let je=0,at=Ue.length;je<at;je++)Q=Ue[je],Ge?t.texSubImage2D(s.TEXTURE_2D,je,0,0,Q.width,Q.height,Y,Me,Q.data):t.texImage2D(s.TEXTURE_2D,je,Ce,Q.width,Q.height,0,Y,Me,Q.data);L.generateMipmaps=!1}else Ge?(Ye&&t.texStorage2D(s.TEXTURE_2D,Ve,Ce,w.width,w.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,Me,w.data)):t.texImage2D(s.TEXTURE_2D,0,Ce,w.width,w.height,0,Y,Me,w.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Ge&&Ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Ce,Ue[0].width,Ue[0].height,w.depth);for(let je=0,at=Ue.length;je<at;je++)Q=Ue[je],L.format!==hn?Y!==null?Ge?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,je,0,0,0,Q.width,Q.height,w.depth,Y,Q.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,je,Ce,Q.width,Q.height,w.depth,0,Q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage3D(s.TEXTURE_2D_ARRAY,je,0,0,0,Q.width,Q.height,w.depth,Y,Me,Q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,je,Ce,Q.width,Q.height,w.depth,0,Y,Me,Q.data)}else{Ge&&Ye&&t.texStorage2D(s.TEXTURE_2D,Ve,Ce,Ue[0].width,Ue[0].height);for(let je=0,at=Ue.length;je<at;je++)Q=Ue[je],L.format!==hn?Y!==null?Ge?t.compressedTexSubImage2D(s.TEXTURE_2D,je,0,0,Q.width,Q.height,Y,Q.data):t.compressedTexImage2D(s.TEXTURE_2D,je,Ce,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage2D(s.TEXTURE_2D,je,0,0,Q.width,Q.height,Y,Me,Q.data):t.texImage2D(s.TEXTURE_2D,je,Ce,Q.width,Q.height,0,Y,Me,Q.data)}else if(L.isDataArrayTexture)Ge?(Ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Ce,w.width,w.height,w.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,Y,Me,w.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ce,w.width,w.height,w.depth,0,Y,Me,w.data);else if(L.isData3DTexture)Ge?(Ye&&t.texStorage3D(s.TEXTURE_3D,Ve,Ce,w.width,w.height,w.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,Y,Me,w.data)):t.texImage3D(s.TEXTURE_3D,0,Ce,w.width,w.height,w.depth,0,Y,Me,w.data);else if(L.isFramebufferTexture){if(Ye)if(Ge)t.texStorage2D(s.TEXTURE_2D,Ve,Ce,w.width,w.height);else{let je=w.width,at=w.height;for(let Wt=0;Wt<Ve;Wt++)t.texImage2D(s.TEXTURE_2D,Wt,Ce,je,at,0,Y,Me,null),je>>=1,at>>=1}}else if(Ue.length>0&&de){Ge&&Ye&&t.texStorage2D(s.TEXTURE_2D,Ve,Ce,Ue[0].width,Ue[0].height);for(let je=0,at=Ue.length;je<at;je++)Q=Ue[je],Ge?t.texSubImage2D(s.TEXTURE_2D,je,0,0,Y,Me,Q):t.texImage2D(s.TEXTURE_2D,je,Ce,Y,Me,Q);L.generateMipmaps=!1}else Ge?(Ye&&t.texStorage2D(s.TEXTURE_2D,Ve,Ce,w.width,w.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,Me,w)):t.texImage2D(s.TEXTURE_2D,0,Ce,Y,Me,w);b(L,de)&&v(ue),W.__version=te.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function ge(U,L,J,ue,V,te){let W=r.convert(J.format,J.colorSpace),q=r.convert(J.type),K=_(J.internalFormat,W,q,J.colorSpace);if(!i.get(L).__hasExternalTextures){let pe=Math.max(1,L.width>>te),fe=Math.max(1,L.height>>te);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?t.texImage3D(V,te,K,pe,fe,L.depth,0,W,q,null):t.texImage2D(V,te,K,pe,fe,0,W,q,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),he(L)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,V,i.get(J).__webglTexture,0,ee(L)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,V,i.get(J).__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(U,L,J){if(s.bindRenderbuffer(s.RENDERBUFFER,U),L.depthBuffer&&!L.stencilBuffer){let ue=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(J||he(L)){let V=L.depthTexture;V&&V.isDepthTexture&&(V.type===Vn?ue=s.DEPTH_COMPONENT32F:V.type===kn&&(ue=s.DEPTH_COMPONENT24));let te=ee(L);he(L)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,ue,L.width,L.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,te,ue,L.width,L.height)}else s.renderbufferStorage(s.RENDERBUFFER,ue,L.width,L.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,U)}else if(L.depthBuffer&&L.stencilBuffer){let ue=ee(L);J&&he(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,s.DEPTH24_STENCIL8,L.width,L.height):he(L)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,s.DEPTH24_STENCIL8,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,U)}else{let ue=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let V=0;V<ue.length;V++){let te=ue[V],W=r.convert(te.format,te.colorSpace),q=r.convert(te.type),K=_(te.internalFormat,W,q,te.colorSpace),pe=ee(L);J&&he(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,K,L.width,L.height):he(L)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,K,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,K,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(U){let L=i.get(U),J=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!L.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");(function(ue,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ue),!V.depthTexture||!V.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(V.depthTexture).__webglTexture&&V.depthTexture.image.width===V.width&&V.depthTexture.image.height===V.height||(V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0),Z(V.depthTexture,0);let te=i.get(V.depthTexture).__webglTexture,W=ee(V);if(V.depthTexture.format===dr)he(V)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else{if(V.depthTexture.format!==$r)throw new Error("Unknown depthTexture format");he(V)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0)}})(L.__webglFramebuffer,U)}else if(J){L.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[ue]),L.__webglDepthbuffer[ue]=s.createRenderbuffer(),ce(L.__webglDepthbuffer[ue],U,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer=s.createRenderbuffer(),ce(L.__webglDepthbuffer,U,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(U){return Math.min(n.maxSamples,U.samples)}function he(U){let L=i.get(U);return o&&U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Oe(U,L){let J=U.colorSpace,ue=U.format,V=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===ql||J!==Cn&&J!==un&&(Ut.getTransfer(J)===Ot?o===!1?e.has("EXT_sRGB")===!0&&ue===hn?(U.format=ql,U.minFilter=Li,U.generateMipmaps=!1):L=ho.sRGBToLinear(L):ue===hn&&V===hr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),L}this.allocateTextureUnit=function(){let U=k;return U>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+n.maxTextures),k+=1,U},this.resetTextureUnits=function(){k=0},this.setTexture2D=Z,this.setTexture2DArray=function(U,L){let J=i.get(U);U.version>0&&J.__version!==U.version?Ne(J,U,L):t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+L)},this.setTexture3D=function(U,L){let J=i.get(U);U.version>0&&J.__version!==U.version?Ne(J,U,L):t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+L)},this.setTextureCube=function(U,L){let J=i.get(U);U.version>0&&J.__version!==U.version?(function(ue,V,te){if(V.image.length!==6)return;let W=ye(ue,V),q=V.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture,s.TEXTURE0+te);let K=i.get(q);if(q.version!==K.__version||W===!0){t.activeTexture(s.TEXTURE0+te);let pe=Ut.getPrimaries(Ut.workingColorSpace),fe=V.colorSpace===un?null:Ut.getPrimaries(V.colorSpace),w=V.colorSpace===un||pe===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,V.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,V.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let de=V.isCompressedTexture||V.image[0].isCompressedTexture,Y=V.image[0]&&V.image[0].isDataTexture,Q=[];for(let Ze=0;Ze<6;Ze++)Q[Ze]=de||Y?Y?V.image[Ze].image:V.image[Ze]:M(V.image[Ze],!1,!0,n.maxCubemapSize),Q[Ze]=Oe(V,Q[Ze]);let Me=Q[0],Ce=m(Me)||o,Ue=r.convert(V.format,V.colorSpace),Ge=r.convert(V.type),Ye=_(V.internalFormat,Ue,Ge,V.colorSpace),Ve=o&&V.isVideoTexture!==!0,je=K.__version===void 0||W===!0,at,Wt=D(V,Me,Ce);if(se(s.TEXTURE_CUBE_MAP,V,Ce),de){Ve&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,Ye,Me.width,Me.height);for(let Ze=0;Ze<6;Ze++){at=Q[Ze].mipmaps;for(let St=0;St<at.length;St++){let ft=at[St];V.format!==hn?Ue!==null?Ve?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,0,0,ft.width,ft.height,Ue,ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,Ye,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,0,0,ft.width,ft.height,Ue,Ge,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St,Ye,ft.width,ft.height,0,Ue,Ge,ft.data)}}}else{at=V.mipmaps,Ve&&je&&(at.length>0&&Wt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,Ye,Q[0].width,Q[0].height));for(let Ze=0;Ze<6;Ze++)if(Y){Ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Q[Ze].width,Q[Ze].height,Ue,Ge,Q[Ze].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Ye,Q[Ze].width,Q[Ze].height,0,Ue,Ge,Q[Ze].data);for(let St=0;St<at.length;St++){let ft=at[St].image[Ze].image;Ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,0,0,ft.width,ft.height,Ue,Ge,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,Ye,ft.width,ft.height,0,Ue,Ge,ft.data)}}else{Ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Ue,Ge,Q[Ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Ye,Ue,Ge,Q[Ze]);for(let St=0;St<at.length;St++){let ft=at[St];Ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,0,0,Ue,Ge,ft.image[Ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,St+1,Ye,Ue,Ge,ft.image[Ze])}}}b(V,Ce)&&v(s.TEXTURE_CUBE_MAP),K.__version=q.version,V.onUpdate&&V.onUpdate(V)}ue.__version=V.version})(J,U,L):t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+L)},this.rebindTextures=function(U,L,J){let ue=i.get(U);L!==void 0&&ge(ue.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&ve(U)},this.setupRenderTarget=function(U){let L=U.texture,J=i.get(U),ue=i.get(L);U.addEventListener("dispose",B),U.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=L.version,a.memory.textures++);let V=U.isWebGLCubeRenderTarget===!0,te=U.isWebGLMultipleRenderTargets===!0,W=m(U)||o;if(V){J.__webglFramebuffer=[];for(let q=0;q<6;q++)if(o&&L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer[q]=[];for(let K=0;K<L.mipmaps.length;K++)J.__webglFramebuffer[q][K]=s.createFramebuffer()}else J.__webglFramebuffer[q]=s.createFramebuffer()}else{if(o&&L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer=[];for(let q=0;q<L.mipmaps.length;q++)J.__webglFramebuffer[q]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(te)if(n.drawBuffers){let q=U.texture;for(let K=0,pe=q.length;K<pe;K++){let fe=i.get(q[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&U.samples>0&&he(U)===!1){let q=te?L:[L];J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let K=0;K<q.length;K++){let pe=q[K];J.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[K]);let fe=r.convert(pe.format,pe.colorSpace),w=r.convert(pe.type),de=_(pe.internalFormat,fe,w,pe.colorSpace,U.isXRRenderTarget===!0),Y=ee(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,de,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,J.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),se(s.TEXTURE_CUBE_MAP,L,W);for(let q=0;q<6;q++)if(o&&L.mipmaps&&L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)ge(J.__webglFramebuffer[q][K],U,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else ge(J.__webglFramebuffer[q],U,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);b(L,W)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let q=U.texture;for(let K=0,pe=q.length;K<pe;K++){let fe=q[K],w=i.get(fe);t.bindTexture(s.TEXTURE_2D,w.__webglTexture),se(s.TEXTURE_2D,fe,W),ge(J.__webglFramebuffer,U,fe,s.COLOR_ATTACHMENT0+K,s.TEXTURE_2D,0),b(fe,W)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let q=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(o?q=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(q,ue.__webglTexture),se(q,L,W),o&&L.mipmaps&&L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)ge(J.__webglFramebuffer[K],U,L,s.COLOR_ATTACHMENT0,q,K);else ge(J.__webglFramebuffer,U,L,s.COLOR_ATTACHMENT0,q,0);b(L,W)&&v(q),t.unbindTexture()}U.depthBuffer&&ve(U)},this.updateRenderTargetMipmap=function(U){let L=m(U)||o,J=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let ue=0,V=J.length;ue<V;ue++){let te=J[ue];if(b(te,L)){let W=U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,q=i.get(te).__webglTexture;t.bindTexture(W,q),v(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(U){if(o&&U.samples>0&&he(U)===!1){let L=U.isWebGLMultipleRenderTargets?U.texture:[U.texture],J=U.width,ue=U.height,V=s.COLOR_BUFFER_BIT,te=[],W=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=i.get(U),K=U.isWebGLMultipleRenderTargets===!0;if(K)for(let pe=0;pe<L.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let pe=0;pe<L.length;pe++){te.push(s.COLOR_ATTACHMENT0+pe),U.depthBuffer&&te.push(W);let fe=q.__ignoreDepthValues!==void 0&&q.__ignoreDepthValues;if(fe===!1&&(U.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),K&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,q.__webglColorRenderbuffer[pe]),fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[W]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[W])),K){let w=i.get(L[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,w,0)}s.blitFramebuffer(0,0,J,ue,0,0,J,ue,V,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<L.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,q.__webglColorRenderbuffer[pe]);let fe=i.get(L[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=he}function Df(s,e,t){let i=t.isWebGL2;return{convert:function(n,r=""){let a,o=Ut.getTransfer(r);if(n===hr)return s.UNSIGNED_BYTE;if(n===sd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ad)return s.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===jc)return s.UNSIGNED_SHORT;if(n===rd)return s.INT;if(n===kn)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===Qi)return i?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return s.ALPHA;if(n===hn)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===dr)return s.DEPTH_COMPONENT;if(n===$r)return s.DEPTH_STENCIL;if(n===ql)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return s.RED;if(n===od)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===ld)return s.RG_INTEGER;if(n===cd)return s.RGBA_INTEGER;if(n===rl||n===sl||n===al||n===ol)if(o===Ot){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===rl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===rl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ol)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===xh||n===Mh||n===bh||n===Sh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===xh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===hd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Eh||n===Th){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===Eh)return o===Ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Th)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===wh||n===Ah||n===Rh||n===Ch||n===Ph||n===Lh||n===Ih||n===Uh||n===Dh||n===Nh||n===Oh||n===Bh||n===Fh||n===zh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===wh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ih)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return o===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ll||n===Hh||n===Gh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===ll)return o===Ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===kh||n===Vh||n===Wh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===ll)return a.COMPRESSED_RED_RGTC1_EXT;if(n===kh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===ur?i?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[n]!==void 0?s[n]:null}}}var lc=class extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,i),b=this._getHandJoint(c,M);m!==null&&(b.matrix.fromArray(m.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=m.radius),b.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,y=.005;c.inputState.pinching&&d>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},cc=class extends Yn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,y=null,M=t.getContextAttributes(),m=null,b=null,v=[],_=[],D=new xe,N=null,P=new oi;P.layers.enable(1),P.viewport=new Lt;let B=new oi;B.layers.enable(2),B.viewport=new Lt;let j=[P,B],k=new lc;k.layers.enable(1),k.layers.enable(2);let Z=null,le=null;function G(ee){let he=_.indexOf(ee.inputSource);if(he===-1)return;let Oe=v[he];Oe!==void 0&&(Oe.update(ee.inputSource,ee.frame,c||a),Oe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ie(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",ie),n.removeEventListener("inputsourceschange",se);for(let ee=0;ee<v.length;ee++){let he=_[ee];he!==null&&(_[ee]=null,v[ee].disconnect(he))}Z=null,le=null,e.setRenderTarget(m),f=null,d=null,p=null,n=null,b=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}function se(ee){for(let he=0;he<ee.removed.length;he++){let Oe=ee.removed[he],U=_.indexOf(Oe);U>=0&&(_[U]=null,v[U].disconnect(Oe))}for(let he=0;he<ee.added.length;he++){let Oe=ee.added[he],U=_.indexOf(Oe);if(U===-1){for(let J=0;J<v.length;J++){if(J>=_.length){_.push(Oe),U=J;break}if(_[J]===null){_[J]=Oe,U=J;break}}if(U===-1)break}let L=v[U];L&&L.connect(Oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=v[ee];return he===void 0&&(he=new Ws,v[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=v[ee];return he===void 0&&(he=new Ws,v[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=v[ee];return he===void 0&&(he=new Ws,v[ee]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return y},this.getSession=function(){return n},this.setSession=async function(ee){if(n=ee,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",ie),n.addEventListener("inputsourceschange",se),M.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(D),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:n.renderState.layers!==void 0||M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,he),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _i(f.framebufferWidth,f.framebufferHeight,{format:hn,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let he=null,Oe=null,U=null;M.depth&&(U=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?$r:dr,Oe=M.stencil?ur:kn);let L={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};p=new XRWebGLBinding(n,t),d=p.createProjectionLayer(L),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new _i(d.textureWidth,d.textureHeight,{format:hn,type:hr,depthTexture:new _o(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0}),e.properties.get(b).__ignoreDepthValues=d.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ve.setContext(n),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let ye=new C,Ne=new C;function ge(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(n===null)return;k.near=B.near=P.near=ee.near,k.far=B.far=P.far=ee.far,Z===k.near&&le===k.far||(n.updateRenderState({depthNear:k.near,depthFar:k.far}),Z=k.near,le=k.far);let he=ee.parent,Oe=k.cameras;ge(k,he);for(let U=0;U<Oe.length;U++)ge(Oe[U],he);Oe.length===2?(function(U,L,J){ye.setFromMatrixPosition(L.matrixWorld),Ne.setFromMatrixPosition(J.matrixWorld);let ue=ye.distanceTo(Ne),V=L.projectionMatrix.elements,te=J.projectionMatrix.elements,W=V[14]/(V[10]-1),q=V[14]/(V[10]+1),K=(V[9]+1)/V[5],pe=(V[9]-1)/V[5],fe=(V[8]-1)/V[0],w=(te[8]+1)/te[0],de=W*fe,Y=W*w,Q=ue/(-fe+w),Me=Q*-fe;L.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Me),U.translateZ(Q),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();let Ce=W+Q,Ue=q+Q,Ge=de-Me,Ye=Y+(ue-Me),Ve=K*q/Ue*Ce,je=pe*q/Ue*Ce;U.projectionMatrix.makePerspective(Ge,Ye,Ve,je,Ce,Ue),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()})(k,P,B):k.projectionMatrix.copy(P.projectionMatrix),(function(U,L,J){J===null?U.matrix.copy(L.matrixWorld):(U.matrix.copy(J.matrixWorld),U.matrix.invert(),U.matrix.multiply(L.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(L.projectionMatrix),U.projectionMatrixInverse.copy(L.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=2*ts*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)})(ee,k,he)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)};let ce=null,ve=new md;ve.setAnimationLoop((function(ee,he){if(h=he.getViewerPose(c||a),y=he,h!==null){let Oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let U=!1;Oe.length!==k.cameras.length&&(k.cameras.length=0,U=!0);for(let L=0;L<Oe.length;L++){let J=Oe[L],ue=null;if(f!==null)ue=f.getViewport(J);else{let te=p.getViewSubImage(d,J);ue=te.viewport,L===0&&(e.setRenderTargetTextures(b,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(b))}let V=j[L];V===void 0&&(V=new oi,V.layers.enable(L),V.viewport=new Lt,j[L]=V),V.matrix.fromArray(J.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(J.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ue.x,ue.y,ue.width,ue.height),L===0&&(k.matrix.copy(V.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),U===!0&&k.cameras.push(V)}}for(let Oe=0;Oe<v.length;Oe++){let U=_[Oe],L=v[Oe];U!==null&&L!==void 0&&L.update(U,he,c||a)}ce&&ce(ee,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),y=null})),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}};function Of(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===pi&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===pi&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap){n.lightMap.value=r.lightMap;let o=s._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,n.lightMapTransform)}r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,fd(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pi&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,r,l)):r.isMeshMatcapMaterial?(i(n,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,r)):r.isPointsMaterial?(function(c,h,p,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Bf(s,e,t,i){let n={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,d,f,y){let M=p.value,m=d+"_"+f;if(y[m]===void 0)return y[m]=typeof M=="number"||typeof M=="boolean"?M:M.clone(),!0;{let b=y[m];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return y[m]=M,!0}else if(b.equals(M)===!1)return b.copy(M),!0}return!1}function c(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function h(p){let d=p.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(p,d){let f=d.program;i.uniformBlockBinding(p,f)},update:function(p,d){let f=n[p.id];f===void 0&&((function(m){let b=m.uniforms,v=0,_=16;for(let N=0,P=b.length;N<P;N++){let B=Array.isArray(b[N])?b[N]:[b[N]];for(let j=0,k=B.length;j<k;j++){let Z=B[j],le=Array.isArray(Z.value)?Z.value:[Z.value];for(let G=0,ie=le.length;G<ie;G++){let se=c(le[G]),ye=v%_;ye!==0&&_-ye<se.boundary&&(v+=_-ye),Z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=v,v+=se.storage}}}let D=v%_;D>0&&(v+=_-D),m.__size=v,m.__cache={}})(p),f=(function(m){let b=(function(){for(let N=0;N<o;N++)if(a.indexOf(N)===-1)return a.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=b;let v=s.createBuffer(),_=m.__size,D=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,_,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v})(p),n[p.id]=f,p.addEventListener("dispose",h));let y=d.program;i.updateUBOMapping(p,y);let M=e.render.frame;r[p.id]!==M&&((function(m){let b=n[m.id],v=m.uniforms,_=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let D=0,N=v.length;D<N;D++){let P=Array.isArray(v[D])?v[D]:[v[D]];for(let B=0,j=P.length;B<j;B++){let k=P[B];if(l(k,D,B,_)===!0){let Z=k.__offset,le=Array.isArray(k.value)?k.value:[k.value],G=0;for(let ie=0;ie<le.length;ie++){let se=le[ie],ye=c(se);typeof se=="number"||typeof se=="boolean"?(k.__data[0]=se,s.bufferSubData(s.UNIFORM_BUFFER,Z+G,k.__data)):se.isMatrix3?(k.__data[0]=se.elements[0],k.__data[1]=se.elements[1],k.__data[2]=se.elements[2],k.__data[3]=0,k.__data[4]=se.elements[3],k.__data[5]=se.elements[4],k.__data[6]=se.elements[5],k.__data[7]=0,k.__data[8]=se.elements[6],k.__data[9]=se.elements[7],k.__data[10]=se.elements[8],k.__data[11]=0):(se.toArray(k.__data,G),G+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(p),r[p.id]=M)},dispose:function(){for(let p in n)s.deleteBuffer(n[p]);a=[],n={},r={}}}}var Js=class{constructor(e={}){let{canvas:t=jd(),context:i=null,depth:n=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let f=new Uint32Array(4),y=new Int32Array(4),M=null,m=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this._useLegacyLights=!1,this.toneMapping=Xn,this.toneMappingExposure=1;let _=this,D=!1,N=0,P=0,B=null,j=-1,k=null,Z=new Lt,le=new Lt,G=null,ie=new Xe(0),se=0,ye=t.width,Ne=t.height,ge=1,ce=null,ve=null,ee=new Lt(0,0,ye,Ne),he=new Lt(0,0,ye,Ne),Oe=!1,U=new rs,L=!1,J=!1,ue=null,V=new vt,te=new xe,W=new C,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function K(){return B===null?ge:1}let pe,fe,w,de,Y,Q,Me,Ce,Ue,Ge,Ye,Ve,je,at,Wt,Ze,St,ft,yr,sn,mn,xi,li,ze,oe=i;function Jn(F,re){for(let ae=0;ae<F.length;ae++){let Ee=F[ae],me=t.getContext(Ee,re);if(me!==null)return me}return null}try{let F={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",la,!1),t.addEventListener("webglcontextrestored",xs,!1),t.addEventListener("webglcontextcreationerror",si,!1),oe===null){let re=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&re.shift(),oe=Jn(re,F),oe===null)throw Jn(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&oe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),oe.getShaderPrecisionFormat===void 0&&(oe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function Ti(){pe=new vp(oe),fe=new pp(oe,pe,e),pe.init(fe),xi=new Df(oe,pe,fe),w=new If(oe,pe,fe),de=new xp(oe),Y=new Sf,Q=new Uf(oe,pe,w,Y,fe,xi,de),Me=new mp(_),Ce=new gp(_),Ue=new cp(oe,fe),li=new up(oe,pe,Ue,fe),Ge=new yp(oe,Ue,de,li),Ye=new Ep(oe,Ge,Ue,de),yr=new Sp(oe,fe,Q),Ze=new fp(Y),Ve=new bf(_,Me,Ce,pe,fe,li,Ze),je=new Of(_,Y),at=new Tf,Wt=new Pf(pe,fe),ft=new hp(_,Me,Ce,w,Ye,d,l),St=new Lf(_,Ye,fe),ze=new Bf(oe,de,fe,w),sn=new dp(oe,pe,de,fe),mn=new _p(oe,pe,de,fe),de.programs=Ve.programs,_.capabilities=fe,_.extensions=pe,_.properties=Y,_.renderLists=at,_.shadowMap=St,_.state=w,_.info=de}Ti();let ti=new cc(_,oe);function la(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function xs(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let F=de.autoReset,re=St.enabled,ae=St.autoUpdate,Ee=St.needsUpdate,me=St.type;Ti(),de.autoReset=F,St.enabled=re,St.autoUpdate=ae,St.needsUpdate=Ee,St.type=me}function si(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function _r(F){let re=F.target;re.removeEventListener("dispose",_r),(function(ae){(function(Ee){let me=Y.get(Ee).programs;me!==void 0&&(me.forEach((function(Fe){Ve.releaseProgram(Fe)})),Ee.isShaderMaterial&&Ve.releaseShaderCache(Ee))})(ae),Y.remove(ae)})(re)}function ca(F,re,ae){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=pi,F.needsUpdate=!0,xr(F,re,ae),F.side=qn,F.needsUpdate=!0,xr(F,re,ae),F.side=2):xr(F,re,ae)}this.xr=ti,this.getContext=function(){return oe},this.getContextAttributes=function(){return oe.getContextAttributes()},this.forceContextLoss=function(){let F=pe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=pe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(F){F!==void 0&&(ge=F,this.setSize(ye,Ne,!1))},this.getSize=function(F){return F.set(ye,Ne)},this.setSize=function(F,re,ae=!0){ti.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ye=F,Ne=re,t.width=Math.floor(F*ge),t.height=Math.floor(re*ge),ae===!0&&(t.style.width=F+"px",t.style.height=re+"px"),this.setViewport(0,0,F,re))},this.getDrawingBufferSize=function(F){return F.set(ye*ge,Ne*ge).floor()},this.setDrawingBufferSize=function(F,re,ae){ye=F,Ne=re,ge=ae,t.width=Math.floor(F*ae),t.height=Math.floor(re*ae),this.setViewport(0,0,F,re)},this.getCurrentViewport=function(F){return F.copy(Z)},this.getViewport=function(F){return F.copy(ee)},this.setViewport=function(F,re,ae,Ee){F.isVector4?ee.set(F.x,F.y,F.z,F.w):ee.set(F,re,ae,Ee),w.viewport(Z.copy(ee).multiplyScalar(ge).floor())},this.getScissor=function(F){return F.copy(he)},this.setScissor=function(F,re,ae,Ee){F.isVector4?he.set(F.x,F.y,F.z,F.w):he.set(F,re,ae,Ee),w.scissor(le.copy(he).multiplyScalar(ge).floor())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(F){w.setScissorTest(Oe=F)},this.setOpaqueSort=function(F){ce=F},this.setTransparentSort=function(F){ve=F},this.getClearColor=function(F){return F.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(F=!0,re=!0,ae=!0){let Ee=0;if(F){let me=!1;if(B!==null){let Fe=B.texture.format;me=Fe===cd||Fe===ld||Fe===od}if(me){let Fe=B.texture.type,$e=Fe===hr||Fe===kn||Fe===jc||Fe===ur||Fe===sd||Fe===ad,tt=ft.getClearColor(),ct=ft.getClearAlpha(),mt=tt.r,ht=tt.g,xt=tt.b;$e?(f[0]=mt,f[1]=ht,f[2]=xt,f[3]=ct,oe.clearBufferuiv(oe.COLOR,0,f)):(y[0]=mt,y[1]=ht,y[2]=xt,y[3]=ct,oe.clearBufferiv(oe.COLOR,0,y))}else Ee|=oe.COLOR_BUFFER_BIT}re&&(Ee|=oe.DEPTH_BUFFER_BIT),ae&&(Ee|=oe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",la,!1),t.removeEventListener("webglcontextrestored",xs,!1),t.removeEventListener("webglcontextcreationerror",si,!1),at.dispose(),Wt.dispose(),Y.dispose(),Me.dispose(),Ce.dispose(),Ye.dispose(),li.dispose(),ze.dispose(),Ve.dispose(),ti.dispose(),ti.removeEventListener("sessionstart",ha),ti.removeEventListener("sessionend",ua),ue&&(ue.dispose(),ue=null),Ni.stop()},this.renderBufferDirect=function(F,re,ae,Ee,me,Fe){re===null&&(re=q);let $e=me.isMesh&&me.matrixWorld.determinant()<0,tt=(function(Gt,fi,hi,ut,Tt){fi.isScene!==!0&&(fi=q),Q.resetTextureUnits();let Ln=fi.fog,Ms=ut.isMeshStandardMaterial?fi.environment:null,wi=B===null?_.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Cn,ii=(ut.isMeshStandardMaterial?Ce:Me).get(ut.envMap||Ms),ma=ut.vertexColors===!0&&!!hi.attributes.color&&hi.attributes.color.itemSize===4,In=!!hi.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),bs=!!hi.morphAttributes.position,ga=!!hi.morphAttributes.normal,Bi=!!hi.morphAttributes.color,Mr=Xn;ut.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(Mr=_.toneMapping));let Qn=hi.morphAttributes.position||hi.morphAttributes.normal||hi.morphAttributes.color,va=Qn!==void 0?Qn.length:0,wt=Y.get(ut),Xo=m.state.lights;if(L===!0&&(J===!0||Gt!==k)){let mi=Gt===k&&ut.id===j;Ze.setState(ut,Gt,mi)}let Mi=!1;ut.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Xo.state.version||wt.outputColorSpace!==wi||Tt.isBatchedMesh&&wt.batching===!1?Mi=!0:Tt.isBatchedMesh||wt.batching!==!0?Tt.isInstancedMesh&&wt.instancing===!1?Mi=!0:Tt.isInstancedMesh||wt.instancing!==!0?Tt.isSkinnedMesh&&wt.skinning===!1?Mi=!0:Tt.isSkinnedMesh||wt.skinning!==!0?Tt.isInstancedMesh&&wt.instancingColor===!0&&Tt.instanceColor===null||Tt.isInstancedMesh&&wt.instancingColor===!1&&Tt.instanceColor!==null||wt.envMap!==ii||ut.fog===!0&&wt.fog!==Ln?Mi=!0:wt.numClippingPlanes===void 0||wt.numClippingPlanes===Ze.numPlanes&&wt.numIntersection===Ze.numIntersection?(wt.vertexAlphas!==ma||wt.vertexTangents!==In||wt.morphTargets!==bs||wt.morphNormals!==ga||wt.morphColors!==Bi||wt.toneMapping!==Mr||fe.isWebGL2===!0&&wt.morphTargetsCount!==va)&&(Mi=!0):Mi=!0:Mi=!0:Mi=!0:Mi=!0:(Mi=!0,wt.__version=ut.version);let Fi=wt.currentProgram;Mi===!0&&(Fi=xr(ut,fi,Tt));let Un=!1,Xi=!1,Ss=!1,Yt=Fi.getUniforms(),ji=wt.uniforms;if(w.useProgram(Fi.program)&&(Un=!0,Xi=!0,Ss=!0),ut.id!==j&&(j=ut.id,Xi=!0),Un||k!==Gt){Yt.setValue(oe,"projectionMatrix",Gt.projectionMatrix),Yt.setValue(oe,"viewMatrix",Gt.matrixWorldInverse);let mi=Yt.map.cameraPosition;mi!==void 0&&mi.setValue(oe,W.setFromMatrixPosition(Gt.matrixWorld)),fe.logarithmicDepthBuffer&&Yt.setValue(oe,"logDepthBufFC",2/(Math.log(Gt.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Yt.setValue(oe,"isOrthographic",Gt.isOrthographicCamera===!0),k!==Gt&&(k=Gt,Xi=!0,Ss=!0)}if(Tt.isSkinnedMesh){Yt.setOptional(oe,Tt,"bindMatrix"),Yt.setOptional(oe,Tt,"bindMatrixInverse");let mi=Tt.skeleton;mi&&(fe.floatVertexTextures?(mi.boneTexture===null&&mi.computeBoneTexture(),Yt.setValue(oe,"boneTexture",mi.boneTexture,Q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Tt.isBatchedMesh&&(Yt.setOptional(oe,Tt,"batchingTexture"),Yt.setValue(oe,"batchingTexture",Tt._matricesTexture,Q));let Dn=hi.morphAttributes;(Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0&&fe.isWebGL2===!0)&&yr.update(Tt,hi,Fi),(Xi||wt.receiveShadow!==Tt.receiveShadow)&&(wt.receiveShadow=Tt.receiveShadow,Yt.setValue(oe,"receiveShadow",Tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(ji.envMap.value=ii,ji.flipEnvMap.value=ii.isCubeTexture&&ii.isRenderTargetTexture===!1?-1:1),Xi&&(Yt.setValue(oe,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&(Ai=Ss,(bi=ji).ambientLightColor.needsUpdate=Ai,bi.lightProbe.needsUpdate=Ai,bi.directionalLights.needsUpdate=Ai,bi.directionalLightShadows.needsUpdate=Ai,bi.pointLights.needsUpdate=Ai,bi.pointLightShadows.needsUpdate=Ai,bi.spotLights.needsUpdate=Ai,bi.spotLightShadows.needsUpdate=Ai,bi.rectAreaLights.needsUpdate=Ai,bi.hemisphereLights.needsUpdate=Ai),Ln&&ut.fog===!0&&je.refreshFogUniforms(ji,Ln),je.refreshMaterialUniforms(ji,ut,ge,Ne,ue),Zr.upload(oe,pa(wt),ji,Q));var bi,Ai;if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Zr.upload(oe,pa(wt),ji,Q),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Yt.setValue(oe,"center",Tt.center),Yt.setValue(oe,"modelViewMatrix",Tt.modelViewMatrix),Yt.setValue(oe,"normalMatrix",Tt.normalMatrix),Yt.setValue(oe,"modelMatrix",Tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){let mi=ut.uniformsGroups;for(let Es=0,on=mi.length;Es<on;Es++)if(fe.isWebGL2){let $n=mi[Es];ze.update($n,Fi),ze.bind($n,Fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fi})(F,re,ae,Ee,me);w.setMaterial(Ee,$e);let ct=ae.index,mt=1;if(Ee.wireframe===!0){if(ct=Ge.getWireframeAttribute(ae),ct===void 0)return;mt=2}let ht=ae.drawRange,xt=ae.attributes.position,Dt=ht.start*mt,Oi=(ht.start+ht.count)*mt;Fe!==null&&(Dt=Math.max(Dt,Fe.start*mt),Oi=Math.min(Oi,(Fe.start+Fe.count)*mt)),ct!==null?(Dt=Math.max(Dt,0),Oi=Math.min(Oi,ct.count)):xt!=null&&(Dt=Math.max(Dt,0),Oi=Math.min(Oi,xt.count));let an=Oi-Dt;if(an<0||an===1/0)return;let vn;li.setup(me,Ee,tt,ae,ct);let Nt=sn;if(ct!==null&&(vn=Ue.get(ct),Nt=mn,Nt.setIndex(vn)),me.isMesh)Ee.wireframe===!0?(w.setLineWidth(Ee.wireframeLinewidth*K()),Nt.setMode(oe.LINES)):Nt.setMode(oe.TRIANGLES);else if(me.isLine){let Gt=Ee.linewidth;Gt===void 0&&(Gt=1),w.setLineWidth(Gt*K()),me.isLineSegments?Nt.setMode(oe.LINES):me.isLineLoop?Nt.setMode(oe.LINE_LOOP):Nt.setMode(oe.LINE_STRIP)}else me.isPoints?Nt.setMode(oe.POINTS):me.isSprite&&Nt.setMode(oe.TRIANGLES);if(me.isBatchedMesh)Nt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else if(me.isInstancedMesh)Nt.renderInstances(Dt,an,me.count);else if(ae.isInstancedBufferGeometry){let Gt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,fi=Math.min(ae.instanceCount,Gt);Nt.renderInstances(Dt,an,fi)}else Nt.render(Dt,an)},this.compile=function(F,re,ae=null){ae===null&&(ae=F),m=Wt.get(ae),m.init(),v.push(m),ae.traverseVisible((function(me){me.isLight&&me.layers.test(re.layers)&&(m.pushLight(me),me.castShadow&&m.pushShadow(me))})),F!==ae&&F.traverseVisible((function(me){me.isLight&&me.layers.test(re.layers)&&(m.pushLight(me),me.castShadow&&m.pushShadow(me))})),m.setupLights(_._useLegacyLights);let Ee=new Set;return F.traverse((function(me){let Fe=me.material;if(Fe)if(Array.isArray(Fe))for(let $e=0;$e<Fe.length;$e++){let tt=Fe[$e];ca(tt,ae,me),Ee.add(tt)}else ca(Fe,ae,me),Ee.add(Fe)})),v.pop(),m=null,Ee},this.compileAsync=function(F,re,ae=null){let Ee=this.compile(F,re,ae);return new Promise((me=>{function Fe(){Ee.forEach((function($e){Y.get($e).currentProgram.isReady()&&Ee.delete($e)})),Ee.size!==0?setTimeout(Fe,10):me(F)}pe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)}))};let gn=null;function ha(){Ni.stop()}function ua(){Ni.start()}let Ni=new md;function da(F,re,ae,Ee){if(F.visible===!1)return;if(F.layers.test(re.layers)){if(F.isGroup)ae=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(re);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||U.intersectsSprite(F)){Ee&&W.setFromMatrixPosition(F.matrixWorld).applyMatrix4(V);let Fe=Ye.update(F),$e=F.material;$e.visible&&M.push(F,Fe,$e,ae,W.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||U.intersectsObject(F))){let Fe=Ye.update(F),$e=F.material;if(Ee&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),W.copy(F.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),W.copy(Fe.boundingSphere.center)),W.applyMatrix4(F.matrixWorld).applyMatrix4(V)),Array.isArray($e)){let tt=Fe.groups;for(let ct=0,mt=tt.length;ct<mt;ct++){let ht=tt[ct],xt=$e[ht.materialIndex];xt&&xt.visible&&M.push(F,Fe,xt,ae,W.z,ht)}}else $e.visible&&M.push(F,Fe,$e,ae,W.z,null)}}let me=F.children;for(let Fe=0,$e=me.length;Fe<$e;Fe++)da(me[Fe],re,ae,Ee)}function Kn(F,re,ae,Ee){let me=F.opaque,Fe=F.transmissive,$e=F.transparent;m.setupLightsView(ae),L===!0&&Ze.setGlobalState(_.clippingPlanes,ae),Fe.length>0&&(function(tt,ct,mt,ht){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;let Dt=fe.isWebGL2;ue===null&&(ue=new _i(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")?Qi:hr,minFilter:Qr,samples:Dt?4:0})),_.getDrawingBufferSize(te),Dt?ue.setSize(te.x,te.y):ue.setSize(lo(te.x),lo(te.y));let Oi=_.getRenderTarget();_.setRenderTarget(ue),_.getClearColor(ie),se=_.getClearAlpha(),se<1&&_.setClearColor(16777215,.5),_.clear();let an=_.toneMapping;_.toneMapping=Xn,Wi(tt,mt,ht),Q.updateMultisampleRenderTarget(ue),Q.updateRenderTargetMipmap(ue);let vn=!1;for(let Nt=0,Gt=ct.length;Nt<Gt;Nt++){let fi=ct[Nt],hi=fi.object,ut=fi.geometry,Tt=fi.material,Ln=fi.group;if(Tt.side===2&&hi.layers.test(ht.layers)){let Ms=Tt.side;Tt.side=pi,Tt.needsUpdate=!0,ci(hi,mt,ht,ut,Tt,Ln),Tt.side=Ms,Tt.needsUpdate=!0,vn=!0}}vn===!0&&(Q.updateMultisampleRenderTarget(ue),Q.updateRenderTargetMipmap(ue)),_.setRenderTarget(Oi),_.setClearColor(ie,se),_.toneMapping=an})(me,Fe,re,ae),Ee&&w.viewport(Z.copy(Ee)),me.length>0&&Wi(me,re,ae),Fe.length>0&&Wi(Fe,re,ae),$e.length>0&&Wi($e,re,ae),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Wi(F,re,ae){let Ee=re.isScene===!0?re.overrideMaterial:null;for(let me=0,Fe=F.length;me<Fe;me++){let $e=F[me],tt=$e.object,ct=$e.geometry,mt=Ee===null?$e.material:Ee,ht=$e.group;tt.layers.test(ae.layers)&&ci(tt,re,ae,ct,mt,ht)}}function ci(F,re,ae,Ee,me,Fe){F.onBeforeRender(_,re,ae,Ee,me,Fe),F.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),me.onBeforeRender(_,re,ae,Ee,F,Fe),me.transparent===!0&&me.side===2&&me.forceSinglePass===!1?(me.side=pi,me.needsUpdate=!0,_.renderBufferDirect(ae,re,Ee,me,F,Fe),me.side=qn,me.needsUpdate=!0,_.renderBufferDirect(ae,re,Ee,me,F,Fe),me.side=2):_.renderBufferDirect(ae,re,Ee,me,F,Fe),F.onAfterRender(_,re,ae,Ee,me,Fe)}function xr(F,re,ae){re.isScene!==!0&&(re=q);let Ee=Y.get(F),me=m.state.lights,Fe=m.state.shadowsArray,$e=me.state.version,tt=Ve.getParameters(F,me.state,Fe,re,ae),ct=Ve.getProgramCacheKey(tt),mt=Ee.programs;Ee.environment=F.isMeshStandardMaterial?re.environment:null,Ee.fog=re.fog,Ee.envMap=(F.isMeshStandardMaterial?Ce:Me).get(F.envMap||Ee.environment),mt===void 0&&(F.addEventListener("dispose",_r),mt=new Map,Ee.programs=mt);let ht=mt.get(ct);if(ht!==void 0){if(Ee.currentProgram===ht&&Ee.lightsStateVersion===$e)return fa(F,tt),ht}else tt.uniforms=Ve.getUniforms(F),F.onBuild(ae,tt,_),F.onBeforeCompile(tt,_),ht=Ve.acquireProgram(tt,ct),mt.set(ct,ht),Ee.uniforms=tt.uniforms;let xt=Ee.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(xt.clippingPlanes=Ze.uniform),fa(F,tt),Ee.needsLights=(function(Dt){return Dt.isMeshLambertMaterial||Dt.isMeshToonMaterial||Dt.isMeshPhongMaterial||Dt.isMeshStandardMaterial||Dt.isShadowMaterial||Dt.isShaderMaterial&&Dt.lights===!0})(F),Ee.lightsStateVersion=$e,Ee.needsLights&&(xt.ambientLightColor.value=me.state.ambient,xt.lightProbe.value=me.state.probe,xt.directionalLights.value=me.state.directional,xt.directionalLightShadows.value=me.state.directionalShadow,xt.spotLights.value=me.state.spot,xt.spotLightShadows.value=me.state.spotShadow,xt.rectAreaLights.value=me.state.rectArea,xt.ltc_1.value=me.state.rectAreaLTC1,xt.ltc_2.value=me.state.rectAreaLTC2,xt.pointLights.value=me.state.point,xt.pointLightShadows.value=me.state.pointShadow,xt.hemisphereLights.value=me.state.hemi,xt.directionalShadowMap.value=me.state.directionalShadowMap,xt.directionalShadowMatrix.value=me.state.directionalShadowMatrix,xt.spotShadowMap.value=me.state.spotShadowMap,xt.spotLightMatrix.value=me.state.spotLightMatrix,xt.spotLightMap.value=me.state.spotLightMap,xt.pointShadowMap.value=me.state.pointShadowMap,xt.pointShadowMatrix.value=me.state.pointShadowMatrix),Ee.currentProgram=ht,Ee.uniformsList=null,ht}function pa(F){if(F.uniformsList===null){let re=F.currentProgram.getUniforms();F.uniformsList=Zr.seqWithValue(re.seq,F.uniforms)}return F.uniformsList}function fa(F,re){let ae=Y.get(F);ae.outputColorSpace=re.outputColorSpace,ae.batching=re.batching,ae.instancing=re.instancing,ae.instancingColor=re.instancingColor,ae.skinning=re.skinning,ae.morphTargets=re.morphTargets,ae.morphNormals=re.morphNormals,ae.morphColors=re.morphColors,ae.morphTargetsCount=re.morphTargetsCount,ae.numClippingPlanes=re.numClippingPlanes,ae.numIntersection=re.numClipIntersection,ae.vertexAlphas=re.vertexAlphas,ae.vertexTangents=re.vertexTangents,ae.toneMapping=re.toneMapping}Ni.setAnimationLoop((function(F){gn&&gn(F)})),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(F){gn=F,ti.setAnimationLoop(F),F===null?Ni.stop():Ni.start()},ti.addEventListener("sessionstart",ha),ti.addEventListener("sessionend",ua),this.render=function(F,re){if(re!==void 0&&re.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(D===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ti.enabled===!0&&ti.isPresenting===!0&&(ti.cameraAutoUpdate===!0&&ti.updateCamera(re),re=ti.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,re,B),m=Wt.get(F,v.length),m.init(),v.push(m),V.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),U.setFromProjectionMatrix(V),J=this.localClippingEnabled,L=Ze.init(this.clippingPlanes,J),M=at.get(F,b.length),M.init(),b.push(M),da(F,re,0,_.sortObjects),M.finish(),_.sortObjects===!0&&M.sort(ce,ve),this.info.render.frame++,L===!0&&Ze.beginShadows();let ae=m.state.shadowsArray;if(St.render(ae,F,re),L===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(M,F),m.setupLights(_._useLegacyLights),re.isArrayCamera){let Ee=re.cameras;for(let me=0,Fe=Ee.length;me<Fe;me++){let $e=Ee[me];Kn(M,F,$e,$e.viewport)}}else Kn(M,F,re);B!==null&&(Q.updateMultisampleRenderTarget(B),Q.updateRenderTargetMipmap(B)),F.isScene===!0&&F.onAfterRender(_,F,re),li.resetDefaultState(),j=-1,k=null,v.pop(),m=v.length>0?v[v.length-1]:null,b.pop(),M=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(F,re,ae){Y.get(F.texture).__webglTexture=re,Y.get(F.depthTexture).__webglTexture=ae;let Ee=Y.get(F);Ee.__hasExternalTextures=!0,Ee.__hasExternalTextures&&(Ee.__autoAllocateDepthBuffer=ae===void 0,Ee.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,re){let ae=Y.get(F);ae.__webglFramebuffer=re,ae.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(F,re=0,ae=0){B=F,N=re,P=ae;let Ee=!0,me=null,Fe=!1,$e=!1;if(F){let tt=Y.get(F);tt.__useDefaultFramebuffer!==void 0?(w.bindFramebuffer(oe.FRAMEBUFFER,null),Ee=!1):tt.__webglFramebuffer===void 0?Q.setupRenderTarget(F):tt.__hasExternalTextures&&Q.rebindTextures(F,Y.get(F.texture).__webglTexture,Y.get(F.depthTexture).__webglTexture);let ct=F.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&($e=!0);let mt=Y.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(me=Array.isArray(mt[re])?mt[re][ae]:mt[re],Fe=!0):me=fe.isWebGL2&&F.samples>0&&Q.useMultisampledRTT(F)===!1?Y.get(F).__webglMultisampledFramebuffer:Array.isArray(mt)?mt[ae]:mt,Z.copy(F.viewport),le.copy(F.scissor),G=F.scissorTest}else Z.copy(ee).multiplyScalar(ge).floor(),le.copy(he).multiplyScalar(ge).floor(),G=Oe;if(w.bindFramebuffer(oe.FRAMEBUFFER,me)&&fe.drawBuffers&&Ee&&w.drawBuffers(F,me),w.viewport(Z),w.scissor(le),w.setScissorTest(G),Fe){let tt=Y.get(F.texture);oe.framebufferTexture2D(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,oe.TEXTURE_CUBE_MAP_POSITIVE_X+re,tt.__webglTexture,ae)}else if($e){let tt=Y.get(F.texture),ct=re||0;oe.framebufferTextureLayer(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,tt.__webglTexture,ae||0,ct)}j=-1},this.readRenderTargetPixels=function(F,re,ae,Ee,me,Fe,$e){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Y.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt){w.bindFramebuffer(oe.FRAMEBUFFER,tt);try{let ct=F.texture,mt=ct.format,ht=ct.type;if(mt!==hn&&xi.convert(mt)!==oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let xt=ht===Qi&&(pe.has("EXT_color_buffer_half_float")||fe.isWebGL2&&pe.has("EXT_color_buffer_float"));if(!(ht===hr||xi.convert(ht)===oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_TYPE)||ht===Vn&&(fe.isWebGL2||pe.has("OES_texture_float")||pe.has("WEBGL_color_buffer_float"))||xt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");re>=0&&re<=F.width-Ee&&ae>=0&&ae<=F.height-me&&oe.readPixels(re,ae,Ee,me,xi.convert(mt),xi.convert(ht),Fe)}finally{let ct=B!==null?Y.get(B).__webglFramebuffer:null;w.bindFramebuffer(oe.FRAMEBUFFER,ct)}}},this.copyFramebufferToTexture=function(F,re,ae=0){let Ee=Math.pow(2,-ae),me=Math.floor(re.image.width*Ee),Fe=Math.floor(re.image.height*Ee);Q.setTexture2D(re,0),oe.copyTexSubImage2D(oe.TEXTURE_2D,ae,0,0,F.x,F.y,me,Fe),w.unbindTexture()},this.copyTextureToTexture=function(F,re,ae,Ee=0){let me=re.image.width,Fe=re.image.height,$e=xi.convert(ae.format),tt=xi.convert(ae.type);Q.setTexture2D(ae,0),oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,ae.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,ae.unpackAlignment),re.isDataTexture?oe.texSubImage2D(oe.TEXTURE_2D,Ee,F.x,F.y,me,Fe,$e,tt,re.image.data):re.isCompressedTexture?oe.compressedTexSubImage2D(oe.TEXTURE_2D,Ee,F.x,F.y,re.mipmaps[0].width,re.mipmaps[0].height,$e,re.mipmaps[0].data):oe.texSubImage2D(oe.TEXTURE_2D,Ee,F.x,F.y,$e,tt,re.image),Ee===0&&ae.generateMipmaps&&oe.generateMipmap(oe.TEXTURE_2D),w.unbindTexture()},this.copyTextureToTexture3D=function(F,re,ae,Ee,me=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Fe=F.max.x-F.min.x+1,$e=F.max.y-F.min.y+1,tt=F.max.z-F.min.z+1,ct=xi.convert(Ee.format),mt=xi.convert(Ee.type),ht;if(Ee.isData3DTexture)Q.setTexture3D(Ee,0),ht=oe.TEXTURE_3D;else{if(!Ee.isDataArrayTexture&&!Ee.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Q.setTexture2DArray(Ee,0),ht=oe.TEXTURE_2D_ARRAY}oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,Ee.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ee.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,Ee.unpackAlignment);let xt=oe.getParameter(oe.UNPACK_ROW_LENGTH),Dt=oe.getParameter(oe.UNPACK_IMAGE_HEIGHT),Oi=oe.getParameter(oe.UNPACK_SKIP_PIXELS),an=oe.getParameter(oe.UNPACK_SKIP_ROWS),vn=oe.getParameter(oe.UNPACK_SKIP_IMAGES),Nt=ae.isCompressedTexture?ae.mipmaps[me]:ae.image;oe.pixelStorei(oe.UNPACK_ROW_LENGTH,Nt.width),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Nt.height),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,F.min.x),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,F.min.y),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,F.min.z),ae.isDataTexture||ae.isData3DTexture?oe.texSubImage3D(ht,me,re.x,re.y,re.z,Fe,$e,tt,ct,mt,Nt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),oe.compressedTexSubImage3D(ht,me,re.x,re.y,re.z,Fe,$e,tt,ct,Nt.data)):oe.texSubImage3D(ht,me,re.x,re.y,re.z,Fe,$e,tt,ct,mt,Nt),oe.pixelStorei(oe.UNPACK_ROW_LENGTH,xt),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,Dt),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,Oi),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,an),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,vn),me===0&&Ee.generateMipmaps&&oe.generateMipmap(ht),w.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?Q.setTextureCube(F,0):F.isData3DTexture?Q.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Q.setTexture2DArray(F,0):Q.setTexture2D(F,0),w.unbindTexture()},this.resetState=function(){N=0,P=0,B=null,w.reset(),li.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===qc?"display-p3":"srgb",t.unpackColorSpace=Ut.workingColorSpace===Oo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ft?pr:ud}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===pr?Ft:Cn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},hc=class extends Js{};hc.prototype.isWebGL1Renderer=!0;var xo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var os=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},uc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gi=new C,Mo=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ht=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,Os=new C,kr=new C,Vr=new C,Wr=new xe,Bs=new xe,Md=new vt,ka=new C,Fs=new C,Va=new C,Uu=new xe,Il=new xe,Du=new xe,Vt=class extends kt{constructor(e=new Ht){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new uc(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new Mo(i,3,0,!1)),Gr.setAttribute("uv",new Mo(i,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Vr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Wa(ka.set(-.5,-.5,0),Vr,a,kr,n,r),Wa(Fs.set(.5,-.5,0),Vr,a,kr,n,r),Wa(Va.set(.5,.5,0),Vr,a,kr,n,r),Uu.set(0,0),Il.set(1,0),Du.set(1,1);let o=e.ray.intersectTriangle(ka,Fs,Va,!1,Os);if(o===null&&(Wa(Fs.set(-.5,.5,0),Vr,a,kr,n,r),Il.set(0,1),o=e.ray.intersectTriangle(ka,Va,Fs,!1,Os),o===null))return;let l=e.ray.origin.distanceTo(Os);l<e.near||l>e.far||t.push({distance:l,point:Os.clone(),uv:Wn.getInterpolation(Os,ka,Fs,Va,Uu,Il,Du,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wa(s,e,t,i,n,r){Wr.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Bs.x=r*Wr.x-n*Wr.y,Bs.y=n*Wr.x+r*Wr.y):Bs.copy(Wr),s.copy(e),s.x+=Bs.x,s.y+=Bs.y,s.applyMatrix4(Md)}var am=new C,om=new C;var lm=new C,cm=new Lt,hm=new Lt,um=new C,dm=new vt,pm=new C,fm=new en,mm=new vt,gm=new is;var vm=new vt,ym=new vt;var bo=class extends yt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new vt,Nu=new vt,Xa=[],Ou=new $i,Ff=new vt,zs=new nt,Hs=new en,Ks=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ff)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xr),Ou.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xr),Hs.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,n=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(i),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Xr),Nu.multiplyMatrices(i,Xr),zs.matrixWorld=Nu,zs.raycast(e,Xa);for(let a=0,o=Xa.length;a<o;a++){let l=Xa[a];l.instanceId=r,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var dc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let r=i[this.index];n.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var _m=new vt,xm=new vt,Mm=new vt,bm=new vt,Sm=new rs,Em=new $i,Tm=new en,wm=new C,Am=new dc,Rm=new nt;var ls=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bu=new C,Fu=new C,zu=new vt,Ul=new is,ja=new en,Qs=class extends kt{constructor(e=new _t,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Bu.fromBufferAttribute(t,n-1),Fu.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Bu.distanceTo(Fu);e.setAttribute("lineDistance",new Ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(n),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;zu.copy(n).invert(),Ul.copy(e.ray).applyMatrix4(zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,h=new C,p=new C,d=new C,f=this.isLineSegments?2:1,y=i.index,M=i.attributes.position;if(y!==null)for(let m=Math.max(0,a.start),b=Math.min(y.count,a.start+a.count)-1;m<b;m+=f){let v=y.getX(m),_=y.getX(m+1);if(c.fromBufferAttribute(M,v),h.fromBufferAttribute(M,_),Ul.distanceSqToSegment(c,h,d,p)>l)continue;d.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(d);D<e.near||D>e.far||t.push({distance:D,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),b=Math.min(M.count,a.start+a.count)-1;m<b;m+=f){if(c.fromBufferAttribute(M,m),h.fromBufferAttribute(M,m+1),Ul.distanceSqToSegment(c,h,d,p)>l)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}},Hu=new C,Gu=new C,So=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Hu.fromBufferAttribute(t,n),Gu.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Hu.distanceTo(Gu);e.setAttribute("lineDistance",new Ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ei=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new vt,pc=new is,qa=new en,Ya=new C,Di=class extends kt{constructor(e=new _t,t=new Ei){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(n),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;ku.copy(n).invert(),pc.copy(e.ray).applyMatrix4(ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);p<d;p++){let f=c.getX(p);Ya.fromBufferAttribute(h,f),Vu(Ya,f,l,n,e,t,this)}else for(let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);p<d;p++)Ya.fromBufferAttribute(h,p),Vu(Ya,p,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Vu(s,e,t,i,n,r,a){let o=pc.distanceSqToPoint(s);if(o<t){let l=new C;pc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var fr=class extends Si{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(r-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new xe:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,n=[],r=[],a=[],o=new C,l=new vt;for(let f=0;f<=e;f++){let y=f/e;n[f]=this.getTangentAt(y,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),p=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(ri(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(ri(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(n[y],f*y)),a[y].crossVectors(n[y],r[y])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$s=class extends Vi{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new xe,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fc=class extends $s{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var Za=new C,Dl=new Zc,Nl=new Zc,Ol=new Zc,mr=class extends Vi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=n[(c-1)%r]:(Za.subVectors(n[0],n[1]).add(n[0]),o=Za);let p=n[c%r],d=n[(c+1)%r];if(this.closed||c+2<r?l=n[(c+2)%r]:(Za.subVectors(n[r-1],n[r-2]).add(n[r-1]),l=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(o.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);M<1e-4&&(M=1),y<1e-4&&(y=M),m<1e-4&&(m=M),Dl.initNonuniformCatmullRom(o.x,p.x,d.x,l.x,y,M,m),Nl.initNonuniformCatmullRom(o.y,p.y,d.y,l.y,y,M,m),Ol.initNonuniformCatmullRom(o.z,p.z,d.z,l.z,y,M,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(o.x,p.x,d.x,l.x,this.tension),Nl.initCatmullRom(o.y,p.y,d.y,l.y,this.tension),Ol.initCatmullRom(o.z,p.z,d.z,l.z,this.tension));return i.set(Dl.calc(h),Nl.calc(h),Ol.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function Xs(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function js(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Eo=class extends Vi{constructor(e=new xe,t=new xe,i=new xe,n=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new xe){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(js(e,n.x,r.x,a.x,o.x),js(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends Vi{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(js(e,n.x,r.x,a.x,o.x),js(e,n.y,r.y,a.y,o.y),js(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends Vi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends Vi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Vi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Xs(e,n.x,r.x,a.x),Xs(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Vi{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Xs(e,n.x,r.x,a.x),Xs(e,n.y,r.y,a.y),Xs(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],p=n[a>n.length-3?n.length-1:a+2];return i.set(Wu(o,l.x,c.x,h.x,p.x),Wu(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new xe().fromArray(n))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:mr,CubicBezierCurve:Eo,CubicBezierCurve3:mc,EllipseCurve:$s,LineCurve:To,LineCurve3:gc,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Ao,SplineCurve:Ro}),vc=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Co[n.type]().fromJSON(n))}return this}},ea=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new To(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new wo(this.currentPoint.clone(),new xe(e,t),new xe(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new Eo(this.currentPoint.clone(),new xe(e,t),new xe(i,n),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ro(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let c=new $s(e,t,i,n,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Po=class s extends _t{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ri(n,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new C,d=new xe,f=new C,y=new C,M=new C,m=0,b=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,f.x=1*b,f.y=-m,f.z=0*b,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,f.x=1*b,f.y=-m,f.z=0*b,y.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(y)}for(let v=0;v<=t;v++){let _=i+v*h*n,D=Math.sin(_),N=Math.cos(_);for(let P=0;P<=e.length-1;P++){p.x=e[P].x*D,p.y=e[P].y,p.z=e[P].x*N,a.push(p.x,p.y,p.z),d.x=v/t,d.y=P/(e.length-1),o.push(d.x,d.y);let B=l[3*P+0]*D,j=l[3*P+1],k=l[3*P+0]*N;c.push(B,j,k)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let D=_+v*e.length,N=D,P=D+e.length,B=D+e.length+1,j=D+1;r.push(N,P,j),r.push(B,j,P)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},yc=class s extends Po{constructor(e=1,t=1,i=4,n=8){let r=new ea;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},_c=class s extends _t{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=i+p/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lo=class s extends _t{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],p=[],d=[],f=[],y=0,M=[],m=i/2,b=0;function v(_){let D=y,N=new xe,P=new C,B=0,j=_===!0?e:t,k=_===!0?1:-1;for(let le=1;le<=n;le++)p.push(0,m*k,0),d.push(0,k,0),f.push(.5,.5),y++;let Z=y;for(let le=0;le<=n;le++){let G=le/n*l+o,ie=Math.cos(G),se=Math.sin(G);P.x=j*se,P.y=m*k,P.z=j*ie,p.push(P.x,P.y,P.z),d.push(0,k,0),N.x=.5*ie+.5,N.y=.5*se*k+.5,f.push(N.x,N.y),y++}for(let le=0;le<n;le++){let G=D+le,ie=Z+le;_===!0?h.push(ie,ie+1,G):h.push(ie+1,ie,G),B+=3}c.addGroup(b,B,_===!0?1:2),b+=B}(function(){let _=new C,D=new C,N=0,P=(t-e)/i;for(let B=0;B<=r;B++){let j=[],k=B/r,Z=k*(t-e)+e;for(let le=0;le<=n;le++){let G=le/n,ie=G*l+o,se=Math.sin(ie),ye=Math.cos(ie);D.x=Z*se,D.y=-k*i+m,D.z=Z*ye,p.push(D.x,D.y,D.z),_.set(se,P,ye).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-k),j.push(y++)}M.push(j)}for(let B=0;B<n;B++)for(let j=0;j<r;j++){let k=M[j][B],Z=M[j+1][B],le=M[j+1][B+1],G=M[j][B+1];h.push(k,Z,G),h.push(Z,le,G),N+=6}c.addGroup(b,N,0),b+=N})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class s extends Lo{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class s extends _t{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(d,f,y,M){let m=M+1,b=[];for(let v=0;v<=m;v++){b[v]=[];let _=d.clone().lerp(y,v/m),D=f.clone().lerp(y,v/m),N=m-v;for(let P=0;P<=N;P++)b[v][P]=P===0&&v===m?_:_.clone().lerp(D,P/N)}for(let v=0;v<m;v++)for(let _=0;_<2*(m-v)-1;_++){let D=Math.floor(_/2);_%2==0?(l(b[v][D+1]),l(b[v+1][D]),l(b[v][D])):(l(b[v][D+1]),l(b[v+1][D+1]),l(b[v+1][D]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,f){let y=3*d;f.x=e[y+0],f.y=e[y+1],f.z=e[y+2]}function h(d,f,y,M){M<0&&d.x===1&&(a[f]=d.x-1),y.x===0&&y.z===0&&(a[f]=M/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new C,y=new C,M=new C;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],y),c(t[m+2],M),o(f,y,M,d)})(n),(function(d){let f=new C;for(let y=0;y<r.length;y+=3)f.x=r[y+0],f.y=r[y+1],f.z=r[y+2],f.normalize().multiplyScalar(d),r[y+0]=f.x,r[y+1]=f.y,r[y+2]=f.z})(i),(function(){let d=new C;for(let y=0;y<r.length;y+=3){d.x=r[y+0],d.y=r[y+1],d.z=r[y+2];let M=p(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(M,1-m)}var f;(function(){let y=new C,M=new C,m=new C,b=new C,v=new xe,_=new xe,D=new xe;for(let N=0,P=0;N<r.length;N+=9,P+=6){y.set(r[N+0],r[N+1],r[N+2]),M.set(r[N+3],r[N+4],r[N+5]),m.set(r[N+6],r[N+7],r[N+8]),v.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),D.set(a[P+4],a[P+5]),b.copy(y).add(M).add(m).divideScalar(3);let B=p(b);h(v,P+0,y,B),h(_,P+2,M,B),h(D,P+4,m,B)}})(),(function(){for(let y=0;y<a.length;y+=6){let M=a[y+0],m=a[y+2],b=a[y+4],v=Math.max(M,m,b),_=Math.min(M,m,b);v>.9&&_<.1&&(M<.2&&(a[y+0]+=1),m<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}})()})(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Mc=class s extends gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ja=new C,Ka=new C,Bl=new C,Qa=new Wn,bc=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(qr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),d={},f=[];for(let y=0;y<l;y+=3){a?(c[0]=a.getX(y),c[1]=a.getX(y+1),c[2]=a.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:M,b:m,c:b}=Qa;if(M.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),b.fromBufferAttribute(o,c[2]),Qa.getNormal(Bl),p[0]=`${Math.round(M.x*n)},${Math.round(M.y*n)},${Math.round(M.z*n)}`,p[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,p[2]=`${Math.round(b.x*n)},${Math.round(b.y*n)},${Math.round(b.z*n)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let v=0;v<3;v++){let _=(v+1)%3,D=p[v],N=p[_],P=Qa[h[v]],B=Qa[h[_]],j=`${D}_${N}`,k=`${N}_${D}`;k in d&&d[k]?(Bl.dot(d[k].normal)<=r&&(f.push(P.x,P.y,P.z),f.push(B.x,B.y,B.z)),d[k]=null):j in d||(d[j]={index0:c[v],index1:c[_],normal:Bl.clone()})}}for(let y in d)if(d[y]){let{index0:M,index1:m}=d[y];Ja.fromBufferAttribute(o,M),Ka.fromBufferAttribute(o,m),f.push(Ja.x,Ja.y,Ja.z),f.push(Ka.x,Ka.y,Ka.z)}this.setAttribute("position",new Ke(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Io=class extends ea{constructor(e){super(e),this.uuid=pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ea().fromJSON(n))}return this}},zf=function(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Xu(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,p,d,f;if(i&&(r=(function(y,M,m,b){let v=[],_,D,N,P,B;for(_=0,D=M.length;_<D;_++)N=M[_]*b,P=_<D-1?M[_+1]*b:y.length,B=Xu(y,N,P,b,!1),B===B.next&&(B.steiner=!0),v.push(qf(B));for(v.sort(Wf),_=0;_<v.length;_++)m=Xf(v[_],m);return m})(s,e,r,t)),s.length>80*t){o=c=s[0],l=h=s[1];for(let y=t;y<n;y+=t)p=s[y],d=s[y+1],p<o&&(o=p),d<l&&(l=d),p>c&&(c=p),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ta(r,a,t,o,l,f,0),a};function Xu(s,e,t,i,n){let r,a;if(n===(function(o,l,c,h){let p=0;for(let d=l,f=c-h;d<c;d+=h)p+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return p})(s,e,t,i)>0)for(r=e;r<t;r+=i)a=ju(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=ju(r,s[r],s[r+1],a);return a&&Fo(a,a.next)&&(na(a),a=a.next),a}function vr(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!Fo(i,i.next)&&zt(i.prev,i,i.next)!==0)i=i.next;else{if(na(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ta(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(h,p,d,f){let y=h;do y.z===0&&(y.z=Sc(y.x,y.y,p,d,f)),y.prevZ=y.prev,y.nextZ=y.next,y=y.next;while(y!==h);y.prevZ.nextZ=null,y.prevZ=null,(function(M){let m,b,v,_,D,N,P,B,j=1;do{for(b=M,M=null,D=null,N=0;b;){for(N++,v=b,P=0,m=0;m<j&&(P++,v=v.nextZ,v);m++);for(B=j;P>0||B>0&&v;)P!==0&&(B===0||!v||b.z<=v.z)?(_=b,b=b.nextZ,P--):(_=v,v=v.nextZ,B--),D?D.nextZ=_:M=_,_.prevZ=D,D=_;b=v}D.nextZ=null,j*=2}while(N>1)})(y)})(s,i,n,r);let o,l,c=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?Gf(s,i,n,r):Hf(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),na(s),s=l.next,c=l.next;else if((s=l)===c){a?a===1?ta(s=kf(vr(s),e,t),e,t,i,n,r,2):a===2&&Vf(s,e,t,i,n,r):ta(vr(s),e,t,i,n,r,1);break}}function Hf(s){let e=s.prev,t=s,i=s.next;if(zt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,p=o<l?o<c?o:c:l<c?l:c,d=n>r?n>a?n:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,y=i.next;for(;y!==e;){if(y.x>=h&&y.x<=d&&y.y>=p&&y.y<=f&&jr(n,o,r,l,a,c,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Gf(s,e,t,i){let n=s.prev,r=s,a=s.next;if(zt(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,p=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,y=h<p?h<d?h:d:p<d?p:d,M=o>l?o>c?o:c:l>c?l:c,m=h>p?h>d?h:d:p>d?p:d,b=Sc(f,y,e,t,i),v=Sc(M,m,e,t,i),_=s.prevZ,D=s.nextZ;for(;_&&_.z>=b&&D&&D.z<=v;){if(_.x>=f&&_.x<=M&&_.y>=y&&_.y<=m&&_!==n&&_!==a&&jr(o,h,l,p,c,d,_.x,_.y)&&zt(_.prev,_,_.next)>=0||(_=_.prevZ,D.x>=f&&D.x<=M&&D.y>=y&&D.y<=m&&D!==n&&D!==a&&jr(o,h,l,p,c,d,D.x,D.y)&&zt(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;_&&_.z>=b;){if(_.x>=f&&_.x<=M&&_.y>=y&&_.y<=m&&_!==n&&_!==a&&jr(o,h,l,p,c,d,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;D&&D.z<=v;){if(D.x>=f&&D.x<=M&&D.y>=y&&D.y<=m&&D!==n&&D!==a&&jr(o,h,l,p,c,d,D.x,D.y)&&zt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function kf(s,e,t){let i=s;do{let n=i.prev,r=i.next.next;!Fo(n,r)&&bd(n,i,i.next,r)&&ia(n,r)&&ia(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),na(i),na(i.next),i=s=r),i=i.next}while(i!==s);return vr(i)}function Vf(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yf(a,o)){let l=Sd(a,o);return a=vr(a,a.next),l=vr(l,l.next),ta(a,e,t,i,n,r,0),void ta(l,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Wf(s,e){return s.x-e.x}function Xf(s,e){let t=(function(n,r){let a,o=r,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let p=a,d=a.x,f=a.y,y,M=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&jr(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(y=Math.abs(h-o.y)/(c-o.x),ia(o,n)&&(y<M||y===M&&(o.x>a.x||o.x===a.x&&jf(a,o)))&&(a=o,M=y)),o=o.next;while(o!==p);return a})(s,e);if(!t)return e;let i=Sd(t,s);return vr(i,i.next),vr(t,t.next)}function jf(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function Sc(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function qf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function jr(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function Yf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&bd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(ia(s,e)&&ia(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||Fo(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fo(s,e){return s.x===e.x&&s.y===e.y}function bd(s,e,t,i){let n=eo(zt(s,e,t)),r=eo(zt(s,e,i)),a=eo(zt(t,i,s)),o=eo(zt(t,i,e));return n!==r&&a!==o||!(n!==0||!$a(s,t,e))||!(r!==0||!$a(s,i,e))||!(a!==0||!$a(t,s,i))||!(o!==0||!$a(t,e,i))}function $a(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function eo(s){return s>0?1:s<0?-1:0}function ia(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function Sd(s,e){let t=new Ec(s.i,s.x,s.y),i=new Ec(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ju(s,e,t,i){let n=new Ec(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function na(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ec(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var jn=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];qu(e),Yu(i,e);let a=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Yu(i,t[l]);let o=zf(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qu(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Yu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Tc=class s extends _t{constructor(e=new Io([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Zf,_,D,N,P,B,j=!1;b&&(_=b.getSpacedPoints(h),j=!0,d=!1,D=b.computeFrenetFrames(h,!1),N=new C,P=new C,B=new C),d||(m=0,f=0,y=0,M=0);let k=o.extractPoints(c),Z=k.shape,le=k.holes;if(!jn.isClockWise(Z)){Z=Z.reverse();for(let W=0,q=le.length;W<q;W++){let K=le[W];jn.isClockWise(K)&&(le[W]=K.reverse())}}let G=jn.triangulateShape(Z,le),ie=Z;for(let W=0,q=le.length;W<q;W++){let K=le[W];Z=Z.concat(K)}function se(W,q,K){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(q,K)}let ye=Z.length,Ne=G.length;function ge(W,q,K){let pe,fe,w,de=W.x-q.x,Y=W.y-q.y,Q=K.x-W.x,Me=K.y-W.y,Ce=de*de+Y*Y,Ue=de*Me-Y*Q;if(Math.abs(Ue)>Number.EPSILON){let Ge=Math.sqrt(Ce),Ye=Math.sqrt(Q*Q+Me*Me),Ve=q.x-Y/Ge,je=q.y+de/Ge,at=((K.x-Me/Ye-Ve)*Me-(K.y+Q/Ye-je)*Q)/(de*Me-Y*Q);pe=Ve+de*at-W.x,fe=je+Y*at-W.y;let Wt=pe*pe+fe*fe;if(Wt<=2)return new xe(pe,fe);w=Math.sqrt(Wt/2)}else{let Ge=!1;de>Number.EPSILON?Q>Number.EPSILON&&(Ge=!0):de<-Number.EPSILON?Q<-Number.EPSILON&&(Ge=!0):Math.sign(Y)===Math.sign(Me)&&(Ge=!0),Ge?(pe=-Y,fe=de,w=Math.sqrt(Ce)):(pe=de,fe=Y,w=Math.sqrt(Ce/2))}return new xe(pe/w,fe/w)}let ce=[];for(let W=0,q=ie.length,K=q-1,pe=W+1;W<q;W++,K++,pe++)K===q&&(K=0),pe===q&&(pe=0),ce[W]=ge(ie[W],ie[K],ie[pe]);let ve=[],ee,he=ce.concat();for(let W=0,q=le.length;W<q;W++){let K=le[W];ee=[];for(let pe=0,fe=K.length,w=fe-1,de=pe+1;pe<fe;pe++,w++,de++)w===fe&&(w=0),de===fe&&(de=0),ee[pe]=ge(K[pe],K[w],K[de]);ve.push(ee),he=he.concat(ee)}for(let W=0;W<m;W++){let q=W/m,K=f*Math.cos(q*Math.PI/2),pe=y*Math.sin(q*Math.PI/2)+M;for(let fe=0,w=ie.length;fe<w;fe++){let de=se(ie[fe],ce[fe],pe);L(de.x,de.y,-K)}for(let fe=0,w=le.length;fe<w;fe++){let de=le[fe];ee=ve[fe];for(let Y=0,Q=de.length;Y<Q;Y++){let Me=se(de[Y],ee[Y],pe);L(Me.x,Me.y,-K)}}}let Oe=y+M;for(let W=0;W<ye;W++){let q=d?se(Z[W],he[W],Oe):Z[W];j?(P.copy(D.normals[0]).multiplyScalar(q.x),N.copy(D.binormals[0]).multiplyScalar(q.y),B.copy(_[0]).add(P).add(N),L(B.x,B.y,B.z)):L(q.x,q.y,0)}for(let W=1;W<=h;W++)for(let q=0;q<ye;q++){let K=d?se(Z[q],he[q],Oe):Z[q];j?(P.copy(D.normals[W]).multiplyScalar(K.x),N.copy(D.binormals[W]).multiplyScalar(K.y),B.copy(_[W]).add(P).add(N),L(B.x,B.y,B.z)):L(K.x,K.y,p/h*W)}for(let W=m-1;W>=0;W--){let q=W/m,K=f*Math.cos(q*Math.PI/2),pe=y*Math.sin(q*Math.PI/2)+M;for(let fe=0,w=ie.length;fe<w;fe++){let de=se(ie[fe],ce[fe],pe);L(de.x,de.y,p+K)}for(let fe=0,w=le.length;fe<w;fe++){let de=le[fe];ee=ve[fe];for(let Y=0,Q=de.length;Y<Q;Y++){let Me=se(de[Y],ee[Y],pe);j?L(Me.x,Me.y+_[h-1].y,_[h-1].x+K):L(Me.x,Me.y,p+K)}}}function U(W,q){let K=W.length;for(;--K>=0;){let pe=K,fe=K-1;fe<0&&(fe=W.length-1);for(let w=0,de=h+2*m;w<de;w++){let Y=ye*w,Q=ye*(w+1);ue(q+pe+Y,q+fe+Y,q+fe+Q,q+pe+Q)}}}function L(W,q,K){l.push(W),l.push(q),l.push(K)}function J(W,q,K){V(W),V(q),V(K);let pe=n.length/3,fe=v.generateTopUV(i,n,pe-3,pe-2,pe-1);te(fe[0]),te(fe[1]),te(fe[2])}function ue(W,q,K,pe){V(W),V(q),V(pe),V(q),V(K),V(pe);let fe=n.length/3,w=v.generateSideWallUV(i,n,fe-6,fe-3,fe-2,fe-1);te(w[0]),te(w[1]),te(w[3]),te(w[1]),te(w[2]),te(w[3])}function V(W){n.push(l[3*W+0]),n.push(l[3*W+1]),n.push(l[3*W+2])}function te(W){r.push(W.x),r.push(W.y)}(function(){let W=n.length/3;if(d){let q=0,K=ye*q;for(let pe=0;pe<Ne;pe++){let fe=G[pe];J(fe[2]+K,fe[1]+K,fe[0]+K)}q=h+2*m,K=ye*q;for(let pe=0;pe<Ne;pe++){let fe=G[pe];J(fe[0]+K,fe[1]+K,fe[2]+K)}}else{for(let q=0;q<Ne;q++){let K=G[q];J(K[2],K[1],K[0])}for(let q=0;q<Ne;q++){let K=G[q];J(K[0]+ye*h,K[1]+ye*h,K[2]+ye*h)}}i.addGroup(W,n.length/3-W,0)})(),(function(){let W=n.length/3,q=0;U(ie,q),q+=ie.length;for(let K=0,pe=le.length;K<pe;K++){let fe=le[K];U(fe,q),q+=fe.length}i.addGroup(W,n.length/3-W,1)})()}this.setAttribute("position",new Ke(n,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Co[n.type]().fromJSON(n)),new s(i,e.options)}},Zf={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new xe(r,a),new xe(o,l),new xe(c,h)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],p=e[3*i+2],d=e[3*n],f=e[3*n+1],y=e[3*n+2],M=e[3*r],m=e[3*r+1],b=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-p),new xe(d,1-y),new xe(M,1-b)]:[new xe(o,1-l),new xe(h,1-p),new xe(f,1-y),new xe(m,1-b)]}},ra=class s extends gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},wc=class s extends gr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},cs=class s extends _t{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/(n=Math.max(1,n)),f=new C,y=new xe;for(let M=0;M<=n;M++){for(let m=0;m<=i;m++){let b=r+m/i*a;f.x=p*Math.cos(b),f.y=p*Math.sin(b),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}p+=d}for(let M=0;M<n;M++){let m=M*(i+1);for(let b=0;b<i;b++){let v=b+m,_=v,D=v+i+1,N=v+i+2,P=v+1;o.push(_,D,P),o.push(D,N,P)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ac=class s extends _t{constructor(e=new Io([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=n.length/3,d=h.extractPoints(t),f=d.shape,y=d.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,b=y.length;m<b;m++){let v=y[m];jn.isClockWise(v)===!0&&(y[m]=v.reverse())}let M=jn.triangulateShape(f,y);for(let m=0,b=y.length;m<b;m++){let v=y[m];f=f.concat(v)}for(let m=0,b=f.length;m<b;m++){let v=f[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,b=M.length;m<b;m++){let v=M[m],_=v[0]+p,D=v[1]+p,N=v[2]+p;i.push(_,D,N),l+=3}}this.setIndex(i),this.setAttribute("position",new Ke(n,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},Rc=class s extends _t{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new C,d=new C,f=[],y=[],M=[],m=[];for(let b=0;b<=i;b++){let v=[],_=b/i,D=0;b===0&&a===0?D=.5/t:b===i&&l===Math.PI&&(D=-.5/t);for(let N=0;N<=t;N++){let P=N/t;p.x=-e*Math.cos(n+P*r)*Math.sin(a+_*o),p.y=e*Math.cos(a+_*o),p.z=e*Math.sin(n+P*r)*Math.sin(a+_*o),y.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),m.push(P+D,1-_),v.push(c++)}h.push(v)}for(let b=0;b<i;b++)for(let v=0;v<t;v++){let _=h[b][v+1],D=h[b][v],N=h[b+1][v],P=h[b+1][v+1];(b!==0||a>0)&&f.push(_,D,P),(b!==i-1||l<Math.PI)&&f.push(D,N,P)}this.setIndex(f),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cc=class s extends gr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Pc=class s extends _t{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new C,p=new C,d=new C;for(let f=0;f<=i;f++)for(let y=0;y<=n;y++){let M=y/n*r,m=f/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),c.push(y/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let y=1;y<=n;y++){let M=(n+1)*f+y-1,m=(n+1)*(f-1)+y-1,b=(n+1)*(f-1)+y,v=(n+1)*f+y;a.push(M,m,v),a.push(m,b,v)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Lc=class s extends _t{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],p=new C,d=new C,f=new C,y=new C,M=new C,m=new C,b=new C;for(let _=0;_<=i;++_){let D=_/i*r*Math.PI*2;v(D,r,a,e,f),v(D+.01,r,a,e,y),m.subVectors(y,f),b.addVectors(y,f),M.crossVectors(m,b),b.crossVectors(M,m),M.normalize(),b.normalize();for(let N=0;N<=n;++N){let P=N/n*Math.PI*2,B=-t*Math.cos(P),j=t*Math.sin(P);p.x=f.x+(B*b.x+j*M.x),p.y=f.y+(B*b.y+j*M.y),p.z=f.z+(B*b.z+j*M.z),l.push(p.x,p.y,p.z),d.subVectors(p,f).normalize(),c.push(d.x,d.y,d.z),h.push(_/i),h.push(N/n)}}for(let _=1;_<=i;_++)for(let D=1;D<=n;D++){let N=(n+1)*(_-1)+(D-1),P=(n+1)*_+(D-1),B=(n+1)*_+D,j=(n+1)*(_-1)+D;o.push(N,P,j),o.push(P,B,j)}function v(_,D,N,P,B){let j=Math.cos(_),k=Math.sin(_),Z=N/D*_,le=Math.cos(Z);B.x=P*(2+le)*.5*j,B.y=P*(2+le)*k*.5,B.z=P*Math.sin(Z)*.5}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hs=class s extends _t{constructor(e=new Ao(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new xe,h=new C,p=[],d=[],f=[],y=[];function M(m){h=e.getPointAt(m/t,h);let b=a.normals[m],v=a.binormals[m];for(let _=0;_<=n;_++){let D=_/n*Math.PI*2,N=Math.sin(D),P=-Math.cos(D);l.x=P*b.x+N*v.x,l.y=P*b.y+N*v.y,l.z=P*b.z+N*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)M(m);M(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let b=0;b<=n;b++)c.x=m/t,c.y=b/n,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let b=1;b<=n;b++){let v=(n+1)*(m-1)+(b-1),_=(n+1)*m+(b-1),D=(n+1)*m+b,N=(n+1)*(m-1)+b;y.push(v,_,N),y.push(_,D,N)}})()})(),this.setIndex(y),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ic=class extends _t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new C,r=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],d=p.start;for(let f=d,y=d+p.count;f<y;f+=3)for(let M=0;M<3;M++){let m=o.getX(f+M),b=o.getX(f+(M+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,b),Zu(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;n.fromBufferAttribute(a,h),r.fromBufferAttribute(a,p),Zu(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Zu(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Cm=Object.freeze({__proto__:null,BoxGeometry:Ui,CapsuleGeometry:yc,CircleGeometry:_c,ConeGeometry:xc,CylinderGeometry:Lo,DodecahedronGeometry:Mc,EdgesGeometry:bc,ExtrudeGeometry:Tc,IcosahedronGeometry:ra,LatheGeometry:Po,OctahedronGeometry:wc,PlaneGeometry:ki,PolyhedronGeometry:gr,RingGeometry:cs,ShapeGeometry:Ac,SphereGeometry:Rc,TetrahedronGeometry:Cc,TorusGeometry:Pc,TorusKnotGeometry:Lc,TubeGeometry:hs,WireframeGeometry:Ic});var Pn=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function to(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var us=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=r)break t;{let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uc=class extends us{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case jh:r=e,o=2*t-i;break;case qh:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:a=e,l=2*i-t;break;case qh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,y=(i-t)/(n-t),M=y*y,m=M*y,b=-d*m+2*d*M-d*y,v=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*y+1,_=(-1-f)*m+(1.5+f)*M+.5*y,D=f*m-f*M;for(let N=0;N!==o;++N)r[N]=b*a[h+N]+v*a[c+N]+_*a[l+N]+D*a[p+N];return r}},Dc=class extends us{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},Nc=class extends us{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ki=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Jf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,p=h-i,d=h+i;for(let f=0;f!==i;++f){let y=t[h+f];if(y!==t[p+f]||y!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,p=a*i;for(let d=0;d!==i;++d)t[p+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ki.prototype.TimeBufferType=Float32Array,Ki.prototype.ValueBufferType=Float32Array,Ki.prototype.DefaultInterpolation=no;var lr=class extends Ki{};lr.prototype.ValueTypeName="bool",lr.prototype.ValueBufferType=Array,lr.prototype.DefaultInterpolation=io,lr.prototype.InterpolantFactoryMethodLinear=void 0,lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Ki{};Oc.prototype.ValueTypeName="color";var Bc=class extends Ki{};Bc.prototype.ValueTypeName="number";var Fc=class extends us{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},qs=class extends Ki{InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion",qs.prototype.DefaultInterpolation=no,qs.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Ki{};cr.prototype.ValueTypeName="string",cr.prototype.ValueBufferType=Array,cr.prototype.DefaultInterpolation=io,cr.prototype.InterpolantFactoryMethodLinear=void 0,cr.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Ki{};zc.prototype.ValueTypeName="vector";var Hc=class{constructor(e,t,i){let n=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],y=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},Kf=new Hc,Gc=class{constructor(e){this.manager=e!==void 0?e:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,r){i.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var Fl=new vt,Ju=new C,Ku=new C,sa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kc=class extends sa{constructor(){super(new oi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*ts*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;i===t.fov&&n===t.aspect&&r===t.far||(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},aa=class extends ds{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qu=new vt,Gs=new C,zl=new C,Vc=class extends sa{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Gs),zl.copy(i.position),zl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zl),i.updateMatrixWorld(),n.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Qu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu)}},Zn=class extends ds{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Vc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wc=class extends sa{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Do=class extends ds{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Pm=new vt,Lm=new vt,Im=new vt;var ps=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$u(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=$u();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function $u(){return(typeof performance>"u"?Date:performance).now()}var Um=new C,Dm=new Ii,Nm=new C,Om=new C;var Bm=new C,Fm=new Ii,zm=new C,Hm=new C;var Jc="\\[\\]\\.:\\/",Qf=new RegExp("["+Jc+"]","g"),Hl="[^"+Jc+"]",$f="[^"+Jc.replace("\\.","")+"]",em=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Hl)+/(WCOD+)?/.source.replace("WCOD",$f)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl)+"$"),tm=["material","materials","bones","map"],Bt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(e){let t=em.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);tm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=class{constructor(s,e,t){let i=t||Bt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray],Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gm=new Float32Array(1);var km=new xe;var Vm=new C,Wm=new C;var Xm=new C;var jm=new C,qm=new vt,Ym=new vt;var Zm=new C,Jm=new Xe,Km=new Xe;var Qm=new C,$m=new C,eg=new C;var tg=new C,ig=new Zs;var ng=new $i;var rg=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nm=new ss(-1,1,1,-1,0,1),Kc=class extends _t{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},rm=new Kc,vs=class{constructor(e){this._mesh=new nt(rm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ho=class extends rn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ms.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oa=class extends rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Go=class extends rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ko=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new xe);this._width=i.width,this._height=i.height,t=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ho(zo),this.copyPass.material.blending=td,this.clock=new ps}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}oa!==void 0&&(a instanceof oa?i=!0:a instanceof Go&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vo=class extends rn{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var Ed={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ys=class s extends rn{constructor(e,t,i,n){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(r,a,{type:Qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let d=new _i(r,a,{type:Qi});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new _i(r,a,{type:Qi});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Ed;this.highPassUniforms=ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=zo;this.copyUniforms=ms.clone(h.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:pt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Xe,this.oldClearAlpha=1,this.basic=new qt,this.fsQuad=new vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ys.BlurDirectionX=new xe(1,0);ys.BlurDirectionY=new xe(0,1);var Wo=class extends os{constructor(e=null){super();let t=new Ui;t.deleteAttribute("uv");let i=new Pn({side:pi}),n=new Pn,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Zn(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new nt(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new nt(t,n);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new nt(t,n);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new nt(t,n);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let p=new nt(t,n);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let d=new nt(t,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new nt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let y=new nt(t,_s(50));y.position.set(-16.116,14.37,8.208),y.scale.set(.1,2.428,2.739),this.add(y);let M=new nt(t,_s(50));M.position.set(-16.109,18.021,-8.207),M.scale.set(.1,2.425,2.751),this.add(M);let m=new nt(t,_s(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let b=new nt(t,_s(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);let v=new nt(t,_s(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let _=new nt(t,_s(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _s(s){let e=new qt;return e.color.setScalar(s),e}if(!window.__TREE_APP_BOOTED__){let c=function(){return i?Promise.resolve(null):new Promise(u=>{let x=indexedDB.open(t,1);x.onupgradeneeded=S=>{let E=S.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},x.onsuccess=S=>{l=S.target.result,u(l)},x.onerror=()=>u(null)})},h=function(u){if(!l)return null;let x=l.transaction("photos","readwrite"),S=Date.now()+Math.random().toString();return x.objectStore("photos").add({id:S,data:u}),S},p=function(){return i?Promise.resolve(i.photos||[]):l?new Promise(u=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=x=>u(x.target.result)}):Promise.resolve([])},d=function(u){l&&l.transaction("photos","readwrite").objectStore("photos").delete(u)},f=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},y=function(u){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:u})},M=function(){return i&&i.music?Promise.resolve(m(i.music)):l?new Promise(u=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=x=>u(x.target.result?x.target.result.data:null)}):Promise.resolve(null)},m=function(u){for(var x=u.split(","),S=x[0].match(/:(.*?);/)[1],E=atob(x[1]),R=E.length,g=new Uint8Array(R);R--;)g[R]=E.charCodeAt(R);return new Blob([g],{type:S})},oe=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=et?14e3:6e4,document.getElementById("slider-tree").value=n.particles.count,document.getElementById("slider-dust").value=n.particles.dustCount,document.getElementById("slider-snow-count").value=n.snow.count,document.getElementById("slider-snow-size").value=n.snow.sizeBase;let u=document.getElementById("input-line2");if(u.tagName==="INPUT"){let g=document.createElement("textarea");g.id="input-line2",g.className="input-glass",g.placeholder="第二行文字，可输入多行",g.setAttribute("oninput","updateTextConfig()"),u.replaceWith(g)}let x=document.getElementById("font-select");if(!x.querySelector('option[value="cyber"]')){let g=document.createElement("option");g.value="cyber",g.textContent="赛博浪漫",x.appendChild(g)}if(!document.getElementById("cyber-code")){let g=document.createElement("div");g.id="cyber-code",g.setAttribute("aria-hidden","true"),g.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(g)}let S=xs();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=S.line1,document.getElementById("display-line2").innerText=S.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let R=document.querySelector("#mb-grab span");R&&(R.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",g=>{Jn(g.target.files),g.target.value=""}),et||(r.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},Jn=function(u){Array.from(u||[]).forEach(x=>{if(!x.type.startsWith("image/"))return;let S=new FileReader;S.onload=E=>{let R=h(E.target.result);ut(E.target.result,R)},S.readAsDataURL(x)})},Ti=function(){let u=document.getElementById("photo-panel-list");if(!u)return;let x=P.filter(S=>S.type==="PHOTO");document.getElementById("photo-panel-count").textContent=x.length+" 张",u.innerHTML="",x.forEach((S,E)=>{let R=document.createElement("button");R.className="photo-list-button"+(r.focusTarget===S.mesh?" active":"");let g=document.createElement("img");g.alt="",g.src=S.source||S.roundTexture?.image?.toDataURL()||"";let A=document.createElement("span");A.textContent="回忆 "+String(E+1).padStart(2,"0"),R.append(g,A),R.addEventListener("click",()=>focusPhotoById(S.photoId)),u.appendChild(R)})},la=function(){let u=document.getElementById("title-container"),x=!1,S=0,E=0,R=A=>{let T=u.getBoundingClientRect();x=!0,S=A.clientX-T.left,E=A.clientY-T.top,u.style.transform="none",u.style.right="auto",u.style.left=T.left+"px",u.style.top=T.top+"px"},g=A=>{if(!x)return;let T=window.innerWidth,I=window.innerHeight;u.style.left=Math.max(-30,Math.min(T-60,Math.round(A.clientX-S)))+"px",u.style.top=Math.max(0,Math.min(I-70,Math.round(A.clientY-E)))+"px"};u.addEventListener("pointerdown",A=>{try{u.setPointerCapture(A.pointerId)}catch{}R(A)}),u.addEventListener("pointermove",g),["pointerup","pointercancel","pointerleave"].forEach(A=>u.addEventListener(A,()=>{x=!1}))},xs=function(){return{line1:"Merry Christmas",line2:et?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},si=function(u,x,S){let E=Kt.clamp((S-u)/(x-u),0,1);return E*E*(3-2*E)},_r=function(u){K.forEach(x=>{let S=x.userData.introKind==="core"?x.geometry.index?.count||x.geometry.attributes.position.count:x.userData.count;if(!S)return;let E=Math.floor(S*u);x.geometry.setDrawRange(0,x.userData.introKind==="core"?Math.floor(E/3)*3:E)})},ca=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(ze.active=!0,ze.start=performance.now(),ze.tree=0,ze.ribbon=0,ze.heart=0,ze.ground=0,ze.dust=0,ze.photos=0,ze.codeTyped=-1,ze.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(u=>({element:u,html:u.innerHTML,text:u.textContent})),ze.codeTotal=ze.codeLines.reduce((u,x)=>u+x.text.length,0),ze.line1=document.getElementById("display-line1").innerText,ze.line2=document.getElementById("display-line2").innerText,ze.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",_r(0))},gn=function(){ze.active&&(ze.active=!1,ze.tree=1,ze.ribbon=1,ze.heart=1,ze.ground=1,ze.dust=1,ze.photos=1,ze.codeLines.forEach(u=>{u.element.innerHTML=u.html}),document.getElementById("display-line1").innerText=ze.line1,document.getElementById("display-line2").innerText=ze.line2,document.getElementById("display-line2").style.opacity=ze.line2Opacity,Y?.userData.lidGroup&&(Y.userData.lidGroup.position.y=0),Y?.userData.light&&(Y.userData.light.intensity=.6),_r(1))},ha=function(){if(!ze.active)return;let u=(performance.now()-ze.start)/1e3;if(u>=10){gn();return}ze.tree=si(2.2,7,u),ze.ribbon=si(.6,3.8,u),ze.heart=si(6.7,7.7,u),ze.ground=si(2.6,4.4,u),ze.dust=si(3.8,7.8,u),ze.photos=si(4.8,6.5,u);let x=Math.floor(si(0,6.4,u)*ze.codeTotal);if(x!==ze.codeTyped){ze.codeTyped=x;let S=x,E=-1;ze.codeLines.forEach((g,A)=>{let T=Math.max(0,Math.min(g.text.length,S));g.element.textContent=g.text.slice(0,T),S-=T,T<g.text.length&&E<0&&(E=A)}),E<0&&(E=ze.codeLines.length-1);let R=ze.codeLines[E];if(R){let g=document.createElement("span");g.className="code-cursor",g.textContent=R.element.textContent,R.element.replaceChildren(g)}}document.getElementById("display-line1").textContent=ze.line1.slice(0,Math.floor(si(7,8.7,u)*ze.line1.length)),document.getElementById("display-line2").textContent=ze.line2.slice(0,Math.floor(si(8.1,9.8,u)*ze.line2.length)),Y?.userData.lidGroup&&(Y.userData.lidGroup.position.y=.65*si(.2,1.1,u)*(1-si(3.8,5.4,u))),Y?.userData.light&&(Y.userData.light.intensity=.6+4*si(.4,1.4,u)*(1-si(4.5,7,u))),_r(ze.ribbon)},ua=function(){let u=JSON.parse(localStorage.getItem("v16_text_config")),x=xs(),S=u&&u.line1==="把回忆，"&&u.line2==="藏进一树星光。"&&(u.fontKey||"style1")==="style1"||u&&u.line1==="Merry Christmas"&&typeof u.line2=="string"&&(u.line2.includes("折成一棵粉色的树")||u.line2.includes("极光与星海")||u.line2.includes("发光的树"));u&&!S?(document.getElementById("input-line1").value=u.line1||"",document.getElementById("input-line2").value=u.line2||"",document.getElementById("font-select").value=u.fontKey||"cyber",document.getElementById("slider-fontsize").value=u.size||100,document.getElementById("color-picker").value=u.color||"#ffd5ea",Ni(u.fontKey,u.line1,u.line2,u.size,u.color)):(S&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=x.line1,document.getElementById("input-line2").value=x.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",Ni("cyber",x.line1,x.line2,100,"#e8f3ff"))},Ni=function(u,x,S,E,R){let g=o[u]||o.style1,A=document.getElementById("display-line1"),T=document.getElementById("display-line2"),I=document.getElementById("title-container"),H=Number(E)||100;if(I.classList.toggle("cyber-copy",u==="cyber"),A.innerText=x,T.innerText=S,A.style.color=R,T.style.color=R,A.style.textTransform=g.transform,T.style.textTransform=g.transform,u==="cyber"){I.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",A.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",A.style.fontSize=(et?.37:.52)*H+"px",T.style.fontSize=(et?.17:.185)*H+"px",A.style.letterSpacing="1px",T.style.letterSpacing=et?"2px":"3px",A.style.lineHeight="1.15",T.style.lineHeight=et?"1.55":"1.75",A.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop=et?"8px":"20px",T.style.opacity=".88",A.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",T.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}I.style.fontFamily=g.font,A.style.fontFamily="inherit",T.style.fontFamily="inherit",A.style.letterSpacing=g.spacing,T.style.letterSpacing=g.spacing,A.style.textShadow=g.shadow,T.style.textShadow=g.shadow,A.style.lineHeight="1.45",T.style.lineHeight="1.45",A.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop="2px",T.style.opacity="1";let z=et?.34:.48;A.style.fontSize=z*H+"px",T.style.fontSize=z*H+"px"},da=function(){if(!(Ue||!te.src))try{Ce||(Ce=new(window.AudioContext||window.webkitAudioContext));let u=Ce.createMediaElementSource(te);Ue=Ce.createAnalyser(),Ue.fftSize=256,Ue.smoothingTimeConstant=.78,u.connect(Ue),Ue.connect(Ce.destination),Ge=new Uint8Array(Ue.frequencyBinCount)}catch(u){console.warn("audio analyser unavailable",u),Ue=null}},Kn=function(){da(),Ce&&Ce.state==="suspended"&&Ce.resume()},Wi=function(u){document.getElementById("play-btn").innerText=u?"⏸":"⏯"},ci=function(){let u=document.getElementById("gesture-hint");if(!u)return;let S={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[r.mode]||r.mode,E=typeof et<"u"&&et,R=window.__treeDebug&&window.__treeDebug.gestureState,g={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},A={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},T;if(r.gestureNotice&&performance.now()<r.gestureNoticeUntil)T=" · "+r.gestureNotice;else if(r.gestureLock){let z=R&&R.holdCandidate&&R.holdCandidate!==R.lockedMode&&R.holdMs>60?R.holdCandidate:null;if(z){let O=Math.min(99,Math.round(R.holdMs/Et.switchHoldMs*100)),$=Math.max(0,(Et.switchHoldMs-R.holdMs)/1e3);T=E?" · 🔒 保持"+g[z]+" "+O+"% → "+A[z]:" · 🔒 保持「"+g[z]+"」"+O+"%（再保持 "+$.toFixed(1)+" 秒 → "+A[z]+"）"}else{let O=r.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":r.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":r.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";T=E?r.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":r.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":r.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+S+O+" / 保持另一个手势约 1 秒直接切换"}}else r.mode==="FOCUS"?T=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":r.mode==="GALAXY"?T=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":r.mode==="SCATTER"?T=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":r.mode==="HEART"?T=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":T=E?" · 可做手势选择":" · 未锁定，可做手势选择";let I=typeof ga=="function"?ga():"",H="状态: "+S+T+I;u.innerText!==H&&(u.innerText=H)},xr=function(){let u=document.getElementById("canvas-container");b=new os;let x=document.createElement("canvas");x.width=768,x.height=768;let S=x.getContext("2d"),E=S.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),S.fillStyle=E,S.fillRect(0,0,768,768);let R=ae(17170);for(let A=0;A<8200;A++){let T=R()*768,I=R()*768,H=.012+R()*.024;S.fillStyle=R()<.54?`rgba(214,238,226,${H})`:`rgba(8,30,27,${H})`,S.fillRect(T,I,1+R()*1.6,1+R()*1.6)}let g=new fr(x);g.colorSpace=Ft,b.background=g,b.fog=new xo(1982779,.00125),v=new oi(42,window.innerWidth/window.innerHeight,.1,1e3),v.position.set(0,et?1:2,et?68:48),_=new Js({antialias:!et,alpha:!1,powerPreference:"high-performance"}),_.setSize(window.innerWidth,window.innerHeight),_.setPixelRatio(Math.min(window.devicePixelRatio,et?1.25:1.5)),_.toneMapping=Xc,_.toneMappingExposure=1.06,u.appendChild(_.domElement),N=new jt,N.position.set(0,et?-2.2:2.35,0),b.add(N)},pa=function(){let u=new as(_);b.environment=u.fromScene(new Wo,.04).texture},fa=function(){b.add(new Do(16773338,.88));let u=new Zn(16763257,2.2,26);u.position.set(0,4,7),N.add(u);let x=new aa(16770227,720);x.position.set(26,36,42),x.angle=.52,x.penumbra=.55,b.add(x);let S=new aa(10999237,380);S.position.set(-28,16,22),b.add(S);let E=new Uo(16773595,.82);E.position.set(0,0,50),b.add(E)},F=function(){let u=new Vo(b,v),x=new ys(new xe(window.innerWidth,window.innerHeight),1.5,.4,.85);x.threshold=.66,x.strength=et?.46:.6,x.radius=.58,D=new ko(_),D.addPass(u),D.addPass(x)},re=function(){let u=(lt,ai=!1)=>{let Qt=new fr(lt);return Qt.colorSpace=Ft,Qt.needsUpdate=!0,ai&&(Qt.wrapS=Qt.wrapT=Ys),Qt},x=document.createElement("canvas");x.width=128,x.height=128;let S=x.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,128,128),S.fillStyle="#880000",S.beginPath();for(let lt=-128;lt<256;lt+=32)S.moveTo(lt,0),S.lineTo(lt+32,128),S.lineTo(lt+16,128),S.lineTo(lt-16,0);S.fill(),se=u(x,!0),se.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let R=E.getContext("2d"),g=R.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.15,"rgba(255,246,220,.68)"),g.addColorStop(.42,"rgba(255,205,125,.18)"),g.addColorStop(1,"rgba(255,177,82,0)"),R.fillStyle=g,R.fillRect(0,0,256,256),ye=u(E);let A=document.createElement("canvas");A.width=128,A.height=128;let T=A.getContext("2d"),I=T.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(.12,"rgba(255,247,226,.95)"),I.addColorStop(.34,"rgba(255,216,140,.30)"),I.addColorStop(1,"rgba(255,188,94,0)"),T.fillStyle=I,T.fillRect(0,0,128,128),Ne=u(A);let H=(lt,ai,Qt,Ri,_n,xn,Rs)=>{lt.beginPath();for(let On=0;On<10;On++){let Sr=-Math.PI/2+On*Math.PI/5,Er=On%2===0?Ri:_n,Cs=ai+Math.cos(Sr)*Er,Ps=Qt+Math.sin(Sr)*Er;On===0?lt.moveTo(Cs,Ps):lt.lineTo(Cs,Ps)}lt.closePath(),lt.fillStyle=xn,Rs&&(lt.strokeStyle=Rs,lt.lineWidth=Math.max(2,Ri*.045),lt.stroke()),lt.fill()},z=document.createElement("canvas");z.width=256,z.height=256;let O=z.getContext("2d");O.drawImage(E,32,32,192,192),O.save(),O.shadowColor="#ffd47c",O.shadowBlur=26,H(O,128,128,78,32,"#fff1bd","#ffd37a"),O.restore(),H(O,128,128,43,18,"#ffffff",null),ge=u(z);let $=document.createElement("canvas");$.width=512,$.height=512;let X=$.getContext("2d"),ne=X.createRadialGradient(256,256,0,256,256,256);ne.addColorStop(0,"rgba(255,249,224,.96)"),ne.addColorStop(.17,"rgba(255,214,120,.52)"),ne.addColorStop(.48,"rgba(255,170,60,.13)"),ne.addColorStop(1,"rgba(255,150,40,0)"),X.fillStyle=ne,X.fillRect(0,0,512,512),X.save(),X.shadowColor="#ffce5a",X.shadowBlur=42;let Se=X.createRadialGradient(256,248,6,256,256,175);Se.addColorStop(0,"#fffbe8"),Se.addColorStop(.42,"#ffedaa"),Se.addColorStop(.74,"#f4c348"),Se.addColorStop(1,"#d3931d"),H(X,256,256,176,61,Se,"#ffe9a0"),X.restore(),X.save(),X.shadowColor="#fff6d0",X.shadowBlur=16,H(X,256,256,92,34,"rgba(255,250,226,.92)",null),X.restore(),ve=u($);let be=document.createElement("canvas");be.width=512,be.height=128;let Te=be.getContext("2d"),Re=Te.createLinearGradient(0,0,512,0);Re.addColorStop(0,"rgba(255,196,96,0)"),Re.addColorStop(.28,"rgba(255,211,126,.14)"),Re.addColorStop(.465,"rgba(255,239,197,.86)"),Re.addColorStop(.5,"rgba(255,255,255,1)"),Re.addColorStop(.535,"rgba(255,239,197,.86)"),Re.addColorStop(.72,"rgba(255,211,126,.14)"),Re.addColorStop(1,"rgba(255,196,96,0)"),Te.fillStyle=Re,Te.fillRect(0,58,512,12);let Be=Te.createLinearGradient(0,0,0,128);Be.addColorStop(0,"rgba(0,0,0,0)"),Be.addColorStop(.43,"rgba(0,0,0,.16)"),Be.addColorStop(.5,"rgba(0,0,0,1)"),Be.addColorStop(.57,"rgba(0,0,0,.16)"),Be.addColorStop(1,"rgba(0,0,0,0)"),Te.globalCompositeOperation="destination-in",Te.fillStyle=Be,Te.fillRect(0,0,512,128),ee=u(be);let Je=document.createElement("canvas");Je.width=256,Je.height=256;let Le=Je.getContext("2d"),ke=(lt,ai,Qt)=>{Le.save(),Le.translate(128,128),Le.strokeStyle=lt,Le.lineWidth=ai,Le.lineCap="round",Le.shadowColor="#cfe9df",Le.shadowBlur=Qt;for(let Ri=0;Ri<6;Ri++)Le.save(),Le.rotate(Ri*Math.PI/3),Le.beginPath(),Le.moveTo(0,-106),Le.lineTo(0,106),Le.moveTo(0,-68),Le.lineTo(-22,-88),Le.moveTo(0,-68),Le.lineTo(22,-88),Le.moveTo(0,-40),Le.lineTo(-17,-56),Le.moveTo(0,-40),Le.lineTo(17,-56),Le.stroke(),Le.restore();Le.restore()};ke("#b9dfd1",12,16),ke("#ffffff",6,8),Le.fillStyle="#ffffff",Le.beginPath(),Le.arc(128,128,11,0,Math.PI*2),Le.fill(),he=u(Je);let _e=document.createElement("canvas");_e.width=256,_e.height=256;let Ae=_e.getContext("2d");Ae.save(),Ae.shadowColor="#ffd77d",Ae.shadowBlur=20;let He=Ae.createLinearGradient(66,75,190,210);He.addColorStop(0,"#fff3bd"),He.addColorStop(.38,"#e9b954"),He.addColorStop(.72,"#c7892d"),He.addColorStop(1,"#ffe29a"),Ae.strokeStyle="#ffe4a0",Ae.lineWidth=13,Ae.beginPath(),Ae.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Ae.stroke(),Ae.fillStyle=He,Ae.beginPath(),Ae.moveTo(102,92),Ae.bezierCurveTo(89,110,90,143,74,173),Ae.quadraticCurveTo(60,185,52,185),Ae.quadraticCurveTo(128,203,204,185),Ae.quadraticCurveTo(196,185,182,173),Ae.bezierCurveTo(166,143,167,110,154,92),Ae.quadraticCurveTo(128,75,102,92),Ae.closePath(),Ae.fill(),Ae.strokeStyle="rgba(255,244,197,.72)",Ae.lineWidth=5,Ae.beginPath(),Ae.moveTo(88,170),Ae.quadraticCurveTo(128,184,168,170),Ae.stroke(),Ae.restore(),Ae.fillStyle="#f3bf5b",Ae.beginPath(),Ae.arc(128,199,13,0,Math.PI*2),Ae.fill(),Oe=u(_e);let ot=document.createElement("canvas");ot.width=256,ot.height=256;let De=ot.getContext("2d");De.save(),De.shadowColor="rgba(255,228,176,.82)",De.shadowBlur=20;let st=De.createLinearGradient(70,45,190,225);st.addColorStop(0,"#fffdf5"),st.addColorStop(.38,"#fff2d6"),st.addColorStop(.72,"#e2c285"),st.addColorStop(1,"#a9864e"),De.fillStyle=st,De.beginPath(),De.moveTo(128,26),De.bezierCurveTo(154,70,198,112,193,164),De.bezierCurveTo(188,214,159,232,128,232),De.bezierCurveTo(97,232,68,214,63,164),De.bezierCurveTo(58,112,102,70,128,26),De.closePath(),De.fill(),De.restore(),De.fillStyle="rgba(255,255,255,.48)",De.beginPath(),De.moveTo(128,43),De.lineTo(151,112),De.lineTo(128,194),De.lineTo(108,112),De.closePath(),De.fill(),De.fillStyle="rgba(255,255,255,.22)",De.beginPath(),De.moveTo(75,151),De.lineTo(108,112),De.lineTo(128,194),De.lineTo(83,197),De.closePath(),De.fill(),De.fillStyle="rgba(86,61,28,.16)",De.beginPath(),De.moveTo(181,151),De.lineTo(151,112),De.lineTo(128,194),De.lineTo(173,197),De.closePath(),De.fill(),De.strokeStyle="rgba(255,255,255,.78)",De.lineWidth=5,De.beginPath(),De.moveTo(128,31),De.bezierCurveTo(154,72,194,114,190,164),De.stroke(),U=u(ot);let At=document.createElement("canvas");At.width=256,At.height=256;let We=At.getContext("2d");We.save(),We.shadowColor="rgba(255,255,255,.65)",We.shadowBlur=14;let Pt=We.createRadialGradient(102,92,10,128,132,102);Pt.addColorStop(0,"#ffffff"),Pt.addColorStop(.28,"#f2f2f2"),Pt.addColorStop(.62,"#b9b9b9"),Pt.addColorStop(1,"#6e6e6e"),We.fillStyle=Pt,We.beginPath(),We.arc(128,136,94,0,Math.PI*2),We.fill(),We.restore(),We.fillStyle="rgba(255,255,255,.85)",We.beginPath(),We.ellipse(98,98,26,16,-.6,0,Math.PI*2),We.fill(),We.fillStyle="rgba(255,255,255,.3)",We.beginPath(),We.ellipse(158,178,20,11,-.5,0,Math.PI*2),We.fill(),We.fillStyle="#d8d8d8",We.fillRect(116,30,24,16),We.strokeStyle="#a8a8a8",We.lineWidth=3,We.strokeRect(116,30,24,16),We.strokeStyle="#e8e8e8",We.lineWidth=5,We.beginPath(),We.arc(128,26,10,Math.PI,Math.PI*2),We.stroke(),L=u(At);let Rt=document.createElement("canvas");Rt.width=256,Rt.height=256;let Mt=Rt.getContext("2d");Mt.save(),Mt.translate(148,128),Mt.shadowColor="rgba(255,220,220,.55)",Mt.shadowBlur=10,Mt.strokeStyle="#fdfdfd",Mt.lineWidth=32,Mt.lineCap="round",Mt.beginPath(),Mt.moveTo(0,96),Mt.lineTo(0,-52),Mt.arc(-44,-52,44,0,Math.PI,!0),Mt.stroke(),Mt.strokeStyle="#d92b1f",Mt.lineWidth=32,Mt.setLineDash([24,20]),Mt.beginPath(),Mt.moveTo(0,96),Mt.lineTo(0,-52),Mt.arc(-44,-52,44,0,Math.PI,!0),Mt.stroke(),Mt.restore(),J=u(Rt);let Qe=document.createElement("canvas");Qe.width=128,Qe.height=128;let we=Qe.getContext("2d");we.fillStyle="#ffffff",we.strokeStyle="#b8b8b8",we.lineWidth=3,we.beginPath(),we.moveTo(64,58),we.bezierCurveTo(30,26,10,40,18,64),we.bezierCurveTo(22,82,44,84,64,62),we.closePath(),we.fill(),we.stroke(),we.beginPath(),we.moveTo(64,58),we.bezierCurveTo(98,26,118,40,110,64),we.bezierCurveTo(106,82,84,84,64,62),we.closePath(),we.fill(),we.stroke(),we.beginPath(),we.moveTo(58,66),we.lineTo(44,104),we.lineTo(56,100),we.lineTo(62,74),we.closePath(),we.fill(),we.stroke(),we.beginPath(),we.moveTo(70,66),we.lineTo(84,104),we.lineTo(72,100),we.lineTo(66,74),we.closePath(),we.fill(),we.stroke(),we.beginPath(),we.arc(64,60,10,0,Math.PI*2),we.fillStyle="#f4f4f4",we.fill(),we.stroke(),ce=u(Qe);let rt=document.createElement("canvas");rt.width=512,rt.height=256;let Pe=rt.getContext("2d");Pe.clearRect(0,0,512,256);let qe=ae(17171);Pe.lineCap="round",Pe.lineJoin="round",Pe.strokeStyle="#263b2b",Pe.lineWidth=7,Pe.beginPath(),Pe.moveTo(7,130),Pe.bezierCurveTo(150,116,340,142,503,127),Pe.stroke(),Pe.strokeStyle="#61734a",Pe.lineWidth=2,Pe.beginPath(),Pe.moveTo(10,126),Pe.bezierCurveTo(154,112,340,137,500,123),Pe.stroke();let Ct=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let lt=.03;lt<1;lt+=.032){let ai=20+lt*455,Qt=130+Math.sin(lt*4.1)*12,Ri=(22+Math.pow(Math.sin(Math.PI*Math.min(1,lt*1.02)),.68)*88)*(.76+qe()*.28);for(let _n of[-1,1]){if(qe()<.14)continue;let xn=Ri*(.62+qe()*.38),Rs=ai+xn*(.36+qe()*.24),On=Qt+_n*xn*(.68+qe()*.2);Pe.strokeStyle=qe()<.5?"#314a31":"#4a5d39",Pe.lineWidth=2.1+qe()*1.3,Pe.beginPath(),Pe.moveTo(ai,Qt),Pe.quadraticCurveTo(ai+xn*.24,Qt+_n*xn*.35,Rs,On),Pe.stroke();for(let Sr=0;Sr<11;Sr++){let Er=Sr/10,Cs=ai+(Rs-ai)*Er,Ps=Qt+(On-Qt)*Er+_n*Math.sin(Er*Math.PI)*5;for(let il=0;il<2;il++){let vh=(il?.5:-.5)+(qe()-.5)*.36,yh=7+qe()*15;Pe.strokeStyle=Ct[Math.min(Ct.length-1,Math.floor(qe()*Ct.length))],Pe.globalAlpha=.72+qe()*.25,Pe.lineWidth=1.1+qe()*1.85,Pe.beginPath(),Pe.moveTo(Cs,Ps),Pe.lineTo(Cs+Math.cos(vh)*yh+(qe()-.5)*3,Ps+Math.sin(vh)*yh+_n*2.5),Pe.stroke()}}Pe.globalAlpha=1}}for(let lt=0;lt<720;lt++){let ai=10+qe()*496,Qt=Math.sin(Math.PI*Math.min(1,ai/512))*.68+.28,Ri=130+(qe()-.5)*170*Qt,_n=-Math.PI*.5+(qe()-.5)*2.75,xn=10+qe()*20;Pe.strokeStyle=Ct[Math.floor(qe()*Ct.length)],Pe.globalAlpha=.42+qe()*.42,Pe.lineWidth=1.2+qe()*2.1,Pe.beginPath(),Pe.moveTo(ai,Ri),Pe.lineTo(ai+Math.cos(_n)*xn,Ri+Math.sin(_n)*xn),Pe.stroke()}Pe.globalAlpha=1,ue=u(rt);let it=document.createElement("canvas");it.width=512,it.height=96;let gt=it.getContext("2d"),Xt=gt.createLinearGradient(0,0,0,96);Xt.addColorStop(0,"#d9ccb0"),Xt.addColorStop(.14,"#f7efdc"),Xt.addColorStop(.5,"#f3ead5"),Xt.addColorStop(.86,"#f7efdc"),Xt.addColorStop(1,"#d2c3a6"),gt.fillStyle=Xt,gt.fillRect(0,0,512,96);for(let lt=16;lt<82;lt+=5)gt.fillStyle=lt%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",gt.fillRect(0,lt,512,1);gt.fillStyle="#b82e28",gt.fillRect(0,0,512,13),gt.fillRect(0,83,512,13),gt.fillStyle="#8d1f1d",gt.fillRect(0,0,512,3),gt.fillRect(0,93,512,3),gt.fillStyle="#d7aa58",gt.fillRect(0,15,512,3),gt.fillRect(0,78,512,3),gt.fillStyle="rgba(255,255,255,.28)",gt.fillRect(0,22,512,2);for(let lt=32;lt<512;lt+=64)gt.fillStyle="rgba(115,89,56,.15)",gt.fillRect(lt,20,1,56),gt.fillStyle="rgba(255,255,255,.2)",gt.fillRect(lt+2,20,1,56);V=u(it,!0)},ae=function(u){let x=u>>>0;return()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296)},Ee=function(){return new Jt({transparent:!0,depthWrite:!1,blending:pt,side:tn,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},me=function({z:u,baseY:x,width:S,maxPeak:E,seed:R,bottomColor:g,midColor:A,topColor:T,opacity:I}){let H=ae(R),z=et?88:148,O=S/(z-1),$=-S/2,X=[];for(let Qe of[-1,1])for(let we=0;we<6;we++){let rt=Qe*S*(.075+H()*.39),Pe=we===0?1:we===1?.82:.36+H()*.34;X.push({x:rt,h:E*Pe*(.76+H()*.25),w:E*(we<2?1.55+H()*.55:.88+H()*.5)})}X.push({x:-S*.035,h:E*.23,w:E*1.25},{x:S*.07,h:E*.19,w:E*1.05});let ne=[];for(let Qe=0;Qe<z;Qe++){let we=$+Qe*O,rt=Math.abs(we)/(S*.5),Pe=E*(.065+.045*Math.min(1,rt));for(let qe of X){let Ct=qe.h*Math.max(0,1-Math.abs(we-qe.x)/qe.w);Ct>Pe&&(Pe=Ct)}Pe*=.93+.055*Math.sin(we*1.17+R*.13)+.035*Math.sin(we*2.83+R*.07),Pe+=Math.abs(Math.sin(we*1.62+R))*E*.032*(.22+rt),Qe%3===0&&(Pe*=1.04+H()*.055),ne.push(Math.max(E*.025,Pe))}let Se=[0,.3,.62,.86,1],be=[],Te=[],Re=[],Be=new Xe,Je=new Xe(g),Le=new Xe(A),ke=new Xe(T);for(let Qe=0;Qe<z;Qe++){let we=$+Qe*O,rt=ne[Qe],Pe=Kt.clamp((rt/E-.18)/.58,0,1);for(let qe=0;qe<Se.length;qe++){let Ct=Se[qe],it=qe===3?Math.sin(we*2.1+R)*.22:Math.sin(we*1.13+R*.7+qe)*.1;be.push(we+Math.sin(we*1.7+qe)*.18,x+rt*Ct+it,u),qe===0?Be.copy(Je):qe===1?Be.copy(Je).lerp(Le,.5):qe===2?Be.copy(Le).lerp(ke,.18):Be.copy(Le).lerp(ke,.5+Pe*.38),Be.offsetHSL(0,0,(H()-.5)*.035),Te.push(Be.r,Be.g,Be.b)}}for(let Qe=0;Qe<z-1;Qe++)for(let we=0;we<Se.length-1;we++){let rt=Qe*5+we,Pe=(Qe+1)*5+we,qe=Qe*5+we+1,Ct=(Qe+1)*5+we+1;(Qe+we)%2===0?Re.push(rt,Pe,qe,Pe,Ct,qe):Re.push(rt,Pe,Ct,rt,Ct,qe)}let _e=new _t;_e.setAttribute("position",new Ke(be,3)),_e.setAttribute("color",new Ke(Te,3)),_e.setIndex(Re);let Ae=_e.toNonIndexed();_e.dispose();let He=Ae.attributes.color;for(let Qe=0;Qe<He.count;Qe+=3){let we=.85+H()*.22;for(let rt=0;rt<3;rt++){let Pe=(Qe+rt)*3;He.array[Pe]*=we,He.array[Pe+1]*=we,He.array[Pe+2]*=Math.min(1.25,we*1.04)}}He.needsUpdate=!0;let ot=new nt(Ae,new qt({vertexColors:!0,transparent:I<1,opacity:I,depthWrite:!0,toneMapped:!1,fog:!1,side:tn})),De=new jt;De.add(ot);let st=et?90:210,At=new Float32Array(st*3),We=new Float32Array(st*3),Pt=new Xe;for(let Qe=0;Qe<st;Qe++){let we=Math.floor(H()*(z-1)),rt=.28+H()*.72,Pe=ne[we]*rt,qe=$+we*O+(H()-.5)*O;At[Qe*3]=qe,At[Qe*3+1]=x+Pe+.25,At[Qe*3+2]=u+.55+H()*.3,Pt.set(H()<.34?15398143:10274047).multiplyScalar(.58+H()*.34),We[Qe*3]=Pt.r,We[Qe*3+1]=Pt.g,We[Qe*3+2]=Pt.b}let Rt=new _t;Rt.setAttribute("position",new yt(At,3)),Rt.setAttribute("color",new yt(We,3));let Mt=new Di(Rt,new Ei({map:Ne,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return De.add(Mt),De},Fe=function(){return new Jt({depthWrite:!0,toneMapped:!1,side:tn,uniforms:{uTime:{value:0},uRippleA:{value:new Lt(0,0,9,0)},uRippleB:{value:new Lt(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},$e=function(){let u=new jt;u.name="ReferenceWinterScene",b.add(u);let x=et?-16:-13.65,S=Ee(),E=new nt(new ki(et?270:235,96),S);E.position.set(0,et?26:25,-121),E.renderOrder=-8,u.add(E);let R=et?720:1750,g=new Float32Array(R*3),A=new Float32Array(R*3),T=new Xe,I=ae(771877);for(let ke=0;ke<R;ke++){g[ke*3]=(I()-.5)*240,g[ke*3+1]=x+12+Math.pow(I(),.72)*78,g[ke*3+2]=-112+I()*4;let _e=I();T.set(_e<.5?14477823:_e<.78?16777215:_e<.92?10469618:16770736),T.multiplyScalar(.42+I()*.55),A[ke*3]=T.r,A[ke*3+1]=T.g,A[ke*3+2]=T.b}let H=new _t;H.setAttribute("position",new yt(g,3)),H.setAttribute("color",new yt(A,3));let z=new Di(H,new Ei({map:Ne,size:et?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));z.renderOrder=-7,u.add(z);let O=me({z:-126,baseY:x,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});u.add(O);let $=me({z:-109,baseY:x,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});u.add($);let X=me({z:-89,baseY:x,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});u.add(X);let ne=new Vt(new Ht({map:ye,color:3102096,transparent:!0,opacity:.22,blending:pt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));ne.scale.set(300,7,1),ne.position.set(0,x+3.2,-104),ne.renderOrder=-5,u.add(ne);let Se=Fe(),be=new nt(new ki(320,210),Se);be.rotation.x=-Math.PI/2,be.position.set(0,x,-35),be.renderOrder=-2,u.add(be);let Te=new Vt(new Ht({map:ye,color:4157365,transparent:!0,opacity:.34,blending:pt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Te.scale.set(190,8,1),Te.position.set(0,x+2.2,-112),u.add(Te);let Re=new jt;Re.visible=!1,u.add(Re);let Be=new Vt(new Ht({map:ye,color:7913471,transparent:!0,opacity:.6,blending:pt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Be.scale.set(10,10,1),Re.add(Be);let Je=new Vt(new Ht({map:ve,color:16777215,transparent:!0,opacity:1,blending:pt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Je.scale.set(4.2,4.2,1),Je.renderOrder=4,Re.add(Je);let Le=[];for(let ke=0;ke<8;ke++){let _e=new Vt(new Ht({map:ke<2?ge:ye,color:ke<2?16770222:8043007,transparent:!0,opacity:0,blending:pt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));_e.renderOrder=3,Re.add(_e),Le.push(_e)}return{group:u,baseY:x,auroraMaterial:S,lakeMaterial:Se,fallingStar:Re,fallStarCore:Je,fallStarGlow:Be,fallTrail:Le,rippleA:Se.uniforms.uRippleA.value,rippleB:Se.uniforms.uRippleB.value,lastImpactCycle:-1}},tt=function(u,x){let S=Me;if(!S)return;S.auroraMaterial.uniforms.uTime.value=u,S.lakeMaterial.uniforms.uTime.value=u,S.rippleA.z<6.5&&(S.rippleA.z+=x),S.rippleB.z<6.5&&(S.rippleB.z+=x);let E=14,R=(u-.8)/E,g=Math.floor(R),A=R-g,T=.15,I=3.65,H=g>=0&&A>=T&&A<=I+.08;if(S.fallingStar.visible=H,H){let z=Kt.clamp((A-T)/(I-T),0,1),O=Math.pow(z,1.55),$=g%2===0?-1:1,X=$*2.8,ne=S.baseY+43,Se=-76,be=$*(et?10.5:14),Te=S.baseY+.25,Re=-22,Be=(ke,_e,Ae)=>{let He=Math.pow(_e,1.55);ke.position.set(Kt.lerp(X,be,He),Kt.lerp(ne,Te,He*He),Kt.lerp(Se,Re,He));let ot=Math.sin(Math.min(1,_e*1.15)*Math.PI);ke.visible=ke===S.fallStarCore||ke===S.fallStarGlow?ke!==S.fallStarGlow||_e<.99:_e>.015},Je=O;S.fallStarCore.position.set(Kt.lerp(X,be,Je),Kt.lerp(ne,Te,Je*Je),Kt.lerp(Se,Re,Je)),S.fallStarGlow.position.copy(S.fallStarCore.position);let Le=Kt.smoothstep(z,.76,1);S.fallStarCore.scale.setScalar(4.2*(1-.34*z)),S.fallStarCore.material.opacity=1-Le*.65,S.fallStarGlow.scale.setScalar(10-2.5*z),S.fallStarGlow.material.opacity=.6*(1-Le*.5),S.fallTrail.forEach((ke,_e)=>{let Ae=Math.max(0,O-_e*.028);Be(ke,Ae,_e);let He=Math.pow(Ae,1.55);ke.position.set(Kt.lerp(X,be,He),Kt.lerp(ne,Te,He*He),Kt.lerp(Se,Re,He)),ke.scale.setScalar((_e<2?2.2:4.2)-_e*.38),ke.material.opacity=Math.max(0,.55-_e*.062)*(1-Le*.55)})}if(g>=0&&A>=I&&S.lastImpactCycle!==g){S.lastImpactCycle=g;let z=g%2===0?-1:1,O=z*(et?10.5:14),$=-22;g%2===0?S.rippleA.set(O,$,0,1):S.rippleB.set(O,$,0,1)}},ct=function(){let u=new jt;u.name="WinterMemoriesBackground",b.add(u);let x=ae(20261222),S=[],E=[],R=(X,ne,Se,be,Te,Re,Be)=>{let Je=new Vt(new Ht({map:ye,color:X,transparent:!0,opacity:be,blending:pt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Je.scale.set(ne,Se,1),Je.position.set(Te,Re,Be),Je.renderOrder=-7,u.add(Je)};R(16762485,34,9,.24,0,-10.8,-22),R(15266527,20,8,.12,0,2,-58),R(16767128,14,5,.16,-14,-7,-28),R(16767128,12,4.5,.14,15,-6.5,-27);let g=et?34:82;for(let X=0;X<g;X++){let ne=x(),Se=ne<.62,be=ne>=.62&&ne<.83,Te=ne>=.83&&ne<.94,Re=Se?x()<.48?16758878:16765057:be?16772294:Te?13625565:16777215,Be=new Vt(new Ht({map:ye,color:Re,transparent:!0,opacity:.05+x()*.12,blending:pt,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Je=(x()-.5)*82,Le=-16+x()*46,ke=-68+x()*46,_e=1.1+Math.pow(x(),2.25)*6.4;Be.position.set(Je,Le,ke),Be.scale.set(_e,_e,1),Be.renderOrder=-6,u.add(Be),S.push({sprite:Be,baseX:Je,baseY:Le,baseOpacity:Be.material.opacity,phase:x()*Math.PI*2,speed:.11+x()*.22,drift:.3+x()*.9,rise:.05+x()*.12})}let A=et?70:220,T=new Float32Array(A*3),I=new Float32Array(A*3),H=new Xe;for(let X=0;X<A;X++){T[X*3]=(x()-.5)*118,T[X*3+1]=-16+x()*48,T[X*3+2]=-76+x()*55;let ne=x();H.set(ne<.38?16777215:ne<.68?16772552:ne<.86?13757151:16761975).multiplyScalar(.58+x()*.38),I[X*3]=H.r,I[X*3+1]=H.g,I[X*3+2]=H.b}let z=new _t;z.setAttribute("position",new yt(T,3)),z.setAttribute("color",new yt(I,3));let O=new Di(z,new Ei({map:Ne,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));O.renderOrder=-6,u.add(O);let $=et?20:58;for(let X=0;X<$;X++){let ne=x()<.18,Se=ne?.72+x()*.52:.26+x()*.56,be=new Vt(new Ht({map:he,color:x()<.24?14216932:16777215,transparent:!0,opacity:ne?.25+x()*.24:.18+x()*.3,blending:fs,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Te=(x()-.5)*92,Re=-16+x()*44,Be=-56+x()*45;be.position.set(Te,Re,Be),be.scale.set(Se,Se,1),be.material.rotation=(x()-.5)*.9,be.renderOrder=-5,u.add(be),E.push({sprite:be,baseX:Te,phase:x()*Math.PI*2,vy:.45+x()*1.05,sway:.22+x()*.65,rot:(x()-.5)*.25,baseOpacity:be.material.opacity})}Me={group:u,bokeh:S,snowflakes:E,dots:O}},mt=function(u,x){let S=Me;!S||!S.bokeh||(S.bokeh.forEach((E,R)=>{E.sprite.position.x=E.baseX+Math.sin(u*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(u*E.speed*.63+E.phase*1.7)*.42+E.rise*((u*.12+R*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(u*(.7+E.speed)+E.phase*2.1))}),S.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*x,E.sprite.position.x=E.baseX+Math.sin(u*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*x,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(u*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},ht=function(){if(j&&(b.remove(j),j.geometry.dispose(),j.material.dispose(),j=null,Z=[]),n.snow.count<=0)return;let u=new ra(n.snow.sizeBase,0),x=new qt({color:14216703,transparent:!0,opacity:.72,blending:pt,depthWrite:!1,toneMapped:!1});j=new Ks(u,x,n.snow.count),j.instanceMatrix.setUsage(nn);for(let S=0;S<n.snow.count;S++){k.position.set((Math.random()-.5)*n.snow.range,Math.random()*n.snow.range,(Math.random()-.5)*n.snow.range),k.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*n.snow.sizeVar;k.scale.set(E,E,E),k.updateMatrix(),j.setMatrixAt(S,k.matrix),Z.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}b.add(j)},Dt=function(u,x){let S=new ki(1,1),E=new qt({map:Ne,transparent:!0,opacity:x?.58:.76,depthWrite:!1,blending:pt,side:tn,toneMapped:!1}),R=new Ks(S,E,u);R.instanceMatrix.setUsage(nn),R.frustumCulled=!1;let g={mesh:R,particles:[],isDust:x,baseOpacity:E.opacity};q.push(g),N.add(R);let A=new Xe;for(let T=0;T<u;T++){let I=new kt,H=new xt(I,x?"DUST":"SPARK",x);H.batch=g,H.instanceIndex=T;let z=x?.024+Math.random()*.065:H.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;I.scale.setScalar(z),H.baseScale=z,I.position.copy(x?H.posScatter:H.posTree),I.quaternion.copy(v.quaternion),I.updateMatrix(),R.setMatrixAt(T,I.matrix);let O=Math.random();x?A.set(O<.36?16770489:O<.61?14151395:O<.85?16777215:16762746):H.isRim?A.set(O<.3?16765820:O<.52?16770989:O<.72?16759904:O<.89?16774358:16751697):A.set(O<.17?1523503:O<.35?2119228:O<.53?2844743:O<.69?3700561:O<.82?4950364:O<.9?6919787:O<.96?14728310:16767377),A.multiplyScalar(x?.78:H.isRim?1.08:1),R.setColorAt(T,A),g.particles.push(H),P.push(H)}R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0)},Oi=function(){let u=n.particles.treeHeight,x=n.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((O,$)=>{let X=[];for(let He=0;He<=280;He++){let ot=He/280,De=ot*Math.PI*2*O.turns+O.phase,st=Math.max(.1,x*Math.pow(1-ot,.87)*O.scale);X.push(new C(Math.cos(De)*st,-u/2+.62+ot*(u-1.08)+Math.sin(De*1.9+O.phase)*O.wave,Math.sin(De)*st))}let ne=new mr(X),Se=new qt({color:O.core,transparent:!0,opacity:O.coreOpacity,blending:pt,depthWrite:!1,toneMapped:!1,fog:!1}),be=new nt(new hs(ne,380,O.width,6,!1),Se);be.userData.baseOpacity=O.coreOpacity,be.userData.introKind="core",N.add(be),K.push(be);let Te=et?Math.floor(O.dust*.42):O.dust,Re=new Float32Array(Te*3),Be=new Float32Array(Te*3),Je=new Xe,Le=new C;for(let He=0;He<Te;He++){let ot=He/(Te-1);ne.getPoint(Kt.clamp(ot+(Math.random()-.5)*.002,0,1),Le);let De=$===0?.13:.1;Le.x+=(Math.random()-.5)*De,Le.y+=(Math.random()-.5)*De*.8,Le.z+=(Math.random()-.5)*De,Re.set([Le.x,Le.y,Le.z],He*3);let st=Math.random();Je.set(O.colors[st<.52?0:st<.84?1:2]).multiplyScalar(st<.84?1.08:1.2),Be.set([Je.r,Je.g,Je.b],He*3)}let ke=new _t;ke.setAttribute("position",new yt(Re,3)),ke.setAttribute("color",new yt(Be,3));let _e=new Ei({map:Ne,size:O.size,vertexColors:!0,transparent:!0,opacity:.7,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Ae=new Di(ke,_e);Ae.userData.baseOpacity=.7,Ae.userData.introKind="dust",Ae.userData.count=Te,N.add(Ae),K.push(Ae)}),de=new jt,de.position.set(0,u/2+1.45,0);let E=(O,$,X,ne,Se,be=0,Te=0)=>{let Re=new Vt(new Ht({map:O,color:$,transparent:!0,opacity:Se,blending:pt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:be}));return Re.scale.set(X,ne,1),Re.position.z=Te,Re.renderOrder=9,de.add(Re),Re},R=E(ye,10471679,11.5,11.5,.66,0,-.15),g=E(ve,16777215,5.3,5.3,1,0,.12),A=E(ee,15004415,34,6.8,.98,0,.18);E(ee,13033727,21,4.6,.88,Math.PI/2,.16),E(ee,11128063,13,3.4,.46,.72,.1),E(ee,11128063,12,3.2,.4,-.72,.1),de.userData={halo:R,star:g,flareH:A};let T=new Zn(13624319,3.1,12);de.add(T),N.add(de);let I=ae(17120),H=[8378111,16747716,10466559,16765578];for(let O=1;O<=8;O++){let $=O/8,X=-u/2+3.8+$*(u-4.5),ne=4-$*1.1,Se=x*Math.pow(1-$,.86)+.18,be=O>=7?6:O>=4?8:9,Te=O*.73;for(let Re=0;Re<be;Re++){let Be=Re/be*Math.PI*2+Te+(I()-.5)*.32,Je=.88+.11*Math.sin(Be*6+O*1.7)+.065*Math.sin(Be*11-$),Le=Se*Je*.95+.2,ke=X-ne*(.55+.11*Math.sin(Be*3+O)),_e=I(),Ae,He=16777215,ot,De=.97,st=!1;_e<.3?(Ae=Oe,ot=1.42):_e<.56?(Ae=he,He=15923455,ot=1.78,De=.96):_e<.78?(Ae=ge,He=16769696,ot=1.26,De=.98,st=!0):_e<.94?(Ae=U,He=H[Math.floor(I()*H.length)],ot=1.2,De=.96):(Ae=ge,He=16777215,ot=.72,De=.9,st=!0),ot*=.9+I()*.24;let At=new Ht({map:Ae,color:He,transparent:!0,opacity:De,blending:st?pt:fs,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(I()-.5)*.22}),We=new Vt(At);We.position.set(Math.cos(Be)*Le,ke,Math.sin(Be)*Le),We.scale.set(ot,ot,1),We.renderOrder=3,We.userData={baseOpacity:De,baseY:ke,phase:I()*Math.PI*2,baseRotation:At.rotation,spin:(I()-.5)*.08},N.add(We),fe.push(We)}}let z=et?7:11;for(let O=0;O<z;O++){let $=[16777215,12574975,16770216][O%3],X=new Vt(new Ht({map:ge,color:$,transparent:!0,opacity:.9,blending:pt,depthWrite:!1,toneMapped:!1,fog:!1})),ne=(O+.5)/z;X.userData={radius:(x*Math.pow(1-ne,.86)+.18)*(1.14+Math.random()*.3),height:-u/2+3.4+ne*(u-4.2),speed:(.3+Math.random()*.32)*(O%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},X.renderOrder=4,N.add(X),w.push(X)}createGiftAndGround(u)},an=function(u){let x=-u/2-1.3;for(let[H,z,O,$]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let X=new qt({color:$,transparent:!0,opacity:O,blending:pt,depthWrite:!1,side:tn,toneMapped:!1,fog:!1}),ne=new nt(new cs(H,H+z,128),X);ne.rotation.x=-Math.PI/2,ne.position.y=x,ne.userData.baseOpacity=O,N.add(ne),pe.push(ne)}let S=(H,z,O,$,X,ne,Se)=>{let be=new Vt(new Ht({map:ye,color:H,transparent:!0,opacity:$,blending:pt,depthWrite:!1,toneMapped:!1,fog:!1}));be.scale.set(z,O,1),be.position.set(X,ne,Se),be.userData.baseOpacity=$,N.add(be),pe.push(be)};S(9419007,21,3.2,.32,0,x+.12,-.5),S(16769704,9,1.35,.26,.4,x+.18,.4);let E=et?560:1650,R=new Float32Array(E*3),g=new Float32Array(E*3),A=new Xe;for(let H=0;H<E;H++){let z=H%5,O=1.6+Math.pow(Math.random(),.72)*14.5,$=z/5*Math.PI*2+O*.57+(Math.random()-.5)*.62;R[H*3]=Math.cos($)*O,R[H*3+1]=x+(Math.random()-.5)*.34+Math.sin(O*1.4)*.12,R[H*3+2]=Math.sin($)*O;let X=Math.random();A.set(X<.48?11128063:X<.74?16777215:X<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),g[H*3]=A.r,g[H*3+1]=A.g,g[H*3+2]=A.b}let T=new _t;T.setAttribute("position",new yt(R,3)),T.setAttribute("color",new yt(g,3));let I=new Di(T,new Ei({map:Ne,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));I.userData.baseOpacity=.8,I.userData.spin=.15,N.add(I),pe.push(I),Y=null},vn=function(){let u=n.particles.treeHeight,x=n.particles.treeRadius,S=new qt({map:ue,color:9739917,transparent:!0,alphaTest:.12,side:tn,depthWrite:!0,toneMapped:!1,fog:!1}),E=ae(17177);for(let _e=0;_e<=8;_e++){let Ae=_e/8,He=-u/2+3.8+Ae*(u-4.5),ot=4-Ae*1.1,De=x*Math.pow(1-Ae,.86)+.18,st=_e===8?10:_e<2?18:16;for(let At=0;At<st;At++){let We=At/st*Math.PI*2+_e*.57+(E()-.5)*.22,Pt=.86+.12*Math.sin(We*6+_e*1.7)+.06*Math.sin(We*11-Ae),Rt=De*Pt*(.92+E()*.12)+.34,Mt=Math.max(2.15,Rt*(.48+E()*.07)),Qe=new ki(Rt,Mt);Qe.translate(Rt/2,0,0);let we=new nt(Qe,S);we.rotation.order="YXZ",we.rotation.y=-We;let rt=-.075-E()*.075-(1-Ae)*.03;we.rotation.z=rt,we.position.set(0,He-ot*(.3+E()*.07),0),we.renderOrder=-2,we.userData={bough:!0,baseOpacity:.95,baseTilt:rt,phase:E()*Math.PI*2},N.add(we),K.push(we)}}let R=[],g=4.6,A=.66;for(let _e=0;_e<=420;_e++){let Ae=_e/420,He=Ae*Math.PI*2*g+A,ot=Math.max(.42,x*Math.pow(1-Ae,.87)*.82+.34);R.push(new C(Math.cos(He)*ot,-u/2+1.25+Ae*(u-3.42)+Math.sin(He*1.85+A)*.16,Math.sin(He)*ot))}let T=new mr(R),I=460,H=new Float32Array((I+1)*6),z=new Float32Array((I+1)*4),O=[],$=.64;for(let _e=0;_e<=I;_e++){let Ae=_e/I,He=T.getPoint(Ae),ot=T.getTangent(Ae).normalize(),De=new C(He.x,0,He.z).normalize(),st=new C().crossVectors(ot,De);st.lengthSq()<1e-5?st.set(0,1,0):st.normalize(),st.y<0&&st.negate();let At=He.clone().addScaledVector(De,.27),We=At.clone().addScaledVector(st,$*.5),Pt=At.clone().addScaledVector(st,-$*.5);if(H.set([We.x,We.y,We.z,Pt.x,Pt.y,Pt.z],_e*6),z.set([Ae*6.2,0,Ae*6.2,1],_e*4),_e<I){let Rt=_e*2;O.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2)}}let X=new _t;X.setAttribute("position",new yt(H,3)),X.setAttribute("uv",new yt(z,2)),X.setIndex(O),X.computeVertexNormals();let ne=new nt(X,new qt({map:V,color:12103320,transparent:!0,opacity:.99,side:tn,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:fs}));ne.renderOrder=1,ne.userData={baseOpacity:.99,introKind:"core"},N.add(ne),K.push(ne),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((_e,Ae)=>{let He=[];for(let Pe=0;Pe<=280;Pe++){let qe=Pe/280,Ct=qe*Math.PI*2*_e.turns+_e.phase,it=Math.max(.12,x*Math.pow(1-qe,.87)*_e.scale+.25);He.push(new C(Math.cos(Ct)*it,-u/2+.62+qe*(u-1.08)+Math.sin(Ct*1.9+_e.phase)*_e.wave,Math.sin(Ct)*it))}let ot=new mr(He),De=new qt({color:_e.core,transparent:!0,opacity:_e.coreOpacity,blending:pt,depthWrite:!1,toneMapped:!1,fog:!1}),st=new nt(new hs(ot,380,_e.width,6,!1),De);st.userData.baseOpacity=_e.coreOpacity,st.userData.introKind="core",N.add(st),K.push(st);let At=et?Math.floor(_e.dust*.42):_e.dust,We=new Float32Array(At*3),Pt=new Float32Array(At*3),Rt=new Xe,Mt=new C;for(let Pe=0;Pe<At;Pe++){let qe=Pe/(At-1);ot.getPoint(Kt.clamp(qe+(Math.random()-.5)*.002,0,1),Mt);let Ct=Ae===0?.095:.08;Mt.x+=(Math.random()-.5)*Ct,Mt.y+=(Math.random()-.5)*Ct*.8,Mt.z+=(Math.random()-.5)*Ct,We.set([Mt.x,Mt.y,Mt.z],Pe*3);let it=Math.random();Rt.set(_e.colors[Math.floor(it*_e.colors.length)]).multiplyScalar(.92+Math.random()*.24),Pt.set([Rt.r,Rt.g,Rt.b],Pe*3)}let Qe=new _t;Qe.setAttribute("position",new yt(We,3)),Qe.setAttribute("color",new yt(Pt,3));let we=new Ei({map:Ne,size:_e.size,vertexColors:!0,transparent:!0,opacity:.64,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),rt=new Di(Qe,we);rt.userData.baseOpacity=.64,rt.userData.introKind="dust",rt.userData.count=At,N.add(rt),K.push(rt)}),de=new jt,de.position.set(0,u/2+1.45,0);let be=(_e,Ae,He,ot,De,st=0,At=0)=>{let We=new Vt(new Ht({map:_e,color:Ae,transparent:!0,opacity:De,blending:pt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:st}));return We.scale.set(He,ot,1),We.position.z=At,We.renderOrder=9,de.add(We),We},Te=be(ye,16762484,7.2,7.2,.25,0,-.15),Re=be(ve,13021563,4.5,4.5,1,0,.12),Be=be(ee,16767377,11.2,2.5,.28,0,.18);be(ee,16762997,7.6,2,.2,Math.PI/2,.16),be(ee,16766086,5.4,1.55,.12,.72,.1),be(ee,16766086,5,1.45,.1,-.72,.1),de.userData={halo:Te,star:Re,flareH:Be};let Je=new Zn(16761966,2.2,13);de.add(Je),N.add(de);let Le=ae(17120);for(let _e=1;_e<=8;_e++){let Ae=_e/8,He=-u/2+3.8+Ae*(u-4.5),ot=4-Ae*1.1,De=x*Math.pow(1-Ae,.86)+.18,st=_e>=7?8:_e>=4?9:10,At=_e*.73;for(let We=0;We<st;We++){let Pt=We/st*Math.PI*2+At+(Le()-.5)*.32,Rt=.88+.11*Math.sin(Pt*6+_e*1.7)+.065*Math.sin(Pt*11-Ae),Mt=De*Rt+.4,Qe=He-ot*(.49+.11*Math.sin(Pt*3+_e)),we=Le(),rt,Pe=16777215,qe,Ct=.97,it=!1;we<.25?(rt=L,Pe=13185577,qe=1.34):we<.47?(rt=L,Pe=15053895,qe=1.26):we<.55?(rt=L,Pe=15783316,qe=1.22):we<.6?(rt=L,Pe=2058312,qe=1.2):we<.74?(rt=J,qe=1.48):we<.83?(rt=Oe,qe=1.58):we<.92?(rt=ge,Pe=16765562,qe=1.42,Ct=.98,it=!0):we<.98?(rt=U,Pe=16770738,qe=1.54,Ct=.97):(rt=he,Pe=16774365,qe=1.75,Ct=.92),qe*=1.02+Le()*.24;let gt=new Ht({map:rt,color:Pe,transparent:!0,opacity:Ct,blending:it?pt:fs,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Le()-.5)*.22}),Xt=new Vt(gt);Xt.position.set(Math.cos(Pt)*Mt,Qe,Math.sin(Pt)*Mt),Xt.scale.set(qe,qe,1),Xt.renderOrder=3,Xt.userData={baseOpacity:Ct,baseY:Qe,phase:Le()*Math.PI*2,baseRotation:gt.rotation,spin:(Le()-.5)*.08},N.add(Xt),fe.push(Xt)}}let ke=et?8:13;for(let _e=0;_e<ke;_e++){let Ae=[16768928,16773063,16777215][_e%3],He=new Vt(new Ht({map:ge,color:Ae,transparent:!0,opacity:.9,blending:pt,depthWrite:!1,toneMapped:!1,fog:!1})),ot=(_e+.5)/ke;He.userData={radius:(x*Math.pow(1-ot,.86)+.18)*(1.04+Math.random()*.24),height:-u/2+3.4+ot*(u-4.2),speed:(.26+Math.random()*.28)*(_e%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},He.renderOrder=4,N.add(He),w.push(He)}Nt(u)},Nt=function(u){let x=-u/2-.55;for(let[z,O,$,X]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let ne=new qt({color:X,transparent:!0,opacity:$,blending:pt,depthWrite:!1,side:tn,toneMapped:!1,fog:!1}),Se=new nt(new cs(z,z+O,128),ne);Se.rotation.x=-Math.PI/2,Se.position.y=x,Se.userData.baseOpacity=$,N.add(Se),pe.push(Se)}let S=(z,O,$,X,ne,Se,be)=>{let Te=new Vt(new Ht({map:ye,color:z,transparent:!0,opacity:X,blending:pt,depthWrite:!1,toneMapped:!1,fog:!1}));Te.scale.set(O,$,1),Te.position.set(ne,Se,be),Te.userData.baseOpacity=X,N.add(Te),pe.push(Te)};S(16762228,25,4.6,.32,0,x+.15,-.8),S(16772559,11,2,.2,.2,x+.2,.3);let E=et?480:1350,R=new Float32Array(E*3),g=new Float32Array(E*3),A=new Xe;for(let z=0;z<E;z++){let O=z%5,$=1.6+Math.pow(Math.random(),.72)*13.5,X=O/5*Math.PI*2+$*.57+(Math.random()-.5)*.62;R[z*3]=Math.cos(X)*$,R[z*3+1]=x+(Math.random()-.5)*.34+Math.sin($*1.4)*.12,R[z*3+2]=Math.sin(X)*$;let ne=Math.random();A.set(ne<.52?16769704:ne<.76?16774364:ne<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),g[z*3]=A.r,g[z*3+1]=A.g,g[z*3+2]=A.b}let T=new _t;T.setAttribute("position",new yt(R,3)),T.setAttribute("color",new yt(g,3));let I=new Di(T,new Ei({map:Ne,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:pt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));I.userData.baseOpacity=.58,I.userData.spin=.11,N.add(I),pe.push(I),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(z=>{let O=new jt,$=x+z.s/2-.05,X=new Pn({color:z.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),ne=new nt(new Ui(z.s,z.s,z.s),X);O.add(ne);let Se=new Pn({color:new Xe(z.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),be=z.s*.155;O.add(new nt(new Ui(be,z.s+.025,z.s+.025),Se)),O.add(new nt(new Ui(z.s+.025,z.s+.025,be),Se));let Te=new nt(new Ui(z.s+.03,z.s*.12,z.s+.03),new Pn({color:new Xe(z.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));Te.position.y=z.s*.44,O.add(Te);let Re=new Vt(new Ht({map:ce,color:new Xe(z.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Re.scale.set(z.s*.72,z.s*.72,1),Re.position.y=z.s/2+z.s*.18,O.add(Re),O.position.set(z.x,$,z.z),O.rotation.y=z.r,O.userData.baseOpacity=1,N.add(O),pe.push(O)}),Y=null},Gt=function(){Dt(n.particles.count,!1),vn(),B.parent!==N&&N.add(B)},fi=function(){Dt(n.particles.dustCount,!0)},hi=function(){let u=(g,A,T,I,H,z)=>{let O=ae(z);for(let $=0;$<I;$++){let X=O()*A,ne=O()*T,Se=3+Math.pow(O(),1.8)*Math.min(A,T)*.085,be=g.createRadialGradient(X,ne,0,X,ne,Se);be.addColorStop(0,H[Math.floor(O()*H.length)]),be.addColorStop(.34,H[Math.floor(O()*H.length)]),be.addColorStop(1,"rgba(255,255,255,0)"),g.globalAlpha=.17+O()*.48,g.fillStyle=be,g.beginPath(),g.arc(X,ne,Se,0,Math.PI*2),g.fill()}g.globalAlpha=1},x=(g,A,T,I,H)=>{let z=ae(H);for(let O=0;O<I;O++){let $=z()*A,X=z()*T,ne=.8+z()*3.4;g.fillStyle=`rgba(255,255,255,${.28+z()*.6})`,g.beginPath(),g.arc($,X,ne,0,Math.PI*2),g.fill()}},S=(g,A,T,I,H)=>{g.fillStyle=H;for(let z=0;z<4;z++){let O=T-I*(z/4),$=I*(.46-z*.065);g.beginPath(),g.moveTo(A,O-I*.32),g.lineTo(A-$*.46,O+$*.23),g.lineTo(A+$*.46,O+$*.23),g.closePath(),g.fill()}g.fillStyle="#3a3028",g.fillRect(A-3,T-2,6,I*.15)},E=(g,A,T,I,H,z)=>{let O=116*I,$=62*I;g.fillStyle=H,g.fillRect(A-O/2,T-$,O,$),g.fillStyle="#4d2d24",g.beginPath(),g.moveTo(A-O*.58,T-$),g.lineTo(A,T-$-48*I),g.lineTo(A+O*.58,T-$),g.closePath(),g.fill(),g.fillStyle="rgba(250,252,251,.94)",g.beginPath(),g.moveTo(A-O*.59,T-$+3),g.lineTo(A,T-$-50*I),g.lineTo(A+O*.59,T-$+3),g.lineTo(A+O*.44,T-$-4),g.lineTo(A,T-$-34*I),g.lineTo(A-O*.44,T-$-4),g.closePath(),g.fill(),g.fillStyle=z,g.fillRect(A-9*I,T-$+8*I,18*I,$-8*I),g.fillRect(A-O*.42,T-$*.56,O*.84,8*I)},R=(g,A)=>{let T=document.createElement("canvas");T.width=512,T.height=384;let I=T.getContext("2d");A(I,512,384);let H=I.createRadialGradient(256,180,70,256,192,350);H.addColorStop(.5,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(8,18,16,.42)"),I.fillStyle=H,I.fillRect(0,0,512,384);let z=ae(Number(g.slice(-2))||1);for(let O=0;O<1300;O++)I.fillStyle=z()<.5?`rgba(255,255,255,${.018+z()*.035})`:`rgba(0,0,0,${.018+z()*.03})`,I.fillRect(z()*512,z()*384,1+z()*1.3,1+z()*1.3);ut(T.toDataURL("image/jpeg",.92),g)};R("memory-01",(g,A,T)=>{let I=g.createLinearGradient(0,0,0,T);I.addColorStop(0,"#29395f"),I.addColorStop(.46,"#805c65"),I.addColorStop(.65,"#e3aa7d"),I.addColorStop(1,"#e9e7df"),g.fillStyle=I,g.fillRect(0,0,A,T),g.fillStyle="#3a4055",g.beginPath(),g.moveTo(0,250),g.lineTo(85,168),g.lineTo(150,222),g.lineTo(242,146),g.lineTo(326,232),g.lineTo(414,174),g.lineTo(512,250),g.lineTo(512,310),g.lineTo(0,310),g.fill(),g.fillStyle="rgba(255,245,228,.76)",g.beginPath(),g.moveTo(242,146),g.lineTo(270,186),g.lineTo(244,199),g.lineTo(218,182),g.closePath(),g.fill(),g.beginPath(),g.moveTo(85,168),g.lineTo(112,199),g.lineTo(85,211),g.lineTo(60,194),g.closePath(),g.fill(),I=g.createLinearGradient(0,255,0,384),I.addColorStop(0,"#dce5e4"),I.addColorStop(1,"#f8f7f2"),g.fillStyle=I,g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(130,268,250,286),g.quadraticCurveTo(388,250,512,288),g.lineTo(512,384),g.lineTo(0,384),g.fill(),E(g,305,295,.68,"#6c3d2d","#d5a54d"),g.fillStyle="#ffd77f",g.fillRect(274,256,14,18),g.fillRect(324,256,14,18),S(g,64,308,126,"#263d34"),S(g,116,304,92,"#30483d"),S(g,446,305,116,"#273d35"),u(g,A,T,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),x(g,A,T,44,12)}),R("memory-02",(g,A,T)=>{let I=g.createLinearGradient(0,0,0,T);I.addColorStop(0,"#6f6045"),I.addColorStop(.5,"#c99a5e"),I.addColorStop(.72,"#e8c995"),I.addColorStop(1,"#f3e8d4"),g.fillStyle=I,g.fillRect(0,0,A,T),u(g,A,T,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let H=ae(22);for(let z=0;z<11;z++){let O=20+z*46+H()*18,$=6+H()*8;g.fillStyle="rgba(241,226,198,.88)",g.fillRect(O,86+H()*25,$,238);for(let X=0;X<5;X++)g.fillStyle="rgba(58,48,40,.46)",g.fillRect(O-2,110+H()*190,$+4,5+H()*6)}I=g.createLinearGradient(0,285,0,384),I.addColorStop(0,"rgba(246,235,213,.85)"),I.addColorStop(1,"#fbf7ed"),g.fillStyle=I,g.fillRect(0,300,A,84),x(g,A,T,36,23)}),R("memory-03",(g,A,T)=>{let I=g.createRadialGradient(252,170,16,252,180,285);I.addColorStop(0,"#315d4a"),I.addColorStop(.52,"#17382f"),I.addColorStop(1,"#081b19"),g.fillStyle=I,g.fillRect(0,0,A,T),g.strokeStyle="#1f4d36",g.lineCap="round";for(let H=0;H<20;H++)g.lineWidth=3+H*7%8,g.beginPath(),g.moveTo(H<10?-10:522,H<10?30+H*28:360-H*24),g.quadraticCurveTo(H%2?420:90,90+H%5*32,140+H*29%260,160+H*17%150),g.stroke();u(g,A,T,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),I=g.createRadialGradient(226,152,10,262,184,110),I.addColorStop(0,"#ffab91"),I.addColorStop(.26,"#e24332"),I.addColorStop(.72,"#a91f20"),I.addColorStop(1,"#5e1118"),g.fillStyle=I,g.beginPath(),g.arc(256,188,92,0,Math.PI*2),g.fill(),g.fillStyle="rgba(255,255,255,.38)",g.beginPath(),g.ellipse(222,149,29,15,-.55,0,Math.PI*2),g.fill(),g.fillStyle="#d8a64d",g.fillRect(237,82,38,24),g.fillStyle="#f4d58c",g.fillRect(244,76,24,8),x(g,A,T,28,32)}),R("memory-04",(g,A,T)=>{let I=g.createLinearGradient(0,0,0,T);I.addColorStop(0,"#ab3d31"),I.addColorStop(.5,"#7e2023"),I.addColorStop(1,"#2c0b10"),g.fillStyle=I,g.fillRect(0,0,A,T),u(g,A,T,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),g.save(),g.translate(256,214),g.rotate(-.07),g.fillStyle="#c9342b",g.fillRect(-124,-86,248,172),g.fillStyle="#e54a35",g.fillRect(-124,-86,248,18),g.fillStyle="#f3e4c5",g.fillRect(-18,-88,36,176),g.fillRect(-126,-10,252,34),g.fillStyle="#d9ad58",g.fillRect(-8,-88,5,176),g.fillRect(-126,-3,252,5),g.strokeStyle="#f3e4c5",g.lineWidth=18,g.lineCap="round",g.beginPath(),g.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),g.stroke(),g.beginPath(),g.ellipse(38,-103,31,22,.38,0,Math.PI*2),g.stroke(),g.restore(),x(g,A,T,18,42)}),R("memory-05",(g,A,T)=>{let I=g.createLinearGradient(0,0,0,T);I.addColorStop(0,"#6d8390"),I.addColorStop(.56,"#b8c8ca"),I.addColorStop(1,"#f2f3ef"),g.fillStyle=I,g.fillRect(0,0,A,T),g.fillStyle="#eef2ef",g.beginPath(),g.moveTo(0,256),g.quadraticCurveTo(130,232,260,254),g.quadraticCurveTo(384,224,512,252),g.lineTo(512,384),g.lineTo(0,384),g.fill(),S(g,58,278,138,"#2a443b"),S(g,112,280,102,"#355045"),S(g,462,278,134,"#2c443d"),S(g,410,282,92,"#3c554b"),E(g,260,278,1,"#744938","#a8362d"),g.fillStyle="#ffd982",g.fillRect(220,234,24,25),g.fillRect(284,234,24,25),g.fillStyle="#f5efe0",g.fillRect(246,252,28,26),x(g,A,T,92,51)}),R("memory-06",(g,A,T)=>{let I=g.createLinearGradient(0,0,0,T);I.addColorStop(0,"#334962"),I.addColorStop(.45,"#b98167"),I.addColorStop(.68,"#edc391"),I.addColorStop(1,"#f0e9da"),g.fillStyle=I,g.fillRect(0,0,A,T),g.fillStyle="#364255",g.beginPath(),g.moveTo(0,238),g.lineTo(112,170),g.lineTo(208,226),g.lineTo(318,154),g.lineTo(400,222),g.lineTo(512,180),g.lineTo(512,296),g.lineTo(0,296),g.fill(),g.fillStyle="rgba(248,245,236,.84)",g.beginPath(),g.moveTo(0,292),g.quadraticCurveTo(120,260,260,286),g.quadraticCurveTo(400,260,512,290),g.lineTo(512,384),g.lineTo(0,384),g.fill(),E(g,142,306,1.08,"#a53c2d","#f1dec0"),g.fillStyle="#ffd884",g.fillRect(98,266,25,23),g.fillRect(164,266,25,23);for(let H=292;H<500;H+=38)g.fillStyle="#6f5543",g.fillRect(H,280,5,60),g.fillRect(H,290,38,5);S(g,458,312,120,"#293e37"),u(g,A,T,12,["rgba(255,221,153,.7)"],61),x(g,A,T,30,62)}),R("memory-07",(g,A,T)=>{let I=g.createRadialGradient(256,180,20,256,190,290);I.addColorStop(0,"#2d5b45"),I.addColorStop(.65,"#14372e"),I.addColorStop(1,"#061715"),g.fillStyle=I,g.fillRect(0,0,A,T),u(g,A,T,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let H=ae(72);for(let z=0;z<22;z++)g.save(),g.translate(40+H()*432,50+H()*280),g.rotate(H()*Math.PI*2),g.fillStyle=z%3?"#235b3d":"#37744d",g.beginPath(),g.ellipse(0,0,34+H()*16,11+H()*7,0,0,Math.PI*2),g.fill(),g.strokeStyle="rgba(170,203,156,.34)",g.lineWidth=2,g.beginPath(),g.moveTo(-24,0),g.lineTo(24,0),g.stroke(),g.restore();for(let z=0;z<36;z++){let O=48+H()*416,$=55+H()*270,X=7+H()*9,ne=g.createRadialGradient(O-3,$-4,1,O,$,X);ne.addColorStop(0,"#ff9c82"),ne.addColorStop(.35,"#d93932"),ne.addColorStop(1,"#76171d"),g.fillStyle=ne,g.beginPath(),g.arc(O,$,X,0,Math.PI*2),g.fill()}x(g,A,T,42,73)}),R("memory-08",(g,A,T)=>{let I=g.createLinearGradient(0,0,0,T);I.addColorStop(0,"#1f4840"),I.addColorStop(.55,"#163a35"),I.addColorStop(1,"#0c2524"),g.fillStyle=I,g.fillRect(0,0,A,T),u(g,A,T,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),g.fillStyle="rgba(13,41,34,.8)";for(let z=0;z<6;z++){let O=250+z*21;g.beginPath(),g.moveTo(256,O-225),g.lineTo(256-(38+z*27),O),g.lineTo(256+(38+z*27),O),g.closePath(),g.fill()}let H=ae(82);for(let z=0;z<48;z++){let O=256+(H()-.5)*(90+H()*90),$=100+H()*210,X=2+H()*7,ne=g.createRadialGradient(O,$,0,O,$,X);ne.addColorStop(0,"rgba(255,250,220,.95)"),ne.addColorStop(.35,"rgba(255,211,115,.62)"),ne.addColorStop(1,"rgba(255,180,80,0)"),g.fillStyle=ne,g.beginPath(),g.arc(O,$,X,0,Math.PI*2),g.fill()}x(g,A,T,34,83)})},ut=function(u,x){let S=new Image;S.decoding="async",S.onload=()=>{try{let R=S.naturalWidth||S.width||1,g=S.naturalHeight||S.height||1,A=Math.min(1,1024/Math.max(R,g)),T=Math.max(2,Math.round(R*A)),I=Math.max(2,Math.round(g*A)),H=document.createElement("canvas");H.width=T,H.height=I;let z=H.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});z.imageSmoothingEnabled=!0,z.imageSmoothingQuality="high",z.fillStyle="#000",z.fillRect(0,0,T,I),z.drawImage(S,0,0,T,I);let O=new fr(H);O.colorSpace=Ft,O.magFilter=Li,O.minFilter=Qr,O.generateMipmaps=!0,O.anisotropy=Math.min(8,_&&_.capabilities?_.capabilities.getMaxAnisotropy():1),O.needsUpdate=!0,Ln(O,x,{width:T,height:I},u)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let R=new Si(S);R.colorSpace=Ft,R.needsUpdate=!0,Ln(R,x,S,u)}},S.onerror=()=>console.warn("photo decode failed",x),S.src=u},Tt=function(u){let x=document.createElement("canvas");x.width=384,x.height=384;let S=x.getContext("2d"),E=u.naturalWidth||u.width,R=u.naturalHeight||u.height,g=Math.min(E,R),A=(E-g)/2,T=(R-g)/2;S.beginPath(),S.arc(192,192,190,0,Math.PI*2),S.clip(),S.drawImage(u,A,T,g,g,0,0,384,384);let I=new fr(x);return I.colorSpace=Ft,I.anisotropy=Math.min(8,_.capabilities.getMaxAnisotropy()),I},Ln=function(u,x,S,E){let R=S.width/S.height,g=4.9,A=4.9;R>1?A=g/R:g=A*R;let T=new jt,I=new jt,H=new jt,z=($,X,ne,Se,be,Te)=>{let Re=new jt,Be=$+ne*2,Je=X+ne+Se,Le=new nt(new ki(Be,Je),new qt({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Le.position.set(.055,-.06,-.03),Re.add(Le);let ke=new nt(new ki(Be,Je),new qt({color:12827819,toneMapped:!1,side:tn}));Re.add(ke);let _e=new nt(new ki($,X),new qt({map:u,color:14209733,toneMapped:!1,side:tn}));_e.position.set(0,(Se-ne)/2,.02),Re.add(_e);let Ae=new Vt(new Ht({map:ye,color:be,transparent:!0,opacity:Te,blending:pt,depthWrite:!1}));return Ae.scale.set(Be*2.3,Je*2.3,1),Ae.position.z=-.12,Re.add(Ae),Re};I.add(z(g*.78,A*.78,g*.045,A*.2,16770749,.05)),H.add(z(g,A,g*.075,A*.22,16769966,.07)),H.visible=!1,T.add(I,H),T.userData={circle:I,focus:H,tilt:(Math.random()-.5)*.17},T.scale.setScalar(.9),B.add(T);let O=new xt(T,"PHOTO",!1);O.photoId=x,O.texture=u,O.source=E,T.position.copy(O.posTree),P.push(O),Ti()},Ms=function(){q.forEach(u=>{N.remove(u.mesh),u.mesh.geometry.dispose(),u.mesh.material.dispose()}),q=[],K.forEach(u=>{N.remove(u),u.geometry.dispose(),u.material.dispose()}),K=[],pe.forEach(u=>{N.remove(u),u.traverse?u.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}):(u.geometry?.dispose(),u.material?.dispose())}),pe=[],fe.forEach(u=>{N.remove(u),u.material?.dispose()}),fe=[],w.forEach(u=>{N.remove(u),u.material?.dispose()}),w=[],de&&(N.remove(de),de.traverse(u=>{u.material&&u.material.dispose()}),de=null),Y&&(N.remove(Y),Y.traverse(u=>{u.geometry?.dispose(),u.material?.dispose()}),Y=null),P=P.filter(u=>u.type==="PHOTO")},ga=function(){if(wi==="live"){if(ii==="loading")return" · "+(Xi||"手势模型加载中…");if(ii==="error")return" · 手势模型加载失败：点『重试』"}switch(wi){case"live":return r.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},Bi=function(u,x){wi=u,window.CAM_STATE=u;let S=document.getElementById("cam-status");if(S){S.classList.toggle("active",u==="live");let A=u==="live"?"#00ff00":u==="requesting"?"#ffcc00":"#ff3333";S.style.background=A,S.style.boxShadow="0 0 6px "+A}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},R=document.getElementById("cam-msg");if(R){let A=x?(E[u]||u)+" · "+x:E[u]||u;ii==="loading"?A+=" · "+(Xi||"模型加载中"):ii==="error"?A+=" · 手势模型失败":ii==="ready"&&u==="live"&&(A+=" · 手势就绪"),R.innerText=A}let g=document.getElementById("cam-retry");g&&g.classList.toggle("show",u!=="live"&&u!=="requesting"||ii==="error"),ci(),Mr()},Mr=function(){let u=document.getElementById("gesture-start");if(!u)return;let x=wi!=="live"||ii==="error"||ii==="idle";u.classList.toggle("show",x),wi!=="live"?u.innerText="✋ 开启手势识别":ii==="error"&&(u.innerText="⟳ 重试手势模型")},Yt=function(){try{return JSON.parse(localStorage.getItem(va)||"null")||{}}catch{return{}}},ji=function(u){try{localStorage.setItem(va,JSON.stringify(Object.assign(Yt(),u)))}catch{}},Dn=function(u,x,S){let E=S&&S[x],R=E?u.findIndex(g=>g.key===E):-1;return R<=0?u.slice():[u[R],...u.slice(0,R),...u.slice(R+1)]},bi=function(u,x,S){let E=null,R=new Promise((g,A)=>{E=setTimeout(()=>A(new Error((S||"操作")+"超时")),x)});return Promise.race([u,R]).finally(()=>{E&&clearTimeout(E)})},on=function(u){Xi=u||"",ii==="loading"&&(Bi(wi,""),ci())},$n=function(u,x){ii=u,ma=x||"",window.MODEL_STATE=u,Bi(wi,"")},Td=function(){let u=document.getElementById("webcam-canvas"),x=u.getContext("2d",{willReadFrequently:!0});function S(){ie.readyState>=2&&x.drawImage(ie,0,0,u.width,u.height),requestAnimationFrame(S)}S()},eh=function(u,x,S){let E=u.x-x.x,R=u.y-x.y,g=(u.z||0)-(x.z||0),A=S.x-x.x,T=S.y-x.y,I=(S.z||0)-(x.z||0),H=Math.hypot(E,R,g)||1e-6,z=Math.hypot(A,T,I)||1e-6,O=(E*A+R*T+g*I)/(H*z);return Math.acos(Math.max(-1,Math.min(1,O)))*180/Math.PI},Ad=function(u){if(typeof u=="string")return u;let x=Array.isArray(u)?u[0]:u;return String(x&&(x.name||x.categoryName||x.label||x.displayName)||"")},Ko=function(u,x,S){if(!u||u.length<21)return x!=null&&(Zo[x]=null),null;let E=(it,gt)=>Math.hypot(it.x-gt.x,it.y-gt.y,(it.z||0)-(gt.z||0)),R=E(u[0],u[9]),g=E(u[5],u[17]),A=Math.max(R,g*.9,1e-4),T=wd.map(it=>{let gt=eh(u[it.tip],u[it.pip],u[it.mcp]),Xt=E(u[it.tip],u[it.mcp])/A,lt=E(u[it.tip],u[0])/Math.max(E(u[it.pip],u[0]),1e-4),ai=Jo((gt-60)/105),Qt=Jo((Xt-.4)/.85),Ri=Jo((lt-.95)/.55);return .5*ai+.3*Qt+.2*Ri}),I=T;if(x!=null){let it=Zo[x];it&&(I=T.map((gt,Xt)=>it[Xt]*.4+gt*.6)),Zo[x]=I}let H=I.reduce((it,gt)=>it+gt,0)/I.length,z=I.filter(it=>it<Et.foldedFinger).length,O=I.filter(it=>it>Et.openFinger).length,$=E(u[4],u[8])/A,X=eh(u[4],u[3],u[2]),ne=E(u[4],u[5])/A,Se=Math.min(E(u[4],u[7]),E(u[8],u[3]),E(u[4],u[8]))/A,be=[4,8,12,16,20],Te=0,Re=0,Be=0;for(let it of be)Te+=u[it].x,Re+=u[it].y,Be+=u[it].z||0;Te/=5,Re/=5,Be/=5;let Je=0,Le=0,ke=0;for(let it=0;it<5;it++){let gt=u[be[it]];Je+=Math.hypot(gt.x-Te,gt.y-Re,(gt.z||0)-Be),Le+=E(gt,u[0]);for(let Xt=it+1;Xt<5;Xt++)ke=Math.max(ke,E(gt,u[be[Xt]]))}let _e=Je/5/A,Ae=Le/5/A,He=ke/A,ot=_e<=Et.fivePinchMaxSpread&&He<=Et.fivePinchMaxPair&&Ae>=Et.fivePinchMinReach,De=u[5].x-u[0].x,st=u[5].y-u[0].y,At=u[17].x-u[0].x,We=u[17].y-u[0].y,Pt=(De*We-st*At)/Math.max(1e-6,Math.hypot(De,st)*Math.hypot(At,We)),Rt=Ad(S),Mt=Rt==="Right"&&Pt>Et.palmFacingMin||Rt==="Left"&&Pt<-Et.palmFacingMin,Qe=!ot&&I[0]>.5&&I[1]<.68&&I[2]<.25&&I[3]<.3&&Se<.72&&$<.95,we=I.filter(it=>it>.78).length,rt=X>Et.thumbUpMinAngle&&ne>Et.thumbUpMinReach,Pe=z>=3&&we===0&&I[0]<Et.fistIndexMax&&!Qe&&!ot&&!rt&&Ae<Et.fistMaxReach,qe=Pe&&z>=4&&H<.3,Ct=O>=3&&H>Et.openAverage;return{fist:Pe,fistStrong:qe,fivePinch:ot,thumbUp:rt,open:Ct,palmFacing:Mt,palmSin:Pt,handedness:Rt,tipSpread:_e,tipReach:Ae,tipMaxPair:He,pinch:$<Et.pinchStartRatio,fingerHeart:Qe,pinchRatio:$,tipNear:Se,thumbAngle:X,thumbReach:ne,extension:I,extensions:I,curls:I,average:H}},th=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},ws=function(u){u.fistFrames=0,u.openFrames=0,u.pinchFrames=0,u.pinchReleaseFrames=0,u.pinchLatched=!1,u.heartFrames=0,u.galaxyFrames=0,u.lostFrames=0,u.holdCandidate=null,u.holdMs=0,u.lastT=0},ih=function(u){if(!u||!u.extension)return!1;let x=u.extension;return x[0]>Et.fistIndexMax&&x[1]<qi.otherFolded&&x[2]<qi.otherFolded&&x[3]<qi.otherFolded&&u.pinchRatio>qi.notPinching},nh=function(u,x){return r.mode!=="GALAXY"||r.dragging?!1:[u,x].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Et.pinchEndRatio).length===1},Qo=function(){let u=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[u(),u()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Rd=function(u){let x=Qo();u.slots=x.slots,u.lastTrigger=-1e9,u.lastDirection=null,u.movingSlot=-1,u.poseActive=!1},Cd=function(u){return(u[0].x+u[5].x+u[9].x+u[13].x+u[17].x)/5},Pd=function(u){return(u[0].y+u[5].y+u[9].y+u[13].y+u[17].y)/5},$o=function(u,x){return!!u&&!!x&&x.length>=21&&!!u.open&&!!u.palmFacing&&!u.fivePinch&&!(typeof u.pinchRatio=="number"&&u.pinchRatio<Et.pinchEndRatio)},rh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},sh=function(u){u.active=!1,u.lastX=[null,null],u.lastY=[null,null],u.driver=-1,u.cands=[],u.moved=!1,u.lastMoveAt=-1e9},ah=function(u,x,S,E,R,g){let A=!!x!=!!S,T=[];if(r.mode==="GALAXY"&&!r.dragging&&A&&($o(x,E)&&T.push(0),$o(S,R)&&T.push(1)),!T.length)return sh(u),!1;let I=[null,null],H=[null,null];for(let Re of T){let Be=Re===0?E:R;I[Re]=Cd(Be),H[Re]=Pd(Be)}if(!(u.active&&u.cands.length===T.length&&u.cands.every((Re,Be)=>Re===T[Be])))return u.active=!0,u.cands=T.slice(),u.lastX=I.slice(),u.lastY=H.slice(),u.driver=T.length===1?T[0]:-1,u.moved=!1,!1;let O=T[0],$=I[O]-u.lastX[O],X=H[O]-u.lastY[O];if(u.moved=!1,Math.hypot($,X)<ln.startDelta)return!1;if(Math.abs($)>ln.maxStep||Math.abs(X)>ln.maxStep)return u.lastX=I.slice(),u.lastY=H.slice(),u.driver=-1,!1;u.lastX=I.slice(),u.lastY=H.slice(),u.driver=O;let ne=Number.isFinite(r.camX)?r.camX:0,Se=Number.isFinite(r.camY)?r.camY:0,be=Math.max(-ln.maxOffset,Math.min(ln.maxOffset,ne+$*ln.gain)),Te=Math.max(-ln.maxOffset,Math.min(ln.maxOffset,Se+X*ln.gain));return r.camX=be,r.camY=Te,u.moved=be!==ne||Te!==Se,u.moved&&(u.lastMoveAt=typeof g=="number"?g:performance.now()),u.moved},oh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},el=function(u){u.active=!1,u.spread=null,u.zone="",u.moved=!1,u.lastMoveAt=-1e9},lh=function(u,x,S,E,R,g,A){let T=!!x!=!!S,I=T?x||S:null,H=T?x?E:R:null;if(!((r.mode==="SCATTER"||r.mode==="HEART")&&!r.dragging&&T&&!!I&&!!H&&H.length>=21))return el(u),!1;if(I.fist||I.fingerHeart)return u.active=!1,u.spread=null,u.zone="",u.moved=!1,!1;let O=typeof I.tipSpread=="number"&&Number.isFinite(I.tipSpread)?I.tipSpread:null;if(O==null)return el(u),!1;let $=Nn.smooth;u.spread=u.spread==null?O:u.spread*(1-$)+O*$;let X=Nn.openSpread-Nn.pinchSpread,ne=(u.spread-Nn.pinchSpread)/X;ne=Math.max(0,Math.min(1,ne)),ne=ne*ne*(3-2*ne);let Se=Nn.maxZ+(Nn.minZ-Nn.maxZ)*ne,be=Number.isFinite(r.camZ)?r.camZ:Number.isFinite(g)?g:48;return u.zone=ne<.35?"out":ne>.65?"in":"mid",u.moved=Math.abs(Se-be)>.3,u.active=u.zone!=="in"||u.moved||Number.isFinite(g)&&Math.abs(Se-g)>.8,r.camZ=Se,u.moved&&(u.lastMoveAt=typeof A=="number"?A:performance.now()),u.moved},ch=function(u,x,S,E,R,g){let A=typeof g=="number"?g:performance.now(),T=r.mode==="FOCUS"||r.mode==="GALAXY",I=!!x!=!!S,H=!(typeof P<"u"&&Array.isArray(P))||P.some($=>$.type==="PHOTO"),z=T&&I&&!r.dragging&&H,O=null;u.movingSlot=-1,u.poseActive=!1;for(let $=0;$<2;$++){let X=u.slots[$],ne=$===0?x:S,Se=$===0?E:R;if(!(z&&!!ne&&!!Se&&Se.length>=21&&ih(ne))){X.missed++,X.moved=!1,X.missed>=2&&(X.active=!1,X.triggered=!1,X.anchorT=0,X.lastSeen=0,X.lastDx=0);continue}X.missed=0,u.poseActive=!0;let Te=1-Se[8].x,Re=Se[8].y;if(X.triggered){X.lastSeen=A;continue}if(!X.active){X.active=!0,X.anchorX=Te,X.anchorY=Re,X.anchorT=A,X.lastSeen=A,X.moved=!1,X.lastDx=0;continue}if(A-X.lastSeen>qi.gapResetMs){X.anchorX=Te,X.anchorY=Re,X.anchorT=A,X.lastSeen=A,X.moved=!1,X.lastDx=0;continue}X.lastSeen=A;let Be=Te-X.anchorX,Je=Re-X.anchorY,Le=A-X.anchorT;if(Le>qi.maxDurationMs||Math.abs(X.lastDx)>.03&&X.lastDx*Be<0){X.anchorX=Te,X.anchorY=Re,X.anchorT=A,X.moved=!1,X.lastDx=0;continue}if(X.lastDx=Be,Math.abs(Be)>=qi.startDistance&&Math.abs(Be)>=Math.abs(Je)*1.25&&(X.moved=!0),!!X.moved&&(u.movingSlot=$,Math.abs(Be)>=qi.triggerDistance&&Math.abs(Be)>=Math.abs(Je)*qi.horizontalRatio)){X.triggered=!0,X.moved=!1,X.lastDx=0;let ke=Be<0?"NEXT":"PREV";A-u.lastTrigger>=qi.cooldownMs&&(u.lastTrigger=A,u.lastDirection=ke,O={direction:ke,slot:$,dx:Be,dy:Je,dt:Le});break}}return O},tl=function(u,x,S,E){let R=typeof E=="number"?E:performance.now(),g=u.lastT?Math.min(90,Math.max(0,R-u.lastT)):33;if(u.lastT=R,!x&&!S)return u.lostFrames++,u.lostFrames<Et.lostFrames?(u.lockedMode&&u.holdMs>0&&(u.holdMs=Math.max(0,u.holdMs-g*.3),u.holdMs===0&&(u.holdCandidate=null)),null):(ws(u),u.lockedMode=r.gestureLock||u.lockedMode,"HANDS_LOST");u.lostFrames=0;let A=!!(x&&x.fivePinch||S&&S.fivePinch),T=!!(x&&x.fist&&!x.fivePinch&&x.average<.4||S&&S.fist&&!S.fivePinch&&S.average<.4),I=!T&&!!(x&&x.fingerHeart||S&&S.fingerHeart),H=!!(x&&S&&x.open&&S.open),z=!!(x&&x.open||S&&S.open),O=!!x!=!!S&&!!(x&&x.open&&x.palmFacing||S&&S.open&&S.palmFacing),$=[x&&x.pinchRatio,S&&S.pinchRatio].filter(Te=>typeof Te=="number"),X=$.some(Te=>Te<Et.pinchStartRatio),ne=$.some(Te=>Te<Et.pinchEndRatio),Se=(u.pinchLatched?ne:X)&&!T&&!I&&!A;if(u.pinchLatched){if(Se)u.pinchReleaseFrames=0;else if(u.pinchReleaseFrames++,u.pinchReleaseFrames>=Et.pinchReleaseFrames)return u.pinchLatched=!1,u.pinchFrames=0,u.pinchReleaseFrames=0,u.holdCandidate=null,u.holdMs=0,"PINCH_END"}if(Se&&!u.pinchLatched){if(u.pinchFrames++,u.pinchFrames>=Et.pinchFrames)return u.pinchLatched=!0,u.pinchFrames=0,u.pinchReleaseFrames=0,u.holdCandidate=null,u.holdMs=0,"PINCH_START"}else Se||(u.pinchFrames=0);if(u.lockedMode){let Te=null;if(T?Te="TREE":H?Te="GALAXY":I?Te="HEART":z&&r.mode!=="HEART"&&!(r.mode==="GALAXY"&&O)&&(Te="SCATTER"),Se||u.pinchLatched||!T&&A||!Te||Te===u.lockedMode)return u.holdMs=Math.max(0,u.holdMs-g*1.8),u.holdMs===0&&(u.holdCandidate=null),null;if(u.holdCandidate!==Te&&(u.holdCandidate=Te,u.holdMs=0),u.holdMs=Math.min(Et.switchHoldMs,u.holdMs+g),u.holdMs>=Et.switchHoldMs){let Re=Te;return u.lockedMode=Re,r.gestureLock=Re,u.holdCandidate=null,u.holdMs=0,r.gestureNotice="已切换到“"+(Ld[Re]||Re)+"”",r.gestureNoticeUntil=performance.now()+1600,Re}return null}if(Se||u.pinchLatched)return null;if(A&&!T)return u.fistFrames=Math.max(0,u.fistFrames-1),u.openFrames=0,u.heartFrames=0,u.galaxyFrames=0,null;let be=Te=>(u.lockedMode=Te,r.gestureLock=Te,u.holdCandidate=null,u.holdMs=0,r.gestureNotice="",r.gestureNoticeUntil=0,Te);if(T)return u.fistFrames=Math.min(Et.fistFrames+1,u.fistFrames+1),u.openFrames=0,u.heartFrames=0,u.galaxyFrames=0,u.fistFrames>=Et.fistFrames?be("TREE"):null;if(u.fistFrames=Math.max(0,u.fistFrames-1),I)return u.heartFrames++,u.openFrames=0,u.galaxyFrames=0,u.heartFrames>=Et.heartFrames?(u.pinchLatched=!1,be("HEART")):null;if(u.heartFrames=0,H)return u.galaxyFrames++,u.openFrames=0,u.galaxyFrames>=Et.galaxyFrames?be("GALAXY"):null;if(u.galaxyFrames=0,z&&r.mode==="HEART")return u.openFrames=0,null;if(z&&!(r.mode==="GALAXY"&&O)){if(u.openFrames++,u.openFrames>=Et.openFrames)return u.pinchLatched=!1,be("SCATTER")}else u.openFrames=0;return null},uh=function(u,x){return hh.set(1-2*u.x,1-2*u.y,.5).unproject(v).sub(v.position).normalize(),x.copy(v.position).addScaledVector(hh,Hi.depth)},Ud=function(u,x,S){let E,R,g;return u===2?(E=S?1:0,R=S?.86:0,g=S?.55:0):u===1?(E=S?1:.86,R=S?.72:.68,g=S?.3:.42):(E=S?.48:.42,R=S?.72:.66,g=S?1:.98),[E*x,R*x,g*x]},Dd=function(){if(Hi.group)return;let u=new jt;for(let T of Id){let I=new _t;I.setAttribute("position",new yt(new Float32Array(Hi.max*3),3).setUsage(nn)),I.setAttribute("color",new yt(new Float32Array(Hi.max*3),3).setUsage(nn)),I.setDrawRange(0,0);let H=new Qs(I,new ls({vertexColors:!0,transparent:!0,opacity:.55,blending:pt,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new Di(I,new Ei({size:.3,map:ye,vertexColors:!0,transparent:!0,blending:pt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));H.frustumCulled=z.frustumCulled=!1,H.renderOrder=901,z.renderOrder=901;let O=new Vt(new Ht({map:ye,color:12181247,transparent:!0,opacity:.8,blending:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}));O.renderOrder=902,O.visible=!1,u.add(H,z,O),Hi.traces.push({tip:T,geo:I,line:H,dots:z,halo:O,pts:[]})}let x=new _t;x.setAttribute("position",new yt(new Float32Array(yn.length*6),3).setUsage(nn)),x.setAttribute("color",new yt(new Float32Array(yn.length*6),3).setUsage(nn));let S=new So(x,new ls({vertexColors:!0,transparent:!0,opacity:.3,blending:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}));S.frustumCulled=!1,S.renderOrder=901,S.visible=!1,u.add(S);let E=new _t;E.setAttribute("position",new yt(new Float32Array(yn.length*As*3),3).setUsage(nn)),E.setAttribute("color",new yt(new Float32Array(yn.length*As*3),3).setUsage(nn));let R=new Di(E,new Ei({size:.12,map:ye,vertexColors:!0,transparent:!0,blending:pt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));R.frustumCulled=!1,R.renderOrder=902,R.visible=!1,u.add(R);let g=new _t;g.setAttribute("position",new yt(new Float32Array(63),3).setUsage(nn)),g.setAttribute("color",new yt(new Float32Array(63),3).setUsage(nn));let A=new Di(g,new Ei({size:.24,map:ye,vertexColors:!0,transparent:!0,blending:pt,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));A.frustumCulled=!1,A.renderOrder=902,A.visible=!1,u.add(A),b.add(u),Hi.group=u,Hi.bones=S,Hi.beads=R,Hi.joints=A,window.LIGHT_PAINT=Hi},dh=function(u,x){let S=Hi;if(!S.group)return;if(!u){S.lastSeen=0;return}let E=performance.now();S.lastSeen=E,S.fingerHeart=!!(x&&x.fingerHeart),x&&x.extension&&(S.ext=x.extension);let R=Math.hypot((u[5].x-u[17].x)*2,(u[5].y-u[17].y)*2);S.palm=Math.max(.5,R*S.depth*Math.tan(v.fov*Math.PI/360));let g=S.joints.geometry.attributes.position.array;for(let A=0;A<21;A++)uh(u[A],er),g[A*3]=er.x,g[A*3+1]=er.y,g[A*3+2]=er.z;S.joints.geometry.attributes.position.needsUpdate=!0;for(let A of S.traces){uh(u[A.tip],er);let T=A.pts[A.pts.length-1];(!T||T.p.distanceToSquared(er)>.004)&&(A.pts.push({p:er.clone(),t:E}),A.pts.length>S.max&&A.pts.shift())}},Nd=function(){let u=Hi;if(!u.group)return;let x=performance.now(),S=x-u.lastSeen<160,E=u.life*1e3;for(let z of u.traces){for(;z.pts.length&&x-z.pts[0].t>E;)z.pts.shift();let O=z.pts.length,$=z.geo.attributes.position.array,X=z.geo.attributes.color.array;for(let Se=0;Se<O;Se++){let be=z.pts[Se],Te=Math.pow(Math.max(0,1-(x-be.t)/E),1.6);$[Se*3]=be.p.x,$[Se*3+1]=be.p.y,$[Se*3+2]=be.p.z,X[Se*3]=.52*Te,X[Se*3+1]=.76*Te,X[Se*3+2]=Te}z.geo.setDrawRange(0,O),z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0,z.dots.material.size=Math.max(.04,u.palm*.07);let ne=z.pts[O-1];if(z.halo.visible=S&&!!ne,ne){z.halo.position.copy(ne.p);let Se=u.palm*.26;z.halo.scale.set(Se,Se,1)}}if(u.bones.visible=u.beads.visible=u.joints.visible=S,!S)return;let R=u.joints.geometry.attributes.position.array,g=u.bones.geometry.attributes.position.array,A=u.bones.geometry.attributes.color.array,T=u.beads.geometry.attributes.position.array,I=u.beads.geometry.attributes.color.array;for(let z=0;z<yn.length;z++){let O=yn[z][0],$=yn[z][1],X=yn[z][2],ne=yn[z][3],Se=R[O*3],be=R[O*3+1],Te=R[O*3+2],Re=R[$*3],Be=R[$*3+1],Je=R[$*3+2],Le=ne>=0?.25+.75*Math.min(1,Math.max(0,u.ext[ne]||0)):u.fingerHeart?1:.55,ke=Ud(X,Le,u.fingerHeart);g[z*6]=Se,g[z*6+1]=be,g[z*6+2]=Te,g[z*6+3]=Re,g[z*6+4]=Be,g[z*6+5]=Je;for(let _e=0;_e<2;_e++)A[z*6+_e*3]=ke[0],A[z*6+_e*3+1]=ke[1],A[z*6+_e*3+2]=ke[2];for(let _e=1;_e<=As;_e++){let Ae=_e/(As+1),He=(z*As+(_e-1))*3;T[He]=Se+(Re-Se)*Ae,T[He+1]=be+(Be-be)*Ae,T[He+2]=Te+(Je-Te)*Ae,I[He]=ke[0],I[He+1]=ke[1],I[He+2]=ke[2]}}u.bones.geometry.attributes.position.needsUpdate=!0,u.bones.geometry.attributes.color.needsUpdate=!0,u.beads.geometry.attributes.position.needsUpdate=!0,u.beads.geometry.attributes.color.needsUpdate=!0;let H=u.joints.geometry.attributes.color.array;for(let z=0;z<21;z++){let O=z===4||z===8||z===12||z===16||z===20?1:.7;H[z*3]=O,H[z*3+1]=(u.fingerHeart?.74:.5)*O,H[z*3+2]=(u.fingerHeart?.36:.66)*O}u.joints.geometry.attributes.color.needsUpdate=!0,u.joints.material.size=Math.max(.05,u.palm*(u.fingerHeart?.1:.09)),u.beads.material.size=Math.max(.03,u.palm*.055)},ph=function(){let u=null,x=1/0,S=r.hand.detected?r.hand.sx:0,E=r.hand.detected?r.hand.sy:0;return P.filter(R=>R.type==="PHOTO").forEach(R=>{R.mesh.updateMatrixWorld();let g=new C;R.mesh.getWorldPosition(g);let A=g.project(v),T=Math.hypot(A.x-S,A.y+E);A.z>-1&&A.z<1&&T<x&&(x=T,u=R.mesh)}),u},Od=function(){if(r.dragging||r.mode!=="GALAXY")return!1;let u=ph();return u?(r.focusTarget===u&&(r.focusTarget=null),r.dragging=!0,r.dragMesh=u,r.dragStart=performance.now(),r.dragStartX=r.hand.sx,r.dragStartY=r.hand.sy,r.dragMoved=0,!0):!1},tr=function(u){if(!r.dragging)return;r.dragging=!1;let x=r.dragMesh;r.dragMesh=null;let E=performance.now()-r.dragStart<450||r.dragMoved<.12;u&&x&&E?(setMode("FOCUS"),r.focusType=0,r.focusTarget=x,Ti(),ci()):x&&r.mode==="FOCUS"&&setMode("SCATTER")},fh=function(u,x){let S=document.getElementById("gesture-badge");if(!S)return;let E="未检测到手",R=br.movingSlot>=0,g=br.poseActive,A=u&&u.fingerHeart||x&&x.fingerHeart,T=r.mode==="GALAXY"&&ya.active&&performance.now()-ya.lastMoveAt<260,I=r.mode==="GALAXY"&&!!u!=!!x&&!!(u&&u.open&&u.palmFacing||x&&x.open&&x.palmFacing),H=r.mode==="SCATTER"||r.mode==="HEART"?_a.zone:"";if(R?E="☝ 左右滑动换照片":(r.mode==="FOCUS"||r.mode==="GALAXY")&&g&&(!A||r.mode==="FOCUS")?E="☝ 食指左右滑":T?E="✋ 手心上下左右移画面":I?E="✋ 掌心朝镜头 · 上下左右移画面":H==="out"?E="🤏 五指捏合 · 缩小":H==="in"?E="🖐 五指张开 · 放大":H==="mid"?E="🤏 五指开合缩放":u&&u.fist||x&&x.fist?E="握拳":u&&x&&u.open&&x.open?E="双手张开":A?E="比心 🫰":u&&u.pinchRatio<Et.pinchStartRatio||x&&x.pinchRatio<Et.pinchStartRatio?E="捏合":u&&u.open||x&&x.open?E="张手":(u||x)&&(E="手掌"),r.gestureLock&&E!=="未检测到手"){let z=zi,O="";z&&z.holdCandidate&&z.holdCandidate!==z.lockedMode&&z.holdMs>60&&(O=" "+Math.min(99,Math.round(z.holdMs/Et.switchHoldMs*100))+"%"),E="🔒 "+E+O}S.innerText!==E&&(S.innerText=E),S.classList.toggle("show",ii==="ready")},mh=function(u){let x=u.landmarks&&u.landmarks[0],S=u.landmarks&&u.landmarks[1],E=Ko(x,0,u.handednesses&&u.handednesses[0]),R=Ko(S,1,u.handednesses&&u.handednesses[1]),g=performance.now();ah(ya,E,R,x,S,g),lh(_a,E,R,x,S,v.position.z,g);let A=ch(br,E,R,x,S,g);if(fh(E,R),A&&(A.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(r.gestureNotice=A.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",r.gestureNoticeUntil=performance.now()+1500,ws(zi),ci()),!E&&!R){tl(zi,null,null)==="HANDS_LOST"&&(r.hand.detected=!1,r.hand2.detected=!1,r.hand2.span=0,r.hand2.pinchSpan=0,r.hand.smoothInit=!1,tr(!1),dh(null));return}r.hand.detected=!0,r.hand2.detected=!!(E&&R);let T=r.dragging?Et.pinchEndRatio:Et.pinchStartRatio,I=E&&E.pinchRatio<T?x:R&&R.pinchRatio<T?S:null,H=I||x||S,z=I?I===x?E:R:E||R,O=I?{x:(H[4].x+H[8].x)/2,y:(H[4].y+H[8].y)/2}:H[9];if(r.hand.x=(O.x-.5)*2,r.hand.y=(O.y-.5)*2,r.hand.smoothInit||(r.hand.sx=r.hand.x,r.hand.sy=r.hand.y,r.hand.smoothInit=!0),r.hand.sx+=(r.hand.x-r.hand.sx)*.35,r.hand.sy+=(r.hand.y-r.hand.sy)*.35,r.mode==="HEART"&&!r.dragging&&mn.set(r.hand.sx*10,-r.hand.sy*6,0),r.dragging){let ne=r.hand.sx-r.dragStartX,Se=r.hand.sy-r.dragStartY;r.dragMoved=Math.max(r.dragMoved,Math.hypot(ne,Se))}let $=r.mode==="FOCUS"&&br.poseActive||r.mode==="GALAXY"&&(br.movingSlot>=0||!!(A&&A.direction));if($){let ne=zi.lockedMode||r.gestureLock;ws(zi),zi.lockedMode=ne}let X=$?null:tl(zi,E,R);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),X||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,R?[+R.average.toFixed(2),R.fist?1:0,R.open?1:0,R.fingerHeart?1:0]:null,zi.fistFrames,zi.openFrames,Math.round(zi.holdMs),zi.lostFrames,r.mode,r.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),X==="HANDS_LOST"?tr(!1):X==="TREE"?(tr(!1),r.mode!=="TREE"&&setMode("TREE",!0),r.lastSwitch=g,ci()):X==="SCATTER"?(tr(!1),r.mode!=="SCATTER"&&setMode("SCATTER",!0),r.lastSwitch=g,ci()):X==="HEART"?(tr(!1),r.mode!=="HEART"&&setMode("HEART",!0),r.lastSwitch=g,ci()):X==="GALAXY"?(tr(!1),r.mode!=="GALAXY"&&setMode("GALAXY",!0),r.lastSwitch=g,ci()):X==="PINCH_START"?nh(E,R)&&Od():X==="PINCH_END"&&r.dragging&&tr(!0),E&&R&&(r.mode==="GALAXY"||r.mode==="HEART")){let ne=Math.abs(x[0].x-S[0].x),Se=E.pinchRatio<.58,be=R.pinchRatio<.58,Te=r.mode==="HEART"&&et?20:16,Re=r.mode==="HEART"?et?88:90:et?88:80;if(Se&&be){r.hand2.span=0;let Be={x:(x[4].x+x[8].x)/2,y:(x[4].y+x[8].y)/2},Je={x:(S[4].x+S[8].x)/2,y:(S[4].y+S[8].y)/2},Le=Math.hypot(Be.x-Je.x,Be.y-Je.y);r.hand2.pinchSpan>0&&(r.camZ=Math.max(Te,Math.min(Re,(r.camZ!=null?r.camZ:v.position.z)-(Le-r.hand2.pinchSpan)*60))),r.hand2.pinchSpan=Le}else if(r.mode==="GALAXY"&&E.open&&R.open){if(r.hand2.pinchSpan=0,r.hand2.span>0){let Be=ne-r.hand2.span;r.camZ=Math.max(Te,Math.min(Re,(r.camZ!=null?r.camZ:v.position.z)-Be*52))}r.hand2.span=ne}else r.hand2.pinchSpan=0,r.hand2.span=0}else r.hand2.span=0,r.hand2.pinchSpan=0;dh(H,z)},gh=function(){requestAnimationFrame(gh);let u=Math.min(le.getDelta(),.05),x=le.getElapsedTime();if(ha(),mt(x,u),Ue&&W){Ue.getByteFrequencyData(Ge);let T=0;for(let H=2;H<14;H++)T+=Ge[H];let I=Math.min(1,T/12/150);Ye+=(I-Ye)*Math.min(1,u*6)}else Ye+=(0-Ye)*Math.min(1,u*2.5);if(j&&r.mode==="TREE"){j.visible=!0;for(let T=0;T<n.snow.count;T++){j.getMatrixAt(T,k.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);let I=Z[T];k.position.y-=I.vy*n.snow.speed*u,k.position.x+=Math.sin(x*.5+T)*2.5*u,k.position.z+=Math.cos(x*.3+T)*1.5*u,k.rotation.x+=I.rx*u,k.rotation.y+=I.ry*u,k.rotation.z+=I.rz*u,k.position.y<-25&&(k.position.y=40,k.position.x=(Math.random()-.5)*n.snow.range,k.position.z=(Math.random()-.5)*n.snow.range),k.updateMatrix(),j.setMatrixAt(T,k.matrix)}j.instanceMatrix.needsUpdate=!0}else j&&(j.visible=!1);if(a.x!==0||a.y!==0){let T=n.interaction.rotationSpeed*2;r.rotation.x+=a.x*T*u,r.rotation.y+=a.y*T*u}else if(r.mode==="SCATTER"&&r.hand.detected&&!r.dragging&&!_a.active){let I=n.interaction.rotationSpeed;r.hand.x>.3?r.rotation.y-=I*u*(r.hand.x-.3):r.hand.x<-.3&&(r.rotation.y-=I*u*(r.hand.x+.3)),r.hand.y<-.3?r.rotation.x+=I*u*(-r.hand.y-.3):r.hand.y>.3&&(r.rotation.x-=I*u*(r.hand.y-.3))}else r.mode==="TREE"?(r.rotation.y+=.3*u,r.rotation.x+=(0-r.rotation.x)*2*u):r.mode==="GALAXY"?r.rotation.y+=.06*u:r.rotation.y+=.1*u;r.mode==="HEART"&&sn.lerp(mn,1-Math.exp(-4*u));let S=r.mode==="TREE"?"tree":r.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==S&&(window.__particleBlendMode=S,q.forEach(T=>{if(T.isDust)return;let I=T.mesh.material,H=S!=="glow";I.blending=H?fs:pt,I.opacity=H?T.baseOpacity*(S==="heart"?.9:.96):T.baseOpacity,I.needsUpdate=!0}));let E=et?68:48,R=E;r.mode==="GALAXY"&&(R=E*.62),r.camZ!=null&&(R=r.camZ),v.position.z+=(R-v.position.z)*(1-Math.exp(-2.4*u));let g=Number.isFinite(r.camX)?r.camX:0;v.position.x+=(g-v.position.x)*(1-Math.exp(-3.2*u));let A=(et?1:2)+(Number.isFinite(r.camY)?r.camY:0);v.position.y+=(A-v.position.y)*(1-Math.exp(-3.2*u)),N.rotation.y=r.rotation.y,N.rotation.x=r.rotation.x,N.updateMatrixWorld(!0),v.updateMatrixWorld(),N.getWorldQuaternion(je).invert(),Ve.copy(je).multiply(v.quaternion),Q=Kt.lerp(Q,r.mode==="TREE"?1:0,1-Math.exp(-5*u)),K.forEach(T=>{T.visible=Q>.01,T.material.opacity=T.userData.baseOpacity*Q*(1+Ye*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(x*1.45+T.userData.phase)*.01+Ye*(.022*Math.sin(x*3.1+T.userData.phase)+.01))}),pe.forEach(T=>{T.visible=Q>.01&&ze.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*Q*ze.ground),T.userData.spin&&(T.rotation.y=x*T.userData.spin)}),de&&(de.visible=Q>.01&&ze.heart>.01,de.scale.setScalar(Q*ze.heart*(1+.05*Math.sin(x*2.2)))),fe.forEach(T=>{let I=T.userData,H=Q>.01&&ze.heart>.01;T.visible=H,H&&(T.material.opacity=I.baseOpacity*Q*ze.heart*(.92+.08*Math.sin(x*1.8+I.phase)),T.position.y=I.baseY+Math.sin(x*1.15+I.phase)*.07,T.material.rotation=I.baseRotation+Math.sin(x*.75+I.phase)*.045)}),w.forEach(T=>{let I=T.userData,H=Q>.01&&ze.heart>.01;if(T.visible=H,!H)return;let z=x*I.speed+I.phase;T.position.set(Math.cos(z)*I.radius,I.height+Math.sin(x*.9+I.tw)*.32,Math.sin(z)*I.radius);let O=.78+.22*Math.sin(x*2.6+I.tw)+Ye*.3;T.scale.set(I.baseScale*O,I.baseScale*O,1),T.material.opacity=.9*Q*ze.heart*(.72+.28*Math.sin(x*3.1+I.tw*2))}),Y&&(Y.visible=Q>.01,Y.scale.setScalar(1.05*Q)),P.forEach(T=>T.update(u,r.mode,r.focusTarget)),q.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0,T.mesh.material.opacity=T.baseOpacity*(T.isDust?ze.dust:1)*(r.mode==="TREE"&&!T.isDust?1.06:r.mode==="HEART"&&!T.isDust?.9:1)}),Nd(),D.render()};window.__TREE_APP_BOOTED__=!0;let s=null,e=null,t="GrandTreeDB_v17_Clean",i=null,n={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},r={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},a={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,b,v,_,D,N,P=[],B=new jt,j,k=new kt,Z=[],le=new ps,G,ie,se,ye,Ne,ge,ce,ve,ee,he,Oe,U,L,J,ue,V,te=new Audio;te.loop=!0;let W=!1,q=[],K=[],pe=[],fe=[],w=[],de,Y,Q=1,Me=null,Ce=null,Ue=null,Ge=null,Ye=0,Ve=new Ii,je=new Ii,at=new C,Wt=new C,Ze=new C,St=new C,ft=new C,yr=new C,sn=new C,mn=new C,xi=new C,li=new C,ze={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88};window.focusPhotoById=u=>{let x=P.find(S=>S.type==="PHOTO"&&String(S.photoId)===String(u));return x?(setMode("FOCUS"),r.focusType=0,r.focusTarget=x.mesh,Ti(),ci(),!0):!1},window.focusNextPhoto=()=>{let u=P.filter(S=>S.type==="PHOTO");if(!u.length)return!1;let x=u.findIndex(S=>S.mesh===r.focusTarget);return focusPhotoById(u[(x+1)%u.length].photoId)},window.focusPrevPhoto=()=>{let u=P.filter(E=>E.type==="PHOTO");if(!u.length)return!1;let x=u.findIndex(E=>E.mesh===r.focusTarget),S=x<0?u.length-1:(x-1+u.length)%u.length;return focusPhotoById(u[S].photoId)};async function ti(){i&&(document.body.classList.add("exported-mode"),n=i.config,setTimeout(()=>Ni(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),oe(),xr(),pa(),fa(),re(),ct(),Dd(),Gt(),fi(),ht(),hi(),F(),setupEvents(),gh();let u=document.getElementById("loader");u&&(u.style.opacity=0,setTimeout(()=>u.remove(),500));try{await c(),i||ua();let x=await p();x?.length>0&&(B.clear(),P=P.filter(E=>E.type!=="PHOTO"),x.forEach(E=>ut(E.data,E.id)));let S=await M();S&&(te.src=URL.createObjectURL(S),i&&document.body.addEventListener("click",()=>{W||toggleMusicPlay()},{once:!0}),Wi(!1))}catch(x){console.warn(x)}et?Mr():setTimeout(()=>{wi==="idle"&&qo()},700),la(),setMode("TREE"),ca()}window.toggleUI=()=>{r.uiVisible=!r.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!r.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!r.uiVisible),document.getElementById("toggle-ui-btn").textContent=r.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",r.uiVisible)},window.toggleCameraDisplay=()=>{r.cameraVisible=!r.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!r.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=gn,window.updateTextConfig=()=>{let u=document.getElementById("font-select").value,x=document.getElementById("input-line1").value,S=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,R=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:u,line1:x,line2:S,size:E,color:R})),Ni(u,x,S,E,R)},window.toggleMusicPlay=()=>{if(!te.src)return alert("请先上传音乐");W?(te.pause(),W=!1):(Kn(),te.play(),W=!0),Wi(W)},window.replayMusic=()=>{te.src&&(Kn(),te.currentTime=0,te.play(),W=!0,Wi(!0))},window.updateVolume=u=>{te.volume=u/100},window.updateRotationSpeed=u=>{n.interaction.rotationSpeed=parseFloat(u)},window.setMode=function(u,x=!1){if(ze.active&&gn(),!x){r.gestureLock=null,r.gestureNotice="",r.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,ws(E))}let S=r.mode;r.mode=u,r.focusTarget=null,r.camX=0,r.camY=0,r.camZ=null,r.hand2.span=0,r.hand2.pinchSpan=0,r.dragging=!1,r.dragMesh=null,u==="HEART"&&(sn.set(0,0,0),mn.set(0,0,0),S!=="HEART"&&(r.rotation.x=0,r.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",u==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",u==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",u==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",u==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",u==="FOCUS"),Ti(),ci()},window.triggerPhotoGrab=()=>{ze.active&&gn(),r.focusType=Math.floor(Math.random()*4);let u=ph();return u?(setMode("FOCUS"),r.focusTarget=u,Ti(),!0):!1},window.startRotate=u=>{u==="up"&&(a.x=-1),u==="down"&&(a.x=1),u==="left"&&(a.y=-1),u==="right"&&(a.y=1)},window.stopRotate=()=>{a={x:0,y:0}},window.resetRotation=()=>{r.rotation={x:0,y:0},r.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight),D.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",u=>{let x=u.target.files;x.length&&Array.from(x).forEach(S=>{let E=new FileReader;E.onload=R=>{let g=R.target.result,A=h(g);ut(g,A)},E.readAsDataURL(S)})}),document.getElementById("music-input").addEventListener("change",u=>{let x=u.target.files[0];x&&(y(x),te.src=URL.createObjectURL(x),Kn(),te.play().then(()=>{W=!0,Wi(!0)}).catch(console.error))}),window.addEventListener("keydown",u=>{if(u.target.tagName==="INPUT"||u.target.tagName==="TEXTAREA"||u.target.tagName==="SELECT")return;let x=u.key.toLowerCase(),S=u.code;x==="h"&&window.toggleUI(),S==="Space"&&(u.preventDefault(),setMode("TREE")),x==="z"&&setMode("SCATTER"),x==="x"&&triggerPhotoGrab(),x==="c"&&setMode("HEART"),x==="v"&&setMode("GALAXY"),S==="ArrowUp"&&(a.x=-1),S==="ArrowDown"&&(a.x=1),S==="ArrowLeft"&&(a.y=-1),S==="ArrowRight"&&(a.y=1)}),window.addEventListener("keyup",u=>{let x=u.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(x)&&(a={x:0,y:0})})},window.updateSnowSettings=()=>{n.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),n.snow.count=parseInt(document.getElementById("slider-snow-count").value),ht()},window.updateSnowSpeed=u=>{n.snow.speed=parseFloat(u)};class xt{constructor(x,S,E=!1){this.mesh=x,this.type=S,this.isDust=E,this.posTree=new C,this.posScatter=new C,this.posHeart=new C,this.posGalaxy=new C,this.baseScale=x.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let R=S==="PHOTO"?.3:2;this.spinSpeed=new C((Math.random()-.5)*R,(Math.random()-.5)*R,(Math.random()-.5)*R),this.calcPos()}calcPos(){let x=n.particles.treeHeight;if(this.type==="PHOTO"){let E=P.filter(T=>T.type==="PHOTO").length,R=.12+E%8*.108,g=E*2.399+.58,A=n.particles.treeRadius*Math.pow(1-R,.82)+.95;this.posTree.set(Math.cos(g)*A,(R-.5)*x,Math.sin(g)*A)}else{let R=Array.from({length:9},(Le,ke)=>Math.pow(.12+.88*(1-ke/8),1.3)),g=R.reduce((Le,ke)=>Le+ke,0),A=this.seed*g,T=0;for(;T<8&&(A-=R[T])>0;)T++;let I=T/8,H=-x/2+3.8+I*(x-4.5),z=4-I*1.1,O=Math.random()<.36;this.isRim=O;let $=Math.random()*Math.PI*2,X=n.particles.treeRadius*Math.pow(1-I,.86)+.18,ne=.86+.13*Math.sin($*6+T*1.7)+.075*Math.sin($*11-T),Se=Math.random()<.62,be=O?.88+Math.random()*.16:Se?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,Te=X*be*ne,Re=(Math.sin($*6+T*1.7)*.3+Math.sin($*11-T)*.13)*be,Be=O?Math.abs(Math.sin($*6+T*1.7))*z*.14:0,Je=O?H-z*(.94+Math.random()*.13)+Re-Be:H-z*be*(.82+Math.random()*.18)+Re+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos($)*Te,Je,Math.sin($)*Te),!O&&Math.random()<.24){let Le=Math.pow(Math.random(),1.35),ke=Math.random()*Math.PI*2,_e=n.particles.treeRadius*Math.pow(1-Le,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(ke)*_e,-x/2+Le*x,Math.sin(ke)*_e)}}let S=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(S)*E,Math.sin(S)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,R=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(R)*Math.cos(S),E*Math.sin(R)*Math.sin(S),E*Math.cos(R))}if(this.type==="PHOTO"){let R=P.filter(A=>A.type==="PHOTO").length*2.4+.6,g=n.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(R)*g,Math.sin(R*1.3)*3.2+1.6,Math.sin(R)*g)}else{let E=n.particles.treeHeight/3.35,R=(X,ne,Se)=>{let be=X*X+2.25*Se*Se+ne*ne-1;return be*be*be-X*X*ne*ne*ne-.1125*Se*Se*ne*ne*ne},g=0,A=0,T=0,I=0;do g=Math.random()*2-1,A=Math.random()*2-1,T=Math.random()*2-1,I=g*g+A*A+T*T;while(I>1||I<1e-6);let H=1/Math.sqrt(I);g*=H,A*=H,T*=H;let z=.02,O=2;for(let X=0;X<16;X++){let ne=(z+O)*.5;R(g*ne,A*ne,T*ne)<=0?z=ne:O=ne}let $=z*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(g*$*E,A*$*E+2.2,T*$*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let R=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*R,(Math.random()-.5)*24,Math.sin(E)*R*.6-8)}else if(this.type==="PHOTO"){let R=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*R,(Math.random()-.5)*15,Math.sin(E)*R*.72-4)}else{let R=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*R,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*R*.8-6)}}}update(x,S,E){let R=r.dragMesh===this.mesh,g=!R&&S==="FOCUS"&&this.mesh===E,A=1,T=this.posTree;if(this.isDust?T=S==="GALAXY"?this.posGalaxy:this.posScatter:R?(Ze.set(r.hand.sx,-r.hand.sy,.5).unproject(v).sub(v.position).normalize(),St.copy(v.position).addScaledVector(Ze,et?16:21),T=N.worldToLocal(St)):S==="HEART"?T=xi.copy(this.posHeart).add(sn):S==="GALAXY"?T=this.posGalaxy:(S==="SCATTER"||S==="FOCUS"&&!g)&&(T=this.posScatter),g&&(at.set(0,.4,-13.5),v.localToWorld(at),T=N.worldToLocal(at)),S==="TREE"&&!ze.active&&!this.isDust&&this.type!=="PHOTO"&&!R){let z=n.particles.treeHeight,O=Kt.clamp((this.posTree.y+z/2)/z,0,1),$=le.elapsedTime,X=(.05+Ye*.5)*(.25+O*.75);li.set(this.posTree.x+Math.sin($*2.1+this.twinkle*4+O*3)*X,this.posTree.y+Math.sin($*1.6+this.twinkle*2.6)*X*.35,this.posTree.z+Math.cos($*1.7+this.twinkle*3+O*2.2)*X*.7),T=li}if(ze.active&&S==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let z=n.particles.treeHeight,O=Kt.clamp((this.posTree.y+z/2)/z,0,1),$=-z/2-.95;A=si(O,O+.12,ze.tree*1.12),Wt.set(this.posTree.x*A,$+(this.posTree.y-$)*A,this.posTree.z*A),T=Wt}if(this.type==="PHOTO"&&!R&&!g&&(S==="SCATTER"||S==="GALAXY"||S==="HEART")){let z=le.elapsedTime,O=S==="GALAXY"?1.6:1;ft.set(Math.sin(z*.4*O+this.twinkle*3)*.95*O,Math.cos(z*.33*O+this.twinkle*2)*.75*O,Math.sin(z*.29*O+this.twinkle)*.6*O),T=yr.copy(T).add(ft)}let I=1-Math.exp(-(g?8:R?11:4.2)*x);this.mesh.position.lerp(T,I);let H=this.baseScale;this.isDust?H=this.baseScale*(.78+.3*Math.sin(le.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!g,this.mesh.userData.focus.visible=g,this.mesh.lookAt(v.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(g?.3:1)),g?(H=et?1.42:1.95,this.mesh.rotateZ(Math.sin(le.elapsedTime*.7)*.012)):R?(H=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(le.elapsedTime*1.6)*.05)):S==="SCATTER"?H=this.baseScale*1.28:S==="GALAXY"?H=this.baseScale*1.18:S==="HEART"?H=this.baseScale*1.06:S==="FOCUS"?H=this.baseScale*.62:H=this.baseScale*(1+.035*Math.sin(le.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(Ve),H=this.baseScale*(.86+.22*Math.sin(le.elapsedTime*3+this.twinkle)),S==="TREE"&&(H*=1+Ye*.22*Math.sin(le.elapsedTime*3.2+this.twinkle*2)),S==="FOCUS"?H*=.6:S==="GALAXY"&&(H*=1.15)),ze.active&&S==="TREE"&&(this.type==="PHOTO"?H*=ze.photos:this.isDust||(H*=A)),this.mesh.scale.setScalar(Kt.lerp(this.mesh.scale.x,H,1-Math.exp(-7*x))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{Ms(),n.particles.count=parseInt(document.getElementById("slider-tree").value),n.particles.dustCount=parseInt(document.getElementById("slider-dust").value),Gt(),fi(),ht()};let wi="idle",ii="idle",ma="",In=null,bs=!1;async function Qn(){if(bs)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Bi("no-device"),!1;bs=!0;try{In&&(In.getTracks().forEach(S=>{try{S.stop()}catch{}}),In=null),Bi("requesting");let u=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});In=u,ie=document.getElementById("webcam-video"),ie.srcObject=u,await ie.play().catch(()=>{}),Td();let x=u.getVideoTracks()[0];return x&&x.addEventListener("ended",()=>Bi("ended")),Bi("live"),!0}catch(u){let x=u&&u.name||"";return x==="NotAllowedError"||x==="SecurityError"||x==="PermissionDeniedError"?Bi("denied","在地址栏摄像头图标里允许"):x==="NotReadableError"||x==="TrackStartError"||x==="AbortError"?(Bi("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{wi==="busy"&&Qn()},4e3)):x==="NotFoundError"||x==="DevicesNotFoundError"||x==="OverconstrainedError"?Bi("no-device"):Bi("error",x||String(u)),console.warn("camera unavailable",u),!1}finally{bs=!1}}let va="grand_tree_gesture_loader_v177",wt=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],Xo=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],Mi=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Fi=null,Un=null,Xi="",Ss=0;async function Ai(u,x,S){let E=new AbortController,R=null,g=()=>{R&&clearTimeout(R),R=setTimeout(()=>E.abort(),x||8e3)};g();try{let A=await fetch(u,{cache:"force-cache",signal:E.signal});if(!A.ok)throw new Error("HTTP "+A.status);if(A.body&&A.body.getReader){let I=A.body.getReader(),H=[],z=0,O=Number(A.headers.get("content-length"))||7819105,$=S?"（"+S+"）":"",X=-1;for(;;){g();let be=await I.read();if(be.done)break;H.push(be.value),z+=be.value.length;let Te=Math.min(99,Math.round(z/O*100));Ss=Te,(Te===99||Te-X>=3)&&(X=Te,on("下载手部模型"+$+" "+Te+"%"))}if(z<1e6)throw new Error("模型文件不完整");let ne=new Uint8Array(z),Se=0;for(let be of H)ne.set(be,Se),Se+=be.length;return ne}let T=new Uint8Array(await A.arrayBuffer());if(T.length<1e6)throw new Error("模型文件不完整");return T}catch(A){throw A&&A.name==="AbortError"?new Error("下载超时"+(S?"（"+S+"）":"")):A}finally{R&&clearTimeout(R)}}async function mi(u,x){let S=new AbortController,E=null,R=()=>{E&&clearTimeout(E),E=setTimeout(()=>S.abort(),7e3)};R();try{let g=await fetch(u,{cache:"force-cache",signal:S.signal});if(!g.ok)return!1;let A=g.body&&g.body.getReader?g.body.getReader():null;if(!A)return!0;let T=Number(g.headers.get("content-length"))||0,I=0,H=-1;for(;;){R();let z=await A.read();if(z.done)break;if(I+=z.value.length,x&&T>0){let O=Math.min(99,Math.round(I/T*100));(O-H>=2||O===99)&&(H=O,x(O))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function Es(u,x){try{let E=await s.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([mi(u.base+"/vision_"+E+".js"),mi(u.base+"/vision_"+E+".wasm",x)])}catch{}}async function jo(){if(G)return G;if(Un)return Un;$n("loading"),Un=(async()=>{let u=null,x=Yt();if(!e){let R=!1;for(let g of Dn(wt,"bundle",x))try{on("加载识别组件（"+g.label+"）");let A=await bi(import(g.url),15e3,"识别组件加载");if(!A.FilesetResolver||!A.HandLandmarker)throw new Error("识别组件内容异常");s=A.FilesetResolver,e=A.HandLandmarker,ji({bundle:g.key}),R=!0;break}catch(A){u=A,console.warn("vision bundle failed:",g.key,A)}if(!R)throw u||new Error("识别组件加载失败")}if(!Fi){let R=Dn(Xo,"model",x),g=Dn(Mi,"wasm",x),A=!1,T=!1,I=0,H=Es(g[0],O=>{I=O,A&&O<99&&on("预载识别引擎（"+g[0].label+"） "+O+"%")}).then(()=>{T=!0}),z=null;for(let O of R)try{if(on("下载手部模型（"+O.label+"）"),z=await Ai(O.url,8e3,O.label),z){ji({model:O.key});break}}catch($){u=$,console.warn("hand model source failed:",O.key,$)}if(!z)throw H.catch(()=>{}),u||new Error("手部模型下载失败");A=!0,!T&&I<99&&on("预载识别引擎（"+g[0].label+"） "+I+"%"),await H,Fi=z}on("启动识别引擎");let S=R=>({baseOptions:{modelAssetBuffer:Fi.slice(),delegate:R},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=Dn(Mi,"wasm",Yt());for(let R of E)try{on("启动 GPU 识别引擎（"+R.label+"）");let g=await s.forVisionTasks(R.base);if(R.bust){let T="?v="+R.bust;g.wasmLoaderPath+=T,g.wasmBinaryPath+=T}let A=null;try{A=await bi(e.createFromOptions(g,S("GPU")),9e3,"GPU 识别引擎")}catch(T){console.warn("GPU delegate failed/timeout, retry CPU:",R.key,T),on("切换 CPU 识别引擎（"+R.label+"）"),A=await bi(e.createFromOptions(g,S("CPU")),12e3,"CPU 识别引擎")}return G=A,ji({wasm:R.key}),$n("ready"),Xi="",G}catch(g){u=g,console.warn("hand model load failed on:",R.key,g)}throw $n("error",String(u&&u.message||u||"unknown")),u||new Error("hand model failed")})();try{return await Un}finally{Un=null,Xi="",ci()}}async function qo(){if(!(!await Qn()&&wi!=="live"))try{await jo(),Ts()}catch(x){console.warn("hand model failed",x)}}(function(){let x=document.getElementById("cam-retry");x&&x.addEventListener("click",async()=>{if(wi!=="live"&&await Qn(),!G)try{await jo(),Ts()}catch{}})})(),(function(){let x=document.getElementById("gesture-start");x&&x.addEventListener("click",async()=>{x.innerText="正在开启…";try{await qo()}catch(S){console.warn(S)}Mr()})})(),window.addEventListener("pagehide",()=>{In&&In.getTracks().forEach(u=>{try{u.stop()}catch{}})});let Qc=-1,$c=0,Yo=0;async function Ts(){if(Ts.running)return;Ts.running=!0;function u(){if(ie&&G&&ie.readyState>=2&&ie.currentTime!==Qc){let x=performance.now();if(x-$c>=(et?66:33)){$c=x,Qc=ie.currentTime;try{let S=G.detectForVideo(ie,x);Yo=0,mh(S),ci(),document.getElementById("cam-status").classList.toggle("active",S.landmarks.length>0)}catch{++Yo>=8&&(Yo=0,G=null,$n("error","detect"))}}}requestAnimationFrame(u)}u()}let Et=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),wd=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],Zo=[null,null],Jo=u=>u<0?0:u>1?1:u,qi=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),br=Qo(),ln=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),ya=rh(),Nn=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),_a=oh(),Ld={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},zi=th();window.__treeDebug={analyzeHand:Ko,processGestures:mh,advanceGesture:tl,createGestureState:th,resetGestureState:ws,refreshHint:ci,updateGestureBadge:fh,GESTURE_TUNING:Et,PHOTO_SWIPE_TUNING:qi,GALAXY_PAN_TUNING:ln,SCATTER_PINCH_ZOOM_TUNING:Nn,STATE:r,getMusicBeat:()=>Ye,gestureState:zi,photoSwipeState:br,galaxyPanState:ya,scatterPinchZoomState:_a,createPhotoSwipeState:Qo,resetPhotoSwipeState:Rd,updatePhotoSwipe:ch,createGalaxyPanState:rh,resetGalaxyPanState:sh,updateGalaxyPan:ah,isGalaxyPanHand:$o,createScatterPinchZoomState:oh,resetScatterPinchZoomState:el,updateScatterPinchZoom:lh,isIndexOnlySwipePose:ih,canPinchGrabPhoto:nh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:mn,HandLandmarker:e,FilesetResolver:s,loadHandModel:jo,startCamera:Qn,initMediaPipe:qo,predictWebcam:Ts,get modelState(){return ii},get modelError(){return ma},get modelBytes(){return Fi},get cameraX(){return v?v.position.x:null},get cameraY(){return v?v.position.y:null},get cameraZ(){return v?v.position.z:null}};let Hi={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},yn=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],As=4,Id=[4,8,12,16,20],hh=new C,er=new C;window.setupEvents=()=>{window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight),D.setSize(window.innerWidth,window.innerHeight)});let u=x=>{if(r.mode!=="GALAXY"&&r.mode!=="HEART")return!1;let S=r.camZ!=null?r.camZ:v.position.z,E=r.mode==="HEART"&&et?20:16;return r.camZ=Math.max(E,Math.min(et?88:90,S+x)),!0};window.addEventListener("wheel",x=>{r.mode!=="GALAXY"&&r.mode!=="HEART"||x.target&&x.target.closest&&x.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(x.preventDefault(),u(x.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{ze.active&&gn()},{capture:!0}),document.getElementById("file-input").addEventListener("change",x=>{Jn(x.target.files),x.target.value=""}),document.getElementById("music-input").addEventListener("change",x=>{let S=x.target.files[0];S&&(y(S),te.src=URL.createObjectURL(S),Kn(),te.play().then(()=>{W=!0,Wi(!0)}).catch(console.error))}),window.addEventListener("keydown",x=>{if(x.target.tagName==="INPUT"||x.target.tagName==="TEXTAREA"||x.target.tagName==="SELECT")return;let S=x.code,E=x.key.toLowerCase();E==="h"&&window.toggleUI(),S==="Space"&&(x.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&u(-5),(E==="-"||E==="_")&&u(5),S==="ArrowUp"&&(a.x=-1),S==="ArrowDown"&&(a.x=1),S==="ArrowLeft"&&(a.y=-1),S==="ArrowRight"&&(a.y=1)}),window.addEventListener("keyup",x=>{let S=x.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S)&&(a={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let u=document.getElementById("photo-grid");u.innerHTML="";let x=await p();!x||x.length===0?u.innerHTML='<div style="color:#888;">暂无照片</div>':x.forEach(S=>{let E=document.createElement("div");E.className="photo-item";let R=document.createElement("img");R.className="photo-thumb",R.src=S.data;let g=document.createElement("div");g.className="delete-x",g.innerText="X",g.onclick=A=>{A.stopPropagation(),confirmDelete(S.id,E)},E.appendChild(R),E.appendChild(g),u.appendChild(E)})},window.confirmDelete=(u,x)=>{d(u),x.remove();let S=P.find(E=>E.photoId===u);S&&(r.focusTarget===S.mesh&&setMode("TREE"),B.remove(S.mesh),P.splice(P.indexOf(S),1),Ti())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),P.filter(u=>u.type==="PHOTO").forEach(u=>B.remove(u.mesh)),P=P.filter(u=>u.type!=="PHOTO"),setMode("TREE"),Ti(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let et=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=et,et){n.particles.count=9e3,n.particles.dustCount=1e3,n.snow.count=0;let u=(E,R,g)=>{let A=document.getElementById(E);A&&(g&&(A.max=g),A.value=R)};u("slider-tree",9e3,14e3),u("slider-dust",1e3,3e3),u("slider-snow-count",0,1500);let x=document.getElementById("left-sidebar"),S=document.querySelector(".bottom-left-panel");x&&S&&(x.appendChild(S),x.classList.remove("panel-hidden"),S.classList.remove("panel-hidden")),window.__sheet=function(E){let R=document.getElementById("left-sidebar");if(!R)return;R.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",R.style.transform=E?"none":"translateY(calc(100% + 130px))",R.style.opacity=E?"1":"0",R.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,r.uiVisible=!!E;let g=document.getElementById("mb-settings");g&&(g.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let u=document.documentElement,x=u.requestFullscreen||u.webkitRequestFullscreen,S=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(S)try{S.call(document)}catch{}}else{if(!x){window.toggleUI();return}try{let R=x.call(u);R&&R.catch&&R.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let x=document.getElementById("canvas-container");if(x){x.style.touchAction="none";let R=new Map,g=0;x.addEventListener("pointerdown",T=>{R.set(T.pointerId,{x:T.clientX,y:T.clientY});try{x.setPointerCapture(T.pointerId)}catch{}}),x.addEventListener("pointermove",T=>{let I=R.get(T.pointerId);if(!I)return;let H=T.clientX-I.x,z=T.clientY-I.y;if(I.x=T.clientX,I.y=T.clientY,R.size===1)r.rotation.y+=H*.006,r.rotation.x=Math.max(-1,Math.min(1,r.rotation.x+z*.004)),a={x:0,y:0};else if(R.size===2){let O=[...R.values()],$=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y);if(g&&v){let X=r.mode==="HEART"?20:26;v.position.z=Math.max(X,Math.min(88,v.position.z-($-g)*.22)),r.camZ=v.position.z}g=$}},{passive:!0});let A=T=>{R.delete(T.pointerId),R.size<2&&(g=0)};["pointerup","pointercancel","pointerleave"].forEach(T=>x.addEventListener(T,A))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(R=>{let g=(R.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!g)return;let A=g[1];R.onmousedown=null,R.onmouseup=null,R.onmouseleave=null,R.addEventListener("pointerdown",T=>{T.preventDefault(),window.startRotate(A)}),["pointerup","pointercancel","pointerleave"].forEach(T=>R.addEventListener(T,()=>window.stopRotate()))});let S=(R,g)=>{let A=document.getElementById(R);A&&A.addEventListener("click",g)};S("mb-tree",()=>window.setMode("TREE")),S("mb-scatter",()=>window.setMode("SCATTER")),S("mb-heart",()=>window.setMode("HEART")),S("mb-galaxy",()=>window.setMode("GALAXY")),S("mb-grab",()=>window.triggerPhotoGrab()),S("mb-cam",()=>window.toggleCameraDisplay()),S("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{te&&te.src&&te.play().then(()=>{W=!0,Wi(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),ti()}})();
